export type Era = 'ancient' | 'medieval' | 'early' | 'modern';
export type RulerType = 'king' | 'queen';

export interface Ruler {
  id: string;
  name: string;
  role: string;
  era: Era;
  type: RulerType;
  years: string;
  reignStartYear: number; // for chronological sorting
  reignDurationYears: number;
  emoji: string;
  photo: string;
  kingdom: string;
  capital: string;
  dynasty: string;
  summary: string;
  quote: string;
  ach: string[];
  wars: string[];
  family: string;
  children?: string[];
  monuments?: string[];
  predecessor?: string;
  successor?: string;
  territoryPeak?: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  desc: string;
  era: Era;
  rulerName?: string;
  impact: string;
  category: 'conquest' | 'coronation' | 'cultural' | 'succession';
  photo?: string;
}

export interface EmpireWaypoint {
  name: string;
  coords: [number, number]; // [xPercent, yPercent] on map 0-100
  note: string;
  year?: string;
}

export interface EmpireData {
  id: string;
  name: string;
  ruler: string;
  label: string;
  desc: string;
  route: string;
  era: string;
  peakArea: string;
  peakPopulation: string;
  capital: string;
  color: string;
  pathD: string; // SVG path
  territoryD?: string; // SVG polygon / path
  waypoints: EmpireWaypoint[];
}

export interface FamilyMember {
  id: string;
  name: string;
  title?: string;
  dates: string;
  reign?: string;
  role: string;
  notes?: string;
  isMonarch?: boolean;
  photo?: string;
}

export interface FamilyDynasty {
  id: string;
  name: string;
  emblem: string;
  period: string;
  motto?: string;
  members: FamilyMember[];
  connections: { from: string; to: string; type: 'child' | 'spouse' | 'disputed' }[];
}

export interface Question {
  id: number;
  question: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
  rulerPhoto?: string;
  rulerName?: string;
}
