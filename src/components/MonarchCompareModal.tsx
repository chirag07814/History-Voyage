import React, { useState } from 'react';
import { X, Scale, ArrowLeftRight, Check, Trophy, Swords, MapPin } from 'lucide-react';
import { Ruler } from '../types';
import { royalAudio } from '../utils/audio';

interface MonarchCompareModalProps {
  rulers: Ruler[];
  initialRulerIds: string[];
  onClose: () => void;
  onSelectRuler: (ruler: Ruler) => void;
}

export const MonarchCompareModal: React.FC<MonarchCompareModalProps> = ({
  rulers,
  initialRulerIds,
  onClose,
  onSelectRuler,
}) => {
  const [ruler1Id, setRuler1Id] = useState<string>(initialRulerIds[0] || rulers[0]?.id || 'alexander');
  const [ruler2Id, setRuler2Id] = useState<string>(
    initialRulerIds[1] || rulers.find((r) => r.id !== ruler1Id)?.id || rulers[1]?.id || 'ashoka'
  );

  const ruler1 = rulers.find((r) => r.id === ruler1Id) || rulers[0];
  const ruler2 = rulers.find((r) => r.id === ruler2Id) || rulers[1];

  const handleSwap = () => {
    royalAudio.playChime('click');
    const temp = ruler1Id;
    setRuler1Id(ruler2Id);
    setRuler2Id(temp);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-[#4b3d22] bg-[#14141d] p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={() => {
            royalAudio.playChime('click');
            onClose();
          }}
          aria-label="Close comparison"
          className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#3a3742] bg-[#1c1b26] hover:bg-[#252433] hover:border-[#e8bd5b] text-[#aaa6a0] hover:text-[#f5f1e7] flex items-center justify-center transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-[#2b2a36]">
          <Scale className="w-6 h-6 text-[#e8bd5b]" />
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#f5f1e7]">
              The Royal Diarchy: Sovereign Comparison
            </h2>
            <p className="text-xs text-[#aaa6a0]">
              Compare regnal duration, military records, territorial reach, and civilizational legacy.
            </p>
          </div>
        </div>

        {/* Selectors Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center mb-8">
          <div className="sm:col-span-5">
            <label className="block text-xs font-mono uppercase text-[#e8bd5b] mb-1.5">Monarch I</label>
            <select
              value={ruler1Id}
              onChange={(e) => {
                royalAudio.playChime('click');
                setRuler1Id(e.target.value);
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0e0e15] border border-[#3a3742] text-sm text-[#f5f1e7] font-serif focus:border-[#e8bd5b] cursor-pointer"
            >
              {rulers.map((r) => (
                <option key={r.id} value={r.id} disabled={r.id === ruler2Id}>
                  {r.emoji} {r.name} ({r.kingdom})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-1 flex justify-center">
            <button
              onClick={handleSwap}
              title="Swap Sovereigns"
              className="p-2 rounded-full border border-[#3a3742] bg-[#1a1925] hover:border-[#e8bd5b] text-[#aaa6a0] hover:text-[#e8bd5b] transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="sm:col-span-5">
            <label className="block text-xs font-mono uppercase text-[#e8bd5b] mb-1.5">Monarch II</label>
            <select
              value={ruler2Id}
              onChange={(e) => {
                royalAudio.playChime('click');
                setRuler2Id(e.target.value);
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0e0e15] border border-[#3a3742] text-sm text-[#f5f1e7] font-serif focus:border-[#e8bd5b] cursor-pointer"
            >
              {rulers.map((r) => (
                <option key={r.id} value={r.id} disabled={r.id === ruler1Id}>
                  {r.emoji} {r.name} ({r.kingdom})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison Matrix */}
        <div className="space-y-4">
          {/* Top Identity Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#171722] border border-[#3a3742] text-center flex flex-col items-center">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#d6a83d]/60 bg-[#121118] shadow-lg mb-2 flex items-center justify-center">
                {ruler1.photo ? (
                  <img
                    src={ruler1.photo}
                    alt={ruler1.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fb = e.currentTarget.parentElement?.querySelector('.cmp-fb-1');
                      if (fb) fb.classList.remove('hidden');
                    }}
                  />
                ) : null}
                <div className={`cmp-fb-1 ${ruler1.photo ? 'hidden' : ''} absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl select-none`}>
                  {ruler1.emoji}
                </div>
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[#ffe39a]">{ruler1.name}</h3>
              <span className="text-xs text-[#aaa6a0]">{ruler1.role}</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#171722] border border-[#3a3742] text-center flex flex-col items-center">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#d6a83d]/60 bg-[#121118] shadow-lg mb-2 flex items-center justify-center">
                {ruler2.photo ? (
                  <img
                    src={ruler2.photo}
                    alt={ruler2.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fb = e.currentTarget.parentElement?.querySelector('.cmp-fb-2');
                      if (fb) fb.classList.remove('hidden');
                    }}
                  />
                ) : null}
                <div className={`cmp-fb-2 ${ruler2.photo ? 'hidden' : ''} absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl select-none`}>
                  {ruler2.emoji}
                </div>
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[#ffe39a]">{ruler2.name}</h3>
              <span className="text-xs text-[#aaa6a0]">{ruler2.role}</span>
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="border border-[#2b2a36] rounded-2xl overflow-hidden divide-y divide-[#232230] text-sm">
            {/* Reign & Longevity */}
            <div className="grid grid-cols-2 p-4 bg-[#111119]">
              <div className="pr-4 border-r border-[#232230]">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Reign & Longevity</span>
                <span className="font-bold text-[#f5f1e7]">{ruler1.reignDurationYears} Years</span>{' '}
                <span className="text-xs text-[#aaa6a0]">({ruler1.years})</span>
              </div>
              <div className="pl-4">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Reign & Longevity</span>
                <span className="font-bold text-[#f5f1e7]">{ruler2.reignDurationYears} Years</span>{' '}
                <span className="text-xs text-[#aaa6a0]">({ruler2.years})</span>
              </div>
            </div>

            {/* Realm & Dynasty */}
            <div className="grid grid-cols-2 p-4 bg-[#14141d]">
              <div className="pr-4 border-r border-[#232230]">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Realm & Dynasty</span>
                <span className="font-semibold text-[#f5f1e7]">{ruler1.kingdom}</span>
                <span className="block text-xs text-[#aaa6a0] mt-0.5">{ruler1.dynasty}</span>
              </div>
              <div className="pl-4">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Realm & Dynasty</span>
                <span className="font-semibold text-[#f5f1e7]">{ruler2.kingdom}</span>
                <span className="block text-xs text-[#aaa6a0] mt-0.5">{ruler2.dynasty}</span>
              </div>
            </div>

            {/* Peak Reach */}
            <div className="grid grid-cols-2 p-4 bg-[#111119]">
              <div className="pr-4 border-r border-[#232230]">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Peak Territory</span>
                <span className="font-mono text-xs text-[#ded9d0]">{ruler1.territoryPeak || 'Extensive'}</span>
              </div>
              <div className="pl-4">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Peak Territory</span>
                <span className="font-mono text-xs text-[#ded9d0]">{ruler2.territoryPeak || 'Extensive'}</span>
              </div>
            </div>

            {/* Wars & Conflicts */}
            <div className="grid grid-cols-2 p-4 bg-[#14141d]">
              <div className="pr-4 border-r border-[#232230]">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1.5 flex items-center gap-1">
                  <Swords className="w-3.5 h-3.5" /> Wars ({ruler1.wars.length})
                </span>
                <ul className="text-xs text-[#cfcac2] space-y-1">
                  {ruler1.wars.map((w, i) => (
                    <li key={i} className="line-clamp-1">⚔️ {w}</li>
                  ))}
                </ul>
              </div>
              <div className="pl-4">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1.5 flex items-center gap-1">
                  <Swords className="w-3.5 h-3.5" /> Wars ({ruler2.wars.length})
                </span>
                <ul className="text-xs text-[#cfcac2] space-y-1">
                  {ruler2.wars.map((w, i) => (
                    <li key={i} className="line-clamp-1">⚔️ {w}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Historic Proclamation */}
            <div className="grid grid-cols-2 p-4 bg-[#111119]">
              <div className="pr-4 border-r border-[#232230]">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Proclamation</span>
                <p className="font-serif italic text-xs text-[#e8bd5b]">
                  &ldquo;{ruler1.quote}&rdquo;
                </p>
              </div>
              <div className="pl-4">
                <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-1">Proclamation</span>
                <p className="font-serif italic text-xs text-[#e8bd5b]">
                  &ldquo;{ruler2.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
