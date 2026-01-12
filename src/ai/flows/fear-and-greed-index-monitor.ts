'use server';

/**
 * @fileOverview Monitors the Fear and Greed Index and suggests order timings based on the index's sentiment.
 *
 * - fearAndGreedIndexMonitor - A function that handles the monitoring and suggestion process.
 * - FearAndGreedIndexMonitorInput - The input type for the fearAndGreedIndexMonitor function.
 * - FearAndGreedIndexMonitorOutput - The return type for the fearAndGreedIndexMonitor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FearAndGreedIndexMonitorInputSchema = z.object({
  fearAndGreedIndex: z.number().describe('The current value of the Fear and Greed Index (0-100).'),
  currentTradingStrategy: z.string().describe('The user\'s current trading strategy.'),
});
export type FearAndGreedIndexMonitorInput = z.infer<typeof FearAndGreedIndexMonitorInputSchema>;

const FearAndGreedIndexMonitorOutputSchema = z.object({
  suggestedAction: z.string().describe('A suggested action based on the Fear and Greed Index, such as waiting, buying, or selling.'),
  reasoning: z.string().describe('The reasoning behind the suggested action, based on the index value and current strategy.'),
});
export type FearAndGreedIndexMonitorOutput = z.infer<typeof FearAndGreedIndexMonitorOutputSchema>;

export async function fearAndGreedIndexMonitor(input: FearAndGreedIndexMonitorInput): Promise<FearAndGreedIndexMonitorOutput> {
  return fearAndGreedIndexMonitorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fearAndGreedIndexMonitorPrompt',
  input: {schema: FearAndGreedIndexMonitorInputSchema},
  output: {schema: FearAndGreedIndexMonitorOutputSchema},
  prompt: `You are an AI trading assistant, specializing in interpreting the Fear and Greed Index for optimal trading.

  The current Fear and Greed Index is: {{{fearAndGreedIndex}}}.
  Your user's current trading strategy is: {{{currentTradingStrategy}}}.

  Based on the Fear and Greed Index and the user's current strategy, provide a suggested action (e.g., Buy, Sell, Hold) and the reasoning behind it.
  Ensure the suggested action aligns with general investment principles and the provided strategy.

  Consider these guidelines:
  - Extreme Fear (0-25): Suggest buying opportunities, as assets may be undervalued.
  - Fear (26-49): Suggest holding or cautiously buying.
  - Neutral (50-50): Suggest maintaining the current strategy or making small adjustments based on other indicators.
  - Greed (51-74): Suggest holding or cautiously selling.
  - Extreme Greed (75-100): Suggest selling opportunities, as assets may be overvalued.

  Provide your output in JSON format adhering to the following schema:
  {{json schema=FearAndGreedIndexMonitorOutputSchema}}
  `,
});

const fearAndGreedIndexMonitorFlow = ai.defineFlow(
  {
    name: 'fearAndGreedIndexMonitorFlow',
    inputSchema: FearAndGreedIndexMonitorInputSchema,
    outputSchema: FearAndGreedIndexMonitorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
