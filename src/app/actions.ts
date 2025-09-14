'use server';

import { suggestResourcesForTask } from '@/ai/flows/resource-suggestion-on-task-creation';
import { generateAuditReport as generateAuditReportFlow } from '@/ai/flows/generate-audit-report';
import { transactions, projects } from '@/lib/data';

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

export async function generateAuditReport(
  projectId: string,
  startDate: Date,
  endDate: Date
) {
  try {
    const project = projects.find((p) => p.id === projectId);
    if (!project) {
      return { error: 'Project not found.' };
    }

    const relevantTransactions = transactions.filter(
      (t) =>
        t.projectId === projectId &&
        t.date >= startDate &&
        t.date <= endDate
    );
    
    const result = await generateAuditReportFlow({
      projectName: project.name,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      transactions: relevantTransactions,
    });

    return { report: result.report };
  } catch (error) {
    console.error('Error generating audit report:', error);
    return { error: 'Failed to generate audit report.' };
  }
}