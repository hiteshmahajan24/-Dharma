
'use server';

import { smartRerouting, type SmartReroutingInput, type SmartReroutingOutput } from '@/ai/flows/smart-rerouting-flow';
import { generateItinerary } from '@/ai/flows/generate-itinerary-flow';
import type { GenerateItineraryInput, GenerateItineraryOutput } from '@/ai/flows/itinerary-types';


export type SmartReroutingActionState = {
  status: 'idle' | 'pending' | 'success' | 'error';
  data?: SmartReroutingOutput;
  message?: string;
};

export async function getSmartReroutingSuggestion(
  prevState: SmartReroutingActionState,
  formData: FormData
): Promise<SmartReroutingActionState> {
  try {
    // For demo purposes, we are hardcoding the input to the AI flow.
    const input: SmartReroutingInput = {
      // Using a placeholder image data URI as required by the schema.
      currentLocation: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
      plannedPath: 'Walk to main temple entrance via East Gate path.',
      nearbyAttractions: `
        - Ganga Aarti Ghat: Spiritual ceremony on the river bank.
        - Ancient Banyan Tree: A serene spot for meditation.
        - Local Crafts Market: Known for handmade goods.
        - Riverside Cafe: Offers scenic views.
      `,
      congestionData: `
        - Main temple entrance: High congestion, wait time > 45 mins.
        - East Gate path: Very crowded.
        - Ganga Aarti Ghat: Moderate congestion.
        - Ancient Banyan Tree: Low congestion.
        - Local Crafts Market: High congestion.
        - Riverside Cafe: Low congestion.
      `,
    };

    const result = await smartRerouting(input);
    return { status: 'success', data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { status: 'error', message: `Failed to get suggestions: ${errorMessage}` };
  }
}

export type ItineraryActionState = {
  status: 'idle' | 'pending' | 'success' | 'error';
  data?: GenerateItineraryOutput;
  message?: string;
};

export async function getItinerary(
  prevState: ItineraryActionState,
  formData: FormData
): Promise<ItineraryActionState> {
  
  const interests = formData.getAll('interests');
  const pace = formData.get('pace');
  const lunchTime = formData.get('lunchTime');
  const otherPreferences = formData.get('otherPreferences');
  const location = formData.get('location') as string;
  const darshanTime = formData.get('darshanTime') as string;


  let preferences = 'User preferences: ';
  if (interests.length > 0) {
    preferences += `Interested in ${interests.join(', ')}. `;
  }
  if (pace) {
    preferences += `Prefers a ${pace} pace. `;
  }
  if (lunchTime) {
    preferences += `Preferred lunch time is around ${lunchTime}. `;
  }
  if(otherPreferences) {
    preferences += `Other notes: ${otherPreferences}.`;
  }
  if (preferences === 'User preferences: ') {
    preferences = 'No specific preferences provided.';
  }

  // A real app would have a database of attractions per location.
  // For this demo, we'll use a hardcoded map.
  const attractionsMap: Record<string, string> = {
      dwarka: `
        - Dwarkadhish Temple: Main temple, central point.
        - Gomti Ghat: Sacred bathing spot on the Gomti River.
        - Nageshwar Jyotirlinga Temple: One of the 12 Jyotirlingas, a powerful Shiva shrine.
        - Rukmini Devi Temple: Temple dedicated to Krishna's queen, Rukmini.
        - Bet Dwarka: Island said to be Krishna's original residence. Requires ferry.
        - Sudama Setu: Pedestrian bridge with great views.
      `,
      somnath: `
        - Somnath Temple: The main Jyotirlinga shrine.
        - Triveni Sangam Ghat: Confluence of three rivers.
        - Paanch Pandav Gufa: Caves associated with the Pandavas.
        - Bhalka Tirth: Spot where Lord Krishna is said to have left his mortal form.
        - Somnath Beach: Scenic beach near the temple.
      `,
      ambaji: `
        - Ambaji Temple: The main Shakti Peeth.
        - Gabbar Hill: A small hill with another temple and great views.
        - Kamakshi Mandir: A temple dedicated to Goddess Kamakshi.
        - Kailash Hill: A scenic spot with a temple.
      `,
      pavagadh: `
        - Kalika Mata Temple: The main temple on Pavagadh Hill.
        - Ropeway to Temple: A cable car ride up the hill.
        - Jain Temples: A complex of beautiful Jain temples.
        - Pavagadh Fort (Champaner-Pavagadh Archaeological Park): A UNESCO World Heritage site.
      `
  }

  try {
    const input: GenerateItineraryInput = {
      preferences: preferences,
      darshanTime: darshanTime || '3:00 PM - 4:00 PM', // Fallback
      attractions: attractionsMap[location] || attractionsMap['dwarka'], // Fallback
      location: location
    };

    const result = await generateItinerary(input);
    return { status: 'success', data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { status: 'error', message: `Failed to generate itinerary: ${errorMessage}` };
  }
}
