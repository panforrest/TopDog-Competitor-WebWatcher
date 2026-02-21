import dotenv from 'dotenv';
import { readStore } from './store';

dotenv.config();

// Lightdash API integration
export async function pushToLightdash(signal: any) {
  // If Lightdash API key is not set, skip (optional integration)
  if (!process.env.LIGHTDASH_API_KEY || !process.env.LIGHTDASH_PROJECT_UUID) {
    console.log('📊 Lightdash: Skipping (API key not set - using embedded charts)');
    return;
  }

  try {
    // Lightdash API endpoint for pushing data
    // Note: Lightdash typically works with data warehouses, but we can use their API
    // For hackathon demo, we'll push to their API or use their data loading endpoint
    
    const payload = {
      project_uuid: process.env.LIGHTDASH_PROJECT_UUID,
      data: {
        competitor: signal.competitor,
        change_type: signal.changeType,
        significance: signal.significance,
        relevance_score: signal.autoScore,
        summary: signal.summary,
        url: signal.url,
        timestamp: signal.timestamp || new Date().toISOString(),
        prompt_version: signal.promptVersion || 1
      }
    };

    // Lightdash API endpoint (adjust based on their actual API)
    const lightdashUrl = `https://app.lightdash.cloud/api/v1/projects/${process.env.LIGHTDASH_PROJECT_UUID}/dataloads`;
    
    const response = await fetch(lightdashUrl, {
      method: 'POST',
      headers: {
        'Authorization': `ApiKey ${process.env.LIGHTDASH_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      console.log('✅ Signal pushed to Lightdash');
    } else {
      const errorText = await response.text();
      console.warn('⚠️  Lightdash push failed:', response.status, errorText);
      // Fallback: log locally (embedded charts will still work)
      console.log('📊 Using embedded charts as fallback');
    }
  } catch (error: any) {
    console.warn('⚠️  Lightdash integration error:', error.message);
    // Fallback: embedded charts in React will still work
    console.log('📊 Using embedded charts as fallback');
  }
}

// Alternative: Export data for Lightdash import
export function exportForLightdash() {
  const signals = readStore('signals.json');
  const scores = readStore('scores.json');
  
  // Format data for Lightdash CSV import or API
  const lightdashData = signals.map((signal: any) => ({
    date: signal.timestamp,
    competitor: signal.competitor,
    change_type: signal.changeType,
    significance: signal.significance,
    relevance_score: signal.autoScore,
    summary: signal.summary,
    prompt_version: signal.promptVersion || 1
  }));

  return lightdashData;
}

// Get Lightdash dashboard URL (for demo)
export function getLightdashDashboardUrl(): string | null {
  if (!process.env.LIGHTDASH_PROJECT_UUID) {
    return null;
  }
  
  // Return Lightdash dashboard URL
  return `https://app.lightdash.cloud/project/${process.env.LIGHTDASH_PROJECT_UUID}/dashboards`;
}

