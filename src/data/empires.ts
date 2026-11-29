import { EmpireData } from '../types';

export const EMPIRE_DATA: Record<string, EmpireData> = {
  alexander: {
    id: 'alexander',
    name: 'Alexander the Great',
    ruler: 'Alexander III of Macedon',
    label: 'Macedon → Egypt → Persia → Central Asia → India',
    desc: 'Unbroken 20,000-mile military expedition dismantling the Achaemenid Persian Empire and inaugurating the Hellenistic Era.',
    route: 'Pella (Macedon) → Granicus → Tyre → Alexandria → Gaugamela → Babylon → Persepolis → Sogdian Rock → Hydaspes (Punjab)',
    era: '336–323 BCE',
    peakArea: '5,200,000 km²',
    peakPopulation: '50 Million (approx. 20% of world population)',
    capital: 'Pella, Alexandria & Babylon',
    color: '#d6a83d',
    pathD: 'M 320 180 L 360 195 L 380 230 L 400 280 L 460 230 L 480 250 L 520 280 L 580 240 L 620 270',
    territoryD: 'M 300 170 C 350 160, 420 180, 460 210 C 520 210, 580 220, 640 260 C 630 300, 560 300, 500 290 C 440 310, 380 300, 350 250 Z',
    waypoints: [
      { name: 'Pella (Macedon)', coords: [32, 34], year: '336 BCE', note: 'Ancestral capital from where Alexander departed with 35,000 soldiers.' },
      { name: 'Granicus River', coords: [36, 37], year: '334 BCE', note: 'First major victory against Persian satraps on Asian soil.' },
      { name: 'Siege of Tyre', coords: [38, 44], year: '332 BCE', note: 'Legendary seven-month causeway siege of the island fortress.' },
      { name: 'Alexandria (Egypt)', coords: [40, 53], year: '331 BCE', note: 'Founded the immortal port city; visited Oracle of Amun at Siwa Oasis.' },
      { name: 'Gaugamela', coords: [46, 44], year: '331 BCE', note: 'Decisive masterstroke routing Darius III; claimed the Persian crown.' },
      { name: 'Babylon & Persepolis', coords: [48, 48], year: '331–330 BCE', note: 'Occupied the Persian ceremonial capital and seized imperial treasuries.' },
      { name: 'Sogdiana & Bactria', coords: [58, 46], year: '328 BCE', note: 'Mountain fortress campaign; married Bactrian princess Roxana.' },
      { name: 'Hydaspes River (Punjab)', coords: [62, 51], year: '326 BCE', note: 'Fought King Porus’s war elephants; army mutinied at the Hyphasis River.' }
    ]
  },
  ashoka: {
    id: 'ashoka',
    name: 'Ashoka the Great',
    ruler: 'Emperor Ashoka Maurya',
    label: 'Magadha Heartland → Kalinga → Subcontinent Edict Pillars',
    desc: 'The greatest realm of ancient South Asia, transformed from brutal imperial warfare to universal welfare and moral edicts (Dhamma).',
    route: 'Pataliputra → Kalinga → Taxila → Sanchi → Girnar → Suvarnagiri → Kandahar',
    era: 'c. 268–232 BCE',
    peakArea: '5,000,000 km²',
    peakPopulation: '30–35 Million',
    capital: 'Pataliputra (modern Patna)',
    color: '#5fa477',
    pathD: 'M 640 280 L 670 330 L 610 320 L 590 350 L 580 260 L 550 240',
    territoryD: 'M 540 240 C 600 230, 660 250, 680 290 C 690 340, 650 390, 620 400 C 580 390, 570 330, 540 280 Z',
    waypoints: [
      { name: 'Pataliputra (Patna)', coords: [64, 53], year: 'c. 268 BCE', note: 'Imperial Mauryan capital with vast wooden palisades on the Ganges.' },
      { name: 'Kalinga (Odisha)', coords: [67, 63], year: 'c. 261 BCE', note: 'Site of catastrophic warfare that catalyzed Ashoka’s conversion to Buddhism.' },
      { name: 'Sanchi Stupa', coords: [61, 61], year: 'c. 250 BCE', note: 'Commissioned the Great Stupa to house relics of the Buddha.' },
      { name: 'Girnar Rock Edict', coords: [58, 67], year: 'c. 257 BCE', note: 'Carved major 14 rock edicts on religious tolerance and botanical gardens.' },
      { name: 'Taxila (Takshashila)', coords: [58, 50], year: 'c. 260 BCE', note: 'Ancient center of higher learning and gateway to Central Asian trade.' },
      { name: 'Kandahar (Afghanistan)', coords: [55, 46], year: 'c. 258 BCE', note: 'Bilingual Greek and Aramaic rock inscriptions discovered here.' }
    ]
  },
  akbar: {
    id: 'akbar',
    name: 'Akbar the Great',
    ruler: 'Jalal-ud-din Muhammad Akbar',
    label: 'Delhi → Rajputana → Gujarat → Bengal → Deccan Frontier',
    desc: 'Tripled Mughal imperial boundaries, instituted religious equality (Sulh-i-Kul), and organized the sophisticated Mansabdari administration.',
    route: 'Panipat → Delhi → Agra → Chittorgarh → Fatehpur Sikri → Gujarat → Bengal → Kashmir → Deccan',
    era: '1556–1605',
    peakArea: '4,000,000 km²',
    peakPopulation: '100+ Million (1/4 of humanity)',
    capital: 'Agra, Fatehpur Sikri & Lahore',
    color: '#e0534c',
    pathD: 'M 590 270 L 610 290 L 580 320 L 660 300 L 570 230 L 600 350',
    territoryD: 'M 550 240 C 600 230, 670 260, 670 310 C 650 360, 590 370, 560 330 C 540 290, 540 260, 550 240 Z',
    waypoints: [
      { name: 'Panipat', coords: [59, 51], year: '1556', note: 'Second Battle of Panipat securing the restoration of the Mughal throne.' },
      { name: 'Agra & Fatehpur Sikri', coords: [61, 55], year: '1571', note: 'Built the red sandstone ceremonial capital and the Ibadat Khana for interfaith debate.' },
      { name: 'Chittorgarh', coords: [58, 58], year: '1568', note: 'Fierce siege of the Rajput fortress, followed by diplomatic marital alliances.' },
      { name: 'Gujarat Ports', coords: [57, 63], year: '1573', note: 'Annexed lucrative maritime ports connected to Mecca pilgrimage and European trade.' },
      { name: 'Bengal Sultanate', coords: [66, 57], year: '1576', note: 'Conquered the fertile delta of Bengal, adding immense agricultural tax revenues.' },
      { name: 'Kashmir Valley', coords: [57, 44], year: '1586', note: 'Incorporated Kashmir into the empire, creating royal terraced gardens.' }
    ]
  },
  charlemagne: {
    id: 'charlemagne',
    name: 'Charlemagne',
    ruler: 'Carolus Magnus / Charles the Great',
    label: 'Aachen → Saxony → Lombardy → Rome → Spanish March',
    desc: 'Unified the Frankish realm across modern France, Germany, the Low Countries, and Italy, crowned the first western Roman Emperor in 800.',
    route: 'Aachen → Saxony (Verden) → Pavia (Lombardy) → Rome → Pyrenees (Roncevaux) → Bavaria',
    era: '768–814',
    peakArea: '1,112,000 km²',
    peakPopulation: '15 Million',
    capital: 'Aachen',
    color: '#60a5fa',
    pathD: 'M 290 160 L 320 140 L 300 210 L 310 240 L 260 210 L 330 180',
    territoryD: 'M 260 160 C 300 130, 350 140, 350 180 C 340 230, 310 260, 280 240 C 250 220, 240 180, 260 160 Z',
    waypoints: [
      { name: 'Aachen Palace', coords: [29, 30], year: '794', note: 'Imperial residence, site of the Palatine Chapel, and academic hub of Alcuin of York.' },
      { name: 'Saxony (Verden)', coords: [32, 26], year: '772–804', note: 'Thirty-two-year bloody campaign ending in Christianization and annexation.' },
      { name: 'Pavia (Lombardy)', coords: [30, 40], year: '774', note: 'Captured the Iron Crown of Lombardy after the Siege of Pavia.' },
      { name: 'Old St. Peter’s (Rome)', coords: [31, 46], year: '800', note: 'Crowned Emperor of the Romans by Pope Leo III on Christmas Day.' },
      { name: 'Roncevaux Pass', coords: [26, 40], year: '778', note: 'Pyrenean rear-guard ambush immortalized in The Song of Roland.' }
    ]
  },
  william: {
    id: 'william',
    name: 'William the Conqueror',
    ruler: 'William I (King of England & Duke of Normandy)',
    label: 'Normandy → Pevensey → Hastings → London → York',
    desc: 'Crossed the English Channel to claim the English crown at Hastings, forging the Anglo-Norman dynasty and commissioning the Domesday Book.',
    route: 'Rouen → Dives-sur-Mer → Pevensey Bay → Hastings → Dover → London → York',
    era: '1066–1087',
    peakArea: '170,000 km²',
    peakPopulation: '2.5 Million',
    capital: 'Winchester, London & Rouen',
    color: '#f97316',
    pathD: 'M 270 170 L 275 160 L 285 150 L 280 130',
    territoryD: 'M 265 140 C 285 130, 295 150, 290 175 C 275 185, 260 170, 265 140 Z',
    waypoints: [
      { name: 'Rouen (Normandy)', coords: [27, 32], year: '1066', note: 'Capital of the Duchy of Normandy where the invasion fleet was organized.' },
      { name: 'Pevensey Bay', coords: [27.5, 30.5], year: '1066', note: 'Landed invasion army of 7,000 soldiers and warhorses on 28 September.' },
      { name: 'Battle of Hastings', coords: [28, 29.5], year: '14 Oct 1066', note: 'Decisive battle where King Harold Godwinson was slain on Senlac Hill.' },
      { name: 'London (Westminster Abbey)', coords: [28.5, 28], year: 'Christmas 1066', note: 'Crowned King of England; commenced construction of the Tower of London.' },
      { name: 'York (Harrying of the North)', coords: [28, 25], year: '1069–1070', note: 'Ruthless scorched-earth military campaign subduing northern rebellion.' }
    ]
  },
  british: {
    id: 'british',
    name: 'Queen Victoria',
    ruler: 'Queen Victoria (Empress of India)',
    label: 'London → Gibraltar → Suez → Bombay → Cape Town → Sydney',
    desc: 'The largest global empire in human history: a transoceanic network spanning six continents linked by steamship, telegraph, and royal governors.',
    route: 'London → Gibraltar → Malta → Suez Canal → Bombay / Calcutta → Singapore → Sydney → Cape Town → Halifax',
    era: '1837–1901',
    peakArea: '35,500,000 km²',
    peakPopulation: '400+ Million (one-quarter of the globe)',
    capital: 'London (Whitehall & Buckingham Palace)',
    color: '#c084fc',
    pathD: 'M 280 150 L 250 230 L 320 250 L 400 270 L 610 320 L 730 380 L 860 450',
    territoryD: 'M 250 140 C 350 120, 600 200, 750 350 C 850 420, 500 500, 300 450 Z',
    waypoints: [
      { name: 'London (Westminster)', coords: [28, 28], year: '1837', note: 'Imperial seat, Parliament, Crystal Palace, and Queen’s coronation.' },
      { name: 'Suez Canal (Egypt)', coords: [40, 52], year: '1875', note: 'Disraeli purchased 44% canal shares, safeguarding the maritime route to India.' },
      { name: 'Bombay & Calcutta (India)', coords: [61, 62], year: '1876', note: 'Victoria proclaimed Empress of India (Kaisar-i-Hind).' },
      { name: 'Singapore', coords: [73, 73], year: '1867', note: 'Crown colony anchor at the Straits of Malacca connecting Pacific trade.' },
      { name: 'Sydney & Melbourne', coords: [86, 86], year: '1901', note: 'Commonwealth of Australia established under the Crown.' },
      { name: 'Cape Town (South Africa)', coords: [36, 88], year: '1899', note: 'Strategic southern Atlantic-Indian Ocean maritime coaling station.' }
    ]
  }
};
