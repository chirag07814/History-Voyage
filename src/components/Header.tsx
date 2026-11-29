import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Crown, Sparkles, Scale } from 'lucide-react';
import { royalAudio } from '../utils/audio';

interface HeaderProps {
  onRandomRuler: () => void;
  onOpenCompare: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRandomRuler, onOpenCompare }) => {
  const [soundOn, setSoundOn] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const newState = royalAudio.toggleSound();
    setSoundOn(newState);
    if (newState) {
      royalAudio.playChime('click');
    }
  };

  const navLinks = [
    { label: 'Rulers', href: '#rulers' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Conquest Maps', href: '#maps' },
    { label: 'Family Trees', href: '#families' },
    { label: 'Royal Quiz', href: '#quiz' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#0b0b10]/90 backdrop-blur-md border-[#2b2a36] shadow-xl shadow-black/40'
          : 'bg-[#0b0b10]/70 backdrop-blur-sm border-[#2b2a36]/60'
      }`}
    >
      <div className="w-[min(1240px,94%)] mx-auto h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2.5 font-cinzel text-xl md:text-2xl font-bold tracking-wider text-[#f5f1e7] hover:text-white transition-colors whitespace-nowrap shrink-0 group bg-transparent"
        >
          <span className="text-2xl group-hover:scale-110 transition-transform select-none bg-transparent">
            👑
          </span>
          <span className="bg-transparent">
            Royal Archives
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#c8c3ba]" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => royalAudio.playChime('click')}
              className="hover:text-[#e8bd5b] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#e8bd5b]/40"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Utility controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              royalAudio.playChime('click');
              onOpenCompare();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#3a3742] bg-[#14141d] hover:border-[#e8bd5b]/60 hover:text-[#ffe39a] text-xs font-medium text-[#c8c3ba] transition-all whitespace-nowrap shrink-0"
            title="Compare two sovereigns side-by-side"
          >
            <Scale className="w-3.5 h-3.5 text-[#e8bd5b]" />
            <span>Compare</span>
          </button>

          <button
            onClick={() => {
              royalAudio.playChime('fanfare');
              onRandomRuler();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#d6a83d] to-[#f3d479] hover:from-[#e4b74e] hover:to-[#ffe39a] text-[#1a1409] font-bold text-xs md:text-sm shadow-md hover:shadow-lg hover:shadow-[#d6a83d]/20 transition-all active:scale-95 whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4 text-[#1a1409]" />
            <span>Surprise Me</span>
          </button>

          {/* Sound toggle */}
          <button
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute royal audio' : 'Enable royal audio'}
            className="w-9 h-9 rounded-xl border border-[#3a3742] bg-[#171720] hover:border-[#e8bd5b]/60 flex items-center justify-center text-[#c8c3ba] hover:text-[#e8bd5b] transition-colors shrink-0"
            title={soundOn ? 'Sound FX: Enabled' : 'Sound FX: Muted'}
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[#e8bd5b]" /> : <VolumeX className="w-4 h-4 opacity-60" />}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 rounded-xl border border-[#3a3742] bg-[#171720] hover:border-[#e8bd5b]/60 flex items-center justify-center text-[#c8c3ba] shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111119]/98 border-b border-[#2b2a36] backdrop-blur-xl px-6 py-5 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  royalAudio.playChime('click');
                  setMobileMenuOpen(false);
                }}
                className="text-[#f5f1e7] text-base font-medium py-2 px-3 rounded-lg hover:bg-[#1f1e2b] hover:text-[#e8bd5b] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#2b2a36] flex gap-3">
              <button
                onClick={() => {
                  onOpenCompare();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl border border-[#3a3742] bg-[#171720] text-sm font-semibold text-[#f5f1e7] flex items-center justify-center gap-2"
              >
                <Scale className="w-4 h-4 text-[#e8bd5b]" />
                <span>Compare Rulers</span>
              </button>
              <button
                onClick={() => {
                  onRandomRuler();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#d6a83d] to-[#f3d479] text-[#1a1409] text-sm font-bold flex items-center justify-center gap-2"
              >
                <span>Surprise Me</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
