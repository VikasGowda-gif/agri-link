'use server';
/**
 * @fileOverview Analyzes a leaf image for potential diseases and suggests remedies.
 *
 * - analyzeLeafImage - A function that takes a leaf image and returns potential diseases and remedies.
 * - AnalyzeLeafImageInput - The input type for the analyzeLeafImage function.
 * - AnalyzeLeafImageOutput - The return type for the analyzeLeafImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLeafImageInputSchema = z.object({
  leafImageDataUri: z
    .string()
    .describe(
      'A photo of a plant leaf, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // keep the backslashes
    ),
});
export type AnalyzeLeafImageInput = z.infer<typeof AnalyzeLeafImageInputSchema>;

const AnalyzeLeafImageOutputSchema = z.object({
  disease: z.string().describe('The identified disease, or null if healthy.'),
  remedies: z.array(z.string()).describe('Suggested remedies for the disease.'),
  confidence: z.number().describe('Confidence level of the diagnosis (0-1).'),
});
export type AnalyzeLeafImageOutput = z.infer<typeof AnalyzeLeafImageOutputSchema>;

export async function analyzeLeafImage(input: AnalyzeLeafImageInput): Promise<AnalyzeLeafImageOutput> {
  return analyzeLeafImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeLeafImagePrompt',
  input: {schema: AnalyzeLeafImageInputSchema},
  output: {schema: AnalyzeLeafImageOutputSchema},
  prompt: `You are an expert in plant pathology. Analyze the provided image of a plant leaf and identify any potential diseases. Suggest appropriate remedies.

  Analyze the following leaf image:
  {{media url=leafImageDataUri}}
  
  Respond in JSON format, including the identified disease (or null if healthy), suggested remedies, and a confidence level (0-1).`,
});

const analyzeLeafImageFlow = ai.defineFlow(
  {
    name: 'analyzeLeafImageFlow',
    inputSchema: AnalyzeLeafImageInputSchema,
    outputSchema: AnalyzeLeafImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
