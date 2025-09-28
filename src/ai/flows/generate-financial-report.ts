'use server';

/**
 * @fileOverview Generates custom financial reports using AI based on user-specified parameters.
 *
 * - generateFinancialReport - A function that generates a financial report.
 * - GenerateFinancialReportInput - The input type for the generateFinancialReport function.
 * - GenerateFinancialReportOutput - The return type for the generateFinancialReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFinancialReportInputSchema = z.object({
  timeRange: z
    .string()
    .describe("The time range for the report (e.g., 'last month', 'this quarter', '2023')."),
  expenseCategories: z
    .string()
    .describe(
      'Comma-separated list of expense categories to include (e.g., Salaries, Rent, Marketing).'
    ),
  reportFormat: z
    .string()
    .optional()
    .default('summary')
    .describe("Format of the report ('summary', 'detailed'). Defaults to summary."),
});
export type GenerateFinancialReportInput = z.infer<
  typeof GenerateFinancialReportInputSchema
>;

const GenerateFinancialReportOutputSchema = z.object({
  report: z.string().describe('The generated financial report.'),
  insights: z
    .string()
    .optional()
    .describe('Actionable insights derived from the report.'),
});
export type GenerateFinancialReportOutput = z.infer<
  typeof GenerateFinancialReportOutputSchema
>;

export async function generateFinancialReport(
  input: GenerateFinancialReportInput
): Promise<GenerateFinancialReportOutput> {
  return generateFinancialReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFinancialReportPrompt',
  input: {schema: GenerateFinancialReportInputSchema},
  output: {schema: GenerateFinancialReportOutputSchema},
  prompt: `You are an AI financial analyst. Generate a financial report based on the following parameters:

Time Range: {{{timeRange}}}
Expense Categories: {{{expenseCategories}}}
Report Format: {{{reportFormat}}}

Analyze the data and provide a concise report. If possible, provide actionable insights based on the financial data.

Report:`, // Removed unnecessary Report Label.
});

const generateFinancialReportFlow = ai.defineFlow(
  {
    name: 'generateFinancialReportFlow',
    inputSchema: GenerateFinancialReportInputSchema,
    outputSchema: GenerateFinancialReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
