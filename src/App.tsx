/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import ArchiveView from './components/ArchiveView';
import EthosSection from './components/EthosSection';
import Footer from './components/Footer';
import Header, { ActiveRoute } from './components/Header';
import HeroSection from './components/HeroSection';
import InquirySection from './components/InquirySection';
import MonographModal from './components/MonographModal';
import PatronsRecognitionSection from './components/PatronsRecognitionSection';
import ProjectsShowcase from './components/ProjectsShowcase';
import { ARCHIVE_COMMISSIONS, ProjectCommission } from './data/studioData';
import { ambientEngine } from './utils/ambientAudio';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('selected-works');
  const [selectedProject, setSelectedProject] = useState<ProjectCommission | null>(null);
  const [preselectedScope, setPreselectedScope] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    return () => {
      ambientEngine.stop();
    };
  }, []);

  const handleToggleAudio = () => {
    const nextState = ambientEngine.toggle();
    setIsAudioPlaying(nextState);
  };

  const scrollToElement = (elementId: string) => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(elementId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigate = (route: ActiveRoute | 'inquiry') => {
    if (route === 'archive') {
      setActiveRoute('archive');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const mappedRoute: ActiveRoute = route === 'inquiry' ? 'contact' : route;
    const wasArchive = activeRoute === 'archive';
    setActiveRoute(mappedRoute);

    const scrollTargetMap: Record<Exclude<ActiveRoute | 'inquiry', 'archive'>, string | null> = {
      'selected-works': null,
      'studio-ethos': 'studio-ethos',
      recognition: 'recognition',
      contact: 'inquiry',
      inquiry: 'inquiry',
    };

    const targetId = scrollTargetMap[route];

    if (targetId) {
      if (wasArchive) {
        window.setTimeout(() => scrollToElement(targetId), 40);
      } else {
        scrollToElement(targetId);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInquireSimilar = (project: ProjectCommission) => {
    const scopeMap: Record<string, string> = {
      brand: 'Brand System',
      digital: 'Digital Architecture',
      spatial: 'Spatial Scenography',
      publication: 'Publishing / Monograph',
    };
    const primaryCategory = project.categories[0];
    setPreselectedScope(scopeMap[primaryCategory] ?? 'Comprehensive 360°');
    setSelectedProject(null);
    handleNavigate('inquiry');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] text-[#1a1c1a]">
      <Header activeRoute={activeRoute} onNavigate={handleNavigate} />

      <main className="w-full pt-16 md:pt-20 flex-grow">
        {activeRoute === 'archive' ? (
          <>
            <ArchiveView
              onSelectCommission={(commission) => setSelectedProject(commission)}
              onReturnSelectedWorks={() => handleNavigate('selected-works')}
            />
            <InquirySection preselectedScope={preselectedScope} />
          </>
        ) : (
          <div className="flex flex-col w-full">
            <HeroSection
              isAudioPlaying={isAudioPlaying}
              onToggleAudio={handleToggleAudio}
              onScrollToReel={() => scrollToElement('projects-section')}
            />
            <ProjectsShowcase onSelectProject={(project) => setSelectedProject(project)} />
            <EthosSection />
            <PatronsRecognitionSection />
            <InquirySection preselectedScope={preselectedScope} />
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <MonographModal
        project={selectedProject}
        allProjects={ARCHIVE_COMMISSIONS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
