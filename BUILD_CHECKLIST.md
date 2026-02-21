# ✅ TopDog-Competitor-WebWatcher — Build Checklist

**Current Time**: 1:55pm  
**Deadline**: 4:15pm  
**Time Remaining**: ~2.5 hours

---

## 🚀 QUICK START (Do This First — 5 min)

1. **Get API Keys** (do this in parallel while reading):
   - [ ] Google DeepMind Gemini: https://aistudio.google.com/apikey
   - [ ] Braintrust: https://www.braintrust.dev → Sign up → Settings → API Keys
   - [ ] Lightdash: https://app.lightdash.cloud → Settings → API tokens
   - [ ] Airia: https://app.airia.ai → Settings → API Keys

2. **Create `.env` file** (see `.env.example` template)

---

## 📦 STEP 1: Project Scaffolding (10 min)

- [ ] Create project structure:
  ```bash
  cd /home/peter-pan/TopDog-Competitor-WebWatcher
  mkdir -p agent api/routes frontend/src/components frontend/src/lib data scripts
  ```

- [ ] Initialize backend:
  ```bash
  npm init -y
  npm install express cors dotenv @google/generative-ai braintrust tsx nodemon
  npm install -D typescript @types/node @types/express
  ```

- [ ] Initialize frontend:
  ```bash
  npm create vite@latest frontend -- --template react-ts
  cd frontend
  npm install recharts axios
  npm install -D tailwindcss postcss autoprefixer
  cd ..
  ```

- [ ] Create TypeScript configs (`tsconfig.json` for backend, `frontend/tsconfig.json` for frontend)

- [ ] Create `.env` file with your API keys

- [ ] Create `.env.example` (template without keys)

- [ ] Update `package.json` scripts:
  ```json
  {
    "scripts": {
      "dev:api": "tsx watch api/server.ts",
      "dev:agent": "tsx watch agent/index.ts",
      "dev:frontend": "cd frontend && npm run dev",
      "seed": "tsx scripts/seed.ts"
    }
  }
  ```

**✅ Checkpoint**: Run `npm run dev:api` — should start Express server on :3001

---

## 🤖 STEP 2: Core Agent — Gemini (30 min)

- [ ] Create `agent/prompts.ts`:
  ```typescript
  export const DETECTION_PROMPT = `...` // (see PROJECT_SPECIFICATION.md)
  ```

- [ ] Create `agent/store.ts`:
  - `readStore(filename)` — read JSON file
  - `writeStore(filename, data)` — write JSON file
  - `appendToStore(filename, item)` — append to JSON array

- [ ] Create `agent/gemini.ts`:
  - `analyzeCompetitorURL(url, previousContent)` — uses Gemini URL Context tool
  - Returns structured JSON with change detection

- [ ] Create `agent/index.ts`:
  - `runAgentCycle()` — loops through competitors, calls Gemini, stores signals
  - Hardcode 3 competitors for now: OpenAI pricing, Anthropic pricing, Perplexity Pro

- [ ] Test: Run `tsx agent/index.ts` manually, verify it outputs JSON

**✅ Checkpoint**: Agent successfully reads a URL and outputs change detection JSON

---

## 🌐 STEP 3: Express API (15 min)

- [ ] Create `api/server.ts`:
  - Express app with CORS enabled
  - Routes: `/api/run`, `/api/signals`, `/api/scores`, `/api/prompt`
  - Import `runAgentCycle` from `agent/index.ts`

- [ ] Create route handlers:
  - `POST /api/run` — triggers agent (fire and forget)
  - `GET /api/signals` — returns `readStore('signals.json')`
  - `GET /api/scores` — returns `readStore('scores.json')`
  - `GET /api/prompt` — returns prompt history

- [ ] Test: Start server, curl `http://localhost:3001/api/signals` → should return `[]`

**✅ Checkpoint**: API server responds to all endpoints

---

## 📊 STEP 4: Braintrust Integration (25 min)

- [ ] Create `agent/braintrust.ts`:
  - `logSignal(signal)` — logs to Braintrust experiment
  - `runSelfImprovementCycle()` — checks recent scores, triggers rewrite if avg < 0.5
  - `rewritePrompt(lowScoreExamples)` — uses Gemini to generate new prompt

- [ ] Integrate into `agent/index.ts`:
  - Call `logSignal()` after detecting change
  - Call `runSelfImprovementCycle()` at end of cycle
  - If new prompt returned, update `prompts.ts` file

- [ ] Test: Trigger agent, verify signals appear in Braintrust dashboard

**✅ Checkpoint**: Signals logged to Braintrust, scores tracked locally

---

## 🧬 STEP 5: Self-Improvement Engine (20 min)

- [ ] Enhance `agent/braintrust.ts`:
  - `rewritePrompt()` function uses Gemini to generate improved prompt
  - Saves prompt versions to `prompt_history.json`

- [ ] Update `agent/index.ts`:
  - Track `promptVersion` counter
  - When `runSelfImprovementCycle()` returns new prompt, write it to `prompts.ts`
  - Increment `promptVersion`

- [ ] Test: Manually seed low scores, trigger agent, verify prompt file updates

**✅ Checkpoint**: Agent rewrites its own prompt file when scores are low

---

## ⚛️ STEP 6: React Frontend Setup (10 min)

- [ ] Set up Tailwind CSS in `frontend/`:
  ```bash
  cd frontend
  npx tailwindcss init -p
  ```
  - Update `tailwind.config.js` with content paths
  - Add Tailwind directives to `index.css`

