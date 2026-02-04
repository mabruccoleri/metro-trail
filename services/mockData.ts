import { AccessLevel, Badge, BadgeCategory, BadgeStatus, GearItem, Trip, User, LeaderNode } from '../types';

export const BADGES: Record<string, Badge> = {
  'base-camp': {
    id: 'base-camp',
    name: 'Base Camp',
    description: 'Introductory orientation completed.',
    category: BadgeCategory.COMMUNITY,
    level: AccessLevel.BASIC,
    imageUrl: 'https://picsum.photos/id/1015/200/200',
    issuingAuthority: 'MetroTrail Internal'
  },
  'nav-l1': {
    id: 'nav-l1',
    name: 'Navigation L1',
    description: 'Basic map & compass competency.',
    category: BadgeCategory.TECHNICAL,
    level: AccessLevel.INTERMEDIATE,
    imageUrl: 'https://picsum.photos/id/1033/200/200',
    issuingAuthority: 'MetroTrail Internal'
  },
  'wfa': {
    id: 'wfa',
    name: 'Wilderness First Aid',
    description: 'Basic medical training for remote environments.',
    category: BadgeCategory.SAFETY,
    level: AccessLevel.INTERMEDIATE,
    imageUrl: 'https://picsum.photos/id/1005/200/200',
    issuingAuthority: 'NOLS / WMA / Red Cross'
  },
  'lnt': {
    id: 'lnt',
    name: 'Leave No Trace',
    description: 'Awareness certification for environmental stewardship.',
    category: BadgeCategory.ENVIRONMENTAL,
    level: AccessLevel.BASIC,
    imageUrl: 'https://picsum.photos/id/1016/200/200',
    issuingAuthority: 'LNT.org'
  },
  'winter-l1': {
    id: 'winter-l1',
    name: 'Winter Skills',
    description: 'Safe travel in sub-freezing conditions.',
    category: BadgeCategory.TECHNICAL,
    level: AccessLevel.ADVANCED,
    imageUrl: 'https://picsum.photos/id/1036/200/200',
    issuingAuthority: 'MetroTrail / AMC'
  },
  'tech-rock': {
    id: 'tech-rock',
    name: 'Tech Rock',
    description: 'Belay certified and knot proficiency.',
    category: BadgeCategory.TECHNICAL,
    level: AccessLevel.ADVANCED,
    imageUrl: 'https://picsum.photos/id/1035/200/200',
    issuingAuthority: 'AMGA / MetroTrail'
  },
  'leader-l1': {
    id: 'leader-l1',
    name: 'Peer Leader',
    description: 'Authorized to lead social hikes.',
    category: BadgeCategory.COMMUNITY,
    level: AccessLevel.INTERMEDIATE,
    imageUrl: 'https://picsum.photos/id/1011/200/200',
    issuingAuthority: 'MetroTrail Internal'
  }
};

export const INITIAL_USER: User = {
  id: 'u1',
  name: 'Alex Climber',
  avatarUrl: 'https://picsum.photos/id/64/200/200',
  badges: [
    { badgeId: 'base-camp', status: BadgeStatus.VERIFIED, earnedDate: '2023-01-15' },
    { badgeId: 'nav-l1', status: BadgeStatus.VERIFIED, earnedDate: '2023-03-10' },
    { badgeId: 'lnt', status: BadgeStatus.PENDING, earnedDate: '2023-10-01', evidenceUrl: 'lnt_cert.pdf' }
  ],
  memberSince: '2023',
  role: 'Summit Club Member'
};

