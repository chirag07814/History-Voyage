import React, { useState } from 'react';
import { GitBranch, Crown, Shield, Info, ChevronRight } from 'lucide-react';
import { FamilyDynasty, FamilyMember, Ruler } from '../types';
import { royalAudio } from '../utils/audio';

interface FamilyTreesSectionProps {
  dynasties: FamilyDynasty[];
  onSelectRulerByName: (name: string) => void;
}

export const FamilyTreesSection: React.FC<FamilyTreesSectionProps> = ({
  dynasties,
  onSelectRulerByName,
}) => {
  const [selectedDynastyId, setSelectedDynastyId] = useState<string>('tudor');
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);

  const activeDynasty = dynasties.find((d) => d.id === selectedDynastyId) || dynasties[0];

  return (
    <section id="families" className="py-20 border-b border-[#2b2a36]/60 bg-[#0e0e15]/40">
      <div className="w-[min(1240px,94%)] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-[#e8bd5b] mb-2">
              Dynastic Succession
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#f5f1e7]">
              Royal Family Trees
            </h2>
            <p className="text-sm text-[#aaa6a0] mt-1.5">
              Trace successions, alliances, marriages, and dynastic lineage across generations.
            </p>
          </div>

          {/* Dynasty Switcher */}
          <div className="flex flex-wrap gap-2">
            {dynasties.map((dyn) => {
              const isActive = selectedDynastyId === dyn.id;
              return (
                <button
                  key={dyn.id}
                  onClick={() => {
                    royalAudio.playChime('click');
                    setSelectedDynastyId(dyn.id);
                    setSelectedMember(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#d6a83d] to-[#f3d479] text-[#1a1409] font-bold shadow-md'
                      : 'bg-[#14141d] border border-[#3a3742] text-[#c8c3ba] hover:border-[#e8bd5b]/60 hover:text-white'
                  }`}
                >
                  <span>{dyn.emblem}</span>
                  <span>{dyn.name.replace('The ', '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tree Container Card */}
        <div className="rounded-3xl border border-[#2b2a36] bg-[#14141d] p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#232230] mb-8">
            <div>
              <span className="text-xs font-mono uppercase text-[#e8bd5b]">{activeDynasty.period}</span>
              <h3 className="text-2xl font-serif font-bold text-[#f5f1e7]">
                {activeDynasty.name}
              </h3>
            </div>
            {activeDynasty.motto && (
              <span className="italic text-xs text-[#aaa6a0] sm:text-right">
                Motto: <span className="text-[#ffe39a]">&ldquo;{activeDynasty.motto}&rdquo;</span>
              </span>
            )}
          </div>

          {/* Genealogical Flow Layout */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-6 overflow-x-auto">
            {activeDynasty.members.map((member, index) => {
              const isSelected = selectedMember?.id === member.id;
              const isLast = index === activeDynasty.members.length - 1;

              return (
                <React.Fragment key={member.id}>
                  <div
                    onClick={() => {
                      royalAudio.playChime('click');
                      setSelectedMember(member);
                    }}
                    className={`relative p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer min-w-[170px] sm:min-w-[190px] text-center group ${
                      isSelected
                        ? 'border-[#e8bd5b] bg-[#241e15] shadow-lg shadow-[#d6a83d]/20 scale-105'
                        : 'border-[#3a3742] bg-[#1a1813] hover:border-[#5a4923] hover:bg-[#201c15]'
                    }`}
                  >
                    {member.isMonarch && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#d6a83d] text-[#141008] text-[10px] font-bold tracking-wider uppercase shadow-sm">
                        Crowned
                      </span>
                    )}

                    {member.photo && (
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full mx-auto mb-2.5 overflow-hidden border-2 border-[#d6a83d]/80 shadow-lg shadow-black/60 bg-[#251e14] relative group-hover:border-[#ffe39a] group-hover:scale-105 transition-all duration-300">
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-full h-full object-cover object-top"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    )}

                    <strong className="block font-serif text-lg sm:text-xl text-[#f5f1e7] group-hover:text-[#ffe39a] transition-colors">
                      {member.name}
                    </strong>

                    <span className="block font-mono text-xs text-[#aaa6a0] mt-1">
                      {member.dates}
                    </span>

                    {member.reign && (
                      <span className="inline-block mt-2 text-[11px] font-mono text-[#e8bd5b] bg-[#0e0e15] px-2 py-0.5 rounded border border-[#2b2a36]">
                        Reign: {member.reign}
                      </span>
                    )}

                    <span className="block text-xs text-[#888] mt-2 line-clamp-1">
                      {member.role}
                    </span>
                  </div>

                  {!isLast && (
                    <div className="text-xl sm:text-2xl font-bold text-[#e8bd5b]/70 select-none shrink-0">
                      →
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Member Details Drawer */}
          {selectedMember && (
            <div className="mt-8 p-5 rounded-2xl border border-[#4a3b20] bg-gradient-to-r from-[#1b1710] to-[#15141a] animate-in fade-in slide-in-from-bottom-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-4">
                  {selectedMember.photo ? (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#d6a83d]/80 bg-[#251e14] shrink-0 shadow-xl shadow-black/60">
                      <img
                        src={selectedMember.photo}
                        alt={selectedMember.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <span className="text-2xl">👑</span>
                  )}
                  <div>
                    <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#ffe39a]">
                      {selectedMember.name}
                    </h4>
                    <span className="text-xs font-mono text-[#aaa6a0]">
                      Lifespan: {selectedMember.dates} {selectedMember.reign ? `· Reign: ${selectedMember.reign}` : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      royalAudio.playChime('click');
                      onSelectRulerByName(selectedMember.name);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[#e8bd5b]/50 bg-[#292215] text-xs font-semibold text-[#ffe39a] hover:bg-[#382e1a] transition-colors flex items-center gap-1"
                  >
                    <span>Inspect Archive Dossier</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setSelectedMember(null)}
                    aria-label="Close member detail"
                    className="p-1.5 rounded-lg text-[#aaa6a0] hover:text-white text-xs"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <p className="text-sm text-[#cfcac2] leading-relaxed mt-2">
                {selectedMember.notes || selectedMember.role}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