- [ ] Create `frontend/src/lib/api.ts`:
  - `fetchSignals()`, `fetchScores()`, `fetchPrompt()`, `triggerAgent()`

- [ ] Create `frontend/src/App.tsx`:
  - Basic layout with state management
  - `useEffect` to fetch data on mount

- [ ] Test: Frontend loads, can fetch from API (may need Vite proxy config)

**✅ Checkpoint**: React app loads and connects to API

---

## 🎨 STEP 7: Dashboard UI — Signal Feed (20 min)

- [ ] Create `frontend/src/components/SignalCard.tsx`:
  - Props: `signal` object
  - Shows: competitor name, change type badge, summary, relevance bar, timestamp
  - Styled with dark theme

- [ ] Create `frontend/src/components/SignalFeed.tsx`:
  - Maps over signals array
  - Renders SignalCard components
  - Scrollable container

- [ ] Integrate into `App.tsx`

- [ ] Test: Feed displays signals from API

**✅ Checkpoint**: Signal feed component renders competitor changes

---

## 📈 STEP 8: Dashboard UI — Charts & Status (20 min)

- [ ] Create `frontend/src/components/ScoreChart.tsx`:
  - Uses Recharts `LineChart`
  - X-axis: time, Y-axis: score (0-1)
  - Color by prompt version

- [ ] Create `frontend/src/components/AgentStatus.tsx`:
  - Pulsing dot indicator
  - States: idle (gray), running (green), improving (purple)

- [ ] Create `frontend/src/components/PromptEvolution.tsx`:
  - Shows current prompt version
  - Diff view: old (strikethrough) vs new (green)

- [ ] Create `frontend/src/components/Dashboard.tsx`:
  - Layout: SignalFeed (left 60%), Charts (right 40%)
  - Top bar: logo, status, "Run Agent" button
  - Bottom stats bar

- [ ] Test: All components render, button triggers agent

**✅ Checkpoint**: Complete dashboard with charts and status

---

## 🔗 STEP 9: Lightdash Integration (20 min)

- [ ] Create `agent/lightdash.ts`:
  - `pushToLightdash(signal)` — POST to Lightdash API
  - Or: create embedded dashboard using Recharts (fallback)

- [ ] Integrate into `agent/index.ts`:
  - Call `pushToLightdash()` after detecting change

- [ ] Test: Verify data appears in Lightdash (or embedded view works)

**✅ Checkpoint**: Signals pushed to Lightdash

---

## 🔄 STEP 10: Airia Orchestration (15 min)

- [ ] Create `agent/airia.ts`:
  - Webhook handler or API client
  - Or: simulate with Express routes (simpler for demo)

- [ ] Integrate into agent loop:
  - Airia triggers agent cycle
  - Handles routing between steps

- [ ] Test: Orchestration works

**✅ Checkpoint**: Airia handles workflow

---

## 🔄 STEP 11: Real-Time Polling (15 min)

- [ ] Update `App.tsx`:
  - Add `useEffect` with `setInterval` (poll every 5 seconds)
  - Fetch signals, scores, prompt on interval

- [ ] Add loading states:
  - Show spinner while fetching
  - Show "Agent is running..." when status is running

- [ ] Add error handling:
  - Try/catch around API calls
  - Show error messages

- [ ] Test: Dashboard updates automatically

**✅ Checkpoint**: Dashboard updates in real-time

---

## 🌱 STEP 12: Demo Data Seeding (10 min)

- [ ] Create `scripts/seed.ts`:
  - Seed 3-5 realistic signals
  - Seed score history showing improvement
  - Seed prompt evolution history

- [ ] Run seed script:
  ```bash
  npm run seed
  ```

- [ ] Verify data appears in UI

**✅ Checkpoint**: Demo data ready

---

## 🎬 STEP 13: Final Testing (10 min)

- [ ] Test full flow:
  1. Click "Run Agent"
  2. See signals appear
  3. See scores update
  4. Trigger prompt rewrite (if scores are low)
  5. See prompt evolution update

- [ ] Fix any bugs

- [ ] Test demo flow twice

- [ ] Prepare talking points

**✅ Checkpoint**: Demo ready!

---

## 🎯 PRIORITY ORDER (If Time Runs Short)

**Must Have** (for demo):
1. ✅ Step 1: Scaffolding
2. ✅ Step 2: Core Agent (Gemini)
3. ✅ Step 3: Express API
4. ✅ Step 4: Braintrust (at least logging)
5. ✅ Step 5: Self-Improvement (the money shot!)
6. ✅ Step 6-8: React Dashboard (visual wow)

**Nice to Have** (can simplify):
- Step 9: Lightdash (use embedded charts as fallback)
- Step 10: Airia (simulate with Express routes)
- Step 11: Real-time polling (can refresh manually)
- Step 12: Seed data (can use real data)

---

## 🆘 QUICK FIXES

**CORS Error**:
```typescript
// api/server.ts
app.use(cors({ origin: '*' }));
```

**Vite Proxy** (frontend → API):
```typescript
// frontend/vite.config.ts
export default {
  server: {
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
}
```

**Gemini API Slow**:
- Use mock data from seed script
- Or: cache responses

**Braintrust Not Working**:
- Comment out `logSignal()` calls
- Scores still work locally

---

## 📝 NOTES

- **Pause after each step** to test before moving on
- **Get API keys ASAP** — they're critical path
- **Focus on self-improvement moment** — that's your differentiator
- **Visual polish matters** — dark theme + neon green = wow factor

---

**You've got this! 🚀**


