import { useState } from 'react';
import { Award, X } from 'lucide-react';
import { HONORS_LIST, PATRONS, PatronEntry } from '../data/studioData';

export default function PatronsRecognitionSection() {
  const [selectedPatron, setSelectedPatron] = useState<PatronEntry | null>(null);
  const [showHonorsLedger, setShowHonorsLedger] = useState(false);

  const renderWordmarkClass = (style: PatronEntry['wordmarkStyle']) => {
    switch (style) {
      case 'serif':
        return 'font-serif text-2xl tracking-tight';
      case 'serif-italic':
        return 'font-serif text-2xl italic';
      case 'sans-wide':
        return 'font-sans text-[17px] tracking-[0.2em] font-semibold';
      case 'sans-bold-lower':
        return 'font-sans text-2xl font-bold tracking-tighter lowercase';
      case 'sans-light-wide':
        return 'font-sans text-[17px] tracking-[0.3em] font-light';
      case 'serif-lower':
        return 'font-serif text-2xl lowercase tracking-wider';
      case 'serif-tight':
        return 'font-serif text-2xl tracking-tight';
    }
  };

  return (
    <section
      id="recognition"
      className="w-full px-5 md:px-16 py-16 md:py-20 bg-[#faf9f6] scroll-mt-20"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b81307]">
              Alliances
            </span>
            <h2 className="font-serif text-[30px] md:text-[34px] text-[#1a1c1a] mt-1 font-normal">
              Select Cultural &amp; Commercial Patrons
            </h2>
          </div>
          <p className="text-[11px] uppercase text-[#5f5e5e] tracking-[0.14em] tabular-nums">
            Commissioned Portfolio 2017 — Present
          </p>
        </div>

        {/* Client Wordmark Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#e3e2df] border border-[#e3e2df]">
          {PATRONS.map((patron) => {
            const isSelected = selectedPatron?.id === patron.id;
            return (
              <button
                key={patron.id}
                type="button"
                onClick={() => setSelectedPatron(isSelected ? null : patron)}
                aria-expanded={isSelected}
                className={`p-6 md:p-8 flex flex-col justify-center items-center h-32 text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b81307] focus-visible:outline-offset-[-2px] ${
                  isSelected
                    ? 'bg-[#2f312f] text-[#f2f1ee]'
                    : 'bg-[#ffffff] text-[#1a1c1a] hover:bg-[#f4f3f0]'
                }`}
              >
                <span className={renderWordmarkClass(patron.wordmarkStyle)}>
                  {patron.wordmark}
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.14em] mt-1.5 ${
                    isSelected ? 'text-[#ffb4a8]' : 'text-[#5f5e5e]'
                  }`}
                >
                  {patron.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Patron Dossier Detail */}
        {selectedPatron && (
          <div className="bg-[#f4f3f0] p-6 md:p-8 border border-[#1a1c1a]/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.12em]">
                <span className="text-[#b81307]">{selectedPatron.wordmark}</span>
                <span aria-hidden="true" className="text-[#5f5e5e]/40">
                  ·
                </span>
                <span className="text-[#5f5e5e]">{selectedPatron.location}</span>
                <span aria-hidden="true" className="text-[#5f5e5e]/40">
                  ·
                </span>
                <span className="text-[#5f5e5e] tabular-nums">{selectedPatron.year}</span>
              </div>
              <h3 className="font-serif text-xl text-[#1a1c1a]">
                {selectedPatron.commissionTitle}
              </h3>
              <p className="text-sm text-[#5f5e5e] leading-relaxed">
                {selectedPatron.briefNote}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-[11px] uppercase tracking-[0.08em] text-[#5c403b]">
                {selectedPatron.discipline}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPatron(null)}
                aria-label="Close patron details"
                className="w-9 h-9 bg-[#ffffff] flex items-center justify-center text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Honors & Recognition Bar */}
        <div className="bg-[#efeeeb] p-5 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setShowHonorsLedger((prev) => !prev)}
              aria-expanded={showHonorsLedger}
              className="text-[11px] uppercase tracking-[0.12em] text-[#1a1c1a] font-semibold inline-flex items-center gap-2 hover:text-[#b81307] transition-colors cursor-pointer self-start"
            >
              <Award className="w-4 h-4 text-[#b81307]" />
              <span>Honors &amp; Recognition</span>
              <span className="text-[#5f5e5e] font-normal ml-1">
                ({showHonorsLedger ? 'Hide Index' : 'Inspect Citations'})
              </span>
            </button>

            <div className="flex items-center gap-3 flex-wrap text-[11px] uppercase tracking-[0.06em] text-[#5f5e5e]">
              {HONORS_LIST.map((honor, idx) => (
                <span key={honor.award} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span className="text-[#1a1c1a] font-medium">{honor.award}</span>
                </span>
              ))}
            </div>
          </div>

          {showHonorsLedger && (
            <div className="pt-4 border-t border-[#1a1c1a]/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {HONORS_LIST.map((honor) => (
                <div key={honor.award} className="bg-[#faf9f6] p-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.1em]">
                    <span className="text-[#b81307] font-semibold">{honor.body}</span>
                    <span className="text-[#5f5e5e] tabular-nums">{honor.year}</span>
                  </div>
                  <div className="font-serif text-base text-[#1a1c1a]">{honor.award}</div>
                  <div className="text-xs text-[#5f5e5e]">{honor.work}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
