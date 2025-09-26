'use server';

import { analyzeLeafImage, type AnalyzeLeafImageInput, type AnalyzeLeafImageOutput } from '@/ai/flows/analyze-leaf-image-for-disease';

export async function analyzeImageAction(
  input: AnalyzeLeafImageInput
): Promise<{ success: true; data: AnalyzeLeafImageOutput } | { success: false; error: string }> {
  try {
    const result = await analyzeLeafImage(input);
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { success: false, error: `Analysis failed: ${errorMessage}` };
  }
}

export async function submitColdStorageRequest(formData: FormData) {
  // This is a mock action. In a real app, you would process the data.
  console.log('Cold storage request received:');
  console.log('Produce:', formData.get('produce'));
  console.log('Quantity:', formData.get('quantity'));
  console.log('Start Date:', formData.get('startDate'));
  console.log('End Date:', formData.get('endDate'));
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return { success: true, message: 'Your booking request has been submitted successfully!' };
}
