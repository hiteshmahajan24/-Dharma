'use server';

/**
 * @fileOverview A smart re-routing AI agent that suggests alternative routes or less crowded attractions based on real-time location density.
 *
 * - smartRerouting - A function that handles the smart re-routing process.
 * - SmartReroutingInput - The input type for the smartRerouting function.
 * - SmartReroutingOutput - The return type for the smartRerouting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartReroutingInputSchema = z.object({
  currentLocation: z
    .string()
    .describe("The user's current location, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
  plannedPath: z.string().describe('The user\'s planned path or destination.'),
  nearbyAttractions: z
    .string()
    .describe('A list of nearby attractions and their descriptions.'),
  congestionData: z
    .string()
    .describe('Real-time congestion data for the planned path and nearby attractions.'),
});
export type SmartReroutingInput = z.infer<typeof SmartReroutingInputSchema>;

const SmartReroutingOutputSchema = z.object({
  suggestedRoute: z
    .string()
    .describe('A suggested alternative route to the planned destination.'),
  suggestedAttractions: z
    .string()
    .describe('A list of suggested less crowded attractions near the user.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested route and attractions.'),
});
export type SmartReroutingOutput = z.infer<typeof SmartReroutingOutputSchema>;

export async function smartRerouting(input: SmartReroutingInput): Promise<SmartReroutingOutput> {
  return smartReroutingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartReroutingPrompt',
  input: {schema: SmartReroutingInputSchema},
  output: {schema: SmartReroutingOutputSchema},
  prompt: `You are a smart re-routing AI agent that suggests alternative routes or less crowded attractions based on real-time location density.

  The user is currently at this location: {{media url=currentLocation}}.

  The user's planned path is: {{{plannedPath}}}.

  Nearby attractions include: {{{nearbyAttractions}}}.

  Real-time congestion data is: {{{congestionData}}}.

  Based on this information, suggest an alternative route or less crowded attractions near the user, and explain your reasoning.
  `,
});

const smartReroutingFlow = ai.defineFlow(
  {
    name: 'smartReroutingFlow',
    inputSchema: SmartReroutingInputSchema,
    outputSchema: SmartReroutingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
