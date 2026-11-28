import { ArrowDown, Volume2, Pause } from 'lucide-react';

interface HeroSectionProps {
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  onScrollToReel: () => void;
}

export default function HeroSection({
  isAudioPlaying,
  onToggleAudio,
  onScrollToReel,
}: HeroSectionProps) {
  return (
    <>
      {/* Studio Dispatch & Interactive Acoustic Feed */}
      <section className="w-full px-5 md:px-16 pt-8 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-[#1a1c1a]/8">
          <div className="flex items-center gap-3 flex-wrap text-[11px] font-medium uppercase tracking-[0.12em]">
            <span className="text-[#b81307] font-semibold">Paris / New York Bureau Dispatch</span>
            <span aria-hidden="true" className="text-[#5d5c57]">
              —
            </span>
            <span className="text-[#5f5e5e] tabular-nums">Index Vol. IX · Folio Edition 2025</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#5d5c57]">
              ·
            </span>
            <span className="hidden sm:inline text-[#5c403b]">Available for Q3/Q4 Commissions</span>
          </div>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={isAudioPlaying}
            className={`inline-flex items-center gap-2.5 px-4 py-2 self-start lg:self-auto text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b81307] focus-visible:outline-offset-2 ${
              isAudioPlaying
                ? 'bg-[#2f312f] text-[#f2f1ee]'
                : 'bg-[#efeeeb] text-[#1a1c1a] hover:bg-[#e3e2df]'
            }`}
          >
            {isAudioPlaying ? (
              <Pause className="w-3.5 h-3.5 text-[#ffb4a8] shrink-0" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#b81307] shrink-0" />
            )}
            <span className="whitespace-nowrap">
              <span className={isAudioPlaying ? 'text-[#c8c6c5]' : 'text-[#5f5e5e]'}>Acoustic Feed:</span>{' '}
              Brian Eno — Music for Airports {isAudioPlaying ? '(Playing)' : '(Ambient 1)'}
            </span>
          </button>
        </div>
      </section>

      {/* Editorial Hero Section */}
      <section className="w-full px-5 md:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Big Statement Headline */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-8">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5f5e5e] flex items-center gap-3">
              <span className="tabular-nums">00 · Prologue</span>
              <span className="w-10 h-px bg-[#1a1c1a]/20" aria-hidden="true" />
              <span className="tabular-nums">Est. 2017</span>
            </div>

            <h1 className="font-serif text-[40px] sm:text-[54px] lg:text-[68px] xl:text-[72px] tracking-[-0.02em] text-[#1a1c1a] leading-[1.04] font-normal">
              Shaping cultural narratives through{' '}
              <span className="italic font-normal text-[#1a1c1a]">spatial</span>,{' '}
              <span className="text-[#b81307] font-normal">digital</span>, and tactile brand systems.
            </h1>
          </div>

          {/* Studio Summary & Metric Strip */}
          <div className="lg:col-span-4 lg:pl-4 flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5f5e5e]">
                Studio Mandate
              </p>
              <p className="text-[17px] md:text-[18px] text-[#5f5e5e] leading-[1.65]">
                Vertebrae is an independent multidisciplinary practice operating at the convergence of architectural spatiality, pure typographic discipline, and bespoke digital artifacts for global cultural icons.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 p-5 bg-[#efeeeb]">
              <div className="flex flex-col gap-1">
                <span className="font-serif text-2xl md:text-[26px] text-[#1a1c1a] font-normal tabular-nums">
                  24
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5f5e5e]">
                  Design Honors
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-serif text-2xl md:text-[26px] text-[#1a1c1a] font-normal tabular-nums">
                  08
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5f5e5e]">
                  Years Practice
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-serif text-2xl md:text-[26px] text-[#b81307] font-normal tabular-nums">
                  100%
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.09em] text-[#5f5e5e]">
                  Independent
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Disciplines Metadata Bar */}
        <div className="mt-14 pt-5 border-t border-[#1a1c1a]/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 md:gap-6 flex-wrap text-[11px] uppercase tracking-[0.1em]">
            <span className="text-[#1a1c1a] font-semibold">Disciplines:</span>
            <span className="text-[#5f5e5e]">Brand Architecture</span>
            <span aria-hidden="true" className="text-[#5f5e5e]/40">
              /
            </span>
            <span className="text-[#5f5e5e]">Digital Direction</span>
            <span aria-hidden="true" className="text-[#5f5e5e]/40">
              /
            </span>
            <span className="text-[#5f5e5e]">Exhibition Scenography</span>
            <span aria-hidden="true" className="text-[#5f5e5e]/40">
              /
            </span>
            <span className="text-[#5f5e5e]">Typographic Monograph</span>
          </div>

          <button
            type="button"
            onClick={onScrollToReel}
            className="text-[11px] uppercase text-[#1a1c1a] font-semibold tracking-[0.1em] inline-flex items-center gap-2 hover:text-[#b81307] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b81307] focus-visible:outline-offset-4"
          >
            <span>Current Reel</span>
            <ArrowDown className="w-4 h-4 text-[#b81307]" />
          </button>
        </div>
      </section>
    </>
  );
}
