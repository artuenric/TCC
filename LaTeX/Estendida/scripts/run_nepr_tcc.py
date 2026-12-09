"""
Reproducible NEPR validation experiment and high-resolution figure generator for the TCC (Section 4).
Runs the real QuantumNet simulator without modifying the submodule and writes:
  - LaTeX/Estendida/qbitxtempo.png (DPI 300)
  - LaTeX/Estendida/fxordem.png    (DPI 300)
"""
import os
import sys
import ast
import json
import random
import tempfile
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

SCRIPT_DIR = Path(__file__).resolve().parent
OUT_DIR = SCRIPT_DIR.parent
REPO_ROOT = OUT_DIR.parent.parent
QUANTUMNET_PATH = REPO_ROOT / "QuantumNet"
if str(QUANTUMNET_PATH) not in sys.path:
    sys.path.insert(0, str(QUANTUMNET_PATH))

from quantumnet.topology import Network
from quantumnet.runtime import Clock
from quantumnet.config import SimulationConfig
from quantumnet.utils import MetricsCollector, Logger


# ── Experiment parameters (matching Table 3, Algorithm 1, and Figure 9) ───────
ROWS = 3
COLS = 4
ALICE_ID = 2
BOB_ID = 9
NUM_PAIRS = 3
NUM_REQUESTS = 10
QUBITS_PER_HOST = 10
REGEN_INTERVAL = 10
REGEN_AMOUNT = 5
PER_TIMESLOT = 0.98
SEED = 42


def run_simulation():
    tmp_dir = tempfile.gettempdir()
    log_path = os.path.join(tmp_dir, "nepr_tcc_final.log")
    csv_path = os.path.join(tmp_dir, "nepr_tcc_final_metrics.csv")

    logger = Logger.get_instance()
    logger.activate(level='WARNING', filename=log_path, console=False, file_log=False)

    random.seed(SEED)
    np.random.seed(SEED)

    config = SimulationConfig()
    config.defaults.qubits_per_host = QUBITS_PER_HOST
    config.defaults.qubit_regen_interval = REGEN_INTERVAL
    config.defaults.qubit_regen_amount = REGEN_AMOUNT
    config.decoherence.per_timeslot = PER_TIMESLOT

    clock = Clock()
    net = Network(clock=clock, config=config)

    results = []

    def make_callback(req_id):
        def on_complete(success, measurements):
            meas = list(measurements or [])
            results.append({
                'req': req_id + 1,
                'tick': clock.now,
                'success': bool(success),
                'measurements': meas,
                'avg_fidelity': float(np.mean(meas)) if meas else None,
            })
            next_id = req_id + 1
            if next_id < NUM_REQUESTS:
                net.application_layer.nepr_protocol(
                    ALICE_ID, BOB_ID, NUM_PAIRS,
                    on_complete=make_callback(next_id)
                )
            else:
                net.physical.stop_qubit_regen()
        return on_complete

    with MetricsCollector(clock, csv_path) as _:
        net.config.topology.name = 'Grid'
        net.config.topology.args = [ROWS, COLS]
        net.set_ready_topology()

        # Live exact host memory snapshot at every emitted event
        true_pop_events = {0: sum(len(h.memory) for h in net.hosts.values())}

        def snapshot_memory(clk, event_name, **data):
            true_pop_events[clk.now] = sum(len(h.memory) for h in net.hosts.values())

        clock.listen_all(snapshot_memory)

        net.application_layer.nepr_protocol(
            ALICE_ID, BOB_ID, NUM_PAIRS,
            on_complete=make_callback(0)
        )
        clock.run()

    df = pd.read_csv(csv_path)
    max_t = int(df['clock_tick'].max())

    # Exact population reconstructed from CSV (created - expired - consumed by heralding)
    qc = df[df['event_type'] == 'qubit_created']['clock_tick'].value_counts()
    qe = df[df['event_type'] == 'qubit_expired']['clock_tick'].value_counts()
    ec = df[df['event_type'].isin(['echp_success', 'echp_low_fidelity'])]['clock_tick'].value_counts()

    pop_true = []
    pop_csv_exact = []
    acc = 0
    last_true = true_pop_events[0]
    for t in range(max_t + 1):
        acc += int(qc.get(t, 0)) - int(qe.get(t, 0)) - 2 * int(ec.get(t, 0))
        if t in true_pop_events:
            last_true = true_pop_events[t]
        pop_csv_exact.append(acc)
        pop_true.append(last_true)

    max_diff = max(abs(a - b) for a, b in zip(pop_csv_exact, pop_true))
    assert max_diff == 0, f"Mismatch between CSV reconstruction and live memory: {max_diff}"

    return df, results, pop_true, max_t


