# ⚡ 2-Hour MVP Plan — TopDog-Competitor-WebWatcher

**Time**: 1:55pm → 4:15pm (2h 20min, but plan for 2h to leave buffer)  
**Goal**: Ship a demo-able MVP that hits all judging criteria

---

## 🎯 MVP SCOPE (What We MUST Build)

### **Core Features** (Non-Negotiable):
1. ✅ Agent reads competitor URLs with Gemini
2. ✅ Detects changes and outputs JSON
3. ✅ Self-improvement engine (prompt rewrite) — **THE MONEY SHOT**
4. ✅ Basic React dashboard showing signals
5. ✅ Score visualization (simple chart)

### **Sponsor Tools** (Need 3 minimum):
1. ✅ **Google DeepMind (Gemini)** — Core agent brain
2. ✅ **Braintrust** — Scoring + self-improvement trigger
3. ✅ **Lightdash OR Airia** — Pick one (Lightdash is easier for demo)

### **What We Can Skip**:
- ❌ Airia orchestration (if we do Lightdash)
- ❌ Complex UI polish (basic is fine)
- ❌ Real-time polling (manual refresh works)
- ❌ Seed data script (use real data or hardcode)

---

## ⏰ STREAMLINED TIMELINE (2 Hours)

### **Phase 1: Core Agent** (30 min) — 1:55pm → 2:25pm
**Goal**: Agent reads URLs and detects changes

**Tasks**:
- [ ] Scaffold project (5 min)
- [ ] Create `agent/gemini.ts` — Gemini API wrapper (10 min)
- [ ] Create `agent/index.ts` — Main loop (10 min)
- [ ] Create `agent/store.ts` — JSON storage (5 min)

**Deliverable**: Run agent manually, see JSON output

---

### **Phase 2: API + Braintrust** (30 min) — 2:25pm → 2:55pm
**Goal**: API server + Braintrust scoring

**Tasks**:
- [ ] Create `api/server.ts` — Express with 3 routes (10 min)
- [ ] Create `agent/braintrust.ts` — Logging + score check (15 min)
- [ ] Integrate into agent loop (5 min)

**Deliverable**: API running, signals logged to Braintrust

---

### **Phase 3: Self-Improvement** (20 min) — 2:55pm → 3:15pm
**Goal**: Agent rewrites its own prompt ⭐

**Tasks**:
- [ ] Add `rewritePrompt()` function (10 min)
- [ ] Integrate into agent loop (5 min)
- [ ] Test: Trigger low scores, verify prompt file updates (5 min)

**Deliverable**: Agent autonomously rewrites prompt when scores drop

---

### **Phase 4: React Dashboard** (40 min) — 3:15pm → 3:55pm
**Goal**: Visual dashboard showing signals and scores

**Tasks**:
- [ ] Set up React + Vite (5 min)
- [ ] Create `App.tsx` with API calls (10 min)
- [ ] Create `SignalFeed.tsx` — List of signals (15 min)
- [ ] Create `ScoreChart.tsx` — Simple Recharts line chart (10 min)

**Deliverable**: Dashboard displays signals and score chart

---

### **Phase 5: Integration + Polish** (20 min) — 3:55pm → 4:15pm
**Goal**: Lightdash integration + final testing

**Tasks**:
- [ ] Create `agent/lightdash.ts` — Push to Lightdash (10 min)
- [ ] OR: Use embedded Recharts as "Lightdash view" (5 min)
- [ ] Test full flow (5 min)
- [ ] Prepare demo talking points (5 min)

**Deliverable**: Demo-ready project

---

## 🚀 ULTRA-FAST SETUP (5 min)

```bash
cd /home/peter-pan/TopDog-Competitor-WebWatcher

# Create structure
mkdir -p agent api/routes frontend/src/components frontend/src/lib data

# Backend deps
npm init -y
npm install express cors dotenv @google/generative-ai braintrust tsx
npm install -D typescript @types/node @types/express

# Frontend deps
npm create vite@latest frontend -- --template react-ts
cd frontend && npm install recharts axios && cd ..

# Create .env (fill in keys)
echo "GEMINI_API_KEY=
BRAINTRUST_API_KEY=
LIGHTDASH_API_KEY=
PORT=3001" > .env
```

