# 🏆 TopDog-Competitor-WebWatcher — Project Specification
## Self-Improving Agents Hackathon — NYC 2.21.2026

**Time Remaining**: ~2.5 hours (1:55pm → 4:15pm)  
**Goal**: Build an autonomous, self-improving competitive intelligence agent that monitors competitor websites and learns from feedback.

---

## 🎯 PROJECT OVERVIEW

**WebWatcher** is an autonomous AI agent that:
1. **Monitors** competitor websites in real-time using Google DeepMind's Gemini 3 Pro
2. **Detects** strategic changes (pricing, features, messaging)
3. **Scores** relevance using Braintrust's evaluation framework
4. **Self-Improves** by rewriting its own detection prompts when scores drop
5. **Visualizes** intelligence in a live Lightdash dashboard
6. **Orchestrates** multi-step workflows via Airia

**The "Wow" Factor**: Judges watch the agent autonomously rewrite its own prompt file when it detects low relevance scores — true self-improvement in action.

---

## 🔑 KEY FEATURES (Build Priority Order)

### **Phase 1: Core Agent Loop** (Priority 1 — 30 min)
- ✅ Gemini 3 Pro reads competitor URLs via URL Context tool
- ✅ Detects changes and outputs structured JSON (pricing, features, messaging)
- ✅ Simple JSON file storage for signals
- ✅ Basic Express API endpoint to trigger agent manually

### **Phase 2: Braintrust Integration** (Priority 2 — 25 min)
- ✅ Log signals to Braintrust with relevance scores
- ✅ Track score history over time
- ✅ Auto-detect when average score drops below threshold (0.5)
- ✅ Trigger prompt rewrite when scores are low

### **Phase 3: Self-Improvement Engine** (Priority 3 — 20 min)
- ✅ Agent uses Gemini to rewrite its own detection prompt
- ✅ Save prompt versions to history
- ✅ Visual indicator when agent is "improving"
- ✅ Show before/after prompt diff in UI

### **Phase 4: React Dashboard UI** (Priority 4 — 40 min)
- ✅ Live signal feed (cards showing competitor changes)
- ✅ Relevance score trend chart (Recharts)
- ✅ Prompt evolution viewer (shows version history)
- ✅ Agent status indicator (idle/running/improving)
- ✅ "Run Agent" button for manual trigger
- ✅ Real-time polling (updates every 5 seconds)

### **Phase 5: Lightdash Integration** (Priority 5 — 20 min)
- ✅ Push signals to Lightdash API
- ✅ Create basic dashboard in Lightdash (or embed in React)
- ✅ Show timeline of changes and score trends

### **Phase 6: Airia Orchestration** (Priority 6 — 15 min)
- ✅ Set up Airia webhook handler
- ✅ Orchestrate multi-step agent workflow
- ✅ Handle scheduling and routing logic

### **Phase 7: Polish & Demo Prep** (Priority 7 — 20 min)
- ✅ Seed demo data for reliable presentation
- ✅ Add loading states and animations
- ✅ Test end-to-end flow
- ✅ Prepare 3-minute demo script

---

## 🛠️ TECHNOLOGY INTEGRATIONS

### **Sponsor Tools (4 tools = exceeds requirement)**

#### 1. **Google DeepMind — Gemini 3 Pro**
- **Purpose**: The "brain" that reads competitor URLs and detects changes
- **Key Features Used**:
  - URL Context Tool (reads webpages natively)
  - Grounding with Google Search (optional, for verification)
  - Structured Outputs (JSON extraction)
  - Thinking/Reasoning (deep analysis of changes)
- **Integration**: `@google/generative-ai` SDK
- **API Endpoint**: `https://generativelanguage.googleapis.com/v1beta`

#### 2. **Braintrust — Self-Improvement Engine**
- **Purpose**: Scores signal relevance and enables autonomous prompt rewriting
- **Key Features Used**:
  - Experiment logging (track every signal)
  - Online scorers (relevance scoring)
  - Loop (AI that improves AI — for prompt optimization)
  - Traces (inspect agent decisions)
- **Integration**: `braintrust` npm package
- **API Endpoint**: `https://www.braintrust.dev/api`

#### 3. **Lightdash — Live Intelligence Dashboard**
- **Purpose**: Visualize competitive intelligence in real-time
- **Key Features Used**:
  - Programmatic API access
  - Semantic layer (governed data)
  - AI-native BI (automated dashboard creation)
