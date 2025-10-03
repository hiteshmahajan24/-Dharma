
'use server';

import { smartRerouting, type SmartReroutingInput, type SmartReroutingOutput } from '@/ai/flows/smart-rerouting-flow';

export type ActionState = {
  status: 'idle' | 'pending' | 'success' | 'error';
  data?: SmartReroutingOutput;
  message?: string;
};

export async function getSmartReroutingSuggestion(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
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
