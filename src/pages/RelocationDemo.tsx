import React, { useState } from 'react';

const files = {
  report: 'Persona-Credit-Partner-Sample-Report.pdf',
  bank: 'Persona-Credit-Trial-Bank-Statement.pdf',
  employment: 'Persona-Credit-Trial-Employment-Record.pdf',
} as const;

// Frozen output of runIncomeEngine in api/extract-document.ts (two-month fixture,
// captured at production commit 75b93b1). No browser requests or real records.
const exampleRows = [
  {
    "date": "2026-10-05",
    "description": "Monthly payroll",
    "counterparty": "Example Studio Ltd",
    "amount": 3000,
    "status": "Counted",
    "note": "Monthly payroll"
  },
  {
    "date": "2026-10-16",
    "description": "Transfer between own accounts",
    "counterparty": "Own account",
    "amount": 1600,
    "status": "Excluded",
    "note": "Transfer between the same person’s accounts"
  },
  {
    "date": "2026-10-31",
    "description": "Interest paid",
    "counterparty": "Example Bank",
    "amount": 20,
    "status": "Excluded",
    "note": "Bank interest, not pay"
  },
  {
    "date": "2026-11-05",
    "description": "Monthly payroll",
    "counterparty": "Example Studio Ltd",
    "amount": 3000,
    "status": "Counted",
    "note": "Monthly payroll"
  },
  {
    "date": "2026-11-18",
    "description": "Monthly payroll payment reversal",
    "counterparty": "Example Studio Ltd",
    "amount": 350,
    "status": "Needs review",
    "note": "Payroll and reversal signals conflict; check the source"
  }
];
const fixtureMonthlyIncome = 3000;
const fixtureTotalInflow = 7970;
const demoAmount = new Intl.NumberFormat('en-CA', { maximumFractionDigits: 0 });

export default function RelocationDemo({ onTry }: { onTry: () => void }) {
  const [notice, setNotice] = useState('');
  const download = async (kind: keyof typeof files) => {
    setNotice('');
    try {
      const { samplePdfs } = await import('./relocationSamplePdfs');
      const bytes = Uint8Array.from(atob(samplePdfs[kind]), c => c.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: files[kind] });
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setNotice('Download started: ' + files[kind]);
    } catch {
      setNotice('The file could not load. Please try again or email support@persona.credit.');
    }
  };
  return (
    <div className="min-h-screen bg-brand-bg px-5 py-6 text-brand-dark">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between border-b border-brand-border pb-5">
          <a href="/" className="font-semibold tracking-tight">Persona Credit</a>
          <a href="mailto:support@persona.credit?subject=Relocation%20pilot" className="text-sm underline underline-offset-4">Ask about the first report</a>
        </header>
        <main className="py-12 md:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">For U.S. relocation teams</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-6xl">Help newcomers explain the finances they bring with them.</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-gray">Persona Credit turns overseas bank statements and pay records into one readable report. Clients review it and decide whether to share it. Start with a fictional case, without uploading any documents.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#income-example" className="rounded-xl border border-brand-border bg-white px-5 py-3 font-semibold">See how deposits are classified</a>
            <button type="button" onClick={() => download('report')} className="rounded-xl bg-brand-dark px-5 py-3 font-semibold text-white">Download sample report (PDF)</button>
            <button type="button" onClick={onTry} className="rounded-xl border border-brand-border bg-white px-5 py-3 font-semibold">Create your first report free</button>
          </div>
          <p role="status" className="mt-3 min-h-5 text-sm">{notice}</p>
          <section id="income-example" aria-labelledby="income-example-heading" className="mt-6 scroll-mt-6 rounded-2xl border border-brand-border bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">Interactive example · Fictional data</p>
            <h2 id="income-example-heading" className="mt-2 text-2xl font-semibold">Not every deposit is income</h2>
            <p className="mt-3 max-w-2xl text-brand-gray">A newcomer’s two-month statement shows CAD {demoAmount.format(fixtureTotalInflow)} in deposits. How much was regular monthly pay?</p>
            <details className="mt-4 rounded-xl border border-brand-border p-4">
              <summary className="cursor-pointer font-semibold">Reveal the income breakdown</summary>
              <p className="mt-4 text-lg font-semibold">CAD {demoAmount.format(fixtureMonthlyIncome)} per month counted as payroll</p>
              <ul className="mt-3 divide-y divide-brand-border text-sm">
                {exampleRows.map(row => (
                  <li key={row.date} className="grid gap-1 py-3 sm:grid-cols-[1fr_auto]">
                    <span><strong>{row.status}:</strong> {row.note}<span className="block text-brand-gray">{row.date} · {row.counterparty} · {row.description}</span></span>
                    <span className="font-semibold">CAD {demoAmount.format(row.amount)}</span>
                  </li>
                ))}
              </ul>
            </details>
            <p className="mt-3 max-w-2xl text-sm text-brand-gray">Recorded output from Persona Credit’s income classification on five pre-entered fictional rows. It does not test document extraction, identity, or the full report. No account or upload needed.</p>
          </section>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <section className="rounded-2xl border border-brand-border bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">01 · Read</p>
              <h2 className="mt-2 text-2xl font-semibold">See the evidence behind the summary</h2>
              <p className="mt-3 text-brand-gray">The three-page sample explains how recurring pay was separated from interest and transfers, and what the records do not support. It is illustrative, not an export from a live trial.</p>
            </section>
            <section className="rounded-2xl border border-brand-border bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">02 · Compare</p>
              <h2 className="mt-2 text-2xl font-semibold">See what the source documents look like</h2>
              <p className="mt-3 text-brand-gray">These two fictional documents show the kinds of records a client might bring. They are not a complete upload kit and did not produce the sample report above. Please do not upload them to the live report builder.</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li><button type="button" onClick={() => download('bank')} className="underline underline-offset-4">Fictional bank statement (PDF)</button></li>
                <li><button type="button" onClick={() => download('employment')} className="underline underline-offset-4">Fictional employment record (PDF)</button></li>
              </ul>
            </section>
          </div>
          <section className="mt-7 rounded-2xl border border-brand-border bg-white p-6">
            <h2 className="text-2xl font-semibold">See a full report before paying for a pilot</h2>
            <p className="mt-3 max-w-2xl text-brand-gray">Your first report in the live builder is free, no card required. It requires an account, an identity document, and bank statements from the country of origin. The fictional examples above do not require any uploads. If your team wants to discuss a trial without using client records, email us without attachments. We’ll discuss a paid pilot only after you’ve seen a full report and want to go further.</p>
            <a className="mt-4 inline-block font-semibold underline underline-offset-4" href="mailto:support@persona.credit?subject=Relocation%20pilot">Email Persona Credit about the free first report</a>
          </section>
          <p className="mt-7 max-w-2xl text-sm text-brand-gray">Not a U.S. credit report, tenant screening tool, or approval decision. Recipients decide which documents they accept. Please do not send real financial records to request a pilot.</p>
        </main>
      </div>
    </div>
  );
}
