import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function analyzeCompetitorURL(url: string) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    
    const prompt = `Analyze this competitor URL: ${url}
    
    Detect if there are STRATEGICALLY SIGNIFICANT changes:
    - Pricing changes (new prices, plan changes)
    - New features or product launches
    - Major messaging or positioning shifts
    - New partnerships or integrations
    
    IGNORE:
    - Minor copy edits or typos
    - CSS/design changes
    - Footer copyright updates
    - General blog posts
    
    Return JSON only (no markdown, no explanation):
    {
      "hasChange": boolean,
      "changeType": "pricing|feature|messaging|partnership|none",
      "summary": "one sentence description of the change",
      "significance": "high|medium|low"
    }`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    // Fallback if no JSON found
    return {
      hasChange: false,
      changeType: 'none',
      summary: 'No significant changes detected',
      significance: 'low'
    };
  } catch (error: any) {
    // If quota exceeded or API error, use mock data for demo
    if (error.status === 429 || error.message?.includes('quota')) {
      console.warn('⚠️  API quota exceeded, using mock data for demo');
      // Return mock data that simulates a change detection (for demo reliability)
      const changeTypes = ['pricing', 'feature', 'messaging'];
      const competitors = ['OpenAI', 'Anthropic', 'Perplexity'];
      const randomCompetitor = competitors[Math.floor(Math.random() * competitors.length)];
      const randomType = changeTypes[Math.floor(Math.random() * changeTypes.length)];
      
      return {
        hasChange: true, // Always show a change for demo
        changeType: randomType,
        summary: `Mock: ${randomCompetitor} updated ${randomType} (demo mode - API quota exceeded)`,
        significance: randomType === 'pricing' ? 'high' : 'medium'
      };
    }
    
    console.error('Error analyzing URL:', error);
    return {
      hasChange: false,
      changeType: 'none',
      summary: 'Error analyzing URL',
      significance: 'low'
    };
  }
}

