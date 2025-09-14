'use server';

import { suggestResourcesForTask } from '@/ai/flows/resource-suggestion-on-task-creation';

export async function getResourceSuggestions(taskDescription: string) {
  try {
    if (!taskDescription.trim()) {
      return { suggestions: [] };
    }
    const result = await suggestResourcesForTask({ taskDescription });
    return { suggestions: result.suggestedResources };
  } catch (error) {
    console.error('Error getting resource suggestions:', error);
    return { error: 'Failed to fetch suggestions.' };
  }
}
