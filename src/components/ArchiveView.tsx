import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import {
  ARCHIVE_COMMISSIONS,
  DisciplineCategory,
  ProjectCommission,
} from '../data/studioData';

interface ArchiveViewProps {
  onSelectCommission: (commission: ProjectCommission) => void;
  onReturnSelectedWorks: () => void;
}

const ARCHIVE_FILTERS: { id: DisciplineCategory; label: string }[] = [
  { id: 'all', label: 'All Works (12)' },
  { id: 'brand', label: 'Brand Systems' },
  { id: 'digital', label: 'Digital' },
  { id: 'spatial', label: 'Spatial' },
  { id: 'publication', label: 'Publications' },
];

export default function ArchiveView({
  onSelectCommission,
  onReturnSelectedWorks,
}: ArchiveViewProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<DisciplineCategory>('all');

  const normalizedQuery = query.trim().toLowerCase();
  const rows = ARCHIVE_COMMISSIONS.filter((item) => {
    const matchesDiscipline = filter === 'all' || item.categories.includes(filter);
    const matchesSearch =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.client.toLowerCase().includes(normalizedQuery) ||
      item.location.toLowerCase().includes(normalizedQuery) ||
      item.deliverables.toLowerCase().includes(normalizedQuery) ||
      item.year.includes(normalizedQuery);
    return matchesDiscipline && matchesSearch;
  });

  return (
    <section className="w-full px-5 md:px-16 py-12 md:py-16 min-h-[75vh]">
      <div className="flex flex-col gap-8">
        {/* Archive Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1a1c1a]/10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <button
              type="button"
              onClick={onReturnSelectedWorks}
              className="self-start inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5f5e5e] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Selected Works</span>
            </button>
            <h1 className="font-serif text-4xl md:text-5xl text-[#1a1c1a] font-normal leading-tight">
              Archival Index <span className="italic text-[#5c403b]">2017 — 2025</span>
            </h1>
            <p className="text-[15px] text-[#5f5e5e] leading-relaxed">
              Complete chronological ledger of commissioned identities, architectural monographs, exhibition scenographies, and digital systems produced across Paris and New York.
            </p>
          </div>

          <div className="text-[11px] uppercase tracking-[0.12em] text-[#5f5e5e] tabular-nums shrink-0">
            Showing {rows.length} of {ARCHIVE_COMMISSIONS.length} Commissions
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#f4f3f0] p-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            {ARCHIVE_FILTERS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2f312f] text-[#f2f1ee]'
                      : 'bg-[#faf9f6] text-[#5f5e5e] hover:text-[#1a1c1a]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#5f5e5e] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by client, city, year..."
              aria-label="Search archival commissions"
              className="w-full bg-[#ffffff] pl-10 pr-4 py-2 text-sm text-[#1a1c1a] placeholder:text-[#5f5e5e]/60 focus:outline-2 focus:outline-[#b81307]"
            />
          </div>
        </div>

        {/* Tabular Index List */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#1a1c1a]/15 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5f5e5e]">
                <th className="py-3.5 pr-4">Index</th>
                <th className="py-3.5 pr-4">Commission</th>
                <th className="py-3.5 pr-4 hidden md:table-cell">Client</th>
                <th className="py-3.5 pr-4 hidden lg:table-cell">Discipline</th>
                <th className="py-3.5 pr-4 hidden sm:table-cell">Location</th>
                <th className="py-3.5 pr-4 text-right">Year</th>
                <th className="py-3.5 text-right">Plate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1a1c1a]/8">
              {rows.length > 0 ? (
                rows.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => onSelectCommission(item)}
                    className="group hover:bg-[#f4f3f0] transition-colors cursor-pointer"
                  >
                    <td className="py-4 pr-4 font-mono text-xs text-[#5f5e5e] tabular-nums">
                      {item.number}
                    </td>
                    <td className="py-4 pr-4">
                      <div className="font-serif text-lg text-[#1a1c1a] group-hover:text-[#b81307] transition-colors">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#5f5e5e] md:hidden mt-0.5">
                        {item.client}
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-sm text-[#5f5e5e] hidden md:table-cell">
                      {item.client}
                    </td>
                    <td className="py-4 pr-4 text-xs uppercase tracking-[0.06em] text-[#5c403b] hidden lg:table-cell">
                      {item.categoryLabel}
                    </td>
                    <td className="py-4 pr-4 text-xs text-[#5f5e5e] hidden sm:table-cell">
                      {item.location}
                    </td>
                    <td className="py-4 pr-4 text-right font-mono text-xs text-[#1a1c1a] tabular-nums">
                      {item.year}
                    </td>
                    <td className="py-4 text-right">
                      <span className="inline-flex items-center justify-end gap-1 text-xs uppercase tracking-[0.08em] text-[#1a1c1a] group-hover:text-[#b81307]">
                        <span className="hidden sm:inline">Inspect</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-[#5f5e5e]">
                    No commissions match the current filter.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setFilter('all');
                        setQuery('');
                      }}
                      className="text-[#b81307] underline underline-offset-4 cursor-pointer"
                    >
                      Reset archive filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
