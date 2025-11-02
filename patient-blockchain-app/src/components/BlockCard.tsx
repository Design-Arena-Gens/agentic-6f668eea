'use client';

import type { Block } from "@/lib/blockchain";

type BlockCardProps = {
  block: Block;
};

export const BlockCard = ({ block }: BlockCardProps) => {
  const { index, hash, previousHash, timestamp, data } = block;

  return (
    <article className="relative flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur ring-1 ring-inset ring-white/70 dark:border-slate-700 dark:bg-slate-900/60 dark:ring-slate-900/30">
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
        <span>Block #{index}</span>
        <time dateTime={timestamp}>{new Date(timestamp).toLocaleString()}</time>
      </div>

      <div className="grid gap-2 text-sm text-slate-600 dark:text-slate-200">
        <div>
          <p className="font-semibold text-slate-800 dark:text-white">{data.fullName}</p>
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Patient ID {data.patientId} • {data.bloodType || "Blood Type N/A"}
          </p>
        </div>

        <dl className="grid gap-1 text-xs sm:text-sm">
          <div className="grid grid-cols-[110px_1fr] gap-x-2">
            <dt className="font-medium text-slate-500 dark:text-slate-400">DOB</dt>
            <dd>{data.dateOfBirth ? new Date(data.dateOfBirth).toLocaleDateString() : "N/A"}</dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-x-2">
            <dt className="font-medium text-slate-500 dark:text-slate-400">Physician</dt>
            <dd>{data.primaryPhysician || "Unknown"}</dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-x-2">
            <dt className="font-medium text-slate-500 dark:text-slate-400">Diagnosis</dt>
            <dd>{data.diagnosis || "N/A"}</dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-x-2">
            <dt className="font-medium text-slate-500 dark:text-slate-400">Medications</dt>
            <dd>{data.medications || "N/A"}</dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-x-2">
            <dt className="font-medium text-slate-500 dark:text-slate-400">Allergies</dt>
            <dd>{data.allergies || "None reported"}</dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-x-2">
            <dt className="font-medium text-slate-500 dark:text-slate-400">Notes</dt>
            <dd className="whitespace-pre-line">{data.notes || "N/A"}</dd>
          </div>
        </dl>
      </div>

      <div className="grid gap-1 rounded-xl bg-slate-50 p-3 text-[11px] font-mono text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
        <div className="truncate">
          <span className="font-semibold text-slate-500 dark:text-slate-300">Hash:</span>{" "}
          {hash}
        </div>
        <div className="truncate">
          <span className="font-semibold text-slate-500 dark:text-slate-300">Prev:</span>{" "}
          {previousHash}
        </div>
      </div>
    </article>
  );
};
