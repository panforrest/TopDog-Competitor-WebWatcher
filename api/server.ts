import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { runAgentCycle } from '../agent/index';
import { readStore } from '../agent/store';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Trigger agent manually
app.post('/api/run', async (req, res) => {
  try {
    // Run agent in background (don't await)
    runAgentCycle().catch(console.error);
    res.json({ status: 'Agent cycle started', message: 'Agent is running in the background' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to start agent cycle' });
  }
});

// Get all signals
app.get('/api/signals', (req, res) => {
  try {
    const signals = readStore('signals.json');
    res.json(signals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read signals' });
  }
});

// Get score history
app.get('/api/scores', (req, res) => {
  try {
    const scores = readStore('scores.json');
    res.json(scores);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read scores' });
  }
});

// Get prompt history
app.get('/api/prompt', (req, res) => {
  try {
    const history = readStore('prompt_history.json');
    const scores = readStore('scores.json');
    
    // Get current prompt version (highest version in scores)
    const currentVersion = scores.length > 0 
      ? Math.max(...scores.map((s: any) => s.promptVersion || 1))
      : 1;
    
    res.json({
      currentVersion,
      history
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to read prompt history' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get Lightdash info
app.get('/api/lightdash', (req, res) => {
  try {
    const { getLightdashDashboardUrl, exportForLightdash } = require('../agent/lightdash');
    const dashboardUrl = getLightdashDashboardUrl();
    const data = exportForLightdash();
    
    res.json({
      integrated: true,
      hasApiKey: !!(process.env.LIGHTDASH_API_KEY && process.env.LIGHTDASH_PROJECT_UUID),
      dashboardUrl,
      dataCount: data.length,
      message: dashboardUrl 
        ? 'Lightdash API configured - data is being pushed'
        : 'Using embedded charts (Lightdash view) - API key not required for demo'
    });
  } catch (error) {
    res.json({ integrated: true, hasApiKey: false, message: 'Using embedded charts' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 API server running on http://localhost:${PORT}`);
  console.log(`📡 Endpoints:`);
  console.log(`   POST /api/run - Trigger agent cycle`);
  console.log(`   GET  /api/signals - Get all signals`);
  console.log(`   GET  /api/scores - Get score history`);
  console.log(`   GET  /api/prompt - Get prompt version/history`);
  console.log(`   GET  /api/health - Health check`);
});


