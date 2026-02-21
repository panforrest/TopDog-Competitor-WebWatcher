# 🚀 Quick Start Guide — TopDog-Competitor-WebWatcher

**Time**: 1:55pm → 4:15pm (2h 20min)  
**Goal**: Get to a working demo ASAP

---

## ⚡ 5-MINUTE SETUP

### 1. Get API Keys (Do This First!)

Open these tabs in parallel:
- **Gemini**: https://aistudio.google.com/apikey (free, instant)
- **Braintrust**: https://www.braintrust.dev (sign up → Settings → API Keys)
- **Lightdash**: https://app.lightdash.cloud (sign up → Settings → API tokens)
- **Airia**: https://app.airia.ai (sign up → Settings → API Keys)

### 2. Create Project Structure

```bash
cd /home/peter-pan/TopDog-Competitor-WebWatcher

# Create folders
mkdir -p agent api/routes frontend/src/components frontend/src/lib data scripts

# Initialize backend
npm init -y
npm install express cors dotenv @google/generative-ai braintrust tsx nodemon
npm install -D typescript @types/node @types/express

# Initialize frontend
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install recharts axios
cd ..
```

### 3. Create `.env` File

```bash
cat > .env << 'EOF'
GEMINI_API_KEY=your_key_here
BRAINTRUST_API_KEY=your_key_here
LIGHTDASH_API_KEY=your_key_here
LIGHTDASH_PROJECT_UUID=your_uuid_here
AIRIA_API_KEY=your_key_here
PORT=3001
EOF
```

**Replace `your_key_here` with actual keys from step 1**

---

## 🎯 BUILD ORDER (Follow This Exactly)

### **Phase 1: Core Functionality** (1:55pm → 2:40pm — 45 min)

1. **Scaffold** (10 min) — Done above ✅
2. **Core Agent** (30 min) — Build `agent/gemini.ts` + `agent/index.ts`
3. **API Server** (15 min) — Build `api/server.ts` with routes

**Test**: Run `npm run dev:api`, curl `http://localhost:3001/api/signals`

---

### **Phase 2: Self-Improvement** (2:40pm → 3:20pm — 40 min)

4. **Braintrust** (25 min) — Build `agent/braintrust.ts`, integrate logging
5. **Self-Improvement** (20 min) — Build prompt rewrite logic

**Test**: Trigger agent, verify prompt file updates when scores are low

---

### **Phase 3: Dashboard** (3:20pm → 4:00pm — 40 min)

6. **React Setup** (10 min) — Set up frontend, connect to API
7. **Signal Feed** (20 min) — Build `SignalFeed.tsx` component
8. **Charts & Status** (20 min) — Build `ScoreChart.tsx`, `AgentStatus.tsx`

**Test**: Dashboard shows signals, charts render, button works

---

### **Phase 4: Integration & Polish** (4:00pm → 4:15pm — 15 min)

9. **Lightdash** (10 min) — Push data or use embedded charts
10. **Airia** (5 min) — Basic orchestration or simulate
11. **Seed Data** (5 min) — Run seed script for demo
12. **Final Test** (5 min) — Test full flow, fix bugs

---

## 📝 KEY FILES TO CREATE

### Backend Files (Priority Order)

1. `agent/store.ts` — JSON file utilities
2. `agent/prompts.ts` — Initial detection prompt
3. `agent/gemini.ts` — Gemini API wrapper
4. `agent/index.ts` — Main agent loop
5. `api/server.ts` — Express app
6. `agent/braintrust.ts` — Braintrust integration
7. `agent/lightdash.ts` — Lightdash integration
8. `agent/airia.ts` — Airia integration

### Frontend Files (Priority Order)

1. `frontend/src/lib/api.ts` — API client
2. `frontend/src/App.tsx` — Main app
3. `frontend/src/components/SignalCard.tsx` — Signal card component
4. `frontend/src/components/SignalFeed.tsx` — Feed container
5. `frontend/src/components/ScoreChart.tsx` — Recharts chart
6. `frontend/src/components/AgentStatus.tsx` — Status indicator
7. `frontend/src/components/Dashboard.tsx` — Main dashboard layout

---

## 🎬 DEMO SCRIPT (3 Minutes)

### 0:00-0:30 — Setup
"WebWatcher is an autonomous competitive intelligence agent. It monitors competitor websites, detects strategic changes, and self-improves based on relevance feedback."

*Show dashboard*

### 0:30-1:30 — Live Agent
*Click "Run Agent"*

"Watch as Gemini reads these URLs... [wait] ...here's a signal: OpenAI changed pricing from $20 to $15/month. Relevance: 0.94."

*Point to signal card*

### 1:30-2:30 — Self-Improvement
"This low-relevance signal scored 0.12. When scores drop, Braintrust triggers the agent to rewrite its own prompt."

*Show prompt evolution updating*

"See? Version 1 → Version 2. The agent learned to ignore minor edits and focus on pricing and features."

### 2:30-3:00 — Impact
"All intelligence flows into Lightdash. You can see scores improving over time. This is true autonomous self-improvement."

*Show score chart*

---

## 🆘 EMERGENCY FIXES

**No API Keys Yet?**
- Use mock data from seed script
- Show UI working, explain APIs will be connected

**Gemini API Failing?**
- Use hardcoded JSON responses
- Focus on showing self-improvement moment

**Braintrust Slow?**
- Log signals locally
- Show Braintrust dashboard separately

**UI Not Loading?**
- Check CORS: `app.use(cors({ origin: '*' }))`
- Check Vite proxy config
- Use `fetch('http://localhost:3001/api/...')` directly

**Time Running Out?**
- Skip Lightdash/Airia, use embedded charts
- Focus on self-improvement moment
- Use seed data for reliable demo

---

## ✅ FINAL CHECKLIST (4:10pm)

- [ ] Agent reads URLs (or uses mock data)
- [ ] Signals appear in dashboard
- [ ] Self-improvement works (prompt rewrite visible)
- [ ] Score chart shows data
- [ ] "Run Agent" button works
- [ ] Demo script practiced once
- [ ] Screenshots taken (backup)

---

## 🎯 SUCCESS METRICS

**Minimum Viable Demo**:
- ✅ Agent detects changes (even if mocked)
- ✅ Self-improvement moment works (prompt rewrite)
- ✅ Dashboard shows signals and scores
- ✅ 3-minute demo flows smoothly

**Stretch Goals**:
- ✅ All 4 sponsor tools integrated
- ✅ Real-time updates
- ✅ Beautiful UI
- ✅ Live agent run during demo

---

**You've got 2h 20min. Focus. Ship. Win. 🏆**


