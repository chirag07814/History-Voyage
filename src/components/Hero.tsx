import React, { useState, useEffect } from 'react';
import { ArrowDown, Sparkles, Scale, BookOpen, Quote } from 'lucide-react';
import { royalAudio } from '../utils/audio';

interface HeroProps {
  onExploreClick: () => void;
  onRandomRuler: () => void;
  onOpenCompare: () => void;
}

const PROCLAMATIONS = [
  {
    quote: 'I have the heart and stomach of a king, and of a king of England too.',
    author: 'Queen Elizabeth I',
    photo: '/assets/aistudio/queen_elizabeth_images_dcb4016e.jpg',
  },
  {
    quote: 'There is nothing impossible to him who will try.',
    author: 'Alexander the Great',
    photo: '/assets/aistudio/Alexander-the-Great-marble-bust-British-Museum_f64c30c3.webp',
  },
  {
    quote: 'All men are my children. What I desire for my own children, I desire for all men.',
    author: 'Emperor Ashoka',
    photo: '/assets/aistudio/ashoka_image_ca94028d.jpg',
  },
  {
    quote: 'The pursuit of reason and rejection of traditionalism are beyond need of argument.',
    author: 'Akbar the Great',
    photo: '/assets/aistudio/akbar_images_db8b66b8.jpg',
  },
  {
    quote: 'To have another language is to possess a second soul.',
    author: 'Charlemagne',
    photo: '/assets/aistudio/charlemagne_images.jpg',
  },
  {
    quote: 'I have lived in war, and now I must account for the blood I have shed.',
    author: 'William the Conqueror',
    photo: '/assets/aistudio/william_the_conqueror_images_43712e45.jpg',
  },
  {
    quote: 'I will not be triumphed over.',
    author: 'Cleopatra VII',
    photo: '/assets/aistudio/cleopatra-vii_8fe94ea5.jpg',
  },
  {
    quote: 'We are not interested in the possibilities of defeat; they do not exist.',
    author: 'Queen Victoria',
    photo: '/assets/aistudio/queen-victoria-1-1514485068_03913118.jpeg',
  },
];

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onRandomRuler, onOpenCompare }) => {
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveQuoteIdx((prev) => (prev + 1) % PROCLAMATIONS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const currentProclamation = PROCLAMATIONS[activeQuoteIdx];

  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#2b2a36]/60">
      {/* Ambient Radial Gradients */}
      <div
        className="absolute top-0 right-1/4 w-[600px] h-[450px] bg-gradient-to-b from-[#d6a83d]/8 via-[#d6a83d]/2 to-transparent blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 left-1/3 w-[300px] h-[300px] bg-[#e8bd5b]/5 rounded-full blur-2xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="w-[min(1240px,94%)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.25em] text-[#e8bd5b] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#e8bd5b]" />
              <span>History, Power & Sovereignty</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-serif font-extrabold leading-[1.05] tracking-tight text-[#f5f1e7] mb-6 [text-wrap:balance]">
              Kings & <span className="text-gold-gradient">Queens</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#c0bcb6] leading-relaxed max-w-2xl mb-8">
              Step inside the definitive imperial archive. Explore history’s most influential sovereigns, their conquests,
              dynastic lineages, pivotal turning points, and cultural legacies — then test how well you know the crowns of the ages.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <button
                onClick={() => {
                  royalAudio.playChime('click');
                  onExploreClick();
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#d6a83d] to-[#f3d479] hover:from-[#e4b74e] hover:to-[#ffe39a] text-[#1a1409] font-bold text-sm shadow-lg shadow-[#d6a83d]/20 hover:shadow-[#d6a83d]/35 transition-all flex items-center justify-center gap-2 group active:scale-95"
              >
                <span>Explore the Rulers</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={() => {
                  royalAudio.playChime('fanfare');
                  onRandomRuler();
                }}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-[#3a3742] bg-[#14141d] hover:border-[#e8bd5b] hover:bg-[#1c1b27] text-[#f5f1e7] font-semibold text-sm transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-[#e8bd5b]" />
                <span>Surprise Me</span>
              </button>

              <button
                onClick={() => {
                  royalAudio.playChime('click');
                  onOpenCompare();
                }}
                className="w-full sm:w-auto px-4 py-3.5 rounded-xl border border-[#3a3742] bg-[#14141d]/70 hover:border-[#e8bd5b]/60 text-[#c8c3ba] hover:text-[#ffe39a] text-sm font-medium transition-all flex items-center justify-center gap-2"
              >
                <Scale className="w-4 h-4 text-[#e8bd5b]" />
                <span>Compare Sovereigns</span>
              </button>
            </div>

            {/* Daily Historic Proclamation Banner */}
            <div className="w-full p-4 rounded-xl border border-[#3a3020] bg-gradient-to-r from-[#1b1710] to-[#14141d] flex items-center gap-4 text-sm text-[#d8d3c8]">
              {currentProclamation.photo ? (
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#d6a83d]/70 bg-[#201c18] shrink-0 shadow-md">
                  <img
                    src={currentProclamation.photo}
                    alt={currentProclamation.author}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <Quote className="w-5 h-5 text-[#e8bd5b] shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="italic text-[#eae4d8] leading-relaxed transition-opacity duration-300">
                  “{currentProclamation.quote}”
                </p>
                <div className="text-xs uppercase tracking-wider font-semibold text-[#e8bd5b] mt-1">
                  — {currentProclamation.author}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Crown Centerpiece Medallion */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-square rounded-3xl border border-[#2b2a36] bg-[#111119] p-8 flex flex-col items-center justify-center shadow-2xl shadow-black/90 group hover:border-[#3d3a4b] transition-all duration-500">
              {/* Outer decorative ring */}
              <div
                className="absolute inset-4 rounded-2xl border border-white/5 pointer-events-none group-hover:border-white/10 transition-colors"
                aria-hidden="true"
              />

              {/* Decorative Corner Filigrees */}
              <div className="absolute top-4 left-4 text-[#8a857b] text-xs font-cinzel">✦ MCMLXVI</div>
              <div className="absolute bottom-4 right-4 text-[#8a857b] text-xs font-cinzel">ROYAL ARCHIVES ✦</div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border border-[#3a3744] shadow-xl group-hover:scale-105 group-hover:border-[#524e60] transition-all duration-500 mb-3 bg-[#0c0c12]">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image_4xal3y4xal3y4xal_c8b97098.png"
                    alt="Imperial Crown of Sovereignty on Velvet Cushion"
                    className="w-full h-full object-cover object-center select-none filter contrast-105 drop-shadow-md"
                  />
                </div>
                <div className="font-cinzel text-lg font-bold tracking-widest uppercase text-[#f5f1e7]">
                  Imperium & Regalia
                </div>
                <p className="text-xs text-[#aaa6a0] max-w-[260px] mt-1.5 leading-relaxed">
                  Crowns worn by conquest, divine mandate, or constitutional legacy.
                </p>
              </div>

              {/* Clean badge */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#181824] border border-[#323040] text-[11px] font-mono tracking-wider text-[#d0cbbe]">
                HISTORICAL SOVEREIGNTY
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column KPI Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 pt-8 border-t border-[#2b2a36]/70">
          <div className="p-5 rounded-2xl border border-[#2b2a36] bg-[#111119] hover:border-[#3d3849] transition-colors">
            <span className="block text-3xl sm:text-4xl font-serif font-bold text-[#e8bd5b] tabular-nums">8</span>
            <span className="block text-xs uppercase tracking-wider text-[#918d87] mt-1">Featured Sovereigns</span>
          </div>
          <div className="p-5 rounded-2xl border border-[#2b2a36] bg-[#111119] hover:border-[#3d3849] transition-colors">
            <span className="block text-3xl sm:text-4xl font-serif font-bold text-[#e8bd5b] tabular-nums">5,000+</span>
            <span className="block text-xs uppercase tracking-wider text-[#918d87] mt-1">Years of Monarchy</span>
          </div>
          <div className="p-5 rounded-2xl border border-[#2b2a36] bg-[#111119] hover:border-[#3d3849] transition-colors">
            <span className="block text-3xl sm:text-4xl font-serif font-bold text-[#e8bd5b] tabular-nums">12</span>
            <span className="block text-xs uppercase tracking-wider text-[#918d87] mt-1">Pivotal Turning Points</span>
          </div>
          <div className="p-5 rounded-2xl border border-[#2b2a36] bg-[#111119] hover:border-[#3d3849] transition-colors">
            <span className="block text-3xl sm:text-4xl font-serif font-bold text-[#e8bd5b] tabular-nums">10</span>
            <span className="block text-xs uppercase tracking-wider text-[#918d87] mt-1">Archival Quiz Challenges</span>
          </div>
        </div>
      </div>
    </section>
  );
};