export const GEAR_INVENTORY: GearItem[] = [
  {
    id: 'g1',
    name: 'Copper Spur HV UL2',
    brand: 'Big Agnes',
    category: 'Camping',
    size: '2-Person',
    description: 'Lightweight 2-person tent for fair weather.',
    imageUrl: 'https://picsum.photos/id/111/400/300',
    dailyRate: 15,
    inStock: 5,
    requiredBadgeId: undefined // Open to all
  },
  {
    id: 'g2',
    name: 'Atmos AG 65',
    brand: 'Osprey',
    category: 'Hiking',
    size: 'M/L',
    description: 'Standard internal frame pack with anti-gravity suspension.',
    imageUrl: 'https://picsum.photos/id/134/400/300',
    dailyRate: 10,
    inStock: 8,
    requiredBadgeId: undefined
  },
  {
    id: 'g3',
    name: 'Absolute Zero Parka',
    brand: 'Mountain Hardwear',
    category: 'Apparel',
    size: 'L',
    description: 'Critical insulation for winter summits.',
    imageUrl: 'https://picsum.photos/id/870/400/300',
    dailyRate: 25,
    inStock: 3,
    requiredBadgeId: 'winter-l1' // Gated
  },
  {
    id: 'g4',
    name: 'Summit Evo',
    brand: 'Petzl',
    category: 'Mountaineering',
    size: '66cm',
    description: 'For steep snow and self-arrest.',
    imageUrl: 'https://picsum.photos/id/905/400/300',
    dailyRate: 12,
    inStock: 4,
    requiredBadgeId: 'winter-l1' // Gated
  },
  {
    id: 'g5',
    name: 'C4 Camalot Set',
    brand: 'Black Diamond',
    category: 'Climbing',
    size: '0.3-3',
    description: 'Full set of cams (#0.3 to #3).',
    imageUrl: 'https://picsum.photos/id/550/400/300',
    dailyRate: 40,
    inStock: 0,
    requiredBadgeId: 'tech-rock' // Gated
  },
  {
    id: 'g6',
    name: 'Reactor Stove',
    brand: 'MSR',
    category: 'Camping',
    size: '1.0L',
    description: 'Windproof stove system for fast boiling.',
    imageUrl: 'https://picsum.photos/id/250/400/300',
    dailyRate: 8,
    inStock: 12,
    requiredBadgeId: undefined
  }
];

export const TRIPS: Trip[] = [
  {
    id: 't1',
    title: 'Breakneck Ridge Social',
    date: 'Oct 14, 2024',
    location: 'Hudson Highlands, NY',
    difficulty: 'Moderate',
    instructor: 'Sarah J.',
    price: 15,
    spots: 12,
    imageUrl: 'https://picsum.photos/id/10/600/400',
    requiredBadgeId: undefined
  },
  {
    id: 't2',
    title: 'Map & Compass Clinic',
    date: 'Oct 21, 2024',
    location: 'Central Park',
    difficulty: 'Easy (Instructional)',
    instructor: 'Mike Ross',
    price: 45,
    spots: 8,
    imageUrl: 'https://picsum.photos/id/299/600/400',
    requiredBadgeId: undefined
  },
  {
    id: 't3',
    title: 'Intro to Winter Camping',
    date: 'Dec 05, 2024',
    location: 'Catskills, NY',
    difficulty: 'Hard',
    instructor: 'Elena V.',
    price: 120,
    spots: 6,
    imageUrl: 'https://picsum.photos/id/912/600/400',
    requiredBadgeId: 'nav-l1' // Requires Navigation badge
  },
  {
    id: 't4',
    title: 'Mt. Washington Ascent',
    date: 'Jan 15, 2025',
    location: 'White Mountains, NH',
    difficulty: 'Extreme',
    instructor: 'Lead Guide Tom',
    price: 250,
    spots: 4,
    imageUrl: 'https://picsum.photos/id/838/600/400',
    requiredBadgeId: 'winter-l1' // Strictly Gated
  }
];

export const LEADER_TREE_DATA: LeaderNode = {
  name: "MetroTrail Leadership",
  role: "Root",
  description: "The progression path",
  children: [
    {
      name: "Peer Leader",
      role: "Social Organizer",
      description: "Can lead social meetups. Perks: Free Base Camp Membership.",
      children: [
        {
          name: "Trip Leader",
          role: "Instructional Guide",
          description: "Leads hiking workshops. Req: WFA. Perks: Pro-deals.",
          children: [
            {
              name: "Instructor",
              role: "Technical Educator",
              description: "Leads technical workshops. Req: WFR + AMGA SPI. Perks: Paid Stipend.",
            }
          ]
        }
      ]
    }
  ]
};