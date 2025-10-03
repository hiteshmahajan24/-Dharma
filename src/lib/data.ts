
export const userQueueStatus = {
  batchNumber: 128,
  positionInQueue: 342,
  currentZone: 'V', // V: Virtual, P: Physical, S: Special
  progress: 45,
  eta: '25 mins',
  gate: '3',
  isSpecialAssistance: true,
};

export const nowServing = {
  batchNumber: 115,
};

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

export const groupMembers = [
    { name: 'R. Sharma', relation: 'Self' },
    { name: 'S. Sharma', relation: 'Spouse' },
    { name: 'A. Sharma', relation: 'Child' },
];

export const dwarkaLocations = [
    {
        id: 'dwarkadhish',
        name: 'Dwarkadhish Temple',
        description: 'The main temple, also known as Jagat Mandir.',
        x: '45%',
        y: '40%',
    },
    {
        id: 'gomti',
        name: 'Gomti Ghat',
        description: 'A sacred bathing spot at the mouth of the Gomti River.',
        x: '55%',
        y: '55%',
    },
    {
        id: 'nageshwar',
        name: 'Nageshwar Jyotirlinga',
        description: 'One of the 12 self-existent Jyotirlinga shrines.',
        x: '15%',
        y: '20%',
    },
    {
        id: 'bet',
        name: 'Bet Dwarka',
        description: 'An island believed to be the original residence of Krishna.',
        x: '80%',
        y: '10%',
    },
    {
        id: 'rukmini',
        name: 'Rukmini Devi Temple',
        description: 'Dedicated to Krishna\'s consort, Rukmini.',
        x: '70%',
        y: '75%',
    }
]

    