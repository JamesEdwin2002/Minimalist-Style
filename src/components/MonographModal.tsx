import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Layers, X } from 'lucide-react';
import { ProjectCommission } from '../data/studioData';

interface MonographModalProps {
  project: ProjectCommission | null;
  allProjects: ProjectCommission[];
  onClose: () => void;
  onSelectProject: (project: ProjectCommission) => void;
  onInquireSimilar: (project: ProjectCommission) => void;
}

export default function MonographModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onInquireSimilar,
}: MonographModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0 ? allProjects[currentIdx - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    currentIdx >= 0 && currentIdx < allProjects.length - 1
      ? allProjects[currentIdx + 1]
      : allProjects[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      className="fixed inset-0 z-50 bg-[#1a1c1a]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="bg-[#faf9f6] w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-2xl border border-[#1a1c1a]/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 bg-[#faf9f6]/95 backdrop-blur-sm px-6 md:px-10 py-4 border-b border-[#1a1c1a]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.12em]">
            <span className="text-[#b81307] font-semibold tabular-nums">
              Monograph No. {project.number}
            </span>
            <span aria-hidden="true" className="text-[#5f5e5e]/40">
              ·
            </span>
            <span className="text-[#5f5e5e] tabular-nums">{project.year}</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#5f5e5e]/40">
              ·
            </span>
            <span className="hidden sm:inline text-[#1a1c1a]">{project.location}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close monograph"
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-[0.08em] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hero Visual Plate */}
        <div className="relative bg-[#e3e2df] h-[280px] sm:h-[380px] md:h-[440px] w-full overflow-hidden">
          {!imageError && project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover ${
                project.grayscaleContrast ? 'grayscale contrast-125' : ''
              }`}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#2f312f] via-[#3c3e3b] to-[#1a1c1a] flex flex-col items-center justify-center p-10 text-center text-[#f2f1ee]">
              <Layers className="w-10 h-10 text-[#ffb4a8] mb-3" />
              <span className="font-serif text-3xl">{project.title}</span>
              <span className="text-xs uppercase tracking-[0.16em] text-[#c8c6c5] mt-2">
                {project.client} · {project.location}
              </span>
            </div>
          )}

          <div className="absolute bottom-4 left-6 bg-[#faf9f6]/92 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1a1c1a]">
            {project.badgeLocation}
          </div>
        </div>

        {/* Monograph Body */}
        <div className="p-6 md:p-10 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b81307]">
                {project.categoryLabel}
              </span>
              <h2
                id="monograph-title"
                className="font-serif text-3xl md:text-5xl text-[#1a1c1a] leading-[1.08] font-normal"
              >
                {project.title}
              </h2>
              <p className="font-serif italic text-xl text-[#5c403b] leading-snug">
                {project.monograph.subtitle}
              </p>

              <div className="flex flex-col gap-4 pt-2 text-[15px] text-[#5f5e5e] leading-relaxed">
                {project.monograph.narrative.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5 bg-[#f4f3f0] p-6">
              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5f5e5e] mb-3">
                  Archival Metrics
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {project.monograph.metrics.map((metric) => (
                    <div key={metric.label} className="bg-[#ffffff] p-3">
                      <div className="font-serif text-lg text-[#1a1c1a] tabular-nums">
                        {metric.value}
                      </div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[#5f5e5e] mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5f5e5e] mb-2">
                  Technical Specifications
                </h3>
                <div className="divide-y divide-[#1a1c1a]/8">
                  <div className="py-2 flex justify-between gap-4 text-xs">
                    <span className="text-[#5f5e5e]">Client</span>
                    <span className="text-[#1a1c1a] font-medium text-right">{project.client}</span>
                  </div>
                  {project.monograph.specifications.map((spec) => (
                    <div key={spec.label} className="py-2 flex justify-between gap-4 text-xs">
                      <span className="text-[#5f5e5e]">{spec.label}</span>
                      <span className="text-[#1a1c1a] font-medium text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5f5e5e] mb-2">
                  Studio Credits
                </h3>
                <ul className="space-y-1 text-xs text-[#5c403b]">
                  {project.monograph.credits.map((credit) => (
                    <li key={credit}>{credit}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onInquireSimilar(project)}
                className="mt-2 w-full py-3 bg-[#2f312f] text-[#f2f1ee] text-xs font-medium uppercase tracking-[0.1em] hover:bg-[#b81307] hover:text-white transition-colors cursor-pointer"
              >
                Inquire About Similar Commission
              </button>
            </div>
          </div>

          {/* Prev / Next Navigation Footer */}
          <div className="pt-6 border-t border-[#1a1c1a]/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Prev:</span>
              <span className="font-medium">{prevProject.title}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#1a1c1a] hover:text-[#b81307] transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">Next:</span>
              <span className="font-medium">{nextProject.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
