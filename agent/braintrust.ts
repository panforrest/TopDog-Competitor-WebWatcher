import Braintrust from 'braintrust';
import { readStore, appendToStore } from './store';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';

dotenv.config();

let bt: any = null;
if (process.env.BRAINTRUST_API_KEY) {
  try {
    bt = new Braintrust({ apiKey: process.env.BRAINTRUST_API_KEY });
  } catch (error) {
    console.warn('⚠️  Braintrust initialization failed, will log locally only');
  }
}

// Log a signal to Braintrust
export async function logSignal(signal: any) {
  if (!bt) {
    console.log('📊 Signal logged locally (Braintrust API key not set)');
    return;
  }

  try {
    const experiment = bt.initExperiment('webwatcher-signals', {
      projectName: 'WebWatcher'
    });

    await experiment.log({
      input: { 
        url: signal.url, 
        competitor: signal.competitor,
        changeType: signal.changeType 
      },
      output: signal.summary,
      scores: {
        relevance: signal.autoScore || 0.5
      },
      metadata: {
        significance: signal.significance,
        promptVersion: signal.promptVersion || 1
      }
    });

    await experiment.close();
    console.log('✅ Signal logged to Braintrust');
  } catch (error) {
    console.warn('⚠️  Failed to log to Braintrust, logging locally:', error);
  }
}

// Check if self-improvement is needed and trigger it
export async function checkSelfImprovement() {
  const scores = readStore('scores.json');
  
  // Need at least 3 scores to make a decision
  if (scores.length < 3) {
    return null;
  }

  // Get last 5 scores
  const recent = scores.slice(-5);
  const avgScore = recent.reduce((sum: number, r: any) => sum + (r.score || 0), 0) / recent.length;

  console.log(`📊 Recent average score: ${avgScore.toFixed(2)}`);

  // If average score is below 0.5, trigger self-improvement
  if (avgScore < 0.5) {
    console.log(`🧬 Low average score (${avgScore.toFixed(2)}). Triggering self-improvement...`);
    
    const lowScoreExamples = recent
      .filter((r: any) => (r.score || 0) < 0.5)
      .map((r: any) => r.summary || 'Low relevance signal')
      .slice(0, 3)
      .join('\n- ');

    const newPrompt = await rewritePrompt(lowScoreExamples, avgScore);
    
    // Save to history
    appendToStore('prompt_history.json', {
      oldAvgScore: avgScore,
      newPrompt,
      reason: `Auto-rewrite: avg score ${avgScore.toFixed(2)} below threshold`,
      timestamp: new Date().toISOString()
    });

    // Update the prompts.ts file
    updatePromptFile(newPrompt);
    
    console.log('✅ Self-improvement complete! Prompt updated.');
    return newPrompt;
  }

  return null;
}

// Use Gemini to rewrite the prompt based on low-score examples
async function rewritePrompt(lowScoreExamples: string, avgScore: number): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    // Fallback prompt if no API key
    return `You are a competitive intelligence analyst. Focus ONLY on:
- Pricing changes (plans, tiers, amounts)
- New product features or removals
- Major messaging/positioning shifts

IGNORE:
- Minor copy edits or typos
- CSS/design changes
- Footer copyright updates
- General blog posts`;
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are improving an AI agent's competitive intelligence detection prompt.

The agent's recent signals scored low on relevance (average: ${avgScore.toFixed(2)}). Users didn't find these useful:
- ${lowScoreExamples}

Rewrite the detection criteria to be MORE specific and avoid these kinds of false positives.

Return ONLY the new prompt text (no markdown, no JSON, just the prompt text).
Keep it focused on strategically significant changes only.`;

    const result = await model.generateContent(prompt);
    const newPrompt = result.response.text().trim();
    
    return newPrompt;
  } catch (error) {
    console.error('Error rewriting prompt:', error);
    // Return improved fallback
    return `You are a competitive intelligence analyst. Focus ONLY on:
- Pricing changes (plans, tiers, amounts)
- New product features or removals
- Major messaging/positioning shifts

IGNORE:
- Minor copy edits or typos
- CSS/design changes
- Footer copyright updates
- General blog posts`;
  }
}

// Update the prompts.ts file with the new prompt
function updatePromptFile(newPrompt: string) {
  try {
    const promptsPath = path.join(__dirname, 'prompts.ts');
    
    // Read current file
    let content = '';
    if (fs.existsSync(promptsPath)) {
      content = fs.readFileSync(promptsPath, 'utf-8');
    }
    
    // Create or update the file
    const newContent = `// Auto-generated prompt (self-improved by agent)
export const DETECTION_PROMPT = \`${newPrompt}\`;
`;
    
    fs.writeFileSync(promptsPath, newContent);
    console.log('📝 Prompt file updated');
  } catch (error) {
    console.error('Error updating prompt file:', error);
  }
}