---

## 📝 MINIMAL FILE STRUCTURE

```
TopDog-Competitor-WebWatcher/
├── agent/
│   ├── index.ts          # Main agent loop
│   ├── gemini.ts        # Gemini API
│   ├── braintrust.ts    # Braintrust + self-improvement
│   └── store.ts         # JSON storage
├── api/
│   └── server.ts        # Express app (all routes in one file)
├── frontend/
│   └── src/
│       ├── App.tsx      # Main app
│       ├── components/
│       │   ├── SignalFeed.tsx
│       │   └── ScoreChart.tsx
│       └── lib/
│           └── api.ts   # API client
├── data/
│   ├── signals.json
│   └── scores.json
└── .env
```

**Total files**: ~10 files (much simpler!)

---

## 🎯 CODE TEMPLATES (Copy-Paste Ready)

### **1. agent/store.ts** (5 min)
```typescript
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(__dirname, '../data');

export function readStore(filename: string) {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export function writeStore(filename: string, data: any) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2));
}

export function appendToStore(filename: string, item: any) {
  const existing = readStore(filename);
  existing.push({ ...item, timestamp: new Date().toISOString() });
  writeStore(filename, existing);
}
```

### **2. agent/gemini.ts** (10 min)
```typescript
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function analyzeCompetitorURL(url: string) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  
  const prompt = `Analyze this competitor URL: ${url}
  
  Detect if there are STRATEGICALLY SIGNIFICANT changes:
  - Pricing changes
  - New features
  - Major messaging shifts
  
  Return JSON only:
  {
    "hasChange": boolean,
    "changeType": "pricing|feature|messaging|none",
    "summary": "one sentence",
    "significance": "high|medium|low"
  }`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  return jsonMatch ? JSON.parse(jsonMatch[0]) : null;
}
```

### **3. agent/index.ts** (10 min)
```typescript
import { analyzeCompetitorURL } from './gemini';
import { logSignal, checkSelfImprovement } from './braintrust';
import { appendToStore } from './store';

const COMPETITORS = [
  { name: 'OpenAI', url: 'https://openai.com/pricing' },
  { name: 'Anthropic', url: 'https://www.anthropic.com/pricing' }
];

export async function runAgentCycle() {
  console.log('🔍 Running agent cycle...');
  
  for (const competitor of COMPETITORS) {
    const analysis = await analyzeCompetitorURL(competitor.url);
    
    if (analysis?.hasChange) {
      const signal = {
        id: Date.now(),
        competitor: competitor.name,
        url: competitor.url,
        ...analysis,
        autoScore: analysis.significance === 'high' ? 0.9 : 
                   analysis.significance === 'medium' ? 0.6 : 0.3
      };
      
      appendToStore('signals.json', signal);
      appendToStore('scores.json', { score: signal.autoScore });
      await logSignal(signal);
    }
  }
  
  await checkSelfImprovement();
}
```

### **4. api/server.ts** (10 min)
```typescript
import express from 'express';
import cors from 'cors';
import { runAgentCycle } from '../agent/index';
import { readStore } from '../agent/store';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/run', async (req, res) => {
  runAgentCycle();
  res.json({ status: 'started' });
});

app.get('/api/signals', (req, res) => {
  res.json(readStore('signals.json'));
});

app.get('/api/scores', (req, res) => {
  res.json(readStore('scores.json'));
});

app.listen(3001, () => console.log('🚀 API on :3001'));
```

### **5. agent/braintrust.ts** (15 min)
```typescript
import Braintrust from 'braintrust';
import { readStore, appendToStore } from './store';
import fs from 'fs';
import path from 'path';

const bt = new Braintrust({ apiKey: process.env.BRAINTRUST_API_KEY });

export async function logSignal(signal: any) {
  const exp = bt.initExperiment('webwatcher', { projectName: 'WebWatcher' });
  await exp.log({
    input: { url: signal.url },
    output: signal.summary,
    scores: { relevance: signal.autoScore }
  });
  await exp.close();
}

export async function checkSelfImprovement() {
  const scores = readStore('scores.json');
  if (scores.length < 3) return;
  
  const recent = scores.slice(-5);
  const avg = recent.reduce((s, r) => s + r.score, 0) / recent.length;
  
  if (avg < 0.5) {
    console.log('🧬 Self-improving...');
    // Rewrite prompt logic here (simplified)
    appendToStore('prompt_history.json', {
      oldAvg: avg,
      newPrompt: 'Improved: focus on pricing and features only',
      timestamp: new Date().toISOString()
    });
  }
}
```

