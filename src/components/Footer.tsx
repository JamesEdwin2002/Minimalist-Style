import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/studioData';
import { ActiveRoute } from './Header';

interface FooterProps {
  onNavigate: (route: ActiveRoute | 'inquiry') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeLegalKey, setActiveLegalKey] = useState<'colophon' | 'privacy-policy' | 'terms' | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!dispatchEmail.trim()) return;
    setSubscribed(true);
    setDispatchEmail('');
  };

  const activeDoc = activeLegalKey ? LEGAL_DOCUMENTS[activeLegalKey] : null;

  return (
    <footer className="w-full bg-[#f4f3f0] pt-16 pb-8 border-t border-[#1a1c1a]/8">
      <div className="w-full px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          {/* Quote & Dispatches Newsletter */}
          <div className="md:col-span-5 flex flex-col justify-between pr-0 md:pr-6">
            <blockquote className="font-serif text-[26px] md:text-[32px] text-[#1a1c1a] leading-tight italic font-normal">
              “Architecture is the quiet discipline of carving light, gravity, and collective human memory out of dense void.”
            </blockquote>

            <div className="mt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5c403b] mb-2">
                Monograph &amp; Field Dispatches
              </p>
              <form onSubmit={handleSubscribe} className="flex items-center max-w-md">
                <input
                  type="email"
                  required
                  value={dispatchEmail}
                  onChange={(e) => {
                    setDispatchEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="ENTER YOUR EMAIL"
                  aria-label="Email for monograph and field dispatches"
                  className="w-full bg-[#efeeeb] px-4 py-3 text-xs tracking-[0.06em] text-[#1a1c1a] placeholder:text-[#5f5e5e] focus:outline-2 focus:outline-[#b81307]"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#2f312f] text-[#f2f1ee] text-xs font-medium uppercase tracking-[0.08em] hover:bg-[#b81307] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </form>
              {subscribed && (
                <p role="status" className="text-xs text-[#b81307] mt-2 font-medium">
                  Subscribed to quarterly studio monograph dispatches.
                </p>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 md:col-start-7 flex flex-col gap-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5c403b] mb-1">
              Navigation
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('selected-works')}
              className="text-left text-[15px] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              Selected Works
            </button>
            <button
              type="button"
              onClick={() => onNavigate('studio-ethos')}
              className="text-left text-[15px] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              Studio &amp; Ethos
            </button>
            <button
              type="button"
              onClick={() => onNavigate('archive')}
              className="text-left text-[15px] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              Archival Index
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recognition')}
              className="text-left text-[15px] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              Honors &amp; Press
            </button>
            <button
              type="button"
              onClick={() => onNavigate('inquiry')}
              className="text-left text-[15px] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              Start an Inquiry
            </button>
          </div>

          {/* Bureaus Column */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5c403b] mb-1">
              Bureaus
            </h3>
            <p className="text-[15px] text-[#1a1c1a]">14 Rue Charlot, 75003 Paris</p>
            <p className="text-[15px] text-[#1a1c1a]">174 Franklin St, New York, NY 10013</p>
            <div className="mt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5c403b]">
                Direct Line
              </p>
              <a
                href="mailto:inquiries@vertebrae-studio.com"
                className="text-[15px] text-[#1a1c1a] hover:text-[#b81307] transition-colors"
              >
                inquiries@vertebrae-studio.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row */}
        <div className="pt-6 border-t border-[#1a1c1a]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5c403b]">
          <div>© 2025 Vertebrae Studio Ltd. All Rights Reserved.</div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveLegalKey('colophon')}
              className="hover:text-[#1a1c1a] transition-colors uppercase cursor-pointer"
            >
              Colophon
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalKey('privacy-policy')}
              className="hover:text-[#1a1c1a] transition-colors uppercase cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalKey('terms')}
              className="hover:text-[#1a1c1a] transition-colors uppercase cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      {/* Colophon / Legal Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-[#1a1c1a]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveLegalKey(null)}
        >
          <div
            className="bg-[#faf9f6] w-full max-w-xl p-7 md:p-9 border border-[#1a1c1a]/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1a1c1a]/10">
              <div>
                <h3 id="legal-modal-title" className="font-serif text-2xl text-[#1a1c1a]">
                  {activeDoc.title}
                </h3>
                <p className="text-xs text-[#5f5e5e] mt-1">{activeDoc.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegalKey(null)}
                aria-label="Close document"
                className="w-9 h-9 flex items-center justify-center text-[#1a1c1a] hover:text-[#b81307] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-5">
              {activeDoc.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#b81307] mb-1">
                    {section.heading}
                  </h4>
                  <p className="text-sm text-[#5f5e5e] leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