def plot_figures(df, results, pop_true, max_t):
    plt.rcParams.update({
        'font.family': 'DejaVu Sans',
        'axes.edgecolor': '#333333',
        'axes.linewidth': 0.9,
    })

    nepr_complete_ticks = df.loc[df['event_type'] == 'nepr_complete', 'clock_tick'].tolist()
    nepr_failed_ticks = df.loc[df['event_type'] == 'nepr_failed', 'clock_tick'].tolist()
    regen_ticks = df.loc[df['event_type'] == 'qubits_regenerated', 'clock_tick'].tolist()

    # Aspect ratios matched to minipage widths (0.60 vs 0.37 -> ratio 1.6216)
    # Using same figure height (4.3 in) guarantees identical rendered font size & aligned panels!
    H = 4.3
    W_LEFT = 7.40
    W_RIGHT = W_LEFT * (0.37 / 0.60)  # 4.563 in

    # ── Figure 10(a): População de qubits ativos ao longo do tempo ────────────
    ticks = np.arange(max_t + 1)
    fig, ax = plt.subplots(figsize=(W_LEFT, H))

    ax.fill_between(ticks, pop_true, alpha=0.18, color='mediumblue')
    ax.plot(ticks, pop_true, color='mediumblue', linewidth=1.8, label='Qubits ativos')

    for i, rt in enumerate(regen_ticks):
        ax.axvline(
            rt, color='darkorange', linewidth=0.95, alpha=0.65,
            label='Regeneração (+60 qubits/ciclo)' if i == 0 else '_nolegend_'
        )

    for i, tc in enumerate(nepr_complete_ticks):
        ax.axvline(
            tc, color='seagreen', linestyle='--', linewidth=1.1, alpha=0.72,
            label=f'NEPR concluído ({len(nepr_complete_ticks)} req.)' if i == 0 else '_nolegend_'
        )

    for i, tf in enumerate(nepr_failed_ticks):
        ax.axvline(
            tf, color='crimson', linestyle=':', linewidth=1.5, alpha=0.85,
            label=f'NEPR falhou ({len(nepr_failed_ticks)} req.)' if i == 0 else '_nolegend_'
        )

    # Clean annotation for TTL expiration onset at t=114, well below the legend
    ax.annotate(
        'Início expiração TTL\n(t = 114 ciclos)',
        xy=(114, pop_true[114]),
        xytext=(144, 345),
        fontsize=10.5,
        color='#222222',
        ha='left',
        va='center',
        arrowprops=dict(arrowstyle='->', color='#444444', lw=1.1, connectionstyle='arc3,rad=0.12'),
        bbox=dict(boxstyle='round,pad=0.28', facecolor='white', edgecolor='#cccccc', alpha=0.95),
    )

    ax.set_xlabel('Ciclo do relógio (tick)', fontsize=13, labelpad=6)
    ax.set_ylabel('Qubits ativos na rede', fontsize=13, labelpad=6)
    ax.tick_params(axis='both', labelsize=11.5)
    ax.set_xlim(-3, max_t + 4)
    ax.set_ylim(-15, 655)
    ax.set_yticks([0, 100, 200, 300, 400, 500, 600])
    ax.legend(loc='upper right', fontsize=10.5, framealpha=0.95, edgecolor='#cccccc')
    ax.grid(True, alpha=0.28, linewidth=0.7)

    plt.tight_layout(pad=0.6)
    qbit_path = str(OUT_DIR / 'qbitxtempo.png')
    plt.savefig(qbit_path, dpi=300, bbox_inches='tight')
    plt.close(fig)

    # ── Figure 10(b): Fidelidade média medida por ordem de criação do par EPR ─
    df_nc = df[df['event_type'] == 'nepr_complete'].copy()

    def _parse_meas(details_str):
        d = json.loads(details_str)
        m = d.get('measurements', [])
        return ast.literal_eval(m) if isinstance(m, str) else m

    df_nc['meas'] = df_nc['details'].apply(_parse_meas)
    pair_rows = []
    for req_num, (_, row) in enumerate(df_nc.iterrows(), start=1):
        for idx, fid in enumerate(row['meas']):
            pair_rows.append({'req': req_num, 'idx': idx, 'fid': fid})
    df_pairs = pd.DataFrame(pair_rows)

    fig, ax = plt.subplots(figsize=(W_RIGHT, H))

    avg = df_pairs.groupby('idx')['fid'].mean()
    bar_colors = ['#6c9bc7', '#4a7eb0', '#2b5c8f']
    ax.bar(
        avg.index, avg.values,
        width=0.52, color=bar_colors, edgecolor='#1e3f66', linewidth=1.1,
        zorder=3, label=f'Média (n={len(df_nc)} req.)'
    )

    ax.axhline(
        0.80, color='#444444', linestyle='--', linewidth=1.3, zorder=4,
        label='Limiar EPR (0,80)'
    )

    for idx, fid in avg.items():
        ax.text(
            idx, fid + 0.025, f'{fid:.3f}'.replace('.', ','),
            ha='center', va='bottom', fontsize=11.5, fontweight='bold', color='#1a1a1a',
            zorder=5
        )

    ax.set_xticks([0, 1, 2])
    ax.set_xticklabels(['1º par\n(mais antigo)', '2º par', '3º par\n(mais novo)'], fontsize=11.5)
    ax.set_xlabel('Ordem de criação do par EPR', fontsize=13, labelpad=6)
    ax.set_ylabel('Fidelidade média medida', fontsize=13, labelpad=6)
    ax.set_yticks([0.0, 0.2, 0.4, 0.6, 0.8, 1.0])
    ax.set_yticklabels(['0,0', '0,2', '0,4', '0,6', '0,8', '1,0'], fontsize=11.5)
    ax.set_xlim(-0.55, 2.55)
    ax.set_ylim(0.0, 1.18)
    ax.legend(loc='upper left', fontsize=10.0, framealpha=0.95, edgecolor='#cccccc')
    ax.grid(True, axis='y', alpha=0.28, linewidth=0.7, zorder=0)

    plt.tight_layout(pad=0.6)
    fx_path = str(OUT_DIR / 'fxordem.png')
    plt.savefig(fx_path, dpi=300, bbox_inches='tight')
    plt.close(fig)

    return qbit_path, fx_path, avg.to_dict()


