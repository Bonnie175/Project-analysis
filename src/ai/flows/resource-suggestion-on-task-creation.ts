'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant resources (documents, past discussions) when a user creates a new task.
 *
 * - suggestResourcesForTask - An async function that takes a task description and suggests relevant resources.
 * - SuggestResourcesForTaskInput - The input type for the suggestResourcesForTask function.
 * - SuggestResourcesForTaskOutput - The output type for the suggestResourcesForTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestResourcesForTaskInputSchema = z.object({
  taskDescription: z.string().describe('The description of the task for which to suggest resources.'),
});
export type SuggestResourcesForTaskInput = z.infer<typeof SuggestResourcesForTaskInputSchema>;

const SuggestResourcesForTaskOutputSchema = z.object({
  suggestedResources: z
    .array(z.string())
    .describe('An array of suggested resources (document titles, discussion topics, etc.) that may be helpful for the task.'),
});
export type SuggestResourcesForTaskOutput = z.infer<typeof SuggestResourcesForTaskOutputSchema>;

export async function suggestResourcesForTask(input: SuggestResourcesForTaskInput): Promise<SuggestResourcesForTaskOutput> {
  return suggestResourcesForTaskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestResourcesForTaskPrompt',
  input: {schema: SuggestResourcesForTaskInputSchema},
  output: {schema: SuggestResourcesForTaskOutputSchema},
  prompt: `You are an AI assistant helping users find relevant resources for their tasks.
  Given the following task description, suggest a list of resources that might be helpful.
  Resources can include document titles, past discussion topics, or any other relevant information.
  Return only the array of suggested resources.

  Task Description: {{{taskDescription}}}

  Suggested Resources:`,
});

const suggestResourcesForTaskFlow = ai.defineFlow(
  {
    name: 'suggestResourcesForTaskFlow',
    inputSchema: SuggestResourcesForTaskInputSchema,
    outputSchema: SuggestResourcesForTaskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
