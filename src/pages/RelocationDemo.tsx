import React, { useState } from 'react';

const files = {
  report: 'Persona-Credit-Partner-Sample-Report.pdf',
  bank: 'Persona-Credit-Trial-Bank-Statement.pdf',
  employment: 'Persona-Credit-Trial-Employment-Record.pdf',
} as const;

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
          <a href="mailto:support@persona.credit?subject=Relocation%20pilot" className="text-sm underline underline-offset-4">Discuss a pilot</a>
        </header>
        <main className="py-12 md:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">For U.S. relocation teams</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight md:text-6xl">Help newcomers explain the finances they bring with them.</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-gray">Persona Credit turns overseas bank statements and pay records into one readable report. Clients review it and decide whether to share it. Start with a fictional case, without uploading any documents.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={() => download('report')} className="rounded-xl bg-brand-dark px-5 py-3 font-semibold text-white">Download sample report (PDF)</button>
            <button type="button" onClick={onTry} className="rounded-xl border border-brand-border bg-white px-5 py-3 font-semibold">Open the live report builder</button>
          </div>
          <p role="status" className="mt-3 min-h-5 text-sm">{notice}</p>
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
            <h2 className="text-2xl font-semibold">Evaluate the workflow before you roll it out</h2>
            <p className="mt-3 max-w-2xl text-brand-gray">The live builder is separate from this demo. It requires an account, identity documentation, and bank statements from the country of origin. If your team wants to evaluate the workflow without using client records, email us to discuss options. We’ll agree on scope and pricing before any paid work.</p>
            <a className="mt-4 inline-block font-semibold underline underline-offset-4" href="mailto:support@persona.credit?subject=Relocation%20pilot">Email Persona Credit about a pilot</a>
          </section>
          <p className="mt-7 max-w-2xl text-sm text-brand-gray">Not a U.S. credit report, tenant screening tool, or approval decision. Recipients decide which documents they accept. Please do not send real financial records to request a pilot.</p>
        </main>
      </div>
    </div>
  );
}
