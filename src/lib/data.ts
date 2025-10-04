

export type CameraFeed = {
    id: string;
    location: string;
    imageUrlId: string;
    crowd_density: 'Low' | 'Moderate' | 'High';
    detected_objects: string[];
    sos_active: boolean;
};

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
    location: 'Main Gate & Security',
    imageUrlId: 'security-cam-1',
    crowd_density: 'High',
    detected_objects: ['person', 'bag', 'phone', 'metal_detector'],
    sos_active: true,
  },
  {
    id: 'cam2',
    location: 'Main Queue Hall',
    imageUrlId: 'security-cam-2',
    crowd_density: 'Moderate',
    detected_objects: ['person', 'stroller', 'barricade'],
    sos_active: false,
  },
  {
    id: 'cam3',
    location: 'Prasad Counters',
    imageUrlId: 'security-cam-3',
    crowd_density: 'Low',
    detected_objects: ['person', 'bag', 'counter'],
    sos_active: false,
  },
    {
    id: 'cam4',
    location: 'Ghat Area',
    imageUrlId: 'security-cam-4',
    crowd_density: 'Moderate',
    detected_objects: ['person', 'boat', 'umbrella', 'river'],
    sos_active: false,
  },
  {
    id: 'cam5',
    location: 'Assembly Hall (Mandapa)',
    imageUrlId: 'security-cam-1', // Re-using for demo
    crowd_density: 'Low',
    detected_objects: ['person', 'pillar', 'donation_box'],
    sos_active: false,
  },
  {
    id: 'cam6',
    location: 'Main Sanctum (Garbhagriha)',
    imageUrlId: 'security-cam-2', // Re-using for demo
    crowd_density: 'High',
    detected_objects: ['person', 'deity', 'priest', 'lamp'],
    sos_active: false,
  },
  {
    id: 'cam7',
    location: 'Exit Path & Cloakroom',
    imageUrlId: 'security-cam-3', // Re-using for demo
    crowd_density: 'Moderate',
    detected_objects: ['person', 'bag', 'lockers'],
    sos_active: false,
  },
  {
    id: 'cam8',
    location: 'Parking Area',
    imageUrlId: 'security-cam-parking',
    crowd_density: 'Low',
    detected_objects: ['car', 'person', 'two-wheeler'],
    sos_active: false,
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

    