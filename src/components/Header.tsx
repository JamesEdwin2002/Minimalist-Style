import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActiveRoute = 'selected-works' | 'studio-ethos' | 'archive' | 'recognition' | 'contact';

interface HeaderProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute | 'inquiry') => void;
}

const NAV_ITEMS: { id: ActiveRoute; label: string }[] = [
  { id: 'selected-works', label: 'Selected Works' },
  { id: 'studio-ethos', label: 'Studio & Ethos' },
  { id: 'archive', label: 'Archive' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: ActiveRoute | 'inquiry') => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#faf9f6]/92 backdrop-blur-md border-b border-[#1a1c1a]/8">
      <div className="h-16 md:h-20 w-full px-5 md:px-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single line) */}
        <button
          type="button"
          onClick={() => handleLinkClick('selected-works')}
          className="font-serif text-xl md:text-2xl tracking-tight text-[#1a1c1a] hover:text-[#b81307] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b81307] focus-visible:outline-offset-4"
        >
          VERTEBRAE <span className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5c403b] ml-1">Studio</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-xs uppercase tracking-[0.08em] whitespace-nowrap shrink-0 py-1.5 border-b transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b81307] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#1a1c1a] font-semibold border-[#b81307]'
                    : 'text-[#5c403b] font-medium border-transparent hover:text-[#1a1c1a] hover:border-[#1a1c1a]/30'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('inquiry')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#2f312f] text-[#f2f1ee] text-xs font-medium uppercase tracking-[0.08em] hover:bg-[#b81307] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b81307] focus-visible:outline-offset-2"
          >
            Start an Inquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#faf9f6] border-t border-[#1a1c1a]/10 px-5 py-6 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`text-left py-2.5 text-sm uppercase tracking-[0.08em] border-b border-[#1a1c1a]/6 transition-colors ${
                  isActive ? 'text-[#b81307] font-semibold' : 'text-[#1a1c1a] font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleLinkClick('inquiry')}
            className="mt-2 w-full py-3 bg-[#2f312f] text-[#f2f1ee] text-xs font-medium uppercase tracking-[0.08em] hover:bg-[#b81307] transition-colors"
          >
            Start an Inquiry
          </button>
        </div>
      )}
    </header>
  );
}
