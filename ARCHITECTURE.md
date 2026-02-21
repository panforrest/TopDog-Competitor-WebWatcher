# 🏗️ TopDog-Competitor-WebWatcher — Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                              │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  React Dashboard (localhost:5173)                            │  │
│  │  - Signal Feed (competitor changes)                          │  │
│  │  - Score Chart (relevance over time)                         │  │
│  │  - Prompt Evolution (version history)                       │  │
│  │  - Agent Status (idle/running/improving)                     │  │
│  │  - "Run Agent" Button                                        │  │
│  └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                              ↕ HTTP/REST
┌─────────────────────────────────────────────────────────────────────┐
│                         API LAYER                                   │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  Express Server (localhost:3001)                             │  │
│  │  POST /api/run        → Trigger agent cycle                  │  │
│  │  GET  /api/signals    → Return all signals                   │  │
│  │  GET  /api/scores     → Return score history                 │  │
│  │  GET  /api/prompt     → Return prompt version/history        │  │
│  └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                              ↕ Function Calls
┌─────────────────────────────────────────────────────────────────────┐
│                      AGENT CORE (Autonomous Brain)                  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  agent/index.ts                                              │  │
│  │  - runAgentCycle()                                          │  │
│  │  - Orchestrates all steps                                   │  │
│  │  - Tracks prompt versions                                   │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │
│  │  gemini.ts   │  │ braintrust.ts│  │ lightdash.ts │            │
│  │              │  │              │  │              │            │
│  │ Reads URLs   │  │ Scores       │  │ Pushes to    │            │
│  │ Detects      │  │ Signals      │  │ Dashboard    │            │
│  │ Changes      │  │ Self-        │  │              │            │
│  │              │  │ Improves     │  │              │            │
│  └──────────────┘  └──────────────┘  └──────────────┘            │
│                                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │
│  │  airia.ts    │  │ prompts.ts   │  │  store.ts    │            │
│  │              │  │              │  │              │            │
│  │ Orchestrates │  │ Detection    │  │ JSON File    │            │
│  │ Workflows    │  │ Prompt       │  │ Storage      │            │
│  │              │  │ (Self-       │  │              │            │
│  │              │  │  Rewritten)  │  │              │            │
│  └──────────────┘  └──────────────┘  └──────────────┘            │
└─────────────────────────────────────────────────────────────────────┘
                              ↕ API Calls
┌─────────────────────────────────────────────────────────────────────┐
│                    SPONSOR TOOLS (External APIs)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │
│  │ Google       │  │ Braintrust   │  │ Lightdash    │            │
│  │ DeepMind     │  │              │  │              │            │
│  │              │  │              │  │              │            │
│  │ Gemini 3 Pro │  │ Scoring &    │  │ Live         │            │
│  │ - URL Context│  │ Self-        │  │ Dashboard    │            │
│  │ - Structured │  │ Improvement  │  │              │            │
│  │   Outputs    │  │ - Loop       │  │              │            │
│  │              │  │ - Traces     │  │              │            │
│  └──────────────┘  └──────────────┘  └──────────────┘            │
│                                                                     │
│  ┌──────────────┐                                                  │
│  │ Airia        │                                                  │
│  │              │                                                  │
│  │ Agent        │                                                  │
│  │ Orchestration│                                                  │
│  │ - A2A        │                                                  │
│  │ - Workflows  │                                                  │
│  └──────────────┘                                                  │
└─────────────────────────────────────────────────────────────────────┘
                              ↕ File I/O
┌─────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │
│  │ signals.json │  │ scores.json  │  │ prompt_      │            │
│  │              │  │              │  │ history.json │            │
│  │ All detected │  │ Relevance    │  │ Prompt       │            │
│  │ changes      │  │ scores over  │  │ versions     │            │
│  │              │  │ time         │  │              │            │
│  └──────────────┘  └──────────────┘  └──────────────┘            │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow

### **1. Agent Cycle Trigger**
```
User clicks "Run Agent" 
  → POST /api/run 
  → agent/index.ts::runAgentCycle()
```

### **2. Competitor Monitoring**
```
For each competitor URL:
  → agent/gemini.ts::analyzeCompetitorURL()
  → Gemini 3 Pro reads URL via URL Context tool
  → Returns structured JSON: { changeType, summary, significance }
```

### **3. Signal Processing**
```
If significant change detected:
  → Calculate autoScore (based on significance)
  → Store in signals.json
  → Log to Braintrust (agent/braintrust.ts::logSignal())
  → Push to Lightdash (agent/lightdash.ts::pushToLightdash())
```

### **4. Self-Improvement Check**
```
After all competitors scanned:
  → agent/braintrust.ts::runSelfImprovementCycle()
  → Check recent scores (last 5)
  → If avg score < 0.5:
      → agent/braintrust.ts::rewritePrompt()
      → Gemini generates new prompt
      → Write to prompts.ts
      → Increment promptVersion
      → Save to prompt_history.json
```

### **5. Dashboard Updates**
```
Frontend polls every 5 seconds:
  → GET /api/signals → Display in SignalFeed
  → GET /api/scores → Display in ScoreChart
  → GET /api/prompt → Display in PromptEvolution
```

