
'use server';

/**
 * @fileOverview An AI agent that generates a full-day itinerary for a pilgrimage trip.
 *
 * - generateItinerary - A function that handles the itinerary generation process.
 * - GenerateItineraryInput - The input type for the generateItinerary function.
 * - GenerateItineraryOutput - The return type for the generateItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ItineraryItemSchema = z.object({
  time: z.string().describe('The start and end time for the activity. E.g., "9:00 AM - 10:00 AM".'),
  activity: z.string().describe('A short title for the activity. E.g., "Visit Nageshwar Temple".'),
  description: z.string().describe('A brief description of the activity or what to do.'),
  type: z.enum(['travel', 'attraction', 'food', 'darshan', 'free_time']).describe('The type of activity.'),
});

export const GenerateItineraryInputSchema = z.object({
  darshanTime: z.string().describe('The confirmed time slot for the main temple darshan. E.g., "3:00 PM - 4:00 PM".'),
  attractions: z.string().describe('A list of available attractions, temples, and points of interest with descriptions.'),
  preferences: z.string().describe("User's preferences for the day. E.g., 'focus on spiritual sites', 'family-friendly activities', 'try local food'."),
});
export type GenerateItineraryInput = z.infer<typeof GenerateItineraryInputSchema>;

export const GenerateItineraryOutputSchema = z.object({
  itinerary: z.array(ItineraryItemSchema).describe('A chronologically sorted list of itinerary items for the day.'),
});
export type GenerateItineraryOutput = z.infer<typeof GenerateItineraryOutputSchema>;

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
