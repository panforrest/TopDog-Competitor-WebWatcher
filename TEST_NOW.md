# 🧪 What You Can Test Right Now

## ✅ Tests That Don't Require API Keys

### **1. Test Phase 1 Components**
```bash
npm run test:phase1
```

**Tests:**
- ✅ Store functions (read/write/append)
- ✅ Agent file structure
- ✅ Module imports

---

### **2. Test API Server (If Running)**

**First, start the API server:**
```bash
npm run dev:api
```

**Then in another terminal, test it:**
```bash
npm run test:api
```

**Or test manually in browser:**
- http://localhost:3001/api/health
- http://localhost:3001/api/signals
- http://localhost:3001/api/scores
- http://localhost:3001/api/prompt

---

## 🔑 Tests That Require API Keys

### **3. Test Full Agent Cycle**

**Add to `.env`:**
```bash
GEMINI_API_KEY=your_key_here
BRAINTRUST_API_KEY=your_key_here  # Optional
```

**Run agent:**
```bash
npm run run:agent
```

**Expected:**
- Agent cycles through 3 competitors
- Analyzes URLs with Gemini
- Creates `data/signals.json` and `data/scores.json`
- Logs to Braintrust (if key provided)

---

### **4. Test API + Agent Integration**

**Terminal 1 - Start API:**
```bash
npm run dev:api
```

**Terminal 2 - Trigger agent via API:**
```bash
# Using fetch (Node.js 18+)
node -e "fetch('http://localhost:3001/api/run', {method: 'POST'}).then(r => r.json()).then(console.log)"
```

**Or use browser:**
- Open: http://localhost:3001/api/run
- Change method to POST (use Postman or browser extension)

**Then check results:**
- http://localhost:3001/api/signals
- http://localhost:3001/api/scores

---

## 📋 Quick Test Checklist

- [ ] `npm run test:phase1` — Should pass all tests
- [ ] `npm run dev:api` — Server starts on :3001
- [ ] Visit http://localhost:3001/api/health — Should return `{"status":"ok"}`
- [ ] Visit http://localhost:3001/api/signals — Should return `[]` (empty array)
- [ ] Add `GEMINI_API_KEY` to `.env`
- [ ] `npm run run:agent` — Agent runs and creates data files
- [ ] Check `data/signals.json` — Should have signals if changes detected

---

## 🎯 Recommended Test Order

1. **Test Phase 1** (no API keys needed):
   ```bash
   npm run test:phase1
   ```

2. **Test API Server** (no API keys needed):
   ```bash
   npm run dev:api
   # In browser: http://localhost:3001/api/health
   ```

3. **Test Agent** (needs Gemini API key):
   ```bash
   # Add GEMINI_API_KEY to .env first
   npm run run:agent
   ```

4. **Test Full Integration** (needs API keys):
   ```bash
   # Terminal 1: npm run dev:api
   # Terminal 2: Trigger via API (see above)
   ```

---

## 🆘 Troubleshooting

**API server won't start?**
- Check if port 3001 is already in use
- Make sure you're in the project root directory

**Agent fails?**
- Check `.env` has `GEMINI_API_KEY`
- Check API key is valid
- Check internet connection (Gemini needs internet)

**No signals detected?**
- This is normal! Competitors may not have changed recently
- Check `data/signals.json` - might be empty `[]`
- Agent still works, just no changes to report

---

**Start with `npm run test:phase1` - that's the easiest test! 🚀**


