# 🐛 Step-by-Step Debugging Guide

## Step 1: Check API Server is Running

**Open a NEW terminal and run:**
```bash
cd ~/TopDog-Competitor-WebWatcher
npm run dev:api
```

**Expected output:**
```
🚀 API server running on http://localhost:3001
📡 Endpoints:
   POST /api/run - Trigger agent cycle
   GET  /api/signals - Get all signals
   ...
```

**✅ If you see this:** API server is running - go to Step 2
**❌ If you see an error:** Fix the error first

---

## Step 2: Test API Endpoints Directly

**In the same terminal (or new one), test the API:**
```bash
# Test health endpoint
curl http://localhost:3001/api/health

# Should return: {"status":"ok","timestamp":"..."}
```

**If curl doesn't work, use browser:**
- Open: http://localhost:3001/api/health
- Should see: `{"status":"ok",...}`

**✅ If working:** Go to Step 3
**❌ If not working:** API server isn't running - go back to Step 1

---

## Step 3: Check Existing Signals

```bash
# Check if signals exist
cat ~/TopDog-Competitor-WebWatcher/data/signals.json

# Should show JSON array with signals (or empty [])
```

**✅ If you see signals:** They should appear in dashboard
**❌ If empty []:** Need to run agent to create signals

---

## Step 4: Test Agent Manually

**In terminal:**
```bash
cd ~/TopDog-Competitor-WebWatcher
npm run run:agent
```

**Expected output:**
```
🔍 Running agent cycle...
⚠️  API quota exceeded, using mock data for demo
✅ Signal detected: OpenAI - Mock: ...
✅ Signal detected: Anthropic - Mock: ...
✅ Signal detected: Perplexity - Mock: ...
✅ Agent cycle complete
```

**✅ If you see signals created:** Go to Step 5
**❌ If errors:** Check .env file has GEMINI_API_KEY

---

## Step 5: Verify Signals Were Created

```bash
# Check signals file
cat ~/TopDog-Competitor-WebWatcher/data/signals.json | head -20

# Should show JSON with signal objects
```

**✅ If signals exist:** Go to Step 6
**❌ If empty:** Agent didn't create signals - check Step 4 output

---

## Step 6: Test API Signals Endpoint

**In browser, open:**
```
http://localhost:3001/api/signals
```

**Expected:** JSON array with signal objects

**✅ If you see signals:** Frontend should show them - go to Step 7
**❌ If empty []:** Signals weren't created - go back to Step 4

---

## Step 7: Check Frontend Console for Errors

**In browser (http://localhost:5174/):**
1. Open Developer Tools (F12)
2. Go to **Console** tab
3. Look for errors (red text)

**Common errors:**
- `Failed to fetch` → API server not running
- `CORS error` → API CORS not configured
- `404` → Wrong API URL

**✅ If no errors:** Go to Step 8
**❌ If errors:** Fix them first

---

## Step 8: Check Network Tab

**In browser Developer Tools:**
1. Go to **Network** tab
2. Click "Run Agent" button
3. Look for requests to `/api/run` and `/api/signals`

**Expected:**
- `POST /api/run` → Status 200
- `GET /api/signals` → Status 200, shows JSON

**✅ If requests succeed:** Go to Step 9
**❌ If requests fail:** Check API server is running

---

## Step 9: Check Frontend Code Connection

**Verify the API URL in frontend:**
```bash
cat ~/TopDog-Competitor-WebWatcher/frontend/src/lib/api.ts
```

**Should show:**
```typescript
const API_URL = 'http://localhost:3001/api';
```

**✅ If correct:** Go to Step 10
**❌ If wrong:** Update it

---

## Step 10: Force Refresh Frontend

**In browser:**
1. Hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
2. Or clear cache and reload
3. Check if signals appear

**✅ If signals appear:** Done!
**❌ If still not working:** Go to Step 11

---

## Step 11: Manual Test - Trigger Agent via API

**In browser console (F12 → Console tab), run:**
```javascript
// Trigger agent
fetch('http://localhost:3001/api/run', {method: 'POST'})
  .then(r => r.json())
  .then(console.log);

// Wait 3 seconds, then check signals
setTimeout(() => {
  fetch('http://localhost:3001/api/signals')
    .then(r => r.json())
    .then(data => {
      console.log('Signals:', data);
      console.log('Count:', data.length);
    });
}, 3000);
```

**Expected console output:**
```
{status: "Agent cycle started", ...}
Signals: [{id: ..., competitor: "OpenAI", ...}, ...]
Count: 3
```

**✅ If you see signals in console:** Frontend display issue - check Step 12
**❌ If no signals:** Agent not creating signals - check Step 4

---

## Step 12: Check Frontend State

**In browser console, run:**
```javascript
// Check if React is rendering
document.querySelector('.signal-feed')
document.querySelector('.signal-card')
```

**✅ If elements exist:** Components are rendering
**❌ If null:** Components not rendering - check React errors

---

## Quick Fix Checklist

- [ ] API server running on :3001
- [ ] Frontend running on :5174
- [ ] No CORS errors in console
- [ ] `/api/signals` returns JSON
- [ ] Agent creates signals (check data/signals.json)
- [ ] Browser console shows no errors
- [ ] Network tab shows successful API calls

---

## Most Common Issues

1. **API server not running** → Run `npm run dev:api`
2. **Wrong port** → Frontend on 5174, API on 3001
3. **CORS error** → Check api/server.ts has `app.use(cors())`
4. **No signals created** → Run agent manually first
5. **Frontend not refreshing** → Hard refresh browser

---

**Start with Step 1 and work through each step!**


