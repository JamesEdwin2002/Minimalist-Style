import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import {
  DisciplineCategory,
  FEATURED_PROJECTS,
  ProjectCommission,
} from '../data/studioData';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectCommission) => void;
}

const FILTER_OPTIONS: { id: DisciplineCategory; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'brand', label: 'Brand Systems' },
  { id: 'digital', label: 'Digital Experiences' },
  { id: 'spatial', label: 'Spatial & Objects' },
  { id: 'publication', label: 'Publications' },
];

function ProjectPlate({
  project,
  className = '',
  imageHeightClass = 'h-[360px] lg:h-[440px]',
}: {
  project: ProjectCommission;
  className?: string;
  imageHeightClass?: string;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#e3e2df] ${imageHeightClass} ${className}`}>
      {!imageError && project.image ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out ${
            project.grayscaleContrast ? 'grayscale contrast-125' : ''
          }`}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#2f312f] via-[#3c3e3b] to-[#1a1c1a] flex flex-col items-center justify-center p-8 text-center text-[#f2f1ee]">
          <Layers className="w-8 h-8 text-[#ffb4a8] mb-3" />
          <span className="font-serif text-2xl">{project.title}</span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#c8c6c5] mt-2">
            {project.badgeLocation}
          </span>
        </div>
      )}

      <div className="absolute top-4 left-4 bg-[#2f312f]/90 text-[#f2f1ee] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm tabular-nums">
        No. {project.number} · {project.year}
      </div>

      <div className="absolute bottom-4 left-4 bg-[#faf9f6]/92 px-3.5 py-1 text-[#1a1c1a] text-[10px] font-semibold uppercase tracking-[0.1em]">
        {project.badgeLocation}
      </div>
    </div>
  );
}

export default function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<DisciplineCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(activeFilter));

  const project01 = filteredProjects[0];
  const project02 = filteredProjects[1];
  const project03 = filteredProjects[2];
  const project04 = filteredProjects[3];
  const project05 = filteredProjects[4];

  return (
    <>
      {/* Interactive Project Filter Controls */}
      <section
        id="projects-section"
        className="w-full px-5 md:px-16 py-4 bg-[#f4f3f0] border-y border-[#1a1c1a]/6 scroll-mt-20"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-1">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.12em]">
            <span className="text-[#5f5e5e] tabular-nums">
              Index 01 — 0{filteredProjects.length}
            </span>
            <span aria-hidden="true" className="text-[#5f5e5e]/40">
              ·
            </span>
            <span className="text-[#1a1c1a] font-semibold">Selected Commissions</span>
          </div>

          <div
            role="tablist"
            aria-label="Filter commissions by discipline"
            className="flex items-center gap-1.5 flex-wrap"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b81307] focus-visible:outline-offset-2 ${
                    isSelected
                      ? 'bg-[#2f312f] text-[#f2f1ee]'
                      : 'bg-[#faf9f6] text-[#5f5e5e] hover:text-[#1a1c1a] hover:bg-[#efeeeb]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Case-Study Grid */}
      <section className="w-full px-5 md:px-16 py-14 md:py-16 flex flex-col gap-12 md:gap-16">
        {activeFilter === 'all' && project01 ? (
          <>
            {/* Project 01: Hero Asymmetric 7/5 Split */}
            <article
              onClick={() => onSelectProject(project01)}
              className="group relative bg-[#f4f3f0] cursor-pointer transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                <div className="lg:col-span-7">
                  <ProjectPlate
                    project={project01}
                    imageHeightClass="min-h-[380px] lg:h-full lg:min-h-[540px]"
                  />
                </div>

                <div className="lg:col-span-5 p-7 lg:p-12 flex flex-col justify-between bg-[#ffffff]">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.12em]">
                      <span className="text-[#b81307] font-semibold">
                        {project01.categoryLabel}
                      </span>
                      <span className="text-[#5f5e5e] tabular-nums">
                        {project01.commissionCode}
                      </span>
                    </div>

                    <h2 className="font-serif text-[32px] lg:text-[44px] text-[#1a1c1a] group-hover:text-[#b81307] transition-colors leading-[1.08] font-normal">
                      {project01.title}
                    </h2>

                    <p className="text-[15px] text-[#5f5e5e] leading-relaxed">
                      {project01.summary}
                    </p>

                    <div className="pt-4 space-y-2">
                      <div className="flex justify-between gap-4 py-1.5 px-3 bg-[#f4f3f0] text-[11px] uppercase tracking-[0.06em]">
                        <span className="text-[#5f5e5e]">Client</span>
                        <span className="text-[#1a1c1a] font-medium text-right">
                          {project01.client}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 py-1.5 px-3 bg-[#f4f3f0] text-[11px] uppercase tracking-[0.06em]">
                        <span className="text-[#5f5e5e]">Deliverables</span>
                        <span className="text-[#1a1c1a] font-medium text-right">
                          {project01.deliverables}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 py-1.5 px-3 bg-[#f4f3f0] text-[11px] uppercase tracking-[0.06em]">
                        <span className="text-[#5f5e5e]">Year</span>
                        <span className="text-[#1a1c1a] font-medium tabular-nums">
                          {project01.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project01);
                      }}
                      className="text-xs uppercase tracking-[0.08em] font-medium text-[#1a1c1a] inline-flex items-center gap-2 group-hover:text-[#b81307] group-hover:translate-x-1 transition-all cursor-pointer"
                    >
                      <span>{project01.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <ArrowUpRight className="w-5 h-5 text-[#5f5e5e] group-hover:text-[#b81307] transition-colors" />
                  </div>
                </div>
              </div>
            </article>

            {/* Project 02 & 03: Two Column Asymmetric Mosaic (5 / 7) */}
            {project02 && project03 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <article
                  onClick={() => onSelectProject(project02)}
                  className="lg:col-span-5 group flex flex-col bg-[#ffffff] overflow-hidden cursor-pointer"
                >
                  <ProjectPlate project={project02} imageHeightClass="h-[340px] lg:h-[420px]" />
                  <div className="p-7 flex flex-col justify-between flex-grow bg-[#f4f3f0]">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em]">
                        <span className="text-[#b81307] font-semibold">
                          {project02.categoryLabel}
                        </span>
                        <span className="text-[#5f5e5e] tabular-nums">
                          {project02.commissionCode}
                        </span>
                      </div>
                      <h3 className="font-serif text-[28px] lg:text-[32px] text-[#1a1c1a] group-hover:text-[#b81307] transition-colors leading-[1.15]">
                        {project02.title}
                      </h3>
                      <p className="text-[15px] text-[#5f5e5e] leading-relaxed">
                        {project02.summary}
                      </p>
                    </div>
                    <div className="pt-7 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.08em] font-medium text-[#1a1c1a] group-hover:text-[#b81307] inline-flex items-center gap-1.5 transition-colors">
                        {project02.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.1em] text-[#5f5e5e]">
                        {project02.location}
                      </span>
                    </div>
                  </div>
                </article>

                <article
                  onClick={() => onSelectProject(project03)}
                  className="lg:col-span-7 group flex flex-col bg-[#ffffff] overflow-hidden cursor-pointer"
                >
                  <ProjectPlate project={project03} imageHeightClass="h-[340px] lg:h-[420px]" />
                  <div className="p-7 lg:p-10 flex flex-col justify-between flex-grow bg-[#f4f3f0]">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em]">
                        <span className="text-[#b81307] font-semibold">
                          {project03.categoryLabel}
                        </span>
                        <span className="text-[#5f5e5e] tabular-nums">
                          {project03.commissionCode}
                        </span>
                      </div>
                      <h3 className="font-serif text-[28px] lg:text-[32px] text-[#1a1c1a] group-hover:text-[#b81307] transition-colors leading-[1.15]">
                        {project03.title}
                      </h3>
                      <p className="text-[15px] text-[#5f5e5e] leading-relaxed">
                        {project03.summary}
                      </p>
                    </div>
                    <div className="pt-7 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.08em] font-medium text-[#1a1c1a] group-hover:text-[#b81307] inline-flex items-center gap-1.5 transition-colors">
                        {project03.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.1em] text-[#5f5e5e]">
                        {project03.location}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            )}

            {/* Project 04 & 05: Inverted Cadence Split (7 / 5) */}
            {project04 && project05 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <article
                  onClick={() => onSelectProject(project04)}
                  className="lg:col-span-7 group flex flex-col bg-[#ffffff] overflow-hidden cursor-pointer"
                >
                  <ProjectPlate project={project04} imageHeightClass="h-[340px] lg:h-[420px]" />
                  <div className="p-7 lg:p-10 flex flex-col justify-between flex-grow bg-[#f4f3f0]">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em]">
                        <span className="text-[#b81307] font-semibold">
                          {project04.categoryLabel}
                        </span>
                        <span className="text-[#5f5e5e] tabular-nums">
                          {project04.commissionCode}
                        </span>
                      </div>
                      <h3 className="font-serif text-[28px] lg:text-[32px] text-[#1a1c1a] group-hover:text-[#b81307] transition-colors leading-[1.15]">
                        {project04.title}
                      </h3>
                      <p className="text-[15px] text-[#5f5e5e] leading-relaxed">
                        {project04.summary}
                      </p>
                    </div>
                    <div className="pt-7 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.08em] font-medium text-[#1a1c1a] group-hover:text-[#b81307] inline-flex items-center gap-1.5 transition-colors">
                        {project04.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.1em] text-[#5f5e5e]">
                        {project04.location}
                      </span>
                    </div>
                  </div>
                </article>

                <article
                  onClick={() => onSelectProject(project05)}
                  className="lg:col-span-5 group flex flex-col bg-[#ffffff] overflow-hidden cursor-pointer"
                >
                  <ProjectPlate project={project05} imageHeightClass="h-[340px] lg:h-[420px]" />
                  <div className="p-7 flex flex-col justify-between flex-grow bg-[#f4f3f0]">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em]">
                        <span className="text-[#b81307] font-semibold">
                          {project05.categoryLabel}
                        </span>
                        <span className="text-[#5f5e5e] tabular-nums">
                          {project05.commissionCode}
                        </span>
                      </div>
                      <h3 className="font-serif text-[28px] lg:text-[32px] text-[#1a1c1a] group-hover:text-[#b81307] transition-colors leading-[1.15]">
                        {project05.title}
                      </h3>
                      <p className="text-[15px] text-[#5f5e5e] leading-relaxed">
                        {project05.summary}
                      </p>
                    </div>
                    <div className="pt-7 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.08em] font-medium text-[#1a1c1a] group-hover:text-[#b81307] inline-flex items-center gap-1.5 transition-colors">
                        {project05.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.1em] text-[#5f5e5e]">
                        {project05.location}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            )}
          </>
        ) : (
          /* Filtered Grid Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`${
                  filteredProjects.length === 1
                    ? 'lg:col-span-12'
                    : idx === 0 && filteredProjects.length % 2 === 1
                    ? 'lg:col-span-12'
                    : 'lg:col-span-6'
                } group flex flex-col bg-[#ffffff] overflow-hidden cursor-pointer`}
              >
                <ProjectPlate project={project} imageHeightClass="h-[340px] lg:h-[420px]" />
                <div className="p-7 lg:p-9 flex flex-col justify-between flex-grow bg-[#f4f3f0]">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em]">
                      <span className="text-[#b81307] font-semibold">
                        {project.categoryLabel}
                      </span>
                      <span className="text-[#5f5e5e] tabular-nums">{project.commissionCode}</span>
                    </div>
                    <h3 className="font-serif text-[28px] lg:text-[32px] text-[#1a1c1a] group-hover:text-[#b81307] transition-colors leading-[1.15]">
                      {project.title}
                    </h3>
                    <p className="text-[15px] text-[#5f5e5e] leading-relaxed">{project.summary}</p>
                  </div>
                  <div className="pt-7 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.08em] font-medium text-[#1a1c1a] group-hover:text-[#b81307] inline-flex items-center gap-1.5 transition-colors">
                      {project.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-[#5f5e5e]">
                      {project.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
