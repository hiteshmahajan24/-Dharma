
'use server';

/**
 * @fileOverview An AI agent that generates a full-day itinerary for a pilgrimage trip.
 *
 * - generateItinerary - A function that handles the itinerary generation process.
 */

import {ai} from '@/ai/genkit';
import { GenerateItineraryInputSchema, GenerateItineraryOutputSchema, type GenerateItineraryInput, type GenerateItineraryOutput } from './itinerary-types';


export async function generateItinerary(input: GenerateItineraryInput): Promise<GenerateItineraryOutput> {
  return generateItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateItineraryPrompt',
  input: {schema: GenerateItineraryInputSchema},
  output: {schema: GenerateItineraryOutputSchema},
  prompt: `You are an expert travel planner for religious pilgrimages in Gujarat, India. Your task is to create a well-structured, realistic, and enjoyable full-day itinerary for a user visiting {{location}}.

The most important event of the day is the temple darshan. The entire schedule must be built around this fixed time slot.

**Core Requirements:**
1.  **Anchor the Schedule:** The user's darshan slot is {{darshanTime}}. This is the main event and can take up the full duration of the time slot. Plan all other activities around it.
2.  **Incorporate Preferences:** The user has expressed the following preferences: {{{preferences}}}. Prioritize activities that align with these interests.
3.  **Use Available Attractions:** Select from the following list of available attractions for {{location}}. Do not suggest attractions not on this list.
    {{{attractions}}}
4.  **Structure the Day:** Create a chronological schedule starting in the morning (e.g., 9:00 AM) and ending in the evening (e.g., 8:00 PM).
5.  **Logistical Realism:**
    *   **Travel Time:** Explicitly include "Travel" as timed events in the itinerary. Estimate realistic travel durations between locations.
    *   **Meal Times:** Allocate at least 1 hour for lunch and dinner. These should be included as 'food' type events.
    *   **Pacing:** Do not over-schedule. Acknowledge travel and walking time. A good itinerary has breathing room. Include blocks of 'free_time' for rest, unexpected delays, or spontaneous exploration.
6.  **Activity Types:** Mark each event with the appropriate 'type': 'travel', 'attraction', 'food', 'darshan', or 'free_time'. The main temple visit must be of type 'darshan'.

Create a detailed itinerary as a list of timed events that is practical and considers all the factors above.`,
});

const generateItineraryFlow = ai.defineFlow(
  {
    name: 'generateItineraryFlow',
    inputSchema: GenerateItineraryInputSchema,
    outputSchema: GenerateItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
