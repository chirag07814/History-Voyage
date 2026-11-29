import React, { useState } from 'react';
import { Compass, MapPin, Globe, Flag, Users, Maximize2, Shield, ChevronRight } from 'lucide-react';
import { EmpireData, EmpireWaypoint, Ruler } from '../types';
import { royalAudio } from '../utils/audio';

interface EmpireMapSectionProps {
  empires: Record<string, EmpireData>;
  selectedEmpireId: string;
  onSelectEmpire: (id: string) => void;
  onSelectRulerByName: (name: string) => void;
}

export const EmpireMapSection: React.FC<EmpireMapSectionProps> = ({
  empires,
  selectedEmpireId,
  onSelectEmpire,
  onSelectRulerByName,
}) => {
  const currentEmpire = empires[selectedEmpireId] || empires['alexander'];
  const [activeWaypoint, setActiveWaypoint] = useState<EmpireWaypoint | null>(null);

  const rulerButtons = [
    {
      id: 'alexander',
      label: 'Alexander',
      emoji: '⚔️',
      photo: '/assets/aistudio/Alexander-the-Great-marble-bust-British-Museum_f64c30c3.webp',
    },
    {
      id: 'ashoka',
      label: 'Ashoka',
      emoji: '☸️',
      photo: '/assets/aistudio/ashoka_image_ca94028d.jpg',
    },
    {
      id: 'akbar',
      label: 'Akbar',
      emoji: '🏰',
      photo: '/assets/aistudio/akbar_images_db8b66b8.jpg',
    },
    {
      id: 'charlemagne',
      label: 'Charlemagne',
      emoji: '🛡️',
      photo: '/assets/aistudio/charlemagne_images.jpg',
    },
    {
      id: 'william',
      label: 'William I',
      emoji: '🏹',
      photo: '/assets/aistudio/william_the_conqueror_images_43712e45.jpg',
    },
    {
      id: 'british',
      label: 'Victoria',
      emoji: '🌍',
      photo: '/assets/aistudio/queen-victoria-1-1514485068_03913118.jpeg',
    },
  ];

  const currentRulerBtn = rulerButtons.find((r) => r.id === selectedEmpireId) || rulerButtons[0];

  return (
    <section id="maps" className="py-20 border-b border-[#2b2a36]/60">
      <div className="w-[min(1240px,94%)] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-[#e8bd5b] mb-2">
              Geopolitical Frontiers
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#f5f1e7]">
              🗺️ Empires & Conquests
            </h2>
            <p className="text-sm text-[#aaa6a0] mt-1.5">
              Choose a monarch to chart the vast lands they conquered, governed, or garrisoned.
            </p>
          </div>

          <div className="text-xs text-[#c8c3ba] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e8bd5b] pin-pulse" />
            <span>Interactive Expedition Route</span>
          </div>
        </div>

        {/* Ruler Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-6">
          {rulerButtons.map((r) => {
            const isActive = selectedEmpireId === r.id;
            return (
              <button
                key={r.id}
                onClick={() => {
                  royalAudio.playChime('click');
                  onSelectEmpire(r.id);
                  setActiveWaypoint(null);
                }}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#d6a83d] to-[#f3d479] text-[#1a1409] shadow-md shadow-[#d6a83d]/20 scale-105'
                    : 'bg-[#14141d] border border-[#3a3742] text-[#c8c3ba] hover:border-[#e8bd5b]/60 hover:text-[#f5f1e7]'
                }`}
              >
                {r.photo ? (
                  <span className="relative w-5 h-5 rounded-full overflow-hidden border border-current shrink-0 inline-block">
                    <img src={r.photo} alt={r.label} className="w-full h-full object-cover object-top" />
                  </span>
                ) : (
                  <span>{r.emoji}</span>
                )}
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Map Stage Card */}
        <div className="rounded-3xl border border-[#38343b] bg-gradient-to-br from-[#12161c] via-[#0e1217] to-[#0a0d11] p-4 sm:p-6 shadow-2xl relative overflow-hidden">
          {/* Map Header Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#232730]">
            <div className="flex items-center gap-3.5">
              {currentRulerBtn?.photo && (
                <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-[#d6a83d]/60 bg-[#161b22] shrink-0 shadow-lg">
                  <img
                    src={currentRulerBtn.photo}
                    alt={currentEmpire.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}
              <div>
                <span className="text-xs font-mono uppercase text-[#e8bd5b] tracking-wider">
                  {currentEmpire.era} · Imperial Sphere
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#f5f1e7]">
                  {currentEmpire.name}
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                royalAudio.playChime('click');
                onSelectRulerByName(currentEmpire.name);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#3a3742] bg-[#161b22] text-xs font-semibold text-[#e8bd5b] hover:border-[#e8bd5b] transition-colors self-start sm:self-auto"
            >
              <span>Inspect Dossier</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* SVG Vector Map Container */}
          <div className="relative w-full aspect-[16/9] md:aspect-[2.1/1] max-h-[500px] rounded-2xl overflow-hidden border border-[#2b303c] bg-[#0c1015]">
            <svg
              viewBox="0 0 1000 520"
              className="w-full h-full select-none"
              style={{ background: 'radial-gradient(ellipse at 50% 50%, #111720 0%, #080b0f 100%)' }}
            >
              {/* Defs for gradients & filters */}
              <defs>
                <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#7c7465" strokeWidth="0.5" strokeOpacity="0.18" />
                </pattern>

                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Grid background */}
              <rect width="1000" height="520" fill="url(#mapGrid)" />

              {/* Continents Base Vector Shapes */}
              {/* Europe */}
              <path
                d="M 230 110 L 320 90 L 370 120 L 380 170 L 340 210 L 290 220 L 250 180 L 220 150 Z"
                fill="#2c2a23"
                fillOpacity="0.38"
                stroke="#635942"
                strokeWidth="1"
                strokeOpacity="0.4"
              />
              <text x="290" y="150" fill="#a89f89" fillOpacity="0.4" fontSize="12" fontFamily="Georgia" letterSpacing="3">
                EUROPE
              </text>

              {/* British Isles */}
              <path
                d="M 260 130 L 285 120 L 290 145 L 275 160 L 255 150 Z"
                fill="#363328"
                fillOpacity="0.4"
                stroke="#8c7e5d"
                strokeWidth="0.8"
                strokeOpacity="0.5"
              />

              {/* Asia & Middle East */}
              <path
                d="M 370 120 L 520 90 L 720 100 L 880 150 L 860 260 L 750 300 L 680 260 L 580 230 L 460 220 L 410 240 L 380 170 Z"
                fill="#2b2922"
                fillOpacity="0.35"
                stroke="#635942"
                strokeWidth="1"
                strokeOpacity="0.4"
              />
              <text x="560" y="140" fill="#a89f89" fillOpacity="0.4" fontSize="14" fontFamily="Georgia" letterSpacing="4">
                ASIA
              </text>

              {/* Indian Subcontinent */}
              <path
                d="M 570 230 L 660 240 L 680 320 L 620 400 L 560 310 Z"
                fill="#332f25"
                fillOpacity="0.4"
                stroke="#8c7e5d"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
              <text x="600" y="310" fill="#baa982" fillOpacity="0.5" fontSize="12" fontFamily="Georgia" letterSpacing="3">
                INDIA
              </text>

              {/* Africa */}
              <path
                d="M 280 240 L 400 240 L 450 310 L 440 440 L 370 480 L 300 420 L 260 310 Z"
                fill="#28261e"
                fillOpacity="0.32"
                stroke="#635942"
                strokeWidth="1"
                strokeOpacity="0.4"
              />
              <text x="340" y="350" fill="#a89f89" fillOpacity="0.4" fontSize="13" fontFamily="Georgia" letterSpacing="4">
                AFRICA
              </text>

              {/* Australia / Oceania outline */}
              <path
                d="M 780 380 L 870 370 L 910 430 L 860 480 L 770 450 Z"
                fill="#26241d"
                fillOpacity="0.25"
                stroke="#544c38"
                strokeWidth="0.8"
                strokeOpacity="0.3"
              />

              {/* Americas hints */}
              <path
                d="M 50 120 L 140 100 L 120 220 L 70 240 Z"
                fill="#26241d"
                fillOpacity="0.2"
                stroke="#544c38"
                strokeWidth="0.8"
                strokeOpacity="0.3"
              />

              {/* Territory Overlay Shape for Current Empire */}
              {currentEmpire.territoryD && (
                <path
                  d={currentEmpire.territoryD}
                  fill={currentEmpire.color}
                  fillOpacity="0.16"
                  stroke={currentEmpire.color}
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  filter="url(#glow)"
                  className="transition-all duration-700"
                />
              )}

              {/* Animated Expedition Route Path */}
              <path
                d={currentEmpire.pathD}
                fill="none"
                stroke={currentEmpire.color}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-route filter drop-shadow-[0_0_8px_rgba(232,189,91,0.6)]"
              />

              {/* Waypoint Markers */}
              {currentEmpire.waypoints.map((wp, idx) => {
                const cx = (wp.coords[0] / 100) * 1000;
                const cy = (wp.coords[1] / 100) * 520;
                const isSelected = activeWaypoint?.name === wp.name;

                return (
                  <g
                    key={wp.name}
                    className="cursor-pointer group"
                    onClick={() => {
                      royalAudio.playChime('click');
                      setActiveWaypoint(wp);
                    }}
                  >
                    {/* Pulsing outer aura */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? '14' : '9'}
                      fill={currentEmpire.color}
                      fillOpacity="0.25"
                      className="group-hover:scale-150 transition-all origin-center"
                    />

                    {/* Core pin point */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? '6' : '4.5'}
                      fill="#0b0b10"
                      stroke={currentEmpire.color}
                      strokeWidth={isSelected ? '3' : '2'}
                      className="group-hover:stroke-white transition-all"
                    />

                    {/* Waypoint label */}
                    <text
                      x={cx}
                      y={cy - 12}
                      textAnchor="middle"
                      fill={isSelected ? '#ffe39a' : '#ded9d0'}
                      fontSize={isSelected ? '12' : '10'}
                      fontWeight="bold"
                      fontFamily="system-ui, sans-serif"
                      className="select-none pointer-events-none drop-shadow-md"
                    >
                      {wp.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Route Marquee Label at Bottom */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-3 px-4 py-2 rounded-xl bg-[#14141df0] border border-[#5b4a25] backdrop-blur-md text-xs sm:text-sm text-[#ffe39a] font-medium shadow-lg max-w-[92%] truncate text-center">
              📍 {currentEmpire.label}
            </div>

            {/* Active Waypoint Floating Popover */}
            {activeWaypoint && (
              <div className="absolute top-4 right-4 max-w-xs p-4 rounded-xl border border-[#e8bd5b]/60 bg-[#14141df2] backdrop-blur-md shadow-2xl animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-serif font-bold text-sm text-[#ffe39a]">{activeWaypoint.name}</span>
                  <button
                    onClick={() => setActiveWaypoint(null)}
                    aria-label="Close waypoint note"
                    className="text-[#aaa6a0] hover:text-white text-xs"
                  >
                    ✕
                  </button>
                </div>
                {activeWaypoint.year && (
                  <span className="inline-block font-mono text-[11px] text-[#e8bd5b] mb-1.5">{activeWaypoint.year}</span>
                )}
                <p className="text-xs text-[#cfcac2] leading-relaxed">{activeWaypoint.note}</p>
              </div>
            )}
          </div>

          {/* Empire Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5">
            <div className="p-4 rounded-xl bg-[#161a22] border border-[#2b303c]">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b] mb-1">
                Sovereign Realm
              </span>
              <span className="block text-sm font-semibold text-[#f5f1e7] leading-snug">
                {currentEmpire.name}
              </span>
              <p className="text-xs text-[#aaa6a0] mt-1 line-clamp-2">{currentEmpire.desc}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#161a22] border border-[#2b303c]">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b] mb-1">
                Expedition Axis
              </span>
              <span className="block text-xs font-mono text-[#f5f1e7] leading-relaxed line-clamp-3">
                {currentEmpire.route}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#161a22] border border-[#2b303c]">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b] mb-1">
                Peak Land Area
              </span>
              <span className="block text-lg font-serif font-bold text-[#e8bd5b] tabular-nums">
                {currentEmpire.peakArea}
              </span>
              <span className="block text-xs text-[#aaa6a0] mt-0.5">Capital: {currentEmpire.capital}</span>
            </div>

            <div className="p-4 rounded-xl bg-[#161a22] border border-[#2b303c]">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-[#e8bd5b] mb-1">
                Population & Reach
              </span>
              <span className="block text-sm font-semibold text-[#f5f1e7] leading-snug">
                {currentEmpire.peakPopulation}
              </span>
              <span className="block text-xs text-[#aaa6a0] mt-1">
                Click any waypoint above to inspect local historical events.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
