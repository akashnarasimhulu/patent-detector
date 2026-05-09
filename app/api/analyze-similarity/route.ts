import { analyzeSimilarity } from '@/lib/ml-algorithms';
import { generateText } from 'ai';

// Mock database of existing ideas for demonstration
const MOCK_IDEAS = [
  'Machine learning platform for automated code generation using transformers',
  'AI-powered customer service chatbot with natural language understanding',
  'Blockchain-based supply chain management system',
  'Real-time data visualization dashboard for analytics',
  'Cloud infrastructure automation tool for DevOps',
];

export async function POST(request: Request) {
  try {
    const { title, description, details } = await request.json();

    if (!title || !description) {
      return new Response(
        JSON.stringify({ error: 'Title and description are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Combine all idea information
    const ideaText = `${title} ${description} ${details || ''}`;

    // Run ML-based similarity analysis
    const mlAnalysis = analyzeSimilarity(ideaText, MOCK_IDEAS);

    // Get AI insights for additional context
    const prompt = `You are an innovation analyst. Briefly analyze this idea for novelty and market potential:

Title: ${title}
Description: ${description}
${details ? `Details: ${details}` : ''}

Provide 2-3 sentences on: (1) what makes this unique, (2) potential applications, (3) key improvements.`;

    let aiInsights = '';
    try {
      const { text } = await generateText({
        model: 'openai/gpt-4-mini',
        prompt,
      });
      aiInsights = text;
    } catch (aiError) {
      console.warn('AI insights unavailable, using ML analysis only:', aiError);
    }

    return new Response(
      JSON.stringify({
        mlAnalysis,
        aiInsights,
        timestamp: new Date().toISOString(),
        recommendation:
          mlAnalysis.compositeScore < 40
            ? 'Proceed with patent filing'
            : 'Consider addressing similarity concerns before filing',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error analyzing similarity:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to analyze idea similarity' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
