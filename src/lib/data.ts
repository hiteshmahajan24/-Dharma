

export type CameraFeed = {
    id: string;
    location: string;
    imageUrlId: string;
    crowd_density: 'Low' | 'Moderate' | 'High';
    detected_objects: string[];
    sos_active: boolean;
    active_alerts: string[];
    incidents_reported: number;
};

export type ZoneDetail = {
    name: string;
    estimatedCrowd: number;
    evacuationTime: string;
    emergencyExits: number;
    securityGuards: number;
    medics: number;
}

export const userQueueStatus = {
  batchNumber: 128,
  positionInQueue: 342,
  currentZone: 'V', // V: Virtual, P: Physical, S: Special
  progress: 45,
  eta: '3:00 PM - 4:00 PM',
  gate: '3',
  isSpecialAssistance: true,
};

export const nowServing = {
  batchNumber: 115,
};

export const pilgrimageLocations = [
    {
        id: 'dwarka',
        name: 'Dwarkadhish Temple, Dwarka',
        imageUrlId: 'dwarka',
        description: 'A sacred Hindu temple dedicated to Lord Krishna, located in the ancient city of Dwarka.'
    },
    {
        id: 'somnath',
        name: 'Somnath Temple, Somnath',
        imageUrlId: 'somnath',
        description: 'The first among the twelve Jyotirlinga shrines of Shiva, a testament to resilience and faith.'
    },
    {
        id: 'ambaji',
        name: 'Ambaji Temple, Ambaji',
        imageUrlId: 'ambaji',
        description: 'A major Shakti Peeth, attracting millions of devotees to the mother goddess Amba.'
    },
    {
        id: 'pavagadh',
        name: 'Kalika Mata Temple, Pavagadh',
        imageUrlId: 'pavagadh',
        description: 'Situated atop Pavagadh Hill, this ancient temple is a revered Shakti Peeth.'
    }
];

export const attractions = [
  {
    id: 'att1',
    name: 'Ganga Aarti Ghat',
    description: 'Witness the mesmerizing evening ceremony by the river.',
    imageUrlId: 'attraction1',
    congestion: 'Moderate',
  },
  {
    id: 'att2',
    name: 'Ancient Banyan Tree',
    description: 'A serene and ancient spot perfect for quiet reflection.',
    imageUrlId: 'attraction2',
    congestion: 'Low',
  },
  {
    id: 'att3',
    name: 'Local Crafts Market',
    description: 'Explore vibrant stalls with handmade goods and souvenirs.',
    imageUrlId: 'attraction3',
    congestion: 'High',
  },
];

export const events = [
    {
        id: 'evt1',
        title: 'Special Bhajan Sandhya',
        time: '6:00 PM onwards',
        location: 'Main Courtyard',
        description: 'Join us for an evening of devotional songs.'
    }
]

// This is now example data of what would be captured from the form.
// In a real app, this would come from a database after user registration.
export const groupMembers = [
    { name: 'R. Sharma', relation: 'Self' },
    { name: 'S. Sharma', relation: 'Spouse' },
];

