const API_URL = 'http://localhost:3001/api';

export interface Signal {
  id: number;
  competitor: string;
  url: string;
  hasChange: boolean;
  changeType: string;
  summary: string;
  significance: string;
  autoScore: number;
  promptVersion: number;
  timestamp: string;
}

export interface Score {
  score: number;
  competitor: string;
  promptVersion: number;
  summary?: string;
  timestamp: string;
}

export async function fetchSignals(): Promise<Signal[]> {
  const response = await fetch(`${API_URL}/signals`);
  return response.json();
}

export async function fetchScores(): Promise<Score[]> {
  const response = await fetch(`${API_URL}/scores`);
  return response.json();
}

export async function fetchPrompt() {
  const response = await fetch(`${API_URL}/prompt`);
  return response.json();
}

export async function triggerAgent(): Promise<void> {
  await fetch(`${API_URL}/run`, { method: 'POST' });
}


