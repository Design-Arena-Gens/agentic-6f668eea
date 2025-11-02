'use client';

import { useEffect, useMemo, useState } from "react";
import { BlockCard } from "@/components/BlockCard";
import { HyperledgerNetwork } from "@/components/HyperledgerNetwork";
import {
  type Block,
  type PatientRecord,
  createBlock,
  createGenesisBlock,
  loadChain,
  validateBlockchain,
} from "@/lib/blockchain";

type FormState = {
  patientId: string;
  fullName: string;
  dateOfBirth: string;
  bloodType: string;
  primaryPhysician: string;
  allergies: string;
  medications: string;
  diagnosis: string;
  notes: string;
};

const STORAGE_KEY = "patient-blockchain-ledger";

const emptyForm: FormState = {
  patientId: "",
  fullName: "",
  dateOfBirth: "",
  bloodType: "",
  primaryPhysician: "",
  allergies: "",
  medications: "",
  diagnosis: "",
  notes: "",
};

export default function Home() {
  const [chain, setChain] = useState<Block[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [isMining, setIsMining] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const loaded = loadChain(stored);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChain(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(chain));
  }, [chain, hydrated]);

  const chainHealthy = useMemo(() => validateBlockchain(chain), [chain]);

  const handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> = (
    event,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setFormError(null);
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    if (isMining) {
      return;
    }

    if (!form.patientId.trim() || !form.fullName.trim()) {
      setFormError("Patient ID and full name are required.");
      return;
    }

    setFormError(null);
    setIsMining(true);

    await new Promise((resolve) => setTimeout(resolve, 30));

    setChain((prev) => {
      const safeChain = prev.length > 0 ? prev : [createGenesisBlock()];
      const previousBlock = safeChain[safeChain.length - 1];
      const payload: PatientRecord = {
        ...form,
        createdAt: new Date().toISOString(),
      };
      const mined = createBlock(payload, previousBlock);

      return [...safeChain, mined];
    });

    setIsMining(false);
    resetForm();
  };

  const handleResetLedger = () => {
    setChain([createGenesisBlock()]);
  };

  const latestHash = chain.length > 0 ? chain[chain.length - 1]?.hash ?? "N/A" : "N/A";

  return (
    <div className="flex min-h-screen justify-center px-3 py-8 sm:px-6 lg:px-8">
      <main className="flex w-full max-w-5xl flex-col gap-8 pb-16">
        <header className="flex flex-col gap-3 rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-500 dark:text-sky-300">
              Hyperledger Care Fabric
            </p>
            <h1 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl">
              Patient-Centric Blockchain Ledger
            </h1>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Register patient encounters into a permissioned blockchain ledger. Each block
            is mined with a lightweight proof-of-authority signature and recorded across the
            simulated Hyperledger consortium.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-semibold ${
                chainHealthy
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                  : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-current" />
              Ledger {chainHealthy ? "valid" : "needs attention"}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-200">
              Total Blocks: {chain.length}
            </span>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_minmax(260px,0.9fr)]">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white/90 p-6 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
                Register Patient Encounter
              </h2>
              <button
                type="button"
                onClick={handleResetLedger}
                className="text-xs font-semibold uppercase tracking-wide text-sky-500 hover:text-sky-700 dark:text-sky-300 dark:hover:text-sky-200"
              >
                Reset ledger
              </button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-300">
              Capture critical clinical data, medications, and physician notes. Saving will
              mint a new block connected to the immutable patient ledger.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor="patientId" className="text-xs font-semibold uppercase text-slate-500">
                  Patient ID
                </label>
                <input
                  id="patientId"
                  name="patientId"
                  value={form.patientId}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                  placeholder="E.g. MRN-4812"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="fullName" className="text-xs font-semibold uppercase text-slate-500">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                  placeholder="Ada Lovelace"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="dateOfBirth" className="text-xs font-semibold uppercase text-slate-500">
                  Date of Birth
                </label>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  value={form.dateOfBirth}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="bloodType" className="text-xs font-semibold uppercase text-slate-500">
                  Blood Type
                </label>
                <input
                  id="bloodType"
                  name="bloodType"
                  value={form.bloodType}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                  placeholder="O+"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="primaryPhysician"
                  className="text-xs font-semibold uppercase text-slate-500"
                >
                  Primary Physician
                </label>
                <input
                  id="primaryPhysician"
                  name="primaryPhysician"
                  value={form.primaryPhysician}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                  placeholder="Dr. Gabriel S."
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="medications" className="text-xs font-semibold uppercase text-slate-500">
                  Medications
                </label>
                <input
                  id="medications"
                  name="medications"
                  value={form.medications}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                  placeholder="Metformin, Aspirin"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="allergies" className="text-xs font-semibold uppercase text-slate-500">
                  Allergies
                </label>
                <input
                  id="allergies"
                  name="allergies"
                  value={form.allergies}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                  placeholder="Penicillin"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="diagnosis" className="text-xs font-semibold uppercase text-slate-500">
                  Diagnosis
                </label>
                <input
                  id="diagnosis"
                  name="diagnosis"
                  value={form.diagnosis}
                  onChange={handleChange}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                  placeholder="Type II Diabetes"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="notes" className="text-xs font-semibold uppercase text-slate-500">
                Clinical Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={4}
                className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 shadow-inner focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
                placeholder="Summarize the clinical encounter, interventions, and follow-up plan."
              />
            </div>

            {formError && (
              <p className="rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isMining}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-sky-600 hover:to-cyan-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-60 dark:from-sky-600 dark:to-cyan-600 dark:hover:from-sky-500 dark:hover:to-cyan-500"
            >
              {isMining ? "Minting block…" : "Commit to ledger"}
            </button>
          </form>

          <HyperledgerNetwork
            totalBlocks={chain.length}
            lastHash={latestHash}
            healthy={chainHealthy}
          />
        </section>

        <section className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white/90 p-6 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Ledger View</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Every block is linked cryptographically to the previous entry, forming an
                immutable chain of patient events.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-200">
              Consensus: Proof-of-Authority
            </span>
          </div>

          <div className="relative">
            <div className="absolute left-[20px] top-0 hidden h-full border-l border-dashed border-slate-200 dark:border-slate-700 sm:block" />
            <div className="grid gap-4 sm:pl-10">
              {chain.map((block) => (
                <div key={block.hash} className="relative">
                  <span className="absolute left-1 top-5 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-sky-500 bg-white dark:border-sky-400 dark:bg-slate-900 sm:block" />
                  <BlockCard block={block} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