if __name__ == '__main__':
    df, results, pop_true, max_t = run_simulation()
    qbit_path, fx_path, avg_dict = plot_figures(df, results, pop_true, max_t)

    succ = [r for r in results if r['success']]
    fail = [r for r in results if not r['success']]
    ev = df['event_type'].value_counts().to_dict()
    exp_ticks = sorted(df.loc[df['event_type'] == 'qubit_expired', 'clock_tick'].unique().tolist())

    summary = {
        'params': {
            'grid': f'{ROWS}x{COLS}',
            'alice': ALICE_ID, 'bob': BOB_ID,
            'P': NUM_PAIRS, 'K': NUM_REQUESTS,
            'qubits_per_host': QUBITS_PER_HOST,
            'regen_interval': REGEN_INTERVAL,
            'regen_amount': REGEN_AMOUNT,
            'per_timeslot': PER_TIMESLOT,
            'seed': SEED,
        },
        'success_count': len(succ),
        'fail_count': len(fail),
        'nepr_complete_ticks': [r['tick'] for r in succ],
        'nepr_failed_ticks': [r['tick'] for r in fail],
        'regen_ticks': df.loc[df['event_type'] == 'qubits_regenerated', 'clock_tick'].tolist(),
        'qubit_expired_ticks': exp_ticks,
        'max_tick': max_t,
        'initial_pop': pop_true[0],
        'peak_pop': max(pop_true),
        'peak_tick': int(np.argmax(pop_true)),
        'final_pop': pop_true[-1],
        'avg_fidelity_by_pair': {str(k + 1): round(float(v), 6) for k, v in avg_dict.items()},
        'overall_mean_fidelity': round(float(np.mean([f for r in succ for f in r['measurements']])), 6),
        'min_pair_fidelity': round(float(min(f for r in succ for f in r['measurements'])), 6),
        'max_pair_fidelity': round(float(max(f for r in succ for f in r['measurements'])), 6),
        'event_counts': ev,
        'outputs': {'qbitxtempo': qbit_path, 'fxordem': fx_path},
    }
    print(json.dumps(summary, indent=2, ensure_ascii=False))
