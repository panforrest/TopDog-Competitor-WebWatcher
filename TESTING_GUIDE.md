# 🧪 Testing Guide — Phase 1

## ✅ What You Can Test Right Now (No API Key Needed)

### **1. Run the Test Suite**
```bash
npm run test:phase1
```

**What it tests:**
- ✅ Store functions (read/write/append) — **ALL WORKING!**
- ✅ Agent file structure — **ALL FILES PRESENT!**
- ✅ Agent module imports — **LOADING CORRECTLY!**
- ⚠️  .env configuration — **NEEDS API KEY**

**Result**: Everything is set up correctly! ✅

---

## 🔑 What You Can Test With API Key

### **2. Test the Agent (Requires Gemini API Key)**

**Step 1: Add API Key to `.env`**
```bash
# Edit .env file
GEMINI_API_KEY=your_actual_key_here
```

Get your key from: https://aistudio.google.com/apikey

**Step 2: Run the Agent**
```bash
npm run run:agent
```

**Expected Output:**
```
🔍 Running agent cycle...
✅ Signal detected: OpenAI - [change description]
ℹ️  No significant changes for Anthropic
✅ Signal detected: Perplexity - [change description]
✅ Agent cycle complete
```

**Step 3: Check Generated Data**
```bash
# View signals
cat data/signals.json

# View scores
cat data/scores.json
```

---

## 🎯 Quick Manual Tests

### **Test Store Functions Manually**

Create a test file `test-manual.ts`:
```typescript
import { writeStore, readStore, appendToStore } from './agent/store';

// Test write
writeStore('test.json', [{ id: 1, name: 'test' }]);
console.log('Written:', readStore('test.json'));

// Test append
appendToStore('test.json', { id: 2, name: 'test2' });
console.log('After append:', readStore('test.json'));
```

Run: `tsx test-manual.ts`

---

## 📊 Current Test Results

From `npm run test:phase1`:

✅ **Store functions**: Working perfectly
- `writeStore()` ✅
- `readStore()` ✅  
- `appendToStore()` ✅

✅ **Agent structure**: All files present
- `agent/store.ts` ✅
- `agent/gemini.ts` ✅
- `agent/index.ts` ✅

✅ **Module loading**: Agent imports correctly
- `runAgentCycle()` function available ✅

⚠️ **API Key**: Needs to be added to `.env`

---

## 🚀 Next Steps

1. **Get Gemini API Key**: https://aistudio.google.com/apikey
2. **Add to `.env`**: `GEMINI_API_KEY=your_key`
3. **Test agent**: `npm run run:agent`
4. **Verify data**: Check `data/signals.json`

Once that works, we're ready for **Phase 2: API + Braintrust**! 🎉


