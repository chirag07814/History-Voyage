import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RulerGallery } from './components/RulerGallery';
import { TimelineSection } from './components/TimelineSection';
import { EmpireMapSection } from './components/EmpireMapSection';
import { FamilyTreesSection } from './components/FamilyTreesSection';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';
import { RulerModal } from './components/RulerModal';
import { MonarchCompareModal } from './components/MonarchCompareModal';

import { MONARCHS } from './data/monarchs';
import { TIMELINE_EVENTS } from './data/timeline';
import { EMPIRE_DATA } from './data/empires';
import { FAMILY_DYNASTIES } from './data/familyTrees';
import { QUIZ_QUESTIONS } from './data/quiz';
import { Ruler } from './types';
import { royalAudio } from './utils/audio';

export default function App() {
  const [selectedRuler, setSelectedRuler] = useState<Ruler | null>(null);
  const [selectedEmpireId, setSelectedEmpireId] = useState<string>('alexander');
  const [compareList, setCompareList] = useState<string[]>(['alexander', 'ashoka']);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const handleRandomRuler = () => {
    const randomIndex = Math.floor(Math.random() * MONARCHS.length);
    setSelectedRuler(MONARCHS[randomIndex]);
  };

  const handleSelectRulerByName = (name: string) => {
    const found = MONARCHS.find((r) =>
      r.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(r.name.toLowerCase())
    );
    if (found) {
      setSelectedRuler(found);
    }
  };

  const handleToggleCompare = (id: string) => {
    setCompareList((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 2) {
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const handleNavigateToMap = (rulerId: string) => {
    let empireKey = 'alexander';
    if (rulerId.includes('ashoka')) empireKey = 'ashoka';
    else if (rulerId.includes('akbar')) empireKey = 'akbar';
    else if (rulerId.includes('charlemagne')) empireKey = 'charlemagne';
    else if (rulerId.includes('william')) empireKey = 'william';
    else if (rulerId.includes('victoria')) empireKey = 'british';
    else if (rulerId.includes('alexander')) empireKey = 'alexander';

    setSelectedEmpireId(empireKey);
    setSelectedRuler(null);

    const mapEl = document.getElementById('maps');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const galleryEl = document.getElementById('rulers');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#0b0b10] text-[#f5f1e7] antialiased selection:bg-[#e8bd5b]/30 selection:text-[#ffe39a]">
      <Header
        onRandomRuler={handleRandomRuler}
        onOpenCompare={() => setIsCompareModalOpen(true)}
      />

      <main className="flex-1">
        <Hero
          onExploreClick={handleExploreClick}
          onRandomRuler={handleRandomRuler}
          onOpenCompare={() => setIsCompareModalOpen(true)}
        />

        <RulerGallery
          rulers={MONARCHS}
          onSelectRuler={(ruler) => setSelectedRuler(ruler)}
          compareList={compareList}
          onToggleCompare={handleToggleCompare}
        />

        <TimelineSection
          events={TIMELINE_EVENTS}
          rulers={MONARCHS}
          onSelectRulerByName={handleSelectRulerByName}
        />

        <EmpireMapSection
          empires={EMPIRE_DATA}
          selectedEmpireId={selectedEmpireId}
          onSelectEmpire={(id) => setSelectedEmpireId(id)}
          onSelectRulerByName={handleSelectRulerByName}
        />

        <FamilyTreesSection
          dynasties={FAMILY_DYNASTIES}
          onSelectRulerByName={handleSelectRulerByName}
        />

        <QuizSection questions={QUIZ_QUESTIONS} />
      </main>

      <Footer />

      {/* Floating Compare Badge Bar when monarchs are staged */}
      {compareList.length > 0 && !isCompareModalOpen && (
        <div className="fixed bottom-6 right-6 z-30 animate-in slide-in-from-bottom-4">
          <button
            onClick={() => {
              royalAudio.playChime('click');
              setIsCompareModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-full bg-gradient-to-r from-[#d6a83d] to-[#f3d479] text-[#141008] text-xs sm:text-sm font-bold shadow-xl shadow-black/60 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-[#ffe39a]/60"
          >
            <span>⚖️ Compare ({compareList.length}/2)</span>
          </button>
        </div>
      )}

      {/* Sovereign Dossier Modal */}
      {selectedRuler && (
        <RulerModal
          ruler={selectedRuler}
          onClose={() => setSelectedRuler(null)}
          onNavigateToMap={handleNavigateToMap}
          onAddToCompare={(id) => {
            handleToggleCompare(id);
            setIsCompareModalOpen(true);
          }}
        />
      )}

      {/* Side-by-Side Sovereign Comparison Modal */}
      {isCompareModalOpen && (
        <MonarchCompareModal
          rulers={MONARCHS}
          initialRulerIds={compareList}
          onClose={() => setIsCompareModalOpen(false)}
          onSelectRuler={(ruler) => {
            setIsCompareModalOpen(false);
            setSelectedRuler(ruler);
          }}
        />
      )}
    </div>
  );
}
