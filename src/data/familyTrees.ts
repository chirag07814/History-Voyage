import { FamilyDynasty } from '../types';

export const FAMILY_DYNASTIES: FamilyDynasty[] = [
  {
    id: 'tudor',
    name: 'The House of Tudor',
    emblem: '🌹',
    period: '1485–1603 (118 Years)',
    motto: 'Dieu et mon droit (God and my right)',
    members: [
      {
        id: 'henry7',
        name: 'Henry VII',
        dates: '1457–1509',
        reign: '1485–1509',
        role: 'Founder of the Tudor Dynasty',
        isMonarch: true,
        photo: '/assets/aistudio/HenryVII-Tudor_ab41733c.jpg',
        notes: 'Won the crown on Bosworth Field, ending the Wars of the Roses and uniting Lancaster and York by marrying Elizabeth of York.'
      },
      {
        id: 'henry8',
        name: 'Henry VIII',
        dates: '1491–1547',
        reign: '1509–1547',
        role: 'Second Tudor Monarch',
        isMonarch: true,
        photo: '/assets/aistudio/Henry-VIII-painting-Hans-Holbein-the-Younger-1540_7228a992.jpeg',
        notes: 'Famous for his six marriages, founding the Royal Navy, and breaking with the Papacy to establish the Church of England.'
      },
      {
        id: 'edward6',
        name: 'Edward VI',
        dates: '1537–1553',
        reign: '1547–1553',
        role: 'Son of Henry VIII & Jane Seymour',
        isMonarch: true,
        photo: '/assets/aistudio/Edward_VI_of_England_46062290.jpg',
        notes: 'Crowned at age nine; accelerated radical Protestant reform in England with the Book of Common Prayer before dying at fifteen.'
      },
      {
        id: 'mary1',
        name: 'Mary I ("Bloody Mary")',
        dates: '1516–1558',
        reign: '1553–1558',
        role: 'Daughter of Henry VIII & Catherine of Aragon',
        isMonarch: true,
        photo: '/assets/aistudio/Mary_I__Queen_of_England_8e5a7959.jpg',
        notes: 'First undisputed queen regnant of England; attempted to restore Catholicism and married King Philip II of Spain.'
      },
      {
        id: 'elizabeth1',
        name: 'Elizabeth I ("Gloriana")',
        dates: '1533–1603',
        reign: '1558–1603',
        role: 'Daughter of Henry VIII & Anne Boleyn',
        isMonarch: true,
        photo: '/assets/aistudio/queen_elizabeth_images_dcb4016e.jpg',
        notes: 'Last Tudor monarch; defeated the Spanish Armada, fostered Shakespearean drama, and established the Protestant settlement.'
      }
    ],
    connections: [
      { from: 'henry7', to: 'henry8', type: 'child' },
      { from: 'henry8', to: 'edward6', type: 'child' },
      { from: 'henry8', to: 'mary1', type: 'child' },
      { from: 'henry8', to: 'elizabeth1', type: 'child' }
    ]
  },
  {
    id: 'mughal',
    name: 'The Mughal Dynasty (House of Timur)',
    emblem: '👑',
    period: '1526–1857 (331 Years)',
    motto: 'Adil wa Ihsan (Justice and Benevolence)',
    members: [
      {
        id: 'babur',
        name: 'Zahir-ud-din Babur',
        dates: '1483–1530',
        reign: '1526–1530',
        role: 'Founder of the Mughal Empire',
        isMonarch: true,
        notes: 'Direct descendant of Timur and Genghis Khan; won the First Battle of Panipat in 1526 using innovative field gunpowder tactics.'
      },
      {
        id: 'humayun',
        name: 'Nasir-ud-din Humayun',
        dates: '1508–1556',
        reign: '1530–1540, 1555–1556',
        role: 'Second Mughal Emperor',
        isMonarch: true,
        notes: 'Lost the empire to Sher Shah Suri; lived in Persian exile at the Safavid court before reconquering Delhi shortly before his death.'
      },
      {
        id: 'akbar',
        name: 'Akbar the Great',
        dates: '1542–1605',
        reign: '1556–1605',
        role: 'Third Mughal Emperor & Consolidator',
        isMonarch: true,
        photo: '/assets/aistudio/akbar_images_db8b66b8.jpg',
        notes: 'Tripled the empire’s territory, abolished sectarian taxes, and hosted the Ibadat Khana interfaith symposiums at Fatehpur Sikri.'
      },
      {
        id: 'jahangir',
        name: 'Nur-ud-din Jahangir',
        dates: '1569–1627',
        reign: '1605–1627',
        role: 'Fourth Mughal Emperor',
        isMonarch: true,
        notes: 'Celebrated connoisseur of Mughal miniature painting, natural history, and architecture; ruled alongside Empress Nur Jahan.'
      },
      {
        id: 'shahjahan',
        name: 'Shah Jahan',
        dates: '1592–1666',
        reign: '1628–1658',
        role: 'Fifth Mughal Emperor',
        isMonarch: true,
        notes: 'Golden age of Mughal architecture: commissioned the Taj Mahal in Agra, the Red Fort in Delhi, and the Peacock Throne.'
      }
    ],
    connections: [
      { from: 'babur', to: 'humayun', type: 'child' },
      { from: 'humayun', to: 'akbar', type: 'child' },
      { from: 'akbar', to: 'jahangir', type: 'child' },
      { from: 'jahangir', to: 'shahjahan', type: 'child' }
    ]
  },
  {
    id: 'norman',
    name: 'The Norman Line of England',
    emblem: '🏹',
    period: '1066–1154 (88 Years)',
    motto: 'Par la grâce de Dieu (By the grace of God)',
    members: [
      {
        id: 'rollo',
        name: 'Rollo the Viking',
        dates: 'c. 860–932',
        reign: '911–928',
        role: 'First Duke / Count of Rouen',
        isMonarch: false,
        notes: 'Norse chieftain who was granted Normandy by King Charles the Simple of West Francia by the Treaty of Saint-Clair-sur-Epte.'
      },
      {
        id: 'robert1',
        name: 'Robert I the Magnificent',
        dates: '1000–1035',
        reign: '1027–1035',
        role: 'Duke of Normandy',
        isMonarch: false,
        notes: 'Father of William the Conqueror by his mistress Herleva; died returning from a pilgrimage to Jerusalem.'
      },
      {
        id: 'william1',
        name: 'William the Conqueror',
        dates: '1028–1087',
        reign: '1066–1087',
        role: 'First Norman King of England',
        isMonarch: true,
        photo: '/assets/aistudio/william_the_conqueror_images_43712e45.jpg',
        notes: 'Crossed the Channel in 1066, defeated Harold Godwinson, built the Tower of London, and commissioned the Domesday Book.'
      },
      {
        id: 'william2',
        name: 'William II Rufus',
        dates: '1056–1100',
        reign: '1087–1100',
        role: 'Second Norman King of England',
        isMonarch: true,
        notes: 'William’s third son; known for aggressive military campaigns and mysterious death by an arrow in the New Forest.'
      },
      {
        id: 'henry1',
        name: 'Henry I ("Lion of Justice")',
        dates: '1068–1135',
        reign: '1100–1135',
        role: 'Fourth Son of William I',
        isMonarch: true,
        notes: 'United England and Normandy after defeating his brother Robert Curthose; instituted the Royal Exchequer and Charter of Liberties.'
      }
    ],
    connections: [
      { from: 'rollo', to: 'robert1', type: 'child' },
      { from: 'robert1', to: 'william1', type: 'child' },
      { from: 'william1', to: 'william2', type: 'child' },
      { from: 'william1', to: 'henry1', type: 'child' }
    ]
  },
  {
    id: 'carolingian',
    name: 'The Carolingian Dynasty',
    emblem: '🛡️',
    period: '751–987 (236 Years)',
    motto: 'Renovatio Imperii Romanorum (Renewal of the Roman Empire)',
    members: [
      {
        id: 'martel',
        name: 'Charles Martel ("The Hammer")',
        dates: 'c. 688–741',
        reign: '718–741',
        role: 'Mayor of the Palace & Duke of the Franks',
        isMonarch: false,
        notes: 'Halted the Umayyad advance at the historic Battle of Tours (732), securing the realm and laying the military foundation for the dynasty.'
      },
      {
        id: 'pepin',
        name: 'Pepin the Short',
        dates: '714–768',
        reign: '751–768',
        role: 'First Carolingian King of the Franks',
        isMonarch: true,
        notes: 'Deposed the Merovingian figurehead Childeric III with papal sanction; father of Charlemagne.'
      },
      {
        id: 'charlemagne',
        name: 'Charlemagne (Charles the Great)',
        dates: '742–814',
        reign: '768–814',
        role: 'King of the Franks & Emperor of the Romans',
        isMonarch: true,
        photo: '/assets/aistudio/charlemagne_images.jpg',
        notes: 'Crowned Emperor of the Romans on Christmas Day 800; united Western Europe and ignited the Carolingian Renaissance.'
      },
      {
        id: 'louis1',
        name: 'Louis the Pious',
        dates: '778–840',
        reign: '814–840',
        role: 'King of the Franks & Co-Emperor',
        isMonarch: true,
        notes: 'Sole surviving adult son of Charlemagne; his reign saw internal civil wars that led to the Treaty of Verdun dividing Europe.'
      }
    ],
    connections: [
      { from: 'martel', to: 'pepin', type: 'child' },
      { from: 'pepin', to: 'charlemagne', type: 'child' },
      { from: 'charlemagne', to: 'louis1', type: 'child' }
    ]
  }
];
