import React, { useState, useMemo } from 'react';
import { Calendar, Crown, Swords, Landmark, Sparkles, ChevronRight } from 'lucide-react';
import { TimelineItem, Ruler, Era } from '../types';
import { royalAudio } from '../utils/audio';

interface TimelineSectionProps {
  events: TimelineItem[];
  rulers: Ruler[];
  onSelectRulerByName: (name: string) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  events,
  rulers,
  onSelectRulerByName,
}) => {
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredEvents = useMemo(() => {
    if (selectedEra === 'all') return events;
    return events.filter((e) => e.era === selectedEra);
  }, [events, selectedEra]);

  const getCategoryIcon = (cat: TimelineItem['category']) => {
    switch (cat) {
      case 'conquest':
        return <Swords className="w-3.5 h-3.5 text-[#e0534c]" />;
      case 'coronation':
        return <Crown className="w-3.5 h-3.5 text-[#e8bd5b]" />;
      case 'cultural':
        return <Landmark className="w-3.5 h-3.5 text-[#5fa477]" />;
      case 'succession':
        return <Sparkles className="w-3.5 h-3.5 text-[#a855f7]" />;
      default:
        return <Calendar className="w-3.5 h-3.5 text-[#e8bd5b]" />;
    }
  };

  return (
    <section id="timeline" className="py-20 border-b border-[#2b2a36]/60 bg-[#0e0e15]/40">
      <div className="w-[min(1240px,94%)] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-[#e8bd5b] mb-2">
              Chronicles of Power
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#f5f1e7]">
              Reigns & Turning Points
            </h2>
            <p className="text-sm text-[#aaa6a0] mt-1.5">
              A chronological journey through pivotal coronations, decisive military clashes, and civilizational shifts.
            </p>
          </div>

          {/* Era Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#14141d] rounded-xl border border-[#2b2a36]">
            {['all', 'ancient', 'medieval', 'early', 'modern'].map((era) => (
              <button
                key={era}
                onClick={() => {
                  royalAudio.playChime('click');
                  setSelectedEra(era);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  selectedEra === era
                    ? 'bg-[#d6a83d] text-[#141008]'
                    : 'text-[#aaa6a0] hover:text-[#f5f1e7]'
                }`}
              >
                {era === 'early' ? 'Early Modern' : era}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Track */}
        <div className="relative pl-6 sm:pl-10 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#d6a83d] before:via-[#3a3428] before:to-[#22212b] space-y-8">
          {filteredEvents.map((event) => {
            const matchedRuler = event.rulerName
              ? rulers.find(
                  (r) =>
                    r.name.toLowerCase().includes(event.rulerName!.toLowerCase()) ||
                    event.rulerName!.toLowerCase().includes(r.name.toLowerCase())
                )
              : null;
            const isExpanded = expandedId === event.id;

            return (
              <div key={event.id} className="relative group">
                {/* Timeline Dot Node */}
                <div className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-6 h-6 rounded-full bg-[#1b1710] border-2 border-[#d6a83d] flex items-center justify-center shadow-md shadow-[#d6a83d]/20 group-hover:scale-125 transition-transform">
                  <div className="w-2 h-2 rounded-full bg-[#e8bd5b]" />
                </div>

                {/* Event Card */}
                <div className="p-5 sm:p-6 rounded-2xl border border-[#2b2a36] bg-[#14141d] hover:border-[#5a4923] hover:shadow-xl transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#e8bd5b] px-2.5 py-0.5 rounded bg-[#241e12] border border-[#4a3b20]">
                        {event.year}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-[#aaa6a0]">
                        {getCategoryIcon(event.category)}
                        <span className="capitalize">{event.category}</span>
                      </div>
                    </div>

                    {matchedRuler && (
                      <button
                        onClick={() => {
                          royalAudio.playChime('click');
                          onSelectRulerByName(matchedRuler.name);
                        }}
                        className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#1a1720] border border-[#3a3542] hover:border-[#e8bd5b] text-xs font-semibold text-[#e8bd5b] hover:text-[#ffe39a] transition-all group/btn"
                      >
                        {matchedRuler.photo ? (
                          <span className="w-5 h-5 rounded-full overflow-hidden border border-[#d6a83d]/60 shrink-0 inline-block">
                            <img
                              src={matchedRuler.photo}
                              alt={matchedRuler.name}
                              className="w-full h-full object-cover object-top"
                            />
                          </span>
                        ) : (
                          <span>{matchedRuler.emoji}</span>
                        )}
                        <span>{event.rulerName}</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#f5f1e7] mb-2">
                    {event.title}
                  </h3>

                  <p className="text-sm text-[#cfcac2] leading-relaxed mb-3">
                    {event.desc}
                  </p>

                  {/* Impact Accordion or Box */}
                  <div className="p-3.5 rounded-xl bg-[#0f0e15] border border-[#252433] text-xs text-[#aaa6a0] leading-relaxed">
                    <span className="font-semibold text-[#e8bd5b] uppercase tracking-wider block mb-0.5">
                      Geopolitical Consequence:
                    </span>
                    <span>{event.impact}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