export const cameraFeeds: CameraFeed[] = [
  {
    id: 'cam1',
    location: 'Z1: Main Gate & Security',
    imageUrlId: 'security-cam-1',
    crowd_density: 'High',
    detected_objects: ['person', 'bag', 'phone', 'metal_detector', 'police_officer'],
    sos_active: true,
    active_alerts: ['Unattended Bag', 'Overcrowding'],
    incidents_reported: 2,
  },
  {
    id: 'cam2',
    location: 'Z2: Main Queue Hall',
    imageUrlId: 'security-cam-2',
    crowd_density: 'Moderate',
    detected_objects: ['person', 'stroller', 'barricade', 'wheelchair'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
  {
    id: 'cam3',
    location: 'Z3: Prasad Counters',
    imageUrlId: 'security-cam-3',
    crowd_density: 'Low',
    detected_objects: ['person', 'bag', 'counter', 'staff'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
    {
    id: 'cam4',
    location: 'Z4: Ghat Area',
    imageUrlId: 'security-cam-4',
    crowd_density: 'Moderate',
    detected_objects: ['person', 'boat', 'umbrella', 'river', 'animal'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 1,
  },
  {
    id: 'cam5',
    location: 'Z5: Assembly Hall (Mandapa)',
    imageUrlId: 'security-cam-1', // Re-using for demo
    crowd_density: 'Low',
    detected_objects: ['person', 'pillar', 'donation_box', 'guard'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
  {
    id: 'cam6',
    location: 'Z6: Main Sanctum (Garbhagriha)',
    imageUrlId: 'security-cam-2', // Re-using for demo
    crowd_density: 'High',
    detected_objects: ['person', 'deity', 'priest', 'lamp', 'flower_garland'],
    sos_active: false,
    active_alerts: ['High Noise Level'],
    incidents_reported: 0,
  },
  {
    id: 'cam7',
    location: 'Z7: Exit Path & Cloakroom',
    imageUrlId: 'security-cam-3', // Re-using for demo
    crowd_density: 'Moderate',
    detected_objects: ['person', 'bag', 'lockers', 'signage'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
  {
    id: 'cam8',
    location: 'Parking Area',
    imageUrlId: 'security-cam-parking',
    crowd_density: 'Low',
    detected_objects: ['car', 'person', 'two-wheeler', 'bus'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
  {
    id: 'cam9',
    location: 'South Corridor',
    imageUrlId: 'security-cam-corridor-1',
    crowd_density: 'Low',
    detected_objects: ['person', 'window', 'plant'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
  {
    id: 'cam10',
    location: 'North Corridor',
    imageUrlId: 'security-cam-corridor-2',
    crowd_density: 'Moderate',
    detected_objects: ['person', 'bench', 'artwork'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
  {
    id: 'cam11',
    location: 'Donation & Admin Office',
    imageUrlId: 'security-cam-office',
    crowd_density: 'Low',
    detected_objects: ['person', 'desk', 'computer', 'chair'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
  {
    id: 'cam12',
    location: 'West Wing Exit',
    imageUrlId: 'security-cam-exit',
    crowd_density: 'Low',
    detected_objects: ['person', 'door', 'signage'],
    sos_active: false,
    active_alerts: [],
    incidents_reported: 0,
  },
];

export const crowdData = [
  { time: '9 AM', density: 35 },
  { time: '10 AM', density: 50 },
  { time: '11 AM', density: 65 },
  { time: '12 PM', density: 80 },
  { time: '1 PM', density: 70 },
  { time: '2 PM', density: 60 },
  { time: '3 PM', density: 75 },
  { time: '4 PM', density: 90 },
  { time: '5 PM', density: 85 },
  { time: '6 PM', density: 75 },
];

export const zoneDetails: Record<string, ZoneDetail> = {
    'Z1': { name: 'Main Gate', estimatedCrowd: 120, evacuationTime: '3 min', emergencyExits: 2, securityGuards: 8, medics: 0 },
    'Z2': { name: 'Queue Hall', estimatedCrowd: 250, evacuationTime: '5 min', emergencyExits: 4, securityGuards: 6, medics: 2 },
    'Z3': { name: 'Prasad Counters', estimatedCrowd: 40, evacuationTime: '2 min', emergencyExits: 2, securityGuards: 2, medics: 0 },
    'Z4': { name: 'Ghat Area', estimatedCrowd: 80, evacuationTime: '4 min', emergencyExits: 3, securityGuards: 3, medics: 0 },
    'Z5': { name: 'Assembly Hall', estimatedCrowd: 150, evacuationTime: '4 min', emergencyExits: 4, securityGuards: 5, medics: 0 },
    'Z6': { name: 'Sanctum', estimatedCrowd: 90, evacuationTime: '2 min', emergencyExits: 2, securityGuards: 4, medics: 1 },
    'Z7': { name: 'Exit Path', estimatedCrowd: 60, evacuationTime: '1 min', emergencyExits: 3, securityGuards: 2, medics: 0 },
    'parking': { name: 'Parking', estimatedCrowd: 70, evacuationTime: '5 min', emergencyExits: 4, securityGuards: 4, medics: 0 },
};