- **Integration**: Lightdash REST API
- **API Endpoint**: `https://app.lightdash.cloud/api/v1`

#### 4. **Airia — Agent Orchestration**
- **Purpose**: Orchestrate multi-step agent workflows
- **Key Features Used**:
  - Agent-to-Agent support (A2A)
  - Visual workflow canvas (for demo)
  - Natural language agent creation
- **Integration**: Airia webhook/API
- **API Endpoint**: `https://app.airia.ai/api`

### **Supporting Tech Stack**

- **Backend**: Node.js + TypeScript + Express
- **Frontend**: React + TypeScript + Vite
- **Data Visualization**: Recharts
- **Storage**: JSON files (lightweight, no DB setup needed)
- **Styling**: Tailwind CSS (or inline styles for speed)
- **Fonts**: Google Fonts (JetBrains Mono, Syne)

---

## 🎨 VISUAL DESIGN & WEB PAGES

### **Design System**
- **Theme**: Dark mode (cyberpunk/terminal aesthetic)
- **Primary Colors**:
  - Background: `#0a0a0f` (deep black)
  - Cards: `#12121a` (slightly lighter)
  - Accent: `#00ff88` (neon green)
  - Danger: `#ff3366` (red)
  - Warning: `#ffaa00` (yellow)
- **Typography**:
  - Headings: `Syne` (Google Fonts)
  - Body/Data: `JetBrains Mono` (monospace)
- **Animations**: Slide-in cards, pulsing status indicators, smooth transitions

### **Page Structure**

