import React from 'react';
import { ArrowUp, Crown, ShieldCheck } from 'lucide-react';
import { royalAudio } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    royalAudio.playChime('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#2b2a36] bg-[#09090d] text-[#88837a] text-xs">
      <div className="w-[min(1240px,94%)] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2 font-cinzel text-sm font-bold text-[#f5f1e7]">
            <span>👑</span>
            <span>Royal Archives</span>
          </div>
          <span className="hidden sm:inline text-[#3a3742]" aria-hidden="true">|</span>
          <p className="max-w-xl leading-relaxed">
            An interactive educational repository. Historical records, regnal chronologies, and cartographic routes are synthesized for public research and exploration.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-[#e8bd5b]/80">
            <ShieldCheck className="w-4 h-4 text-[#e8bd5b]" />
            <span>Public Domain Historical Records</span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2.5 rounded-xl border border-[#3a3742] bg-[#14141d] hover:border-[#e8bd5b] hover:text-[#f5f1e7] transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