---

## Component Interactions

### **Backend Components**

```
agent/index.ts (Orchestrator)
  ├──→ agent/gemini.ts (URL reading)
  ├──→ agent/braintrust.ts (Scoring + Self-improvement)
  ├──→ agent/lightdash.ts (Dashboard push)
  ├──→ agent/airia.ts (Workflow orchestration)
  ├──→ agent/store.ts (Data persistence)
  └──→ agent/prompts.ts (Prompt management)
```

### **Frontend Components**

```
App.tsx (Main Container)
  ├──→ Dashboard.tsx (Layout)
  │     ├──→ SignalFeed.tsx (Left column)
  │     │     └──→ SignalCard.tsx (Individual signals)
  │     ├──→ ScoreChart.tsx (Right top)
  │     ├──→ PromptEvolution.tsx (Right bottom)
  │     └──→ AgentStatus.tsx (Status indicator)
  └──→ lib/api.ts (API client)
```

---

## Self-Improvement Loop

```
┌─────────────────────────────────────────────────────────┐
│  1. Agent detects changes → Scores relevance            │
│     ↓                                                    │
│  2. Braintrust logs scores → Tracks average            │
│     ↓                                                    │
│  3. If avg < 0.5 → Trigger self-improvement            │
│     ↓                                                    │
│  4. Gemini rewrites prompt based on low-score examples  │
│     ↓                                                    │
│  5. New prompt saved → Version incremented             │
│     ↓                                                    │
│  6. Next cycle uses improved prompt → Better scores     │
│     ↓                                                    │
│  7. Loop continues → Agent gets smarter                 │
└─────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### **Backend**
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Storage**: JSON files (lightweight, no DB needed)

### **Frontend**
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Charts**: Recharts
- **Styling**: Tailwind CSS (or inline styles)

### **External APIs**
- **Google DeepMind**: Gemini 3 Pro API
- **Braintrust**: Evaluation & scoring API
- **Lightdash**: Dashboard API
- **Airia**: Orchestration API

---

## File Structure

```
TopDog-Competitor-WebWatcher/
├── agent/                    # Core agent logic
│   ├── index.ts             # Main orchestrator
│   ├── gemini.ts            # Gemini integration
│   ├── braintrust.ts        # Braintrust integration
│   ├── lightdash.ts         # Lightdash integration
│   ├── airia.ts             # Airia integration
│   ├── prompts.ts           # Detection prompts (self-rewritten)
│   └── store.ts             # JSON file utilities
│
├── api/                      # Express REST API
│   ├── server.ts            # Express app
│   └── routes/              # API endpoints
│       ├── run.ts           # POST /api/run
│       ├── signals.ts       # GET /api/signals
│       ├── scores.ts        # GET /api/scores
│       └── prompt.ts        # GET /api/prompt
│
├── frontend/                 # React dashboard
│   ├── src/
│   │   ├── App.tsx          # Main app
│   │   ├── components/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── SignalFeed.tsx
│   │   │   ├── SignalCard.tsx
│   │   │   ├── ScoreChart.tsx
│   │   │   ├── PromptEvolution.tsx
│   │   │   └── AgentStatus.tsx
│   │   └── lib/
│   │       └── api.ts       # API client
│   └── vite.config.ts
│
├── data/                     # JSON storage
│   ├── signals.json         # All detected signals
│   ├── scores.json          # Score history
│   └── prompt_history.json   # Prompt versions
│
├── scripts/                  # Utility scripts
│   └── seed.ts              # Demo data seeding
│
├── .env                      # API keys (not in git)
├── package.json
└── tsconfig.json
```

---

## Key Design Decisions

### **1. JSON File Storage**
- **Why**: No database setup needed, fast for hackathon
- **Trade-off**: Not scalable, but perfect for demo

### **2. Self-Rewriting Prompts**
- **Why**: True self-improvement, visible to judges
- **Implementation**: Agent writes to `prompts.ts` file directly

### **3. Real-Time Polling**
- **Why**: Simple, no WebSocket setup needed
- **Trade-off**: 5-second delay, but acceptable for demo

### **4. Embedded Charts (Fallback)**
- **Why**: If Lightdash setup is slow, use Recharts
- **Trade-off**: Still shows visualization, judges see both

### **5. Mock Data Support**
- **Why**: Reliable demo even if APIs fail
- **Implementation**: Seed script pre-populates data

---

## Security Considerations

- **API Keys**: Stored in `.env`, never committed to git
- **CORS**: Enabled for localhost development
- **Input Validation**: Basic validation on API endpoints
- **Error Handling**: Try/catch blocks around all API calls

---

## Scalability Notes

**Current Design** (Hackathon):
- Single instance
- JSON file storage
- Polling-based updates
- Hardcoded competitors

**Future Enhancements** (Post-Hackathon):
- Database (Postgres/MongoDB)
- WebSocket for real-time updates
- Multi-tenant support
- Dynamic competitor management
- Scheduled monitoring
- Email/Slack notifications

---

**This architecture is optimized for a 2.5-hour hackathon build! 🚀**


