'use server';
/**
 * @fileOverview A Genkit flow for generating a financial audit report for a project.
 *
 * - generateAuditReport - An async function that takes project details and transactions to generate a report.
 * - GenerateAuditReportInput - The input type for the generateAuditReport function.
 * - GenerateAuditReportOutput - The output type for the generateAuditReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TransactionSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  date: z.coerce.date(),
  description: z.string(),
  amount: z.number(),
  type: z.enum(['income', 'expense']),
});

const GenerateAuditReportInputSchema = z.object({
  projectName: z.string().describe('The name of the project being audited.'),
  startDate: z.string().describe('The start date of the audit period in ISO format.'),
  endDate: z.string().describe('The end date of the audit period in ISO format.'),
  transactions: z
    .array(TransactionSchema)
    .describe('An array of financial transactions for the project within the given date range.'),
});
export type GenerateAuditReportInput = z.infer<typeof GenerateAuditReportInputSchema>;

const GenerateAuditReportOutputSchema = z.object({
  report: z.string().describe('The full, formatted audit report as a single string. The report should be comprehensive, well-structured, and easy to read. Use Markdown for formatting if necessary.'),
});
export type GenerateAuditReportOutput = z.infer<typeof GenerateAuditReportOutputSchema>;


export async function generateAuditReport(input: GenerateAuditReportInput): Promise<GenerateAuditReportOutput> {
  return generateAuditReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAuditReportPrompt',
  input: { schema: GenerateAuditReportInputSchema },
  output: { schema: GenerateAuditReportOutputSchema },
  prompt: `You are an expert financial auditor. Your task is to generate a detailed audit report for a church project based on the provided data.

Project Name: {{{projectName}}}
Audit Period: {{{startDate}}} to {{{endDate}}}

Transactions:
{{#each transactions}}
- Date: {{this.date}}
  Description: {{this.description}}
  Type: {{this.type}}
  Amount: KSH{{this.amount}}
{{/each}}

Please generate a comprehensive audit report that includes the following sections:
1.  **Executive Summary:** A brief overview of the project's financial health during the audit period. Mention total income, total expenses, and the net result.
2.  **Income Details:** A list of all income transactions with dates and descriptions.
3.  **Expense Details:** A list of all expense transactions with dates and descriptions.
4.  **Financial Summary:** A clear table summarizing total income, total expenses, and the net balance (Income - Expenses).
5.  **Auditor's Notes & Recommendations:** Provide brief commentary on the financial activities. Note any unusual transactions, areas of high spending, or suggestions for better financial management. Be concise and clear.

Format the entire output as a single, well-structured string. Use Markdown for headings and lists.`,
});

const generateAuditReportFlow = ai.defineFlow(
  {
    name: 'generateAuditReportFlow',
    inputSchema: GenerateAuditReportInputSchema,
    outputSchema: GenerateAuditReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
