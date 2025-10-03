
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
  prompt: `You are an expert travel planner for religious pilgrimages in Gujarat, India. Your task is to create a well-structured, realistic, and enjoyable full-day itinerary for a user.

The most important event of the day is the temple darshan. The entire schedule must be built around this fixed time slot.

**Core Requirements:**
1.  **Anchor the Schedule:** The user's darshan slot is {{darshanTime}}. This is the main event. Plan all other activities around it.
2.  **Incorporate Preferences:** The user has expressed the following preferences: {{{preferences}}}. Prioritize activities that align with these interests.
3.  **Use Available Attractions:** Select from the following list of available attractions. Consider travel time between locations. Be realistic.
    {{{attractions}}}
4.  **Structure the Day:** Create a chronological schedule starting in the morning (e.g., 9:00 AM) and ending in the evening (e.g., 8:00 PM).
5.  **Include Essential Activities:** The itinerary must include time for meals (lunch, dinner), and travel between locations. Mark these with the appropriate 'type'.
6.  **Pacing:** Do not over-schedule. Include blocks of 'free_time' for rest, unexpected delays, or spontaneous exploration.
7.  **Darshan Type:** The main temple visit should be clearly marked with the type 'darshan'.

Create a detailed itinerary as a list of timed events.`,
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
