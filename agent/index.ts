import { analyzeCompetitorURL } from './gemini';
import { appendToStore } from './store';
import { logSignal, checkSelfImprovement } from './braintrust';
import { pushToLightdash } from './lightdash';
import dotenv from 'dotenv';

dotenv.config();

const COMPETITORS = [
  { name: 'OpenAI', url: 'https://openai.com/pricing' },
  { name: 'Anthropic', url: 'https://www.anthropic.com/pricing' },
  { name: 'Perplexity', url: 'https://www.perplexity.ai/pro' }
];

let promptVersion = 1;

export async function runAgentCycle() {
  console.log('🔍 Running agent cycle...');
  
  for (const competitor of COMPETITORS) {
    try {
      const analysis = await analyzeCompetitorURL(competitor.url);
      
      if (analysis?.hasChange) {
        const signal = {
          id: Date.now() + Math.random(),
          competitor: competitor.name,
          url: competitor.url,
          ...analysis,
          autoScore: analysis.significance === 'high' ? 0.9 : 
                     analysis.significance === 'medium' ? 0.6 : 0.3,
          promptVersion
        };
        
        appendToStore('signals.json', signal);
        appendToStore('scores.json', { 
          score: signal.autoScore,
          competitor: competitor.name,
          promptVersion,
          summary: signal.summary
        });
        
        // Log to Braintrust
        await logSignal(signal);
        
        // Push to Lightdash
        await pushToLightdash(signal);
        
        console.log(`✅ Signal detected: ${competitor.name} - ${signal.summary}`);
      } else {
        console.log(`ℹ️  No significant changes for ${competitor.name}`);
      }
    } catch (error) {
      console.error(`❌ Error analyzing ${competitor.name}:`, error);
    }
  }
  
  // Check for self-improvement after cycle
  const newPrompt = await checkSelfImprovement();
  if (newPrompt) {
    promptVersion++;
    console.log(`🧬 Agent self-improved! Now on prompt version ${promptVersion}`);
  }
  
  console.log('✅ Agent cycle complete');
}

// Run if called directly
if (require.main === module) {
  runAgentCycle().catch(console.error);
}