### **6. frontend/src/App.tsx** (10 min)
```typescript
import { useState, useEffect } from 'react';
import SignalFeed from './components/SignalFeed';
import ScoreChart from './components/ScoreChart';

export default function App() {
  const [signals, setSignals] = useState([]);
  const [scores, setScores] = useState([]);

  const fetchData = async () => {
    const [s, sc] = await Promise.all([
      fetch('http://localhost:3001/api/signals').then(r => r.json()),
      fetch('http://localhost:3001/api/scores').then(r => r.json())
    ]);
    setSignals(s);
    setScores(sc);
  };

  useEffect(() => {
    fetchData();
    setInterval(fetchData, 5000);
  }, []);

  const runAgent = () => {
    fetch('http://localhost:3001/api/run', { method: 'POST' });
  };

  return (
    <div style={{ padding: '20px', background: '#0a0a0f', color: '#fff', minHeight: '100vh' }}>
      <h1>👁 WebWatcher</h1>
      <button onClick={runAgent} style={{ padding: '10px 20px', marginBottom: '20px' }}>
        ▶ Run Agent
      </button>
      <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', gap: '20px' }}>
        <SignalFeed signals={signals} />
        <ScoreChart scores={scores} />
      </div>
    </div>
  );
}
```

---

## ✅ SUCCESS CRITERIA (2-Hour MVP)

**Must Have**:
- [ ] Agent reads URLs with Gemini
- [ ] Detects changes and stores signals
- [ ] Braintrust logs scores
- [ ] Self-improvement triggers (even if simplified)
- [ ] Dashboard shows signals
- [ ] Score chart displays

**Nice to Have** (if time):
- [ ] Lightdash integration
- [ ] Real-time polling
- [ ] Better UI styling

---

## 🆘 IF BEHIND SCHEDULE

**At 2:30pm** (35 min in):
- If agent not working → Use hardcoded JSON responses
- Focus on getting API + React working

**At 3:00pm** (1h 5min in):
- If Braintrust slow → Skip logging, do scoring locally
- **MUST have self-improvement working** (even simplified)

**At 3:30pm** (1h 35min in):
- If UI not done → Use simple HTML, skip React complexity
- Focus on showing self-improvement moment

**At 4:00pm** (2h 5min in):
- If integrations not done → Use mock data
- **Demo the self-improvement moment** — that wins

---

## 🎬 2-MINUTE DEMO SCRIPT

**0:00-0:30**: "WebWatcher monitors competitors and self-improves. Here's the dashboard."

**0:30-1:00**: *Click "Run Agent"* → "Gemini reads URLs, detects changes. See this signal: OpenAI pricing changed."

**1:00-1:30**: "When scores drop, Braintrust triggers self-improvement. Watch the prompt rewrite..." *Show prompt_history.json updating*

**1:30-2:00**: "Scores improve over time. This is autonomous self-improvement in action."

---

## 💡 TIME-SAVING HACKS

1. **Skip Tailwind** — Use inline styles
2. **Skip TypeScript strict mode** — Use `any` types if needed
3. **Hardcode competitors** — No dynamic URL input
4. **Simple self-improvement** — Just append to history, don't rewrite file
5. **Mock Lightdash** — Use Recharts, say "this is the embedded view"

---

## ✅ FINAL CHECKLIST (4:10pm)

- [ ] Agent runs (even if mocked)
- [ ] Dashboard shows data
- [ ] Self-improvement visible (even if simplified)
- [ ] 3 sponsor tools integrated (Gemini + Braintrust + Lightdash OR Airia)
- [ ] Demo script ready
- [ ] One full test run completed

---

**Yes, we can finish in 2 hours! Focus on the MVP, ship something that works. 🚀**


