'use client';

type HyperledgerNetworkProps = {
  totalBlocks: number;
  lastHash: string;
  healthy: boolean;
};

const peers = [
  { name: "Org1 Peer", role: "Anchor", status: "Operational" },
  { name: "Org2 Peer", role: "Committing", status: "Operational" },
  { name: "Org3 Peer", role: "Endorser", status: "Operational" },
];

export const HyperledgerNetwork = ({
  totalBlocks,
  lastHash,
  healthy,
}: HyperledgerNetworkProps) => {
  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-cyan-200 bg-gradient-to-br from-white via-cyan-50/60 to-sky-50/40 p-6 shadow-inner dark:border-cyan-900/60 dark:from-slate-900/80 dark:via-slate-900/30 dark:to-slate-900/10">
      <header className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-cyan-200">
          Hyperledger Fabric Snapshot
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Simulated health metrics for the permissioned consortium network securing patient
          records.
        </p>
      </header>

      <div className="grid gap-4 rounded-2xl border border-white/60 bg-white/60 p-4 shadow-sm dark:border-white/5 dark:bg-slate-900/60">
        <dl className="grid grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-200">
          <div className="rounded-xl bg-white/60 p-3 text-center shadow-inner dark:bg-slate-900/70">
            <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Blocks
            </dt>
            <dd className="text-2xl font-semibold">{totalBlocks}</dd>
          </div>
          <div className="rounded-xl bg-white/60 p-3 text-center shadow-inner dark:bg-slate-900/70">
            <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Network Status
            </dt>
            <dd className="text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
              {healthy ? "Healthy" : "At Risk"}
            </dd>
          </div>
        </dl>

        <div className="rounded-xl bg-gradient-to-br from-cyan-50/80 to-sky-100/60 p-3 text-[11px] font-mono text-slate-600 shadow-inner dark:from-slate-900/70 dark:to-slate-900/60 dark:text-slate-400">
          <p className="font-semibold text-slate-500 dark:text-slate-300">Latest Digest</p>
          <p className="break-all">{lastHash}</p>
        </div>
      </div>

      <div className="grid gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Consortium Peers
        </p>
        <ul className="grid gap-2 text-sm text-slate-700 dark:text-slate-200">
          {peers.map((peer) => (
            <li
              key={peer.name}
              className="flex items-center justify-between rounded-xl border border-cyan-100 bg-white/50 px-3 py-2 shadow-sm dark:border-cyan-900/60 dark:bg-slate-900/60"
            >
              <div>
                <p className="font-medium">{peer.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{peer.role}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                {peer.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
