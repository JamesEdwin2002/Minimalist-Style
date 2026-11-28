import { useState } from 'react';
import { PRACTICE_PILLARS, STUDIO_DIRECTOR } from '../data/studioData';

export default function EthosSection() {
  const [highlightedRatio, setHighlightedRatio] = useState<'identity' | 'digital' | 'spatial' | null>(null);
  const [expandedPillar, setExpandedPillar] = useState<string>('01');
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="studio-ethos"
      className="w-full px-5 md:px-16 py-16 md:py-20 bg-[#f4f3f0] scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Sticky Ethos Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b81307]">
              The Discipline
            </span>
            <span className="w-8 h-px bg-[#b81307]/40" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-[32px] md:text-[42px] text-[#1a1c1a] leading-[1.12] font-normal">
            We reject the ephemeral noise of transient trends in pursuit of timeless structural clarity.
          </h2>

          <p className="text-[17px] text-[#5f5e5e] leading-[1.65]">
            Our studio operates as a laboratory: we do not believe in the distinction between graphic form, software craft, and spatial volume. Everything communicates through proportion, matter, and rhythmic restraint.
          </p>

          {/* Interactive Studio Practice Ratio */}
          <div className="p-5 bg-[#ffffff] mt-2">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]">
                Studio Practice Ratio
              </span>
              <span className="text-[11px] uppercase tracking-[0.08em] text-[#1a1c1a] font-semibold tabular-nums">
                100% Bespoke
              </span>
            </div>

            <div className="w-full h-2 bg-[#efeeeb] flex overflow-hidden">
              <button
                type="button"
                aria-label="Highlight Identity practice pillar (45%)"
                onClick={() => {
                  setHighlightedRatio(highlightedRatio === 'identity' ? null : 'identity');
                  setExpandedPillar('01');
                }}
                className="h-full bg-[#1a1c1a] hover:opacity-85 transition-opacity cursor-pointer"
                style={{ width: '45%' }}
              />
              <button
                type="button"
                aria-label="Highlight Digital practice pillar (30%)"
                onClick={() => {
                  setHighlightedRatio(highlightedRatio === 'digital' ? null : 'digital');
                  setExpandedPillar('02');
                }}
                className="h-full bg-[#b81307] hover:opacity-85 transition-opacity cursor-pointer"
                style={{ width: '30%' }}
              />
              <button
                type="button"
                aria-label="Highlight Spatial practice pillar (25%)"
                onClick={() => {
                  setHighlightedRatio(highlightedRatio === 'spatial' ? null : 'spatial');
                  setExpandedPillar('03');
                }}
                className="h-full bg-[#5f5e5e] hover:opacity-85 transition-opacity cursor-pointer"
                style={{ width: '25%' }}
              />
            </div>

            <div className="flex items-center justify-between mt-3 text-[11px] text-[#5f5e5e] tabular-nums">
              <button
                type="button"
                onClick={() => {
                  setHighlightedRatio(highlightedRatio === 'identity' ? null : 'identity');
                  setExpandedPillar('01');
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#1a1c1a] cursor-pointer"
              >
                <span className="w-2 h-2 bg-[#1a1c1a] inline-block" aria-hidden="true" />
                Identity (45%)
              </button>
              <button
                type="button"
                onClick={() => {
                  setHighlightedRatio(highlightedRatio === 'digital' ? null : 'digital');
                  setExpandedPillar('02');
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#1a1c1a] cursor-pointer"
              >
                <span className="w-2 h-2 bg-[#b81307] inline-block" aria-hidden="true" />
                Digital (30%)
              </button>
              <button
                type="button"
                onClick={() => {
                  setHighlightedRatio(highlightedRatio === 'spatial' ? null : 'spatial');
                  setExpandedPillar('03');
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#1a1c1a] cursor-pointer"
              >
                <span className="w-2 h-2 bg-[#5f5e5e] inline-block" aria-hidden="true" />
                Spatial (25%)
              </button>
            </div>
          </div>

          {/* Founding Partner Portrait Card */}
          <div className="p-5 bg-[#ffffff] flex items-center gap-4">
            <div className="w-16 h-16 shrink-0 bg-[#e3e2df] overflow-hidden">
              {!portraitError ? (
                <img
                  src={STUDIO_DIRECTOR.portrait}
                  alt={STUDIO_DIRECTOR.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover grayscale contrast-110"
                />
              ) : (
                <div className="w-full h-full bg-[#2f312f] flex items-center justify-center text-[#f2f1ee] font-serif text-lg">
                  LV
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#b81307]">
                {STUDIO_DIRECTOR.role}
              </div>
              <div className="font-serif text-lg text-[#1a1c1a] mt-0.5">
                {STUDIO_DIRECTOR.name}
              </div>
              <div className="text-xs text-[#5f5e5e] mt-0.5">
                {STUDIO_DIRECTOR.location} · {STUDIO_DIRECTOR.tenure}
              </div>
            </div>
          </div>
        </div>

        {/* Modular Capabilities Breakdown */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {PRACTICE_PILLARS.map((pillar) => {
            const isExpanded = expandedPillar === pillar.index;
            const isHighlighted = highlightedRatio === pillar.ratioKey;

            return (
              <div
                key={pillar.index}
                onClick={() => setExpandedPillar(isExpanded ? '' : pillar.index)}
                className={`p-7 bg-[#ffffff] flex flex-col gap-3 transition-transform duration-200 cursor-pointer border ${
                  isHighlighted
                    ? 'border-[#b81307] translate-x-1'
                    : 'border-transparent hover:translate-x-1'
                }`}
              >
                <div className="flex items-center justify-between pb-1">
                  <span className="font-serif text-2xl text-[#b81307] tabular-nums">
                    {pillar.index}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5f5e5e]">
                    {pillar.category}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#1a1c1a] font-normal">
                  {pillar.title}
                </h3>

                <p className="text-[15px] text-[#5f5e5e] leading-relaxed">
                  {pillar.description}
                </p>

                {isExpanded && (
                  <p className="text-xs text-[#1a1c1a] bg-[#f4f3f0] px-3.5 py-2.5 mt-1">
                    {pillar.selectedOutcome}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 text-[11px] uppercase tracking-[0.08em] text-[#5c403b]">
                  {pillar.capabilities.map((cap, idx) => (
                    <span key={cap} className="inline-flex items-center gap-3">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#5f5e5e]/40">
                          ·
                        </span>
                      )}
                      <span>{cap}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