#### **Main Dashboard** (`/`)
```
┌─────────────────────────────────────────────────────────┐
│  👁 WebWatcher    [● Running]    [▶ Run Agent]         │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────┐  ┌──────────────────────┐   │
│  │  Intelligence Feed   │  │  Relevance Trend      │   │
│  │  (60% width)         │  │  (40% width)         │   │
│  │                      │  │                      │   │
│  │  [Signal Card 1]    │  │  [Line Chart]        │   │
│  │  - OpenAI            │  │  Score over time     │   │
│  │  - Pricing change    │  │                      │   │
│  │  - Score: 0.94 ████ │  │                      │   │
│  │                      │  │  ┌─────────────────┐ │   │
│  │  [Signal Card 2]    │  │  │ Prompt Evolution│ │   │
│  │  - Perplexity        │  │  │ v1 → v2         │ │   │
│  │  - Feature launch    │  │  │ [Diff view]     │ │   │
│  │  - Score: 0.88 ████ │  │  └─────────────────┘ │   │
│  │                      │  │                      │   │
│  │  [Signal Card 3]    │  │                      │   │
│  │  - Anthropic         │  │                      │   │
│  │  - Low relevance     │  │                      │   │
│  │  - Score: 0.12 █    │  │                      │   │
│  │                      │  │                      │   │
│  └──────────────────────┘  └──────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Stats: 12 Signals | Avg: 0.72 | v2 | 3 Filtered │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### **Component Breakdown**

1. **SignalFeed.tsx**
   - Scrollable list of signal cards
   - Each card shows: competitor name, change type badge, summary, relevance bar, timestamp
   - Cards slide in from right on mount

2. **ScoreChart.tsx**
   - Recharts LineChart
   - X-axis: time
   - Y-axis: relevance score (0-1)
   - Color-coded by prompt version

3. **PromptEvolution.tsx**
   - Shows current prompt version number
   - Diff view: old text (strikethrough), new text (green highlight)
   - "Agent is improving..." indicator when rewrite happens

4. **AgentStatus.tsx**
   - Pulsing dot indicator
   - States: Idle (gray), Running (green), Improving (purple)

5. **CompetitorList.tsx** (optional, for Phase 7)
   - Input field to add competitor URLs
   - List of monitored competitors

---

## 📋 STEP-BY-STEP BUILD PLAN

### **STEP 1: Project Scaffolding** (10 min)
**Goal**: Set up project structure, install dependencies, create .env file

**Tasks**:
- [ ] Create project folder structure
- [ ] Initialize npm project
- [ ] Install backend deps: `express`, `cors`, `dotenv`, `@google/generative-ai`, `braintrust`, `tsx`, `nodemon`
- [ ] Install frontend deps: `react`, `vite`, `recharts`, `axios`
- [ ] Create `.env` file with API key placeholders
- [ ] Create `.env.example` (without keys)
- [ ] Set up TypeScript configs
- [ ] Create basic `package.json` scripts

**Deliverable**: Project structure ready, dependencies installed

---

### **STEP 2: Core Agent — Gemini Integration** (30 min)
**Goal**: Agent can read competitor URLs and detect changes

**Tasks**:
- [ ] Create `agent/gemini.ts` — Gemini API wrapper
- [ ] Create `agent/prompts.ts` — Initial detection prompt
- [ ] Create `agent/store.ts` — JSON file storage utilities
- [ ] Create `agent/index.ts` — Main agent loop
- [ ] Test: Run agent manually, verify it reads a URL and outputs JSON

**Deliverable**: Agent successfully reads URLs and outputs structured change data

---

### **STEP 3: Express API Server** (15 min)
**Goal**: REST API to trigger agent and serve data

**Tasks**:
- [ ] Create `api/server.ts` — Express app
- [ ] Create `api/routes/run.ts` — POST /api/run (trigger agent)
- [ ] Create `api/routes/signals.ts` — GET /api/signals
- [ ] Create `api/routes/scores.ts` — GET /api/scores
- [ ] Create `api/routes/prompt.ts` — GET /api/prompt
- [ ] Test: Start server, verify endpoints return data

**Deliverable**: API server running on port 3001, all endpoints functional

---

### **STEP 4: Braintrust Integration** (25 min)
**Goal**: Log signals and track relevance scores

**Tasks**:
- [ ] Create `agent/braintrust.ts` — Braintrust logging
- [ ] Integrate `logSignal()` into agent loop
- [ ] Create score tracking in `store.ts`
- [ ] Test: Verify signals are logged to Braintrust dashboard

**Deliverable**: Signals logged to Braintrust, scores tracked locally

---

### **STEP 5: Self-Improvement Engine** (20 min)
**Goal**: Agent rewrites its own prompt when scores drop

**Tasks**:
- [ ] Create `runSelfImprovementCycle()` function
- [ ] Implement prompt rewrite logic (use Gemini to generate new prompt)
- [ ] Save prompt versions to history
- [ ] Update agent to use latest prompt version
- [ ] Test: Manually trigger low scores, verify prompt rewrite happens

**Deliverable**: Agent autonomously rewrites prompt file when scores are low

---

### **STEP 6: React Frontend Setup** (10 min)
**Goal**: Basic React app with routing

**Tasks**:
- [ ] Create `frontend/` folder with Vite template
- [ ] Set up Tailwind CSS (or inline styles)
- [ ] Create `App.tsx` with basic layout
- [ ] Create `lib/api.ts` — API client functions
- [ ] Test: Frontend loads, can fetch from API

**Deliverable**: React app running on port 5173, connected to API

---

### **STEP 7: Dashboard UI — Signal Feed** (20 min)
**Goal**: Visual feed of competitor signals

**Tasks**:
- [ ] Create `components/SignalFeed.tsx`
- [ ] Create `components/SignalCard.tsx`
- [ ] Style cards with dark theme
- [ ] Add change type badges (pricing/feature/messaging)
- [ ] Add relevance score progress bars
- [ ] Test: Feed displays signals from API

**Deliverable**: Signal feed component showing competitor changes

---

### **STEP 8: Dashboard UI — Charts & Status** (20 min)
**Goal**: Score trend chart and agent status

**Tasks**:
- [ ] Create `components/ScoreChart.tsx` (Recharts LineChart)
- [ ] Create `components/AgentStatus.tsx` (status indicator)
- [ ] Create `components/PromptEvolution.tsx` (prompt diff viewer)
- [ ] Integrate all components into `Dashboard.tsx`
- [ ] Add "Run Agent" button
- [ ] Test: Charts render, status updates, button triggers agent

**Deliverable**: Complete dashboard with charts and status indicators

---

### **STEP 9: Lightdash Integration** (20 min)
**Goal**: Push data to Lightdash dashboard

**Tasks**:
- [ ] Create `agent/lightdash.ts` — Lightdash API client
- [ ] Integrate `pushToLightdash()` into agent loop
- [ ] Set up Lightdash project (or use embedded React charts as fallback)
- [ ] Test: Verify data appears in Lightdash

**Deliverable**: Signals pushed to Lightdash (or embedded dashboard works)

---

### **STEP 10: Airia Orchestration** (15 min)
**Goal**: Multi-step workflow orchestration

**Tasks**:
- [ ] Create `agent/airia.ts` — Airia webhook handler
- [ ] Set up Airia workflow (or simulate with Express routes)
- [ ] Integrate Airia into agent loop
- [ ] Test: Verify orchestration works

**Deliverable**: Airia handles agent workflow steps

---

### **STEP 11: Real-Time Polling & Polish** (15 min)
**Goal**: Dashboard updates automatically, smooth UX

**Tasks**:
- [ ] Add `useEffect` polling in `App.tsx` (every 5 seconds)
- [ ] Add loading states
- [ ] Add error handling
- [ ] Add smooth animations
- [ ] Test: Dashboard updates live as agent runs

**Deliverable**: Dashboard updates in real-time without refresh

---

### **STEP 12: Demo Data Seeding** (10 min)
**Goal**: Reliable demo with pre-populated data

**Tasks**:
- [ ] Create `scripts/seed.ts` — Seed script
- [ ] Add realistic demo signals
- [ ] Add score history showing improvement
- [ ] Add prompt evolution history
- [ ] Test: Run seed script, verify data appears in UI

**Deliverable**: Demo data ready for presentation

---

### **STEP 13: Final Testing & Demo Prep** (10 min)
**Goal**: Everything works end-to-end

**Tasks**:
- [ ] Test full flow: Trigger agent → See signals → See scores → See prompt rewrite
- [ ] Fix any bugs
- [ ] Prepare 3-minute demo script
- [ ] Test demo flow twice
- [ ] Take screenshots for backup

**Deliverable**: Fully functional demo ready for judges

---

## 🎬 3-MINUTE DEMO SCRIPT

### **0:00-0:30 — Setup**
"WebWatcher is an autonomous competitive intelligence agent. It monitors competitor websites, detects strategic changes, and self-improves based on relevance feedback. Let me show you how it works."

*Show dashboard with 3 competitor URLs being monitored*

### **0:30-1:30 — Live Agent Run**
*Click "Run Agent" button*

"Watch as Gemini 3 Pro reads these competitor URLs in real-time... [wait 5-10 seconds] ...and here we see a signal: OpenAI changed their pricing from $20 to $15/month. The agent scored this as 0.94 relevance — highly significant."

*Point to signal card appearing in feed*

### **1:30-2:30 — Self-Improvement**
"Now watch what happens when the agent detects low-relevance signals. [Show low score signal] This minor change scored 0.12. Braintrust tracks these scores, and when the average drops below 0.5, the agent autonomously rewrites its own detection prompt."

*Show prompt evolution component updating*

"See here? The agent just improved from version 1 to version 2, learning to ignore minor copy edits and focus on pricing and features."

### **2:30-3:00 — Dashboard & Impact**
"All of this intelligence flows into our Lightdash dashboard, showing trends over time. You can see the relevance scores improving as the agent learns. This is true autonomous self-improvement — the agent is getting smarter without any manual intervention."

*Show score trend chart going up*

---

## ✅ SUCCESS CRITERIA

- [x] Agent reads competitor URLs using Gemini 3 Pro
- [x] Agent detects and categorizes changes (pricing/features/messaging)
- [x] Braintrust logs signals and tracks scores
- [x] Agent rewrites its own prompt when scores drop
- [x] Lightdash dashboard shows live intelligence
- [x] Airia orchestrates multi-step workflows
- [x] React UI is visually impressive and updates in real-time
- [x] Demo runs smoothly in 3 minutes
- [x] All 4 sponsor tools are effectively used

---

## 🆘 CONTINGENCY PLANS

| Problem | Solution |
|---------|----------|
| Gemini API fails | Use mock data from seed script |
| Braintrust slow | Log signals locally, show Braintrust dashboard separately |
| Lightdash not configured | Use embedded Recharts as "Lightdash view" |
| Airia setup complex | Simulate orchestration with Express routes |
| Agent too slow | Pre-seed data, show one live call |
| CORS errors | Add `cors({ origin: '*' })` to Express |

---

## 📝 NOTES

- **Time Management**: Focus on Phases 1-4 first (core functionality). Phases 5-6 can be simplified if time runs short.
- **Demo Priority**: The self-improvement moment (prompt rewrite) is the "money shot" — make sure this works.
- **Visual Impact**: Dark theme with neon green accents will stand out. Make it look polished.
- **API Keys**: Get these ASAP in parallel while building. They're critical path.

---

**Let's build this! 🚀**


