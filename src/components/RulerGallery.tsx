import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, Filter, ArrowUpDown, LayoutGrid, List, Scale, Check, ChevronRight } from 'lucide-react';
import { Ruler, Era, RulerType } from '../types';
import { royalAudio } from '../utils/audio';

interface RulerGalleryProps {
  rulers: Ruler[];
  onSelectRuler: (ruler: Ruler) => void;
  compareList: string[];
  onToggleCompare: (id: string) => void;
}

export const RulerGallery: React.FC<RulerGalleryProps> = ({
  rulers,
  onSelectRuler,
  compareList,
  onToggleCompare,
}) => {
  const [search, setSearch] = useState('');
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'chronological' | 'duration' | 'name'>('chronological');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut: pressing '/' focuses the search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredRulers = useMemo(() => {
    const q = search.toLowerCase().trim();
    return rulers
      .filter((r) => {
        const matchesEra = selectedEra === 'all' || r.era === selectedEra;
        const matchesType = selectedType === 'all' || r.type === selectedType;
        const matchesQuery =
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.kingdom.toLowerCase().includes(q) ||
          r.role.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.dynasty.toLowerCase().includes(q) ||
          r.ach.some((a) => a.toLowerCase().includes(q));

        return matchesEra && matchesType && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'chronological') {
          return a.reignStartYear - b.reignStartYear;
        }
        if (sortBy === 'duration') {
          return b.reignDurationYears - a.reignDurationYears;
        }
        return a.name.localeCompare(b.name);
      });
  }, [rulers, search, selectedEra, selectedType, sortBy]);

  const eraOptions: { label: string; value: string }[] = [
    { label: 'All Eras', value: 'all' },
    { label: 'Ancient', value: 'ancient' },
    { label: 'Medieval', value: 'medieval' },
    { label: 'Early Modern', value: 'early' },
    { label: 'Modern', value: 'modern' },
  ];

  const typeOptions: { label: string; value: string }[] = [
    { label: 'All Sovereigns', value: 'all' },
    { label: 'Kings & Emperors', value: 'king' },
    { label: 'Queens & Empresses', value: 'queen' },
  ];

  return (
    <section id="rulers" className="py-20 border-b border-[#2b2a36]/60">
      <div className="w-[min(1240px,94%)] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-[#e8bd5b] mb-2">
              Imperial Dossiers
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#f5f1e7]">
              The Royal Gallery
            </h2>
            <p className="text-sm text-[#aaa6a0] mt-1.5">
              Click any monarch to inspect their military campaigns, achievements, and imperial legacy.
            </p>
          </div>

          <div className="text-xs font-mono text-[#aaa6a0]">
            Showing <span className="text-[#e8bd5b] font-bold">{filteredRulers.length}</span> of {rulers.length} monarchs
          </div>
        </div>

        {/* Toolbar: Search, Filters, Sorters */}
        <div className="p-4 rounded-2xl bg-[#14141d] border border-[#2b2a36] mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#aaa6a0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sovereign, realm, victory, or dynasty..."
                className="w-full pl-10 pr-16 py-2.5 rounded-xl bg-[#0e0e15] border border-[#2b2a36] text-sm text-[#f5f1e7] placeholder-[#6b6761] focus:outline-none focus:border-[#e8bd5b] transition-colors"
              />
              {search ? (
                <button
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#aaa6a0] hover:text-[#f5f1e7]"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <span className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded border border-[#2b2a36] bg-[#171722] text-[10px] font-mono text-[#888]">
                  /
                </span>
              )}
            </div>

            {/* Sorter */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  aria-label="Sort rulers"
                  className="px-3 py-2.5 pr-8 rounded-xl bg-[#0e0e15] border border-[#2b2a36] text-xs font-medium text-[#c8c3ba] focus:outline-none focus:border-[#e8bd5b] appearance-none cursor-pointer"
                >
                  <option value="chronological">Sort: Chronological (Earliest)</option>
                  <option value="duration">Sort: Reign Longevity</option>
                  <option value="name">Sort: Name (A–Z)</option>
                </select>
                <ArrowUpDown className="w-3.5 h-3.5 text-[#aaa6a0] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* View Toggle */}
              <div className="flex items-center p-1 bg-[#0e0e15] rounded-xl border border-[#2b2a36]">
                <button
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === 'grid' ? 'bg-[#22212e] text-[#e8bd5b]' : 'text-[#888] hover:text-[#f5f1e7]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === 'list' ? 'bg-[#22212e] text-[#e8bd5b]' : 'text-[#888] hover:text-[#f5f1e7]'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Segmented Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#232230]">
            {/* Era Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-[#888] mr-1 hidden sm:inline">Era:</span>
              {eraOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    royalAudio.playChime('click');
                    setSelectedEra(opt.value);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedEra === opt.value
                      ? 'bg-[#d6a83d] text-[#141008] font-bold shadow-sm'
                      : 'bg-[#181822] text-[#c8c3ba] hover:text-white hover:bg-[#20202d]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-1.5">
              {typeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    royalAudio.playChime('click');
                    setSelectedType(opt.value);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedType === opt.value
                      ? 'bg-[#2a2738] text-[#ffe39a] border border-[#e8bd5b]/40 font-semibold'
                      : 'text-[#aaa6a0] hover:text-[#f5f1e7]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Monarch Cards */}
        {filteredRulers.length === 0 ? (
          <div className="p-16 text-center rounded-2xl border border-dashed border-[#2b2a36] bg-[#111119]/50">
            <div className="text-5xl mb-3">📜</div>
            <h3 className="text-xl font-serif font-bold text-[#f5f1e7]">No Sovereigns Found</h3>
            <p className="text-sm text-[#aaa6a0] max-w-md mx-auto mt-1 mb-5">
              No monarch in the archives matches &ldquo;{search}&rdquo;. Try another name, era, or clear your filters.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedEra('all');
                setSelectedType('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#1f1e2c] border border-[#3a3742] hover:border-[#e8bd5b] text-xs font-semibold text-[#f5f1e7]"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRulers.map((ruler) => {
              const isCompared = compareList.includes(ruler.id);
              return (
                <article
                  key={ruler.id}
                  onClick={() => {
                    royalAudio.playChime('click');
                    onSelectRuler(ruler);
                  }}
                  className="group relative rounded-2xl border border-[#2b2a36] bg-gradient-to-b from-[#171720] to-[#121219] p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5a4923] hover:shadow-2xl hover:shadow-black/70 flex flex-col justify-between"
                >
                  <div>
                    {/* Portrait Frame with Monarch Photo */}
                    <div className="relative h-48 rounded-xl overflow-hidden mb-5 border border-[#3a3020] bg-gradient-to-br from-[#29231a] to-[#17161d] group-hover:border-[#e8bd5b]/50 transition-colors">
                      {ruler.photo ? (
                        <img
                          src={ruler.photo}
                          alt={ruler.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 filter saturate-[0.95] contrast-[1.05]"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fallback = e.currentTarget.parentElement?.querySelector('.fallback-emoji');
                            if (fallback) fallback.classList.remove('hidden');
                          }}
                        />
                      ) : null}

                      {/* Emoji Fallback container */}
                      <div className={`fallback-emoji ${ruler.photo ? 'hidden' : ''} absolute inset-0 flex items-center justify-center text-7xl select-none filter drop-shadow-md group-hover:scale-110 transition-transform duration-300`}>
                        {ruler.emoji}
                      </div>

                      {/* Soft bottom vignette overlay to keep regnal tag legible */}
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121219] via-[#121219]/60 to-transparent pointer-events-none" />

                      {/* Era watermark */}
                      <div className="absolute top-3 left-3 text-[10px] font-mono tracking-widest uppercase text-[#e8bd5b]/90 bg-[#0e0e15]/85 px-2 py-0.5 rounded backdrop-blur-sm border border-[#3a3020]">
                        {ruler.era}
                      </div>

                      {/* Compare toggle button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          royalAudio.playChime('click');
                          onToggleCompare(ruler.id);
                        }}
                        title={isCompared ? 'Remove from compare' : 'Add to compare'}
                        className={`absolute top-3 right-3 p-1.5 rounded-lg border text-xs transition-colors backdrop-blur-sm z-10 ${
                          isCompared
                            ? 'bg-[#d6a83d] border-[#ffe39a] text-[#141008]'
                            : 'bg-[#111119]/85 border-[#3a3742] text-[#aaa6a0] hover:text-[#e8bd5b] hover:border-[#e8bd5b]'
                        }`}
                      >
                        <Scale className="w-3.5 h-3.5" />
                      </button>

                      {/* Regnal duration tag */}
                      <div className="absolute bottom-3 right-3 text-[11px] font-mono text-[#f5f1e7] bg-[#0e0e15]/90 px-2.5 py-0.5 rounded backdrop-blur-sm border border-[#2b2a36] z-10">
                        {ruler.reignDurationYears} yrs reign
                      </div>
                    </div>

                    {/* Zero-Pill Metadata Line */}
                    <div className="flex items-center gap-1.5 text-xs text-[#e8bd5b] font-medium tracking-wide mb-1.5">
                      <span>{ruler.role}</span>
                      <span aria-hidden="true" className="opacity-40">·</span>
                      <span className="font-mono text-[#aaa6a0]">{ruler.years}</span>
                    </div>

                    <h3 className="text-2xl font-serif font-bold text-[#f5f1e7] mb-2.5 group-hover:text-[#ffe39a] transition-colors">
                      {ruler.name}
                    </h3>

                    <p className="text-sm text-[#aaa6a0] leading-relaxed line-clamp-3 mb-5">
                      {ruler.summary}
                    </p>
                  </div>

                  {/* Card Footer: Unboxed metadata */}
                  <div className="pt-4 border-t border-[#232230] flex items-center justify-between text-xs text-[#8a867f]">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="text-[#c6c1b9] font-medium truncate">{ruler.kingdom}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ruler.ach.length} triumphs</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#e8bd5b] font-semibold group-hover:translate-x-1 transition-transform shrink-0">
                      <span>Dossier</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* List View */
          <div className="space-y-3">
            {filteredRulers.map((ruler) => {
              const isCompared = compareList.includes(ruler.id);
              return (
                <div
                  key={ruler.id}
                  onClick={() => {
                    royalAudio.playChime('click');
                    onSelectRuler(ruler);
                  }}
                  className="group p-4 rounded-xl border border-[#2b2a36] bg-[#14141d] hover:border-[#5a4923] hover:bg-[#1a1924] transition-all cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-[#29231a] to-[#17161d] border border-[#3a3020] flex items-center justify-center shrink-0">
                      {ruler.photo ? (
                        <img
                          src={ruler.photo}
                          alt={ruler.name}
                          className="w-full h-full object-cover object-top"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fb = e.currentTarget.parentElement?.querySelector('.list-fallback');
                            if (fb) fb.classList.remove('hidden');
                          }}
                        />
                      ) : null}
                      <span className={`list-fallback ${ruler.photo ? 'hidden' : ''} text-2xl select-none`}>
                        {ruler.emoji}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#e8bd5b]">
                        <span>{ruler.role}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#aaa6a0]">{ruler.years}</span>
                      </div>
                      <h3 className="text-lg font-serif font-bold text-[#f5f1e7] group-hover:text-[#ffe39a] truncate">
                        {ruler.name}
                      </h3>
                      <p className="text-xs text-[#aaa6a0] truncate hidden sm:block">
                        {ruler.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        royalAudio.playChime('click');
                        onToggleCompare(ruler.id);
                      }}
                      className={`p-2 rounded-lg border text-xs transition-colors ${
                        isCompared
                          ? 'bg-[#d6a83d] border-[#ffe39a] text-[#141008]'
                          : 'bg-[#181824] border-[#3a3742] text-[#aaa6a0] hover:text-[#e8bd5b]'
                      }`}
                    >
                      <Scale className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-1 text-xs text-[#e8bd5b] font-semibold">
                      <span className="hidden sm:inline">Dossier</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
