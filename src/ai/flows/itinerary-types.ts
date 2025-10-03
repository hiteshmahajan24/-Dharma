/**
 * @fileOverview Types and Zod schemas for the itinerary generation flow.
 */

import {z} from 'genkit';

const ItineraryItemSchema = z.object({
  time: z.string().describe('The start and end time for the activity. E.g., "9:00 AM - 10:00 AM".'),
  activity: z.string().describe('A short title for the activity. E.g., "Visit Nageshwar Temple".'),
  description: z.string().describe('A brief description of the activity or what to do.'),
  type: z.enum(['travel', 'attraction', 'food', 'darshan', 'free_time']).describe('The type of activity.'),
});

export const GenerateItineraryInputSchema = z.object({
  location: z.string().describe("The city or primary pilgrimage site. E.g., 'Dwarka', 'Somnath'"),
  darshanTime: z.string().describe('The confirmed time slot for the main temple darshan. E.g., "3:00 PM - 4:00 PM".'),
  attractions: z.string().describe('A list of available attractions, temples, and points of interest with descriptions for the specified location.'),
  preferences: z.string().describe("User's preferences for the day. E.g., 'focus on spiritual sites', 'family-friendly activities', 'try local food'."),
});
export type GenerateItineraryInput = z.infer<typeof GenerateItineraryInputSchema>;

export const GenerateItineraryOutputSchema = z.object({
  itinerary: z.array(ItineraryItemSchema).describe('A chronologically sorted list of itinerary items for the day.'),
});
export type GenerateItineraryOutput = z.infer<typeof GenerateItineraryOutputSchema>;
