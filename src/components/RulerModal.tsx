import React, { useState, useEffect } from 'react';
import { X, Volume2, MapPin, Swords, Trophy, Users, Shield, Copy, Check, Scale } from 'lucide-react';
import { Ruler } from '../types';
import { royalAudio } from '../utils/audio';

interface RulerModalProps {
  ruler: Ruler | null;
  onClose: () => void;
  onNavigateToMap: (empireId: string) => void;
  onAddToCompare: (rulerId: string) => void;
}

export const RulerModal: React.FC<RulerModalProps> = ({
  ruler,
  onClose,
  onNavigateToMap,
  onAddToCompare,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'wars' | 'family'>('overview');
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [onClose]);

  if (!ruler) return null;

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToRead = `${ruler.name}, ${ruler.role}. ${ruler.summary}. Historic proclamation: ${ruler.quote}. Key triumphs include: ${ruler.ach.join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.95;
    utterance.pitch = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `${ruler.name} (${ruler.role}) - ${ruler.kingdom} (${ruler.years})\n${ruler.summary}\nQuote: "${ruler.quote}"`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#4b3d22] bg-[#14141d] p-6 sm:p-8 shadow-2xl shadow-black">
        {/* Close Button */}
        <button
          onClick={() => {
            royalAudio.playChime('click');
            onClose();
          }}
          aria-label="Close dossier"
          className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#3a3742] bg-[#1c1b26] hover:bg-[#252433] hover:border-[#e8bd5b] text-[#aaa6a0] hover:text-[#f5f1e7] flex items-center justify-center transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Monarch Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-[#2b2a36]">
          <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-2xl border-2 border-[#d6a83d]/60 bg-gradient-to-br from-[#29231a] to-[#15141a] overflow-hidden shrink-0 shadow-xl shadow-black/60 group">
            {ruler.photo ? (
              <img
                src={ruler.photo}
                alt={ruler.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fb = e.currentTarget.parentElement?.querySelector('.modal-fallback');
                  if (fb) fb.classList.remove('hidden');
                }}
              />
            ) : null}
            <div className={`modal-fallback ${ruler.photo ? 'hidden' : ''} absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl select-none`}>
              {ruler.emoji}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e8bd5b] mb-1">
              <span>{ruler.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#aaa6a0]">{ruler.years}</span>
            </div>
            <h2 id="modal-title" className="text-3xl sm:text-4xl font-serif font-bold text-[#f5f1e7] truncate">
              {ruler.name}
            </h2>
            <div className="text-sm text-[#c8c3ba] mt-0.5">
              Realm: <span className="font-semibold text-[#f5f1e7]">{ruler.kingdom}</span>
              {ruler.capital && (
                <>
                  {' '}
                  · Capital: <span className="font-mono text-[#e8bd5b]">{ruler.capital}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stat Pill Strips */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6">
          <div className="p-3 rounded-xl bg-[#1c1b25] border border-[#2b2a36]">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b]">Reign</span>
            <span className="block text-sm font-semibold text-[#f5f1e7] mt-0.5">{ruler.reignDurationYears} Years</span>
          </div>
          <div className="p-3 rounded-xl bg-[#1c1b25] border border-[#2b2a36]">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b]">Dynasty</span>
            <span className="block text-sm font-semibold text-[#f5f1e7] truncate mt-0.5">{ruler.dynasty}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#1c1b25] border border-[#2b2a36]">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b]">Era</span>
            <span className="block text-sm font-semibold text-[#f5f1e7] capitalize mt-0.5">{ruler.era}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#1c1b25] border border-[#2b2a36]">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b]">Max Reach</span>
            <span className="block text-xs font-mono text-[#c8c3ba] truncate mt-0.5">{ruler.territoryPeak || 'Substantial'}</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#2b2a36] gap-2 mb-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-[#292215] text-[#ffe39a] border border-[#e8bd5b]/40'
                : 'text-[#aaa6a0] hover:text-[#f5f1e7]'
            }`}
          >
            Overview & Quote
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'achievements'
                ? 'bg-[#292215] text-[#ffe39a] border border-[#e8bd5b]/40'
                : 'text-[#aaa6a0] hover:text-[#f5f1e7]'
            }`}
          >
            Triumphs ({ruler.ach.length})
          </button>
          <button
            onClick={() => setActiveTab('wars')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'wars'
                ? 'bg-[#292215] text-[#ffe39a] border border-[#e8bd5b]/40'
                : 'text-[#aaa6a0] hover:text-[#f5f1e7]'
            }`}
          >
            Wars & Conflicts ({ruler.wars.length})
          </button>
          <button
            onClick={() => setActiveTab('family')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'family'
                ? 'bg-[#292215] text-[#ffe39a] border border-[#e8bd5b]/40'
                : 'text-[#aaa6a0] hover:text-[#f5f1e7]'
            }`}
          >
            Dynastic Lineage
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-6 text-[#cfcac2]">
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <p className="text-base leading-relaxed text-[#dfdad2]">
                {ruler.summary}
              </p>

              {/* Historic Quote Box */}
              <div className="p-4 rounded-xl border border-[#4a3b20] bg-gradient-to-r from-[#211b11] to-[#17161f]">
                <span className="block text-xs uppercase tracking-wider font-bold text-[#e8bd5b] mb-1">
                  Historic Proclamation
                </span>
                <p className="font-serif italic text-lg text-[#f5f1e7]">
                  &ldquo;{ruler.quote}&rdquo;
                </p>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={handleSpeak}
                  className="px-3.5 py-2 rounded-xl border border-[#3a3742] bg-[#1a1924] hover:border-[#e8bd5b] text-xs font-semibold text-[#f5f1e7] flex items-center gap-2 transition-colors"
                >
                  <Volume2 className={`w-4 h-4 ${isSpeaking ? 'text-[#e8bd5b] animate-pulse' : ''}`} />
                  <span>{isSpeaking ? 'Halt Proclamation' : 'Listen Aloud'}</span>
                </button>

                <button
                  onClick={() => {
                    royalAudio.playChime('click');
                    onNavigateToMap(ruler.id);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-[#3a3742] bg-[#1a1924] hover:border-[#e8bd5b] text-xs font-semibold text-[#f5f1e7] flex items-center gap-2 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#e8bd5b]" />
                  <span>Inspect Empire Map</span>
                </button>

                <button
                  onClick={() => {
                    royalAudio.playChime('click');
                    onAddToCompare(ruler.id);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-[#3a3742] bg-[#1a1924] hover:border-[#e8bd5b] text-xs font-semibold text-[#f5f1e7] flex items-center gap-2 transition-colors"
                >
                  <Scale className="w-4 h-4 text-[#e8bd5b]" />
                  <span>Compare Sovereign</span>
                </button>

                <button
                  onClick={handleCopy}
                  className="px-3 py-2 rounded-xl border border-[#3a3742] bg-[#1a1924] hover:border-[#e8bd5b] text-xs font-semibold text-[#aaa6a0] hover:text-[#f5f1e7] flex items-center gap-1.5 transition-colors ml-auto"
                >
                  {copied ? <Check className="w-4 h-4 text-[#5fa477]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Share'}</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-4">
              <h4 className="text-sm uppercase tracking-wider font-bold text-[#e8bd5b] flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <span>Monuments & Historical Triumphs</span>
              </h4>
              <ul className="space-y-3">
                {ruler.ach.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#171722] border border-[#2b2a36]">
                    <span className="text-[#e8bd5b] font-bold text-sm shrink-0">✦</span>
                    <span className="text-sm leading-relaxed text-[#ded9d0]">{achievement}</span>
                  </li>
                ))}
              </ul>
              {ruler.monuments && (
                <div className="pt-3">
                  <span className="block text-xs uppercase tracking-wider text-[#888] mb-2 font-mono">
                    Architectural & Cultural Monuments:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ruler.monuments.map((m, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg bg-[#1f1e2c] border border-[#3a3742] text-xs text-[#d8d3c8]">
                        🏛️ {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'wars' && (
            <div className="space-y-4">
              <h4 className="text-sm uppercase tracking-wider font-bold text-[#e8bd5b] flex items-center gap-2">
                <Swords className="w-4 h-4" />
                <span>Major Wars & Military Campaigns</span>
              </h4>
              <ul className="space-y-3">
                {ruler.wars.map((war, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#171722] border border-[#2b2a36]">
                    <span className="text-[#b74a48] font-bold text-sm shrink-0">⚔️</span>
                    <span className="text-sm leading-relaxed text-[#ded9d0]">{war}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'family' && (
            <div className="space-y-4">
              <h4 className="text-sm uppercase tracking-wider font-bold text-[#e8bd5b] flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Dynastic Lineage & Succession</span>
              </h4>
              <div className="p-4 rounded-xl bg-[#171722] border border-[#2b2a36] space-y-3">
                <div>
                  <span className="block text-xs font-mono uppercase text-[#e8bd5b]">Line of Succession</span>
                  <p className="text-sm text-[#f5f1e7] font-serif font-semibold mt-1">{ruler.family}</p>
                </div>
                {ruler.predecessor && (
                  <div className="pt-2 border-t border-[#232230] flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[#888]">Predecessor:</span>{' '}
                      <span className="text-xs font-semibold text-[#ded9d0]">{ruler.predecessor}</span>
                    </div>
                    {ruler.predecessor.includes('Mary') && (
                      <div className="w-7 h-7 rounded-full overflow-hidden border border-[#d6a83d]/60 shrink-0" title="Mary I">
                        <img src="/assets/aistudio/Mary_I__Queen_of_England_8e5a7959.jpg" alt="Mary I" className="w-full h-full object-cover object-top" />
                      </div>
                    )}
                  </div>
                )}
                {ruler.successor && (
                  <div>
                    <span className="text-xs text-[#888]">Successor:</span>{' '}
                    <span className="text-xs font-semibold text-[#ded9d0]">{ruler.successor}</span>
                  </div>
                )}
                {ruler.id === 'elizabeth' && (
                  <div className="pt-2 border-t border-[#232230]">
                    <span className="block text-[11px] font-mono uppercase text-[#e8bd5b] mb-2">Tudor Predecessors & Kin</span>
                    <div className="grid grid-cols-4 gap-2">
                      <div className="p-2 rounded-xl bg-[#14141d] border border-[#2b2a36] text-center flex flex-col items-center">
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-[#d6a83d]/60 mb-1">
                          <img src="/assets/aistudio/HenryVII-Tudor_ab41733c.jpg" alt="Henry VII" className="w-full h-full object-cover object-top" />
                        </div>
                        <span className="text-[10px] font-serif font-bold text-[#f5f1e7] truncate w-full">Henry VII</span>
                        <span className="text-[9px] text-[#888]">Grandfather</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#14141d] border border-[#2b2a36] text-center flex flex-col items-center">
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-[#d6a83d]/60 mb-1">
                          <img src="/assets/aistudio/Henry-VIII-painting-Hans-Holbein-the-Younger-1540_7228a992.jpeg" alt="Henry VIII" className="w-full h-full object-cover object-top" />
                        </div>
                        <span className="text-[10px] font-serif font-bold text-[#f5f1e7] truncate w-full">Henry VIII</span>
                        <span className="text-[9px] text-[#888]">Father</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#14141d] border border-[#2b2a36] text-center flex flex-col items-center">
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-[#d6a83d]/60 mb-1">
                          <img src="/assets/aistudio/Edward_VI_of_England_46062290.jpg" alt="Edward VI" className="w-full h-full object-cover object-top" />
                        </div>
                        <span className="text-[10px] font-serif font-bold text-[#f5f1e7] truncate w-full">Edward VI</span>
                        <span className="text-[9px] text-[#888]">Half-Brother</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#14141d] border border-[#2b2a36] text-center flex flex-col items-center">
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-[#d6a83d]/60 mb-1">
                          <img src="/assets/aistudio/Mary_I__Queen_of_England_8e5a7959.jpg" alt="Mary I" className="w-full h-full object-cover object-top" />
                        </div>
                        <span className="text-[10px] font-serif font-bold text-[#f5f1e7] truncate w-full">Mary I</span>
                        <span className="text-[9px] text-[#888]">Half-Sister</span>
                      </div>
                    </div>
                  </div>
                )}
                {ruler.children && ruler.children.length > 0 && (
                  <div className="pt-2 border-t border-[#232230]">
                    <span className="block text-xs font-mono uppercase text-[#e8bd5b] mb-1.5">Offspring / Heirs</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ruler.children.map((c, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded bg-[#201f2d] text-xs text-[#cfcac2]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
