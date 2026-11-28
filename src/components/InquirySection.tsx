import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Copy } from 'lucide-react';

interface InquirySectionProps {
  preselectedScope?: string | null;
}

const SCOPE_OPTIONS = [
  'Brand System',
  'Digital Architecture',
  'Spatial Scenography',
  'Publishing / Monograph',
  'Comprehensive 360°',
];

const HORIZON_OPTIONS = [
  'Q3 / Q4 2025',
  'Q1 2026',
  'Q2 2026 · Cultural Biennale',
  'Ongoing Advisory Retainer',
];

const INVESTMENT_OPTIONS = [
  '€50,000 — €100,000',
  '€100,000 — €250,000',
  '€250,000+ (Institutional / Comprehensive)',
];

export default function InquirySection({ preselectedScope }: InquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedScope, setSelectedScope] = useState('Comprehensive 360°');
  const [horizon, setHorizon] = useState(HORIZON_OPTIONS[0]);
  const [budget, setBudget] = useState(INVESTMENT_OPTIONS[1]);
  const [brief, setBrief] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedDossier, setSubmittedDossier] = useState<{
    referenceId: string;
    name: string;
    scope: string;
    horizon: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedScope && SCOPE_OPTIONS.includes(preselectedScope)) {
      setSelectedScope(preselectedScope);
    }
  }, [preselectedScope]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('inquiries@vertebrae-studio.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const refCode = `VS-2025-${Math.floor(100 + Math.random() * 899)}`;
    setSubmittedDossier({
      referenceId: refCode,
      name: name.trim(),
      scope: selectedScope,
      horizon,
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setBrief('');
    setSubmittedDossier(null);
  };

  return (
    <section
      id="inquiry"
      className="w-full px-5 md:px-16 py-16 md:py-20 bg-[#ffffff] border-t border-[#1a1c1a]/8 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Studio Bureau Coordinates */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b81307]">
              Commence Commission
            </span>
            <h2 className="font-serif text-[34px] md:text-[46px] text-[#1a1c1a] mt-2 leading-[1.1] font-normal">
              Initiate an inquiry or studio dialogue.
            </h2>
            <p className="text-[15px] text-[#5f5e5e] mt-4 leading-relaxed">
              We accept a maximum of four comprehensive commissions per calendar year to preserve rigorous partner-led attention on every detail.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="p-5 bg-[#f4f3f0] flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5f5e5e]">
                Direct Studio Dispatch
              </span>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <a
                  href="mailto:inquiries@vertebrae-studio.com"
                  className="text-lg font-medium text-[#1a1c1a] hover:text-[#b81307] transition-colors"
                >
                  inquiries@vertebrae-studio.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ffffff] text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-[#b81307]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <span className="text-[13px] text-[#5f5e5e] tabular-nums">
                +33 (0)1 42 68 55 00 · Central Bureau
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
              <div className="p-4 bg-[#f4f3f0]">
                <span className="text-[10px] uppercase tracking-[0.12em] text-[#b81307] font-semibold block mb-1.5">
                  Paris Bureau
                </span>
                <p className="text-[#1a1c1a]">14 Rue Charlot, 3e</p>
                <p className="text-[#5f5e5e]">75003 Paris, France</p>
                <p className="text-[#5f5e5e] mt-2 text-[10px] uppercase tracking-[0.08em] tabular-nums">
                  UTC+1 · Open 09:30 — 19:00
                </p>
              </div>
              <div className="p-4 bg-[#f4f3f0]">
                <span className="text-[10px] uppercase tracking-[0.12em] text-[#b81307] font-semibold block mb-1.5">
                  New York Bureau
                </span>
                <p className="text-[#1a1c1a]">174 Franklin St, Tribeca</p>
                <p className="text-[#5f5e5e]">New York, NY 10013</p>
                <p className="text-[#5f5e5e] mt-2 text-[10px] uppercase tracking-[0.08em] tabular-nums">
                  UTC-5 · Open 09:00 — 18:30
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Collaboration Form */}
        <div className="lg:col-span-7 bg-[#f4f3f0] p-7 lg:p-12">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="client-name"
                  className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]"
                >
                  Your Name / Title *
                </label>
                <input
                  id="client-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Élise Moreau, Director"
                  className="bg-[#ffffff] px-4 py-3 text-[15px] text-[#1a1c1a] placeholder:text-[#5f5e5e]/60 focus:outline-2 focus:outline-[#b81307]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="client-email"
                  className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]"
                >
                  Contact Email *
                </label>
                <input
                  id="client-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="director@institution.org"
                  className="bg-[#ffffff] px-4 py-3 text-[15px] text-[#1a1c1a] placeholder:text-[#5f5e5e]/60 focus:outline-2 focus:outline-[#b81307]"
                />
              </div>
            </div>

            {/* Scope Selection */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]">
                Intended Commission Scope
              </span>
              <div className="flex flex-wrap gap-2">
                {SCOPE_OPTIONS.map((scope) => {
                  const isActive = selectedScope === scope;
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => setSelectedScope(scope)}
                      aria-pressed={isActive}
                      className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#2f312f] text-[#f2f1ee]'
                          : 'bg-[#ffffff] text-[#1a1c1a] hover:bg-[#e9e8e5]'
                      }`}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Horizon & Investment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="timeline"
                  className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]"
                >
                  Target Launch Horizon
                </label>
                <select
                  id="timeline"
                  value={horizon}
                  onChange={(e) => setHorizon(e.target.value)}
                  className="bg-[#ffffff] px-4 py-3 text-[15px] text-[#1a1c1a] focus:outline-2 focus:outline-[#b81307]"
                >
                  {HORIZON_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="budget"
                  className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]"
                >
                  Investment Allocation
                </label>
                <select
                  id="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="bg-[#ffffff] px-4 py-3 text-[15px] text-[#1a1c1a] focus:outline-2 focus:outline-[#b81307]"
                >
                  {INVESTMENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Project Brief */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="project-brief"
                className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]"
              >
                Brief Description / Cultural Context
              </label>
              <textarea
                id="project-brief"
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Outline the core objective, physical or digital environment, and aesthetic tensions you wish to explore..."
                className="bg-[#ffffff] p-4 text-[15px] text-[#1a1c1a] placeholder:text-[#5f5e5e]/60 focus:outline-2 focus:outline-[#b81307] resize-none"
              />
            </div>

            {/* Submit Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e] tabular-nums">
                Response time within 48h
              </span>
              <button
                type="submit"
                className="px-8 py-3.5 bg-[#2f312f] text-[#f2f1ee] text-xs font-medium uppercase tracking-[0.1em] hover:bg-[#b81307] hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Transmit Dossier</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Confirmation Banner */}
            {submittedDossier && (
              <div
                role="status"
                aria-live="polite"
                className="p-5 bg-[#2f312f] text-[#f2f1ee] flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#ffb4a8] shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-[0.1em]">
                      Inquiry Received by Bureau Dispatch
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#ffb4a8] tabular-nums">
                    {submittedDossier.referenceId}
                  </span>
                </div>
                <p className="text-[13px] text-[#e9e8e5] leading-relaxed">
                  Thank you, {submittedDossier.name}. Your dossier for{' '}
                  <span className="text-white font-medium">{submittedDossier.scope}</span> ({submittedDossier.horizon}) has been logged for partner review within two business cycles.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="self-start text-[11px] uppercase tracking-[0.1em] text-[#ffb4a8] hover:text-white underline underline-offset-4 mt-1 cursor-pointer"
                >
                  Prepare Another Inquiry
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
