# 👁️ WebWatcher — What The App Does

## 🎬 Visual Walkthrough

### **Step 1: Open the Dashboard**

**URL:** http://localhost:5173/

**What You See:**
```
┌─────────────────────────────────────────────────────────────┐
│  👁 WebWatcher    [● Idle]    [▶ Run Agent]                │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────┐  ┌──────────────────────┐       │
│  │ Intelligence Feed    │  │ Relevance Trend      │       │
│  │                      │  │                      │       │
│  │ [Signal Card 1]      │  │    Score Chart       │       │
│  │ - Perplexity         │  │    (Line Graph)     │       │
│  │ - feature            │  │                      │       │
│  │ - Score: 0.60        │  │                      │       │
│  │                      │  │                      │       │
│  │ [Signal Card 2]      │  │                      │       │
│  │ - Anthropic           │  │                      │       │
│  │ - pricing            │  │                      │       │
│  │ - Score: 0.90        │  │                      │       │
│  │                      │  │                      │       │
│  │ [Signal Card 3]      │  │                      │       │
│  │ - OpenAI             │  │                      │       │
│  │ - messaging          │  │                      │       │
│  │ - Score: 0.60        │  │                      │       │
│  │                      │  │                      │       │
│  └──────────────────────┘  └──────────────────────┘       │
│                                                              │
│  📊 3 Signals | Avg: 0.70 | Version: 1                      │
└─────────────────────────────────────────────────────────────┘
```

---

### **Step 2: Click "Run Agent"**

**What Happens:**

1. **Button Changes:**
   - "▶ Run Agent" → "⏳ Running..."
   - Button becomes disabled (grayed out)

2. **Status Updates:**
   - Status: "Idle" → "Running"
   - Green pulsing dot appears
   - "🔄 Live updates..." text appears

3. **Behind the Scenes:**
   - Agent starts monitoring 3 competitors:
     - OpenAI (https://openai.com/pricing)
     - Anthropic (https://www.anthropic.com/pricing)
     - Perplexity (https://www.perplexity.ai/pro)
   - Gemini analyzes each URL
   - Detects changes (or uses mock data if quota exceeded)

---

### **Step 3: New Signals Appear (2-5 seconds later)**

**What You See:**

```
✨ New signals detected!  ← Green banner appears

[Signal Card 4]  ← NEW - appears at top
- OpenAI
- pricing
- 04:43 PM
- Mock: Anthropic updated pricing...
- Relevance: 0.90
- ████████████████████░░  90%

[Signal Card 5]  ← NEW - appears at top
- Anthropic
- feature
- 04:43 PM
- Mock: Perplexity updated feature...
- Relevance: 0.60
- ████████████░░░░░░░░  60%

[Signal Card 6]  ← NEW - appears at top
- Perplexity
- messaging
- 04:43 PM
- Mock: OpenAI updated messaging...
- Relevance: 0.60
- ████████████░░░░░░░░  60%

[Signal Card 3]  ← OLD - moves down
- OpenAI
- messaging
- 03:37 PM
...

[Signal Card 2]  ← OLD
- Anthropic
- pricing
- 03:37 PM
...

[Signal Card 1]  ← OLD
- Perplexity
- feature
- 03:37 PM
...
```

**Visual Changes:**
- ✅ 3 new cards slide in from the right
- ✅ Green banner: "✨ New signals detected!"
- ✅ Cards appear at the top (newest first)
- ✅ Score chart updates with new data points
- ✅ Footer updates: "📊 6 Signals | Avg: 0.70"

---

### **Step 4: Score Chart Updates**

**Right Side Chart:**
- Line graph shows score trends
- New data points appear
- Green line connects all points
- Shows improvement over time

---

### **Step 5: Self-Improvement (If Scores Drop)**

**What Happens:**
- Agent checks last 5 scores
- If average < 0.5:
  - Status changes to "Improving" (purple dot)
  - Agent uses Gemini to rewrite its prompt
  - Prompt version increments (v1 → v2)
  - Console shows: "🧬 Agent self-improved!"

**Visual:**
- Prompt version in footer updates
- Next signals use improved prompt
- Scores should improve over time

---

## 📊 What Each Component Does

### **Signal Cards**
- **Competitor Name:** Which company changed
- **Change Type Badge:** 
  - 🔴 Red = Pricing
  - 🔵 Blue = Feature
  - 🟡 Yellow = Messaging
- **Summary:** What changed
- **Relevance Bar:**
  - 🟢 Green (>0.7) = High relevance
  - 🟡 Yellow (0.4-0.7) = Medium
  - 🔴 Red (<0.4) = Low

### **Score Chart**
- Shows relevance scores over time
- X-axis: Signal number
- Y-axis: Score (0-1)
- Trend line shows improvement

### **Stats Footer**
- Signal count: Total signals detected
- Average score: Mean relevance
- Version: Current prompt version

---

## 🔄 Complete Flow

```
1. User clicks "Run Agent"
   ↓
2. Agent monitors 3 competitors
   ↓
3. Gemini analyzes each URL
   ↓
4. Detects changes → Creates signals
   ↓
5. Braintrust scores relevance
   ↓
6. Lightdash visualizes data
   ↓
7. Signals appear in dashboard (2-5 seconds)
   ↓
8. If scores low → Self-improvement triggers
   ↓
9. Agent rewrites prompt
   ↓
10. Next cycle uses improved prompt
```

---

## 🎯 Key Features Demonstrated

### **1. Real-Time Updates**
- Signals appear within 2-5 seconds
- Dashboard updates automatically
- No page refresh needed

### **2. Visual Feedback**
- "New signals detected" banner
- Cards slide in with animation
- Status indicators show agent state

### **3. Self-Improvement**
- Agent learns from low scores
- Rewrites its own prompts
- Gets better over time

### **4. Data Visualization**
- Score trends in chart
- Signal feed with details
- Stats summary

---

## 🧪 Try It Yourself

1. **Open:** http://localhost:5173/
2. **Observe:** Current signals (if any)
3. **Click:** "Run Agent" button
4. **Watch:** New signals appear at top
5. **Check:** Score chart updates
6. **Repeat:** Click multiple times to see more signals

---

## 📱 What Users See

**Before Clicking:**
- Dashboard with existing signals
- "Run Agent" button ready

**After Clicking:**
- Button shows "Running..."
- Status changes to "Running"
- New signals appear (2-5 seconds)
- Banner shows "New signals detected!"
- Chart updates
- Stats update

**The Magic:**
- Everything happens automatically
- No manual refresh needed
- Real-time updates
- Visual feedback throughout

---

**This is what your app does! 🚀**

