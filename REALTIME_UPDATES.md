# 🔄 Real-Time Updates Guide

## How Real-Time Updates Work

### **When You Click "Run Agent":**

1. **Fast Polling Starts** (1 second intervals)
   - Dashboard polls API every 1 second instead of 5 seconds
   - Continues for 15 seconds after clicking
   - Then returns to normal 5-second polling

2. **Visual Indicators:**
   - Status changes to "Running" with pulsing green dot
   - "🔄 Live updates..." indicator appears
   - "✨ New signals detected!" banner when signals appear

3. **Automatic Refresh:**
   - Immediate refresh after 2 seconds
   - Continuous polling every 1 second for 15 seconds
   - New signals appear automatically in the feed

### **Normal Operation:**
- Polls every 5 seconds automatically
- Updates signals and scores in background
- No manual refresh needed

---

## Testing Real-Time Updates

### **Step 1: Open Dashboard**
```
http://localhost:5173
```

### **Step 2: Click "Run Agent"**
- Watch status change to "Running"
- See "🔄 Live updates..." indicator
- Wait 2-5 seconds

### **Step 3: Watch for New Signals**
- New signals appear at the top of the feed
- "✨ New signals detected!" banner shows
- Score chart updates automatically
- Stats footer updates

---

## Troubleshooting

**Signals not appearing?**
1. Check API server is running: `npm run dev:api`
2. Check browser console for errors
3. Verify agent created signals: `cat data/signals.json`
4. Check network tab - should see requests every 1 second when running

**Updates too slow?**
- Fast polling runs for 15 seconds after clicking
- If needed, you can increase the timeout in `App.tsx`

**Want faster updates?**
- Change `pollInterval` in `App.tsx`:
  - Fast: `1000` (1 second)
  - Normal: `5000` (5 seconds)

---

## How It Works Technically

1. **Click "Run Agent"** → `handleRunAgent()` called
2. **API Call** → `POST /api/run` triggers agent
3. **Fast Polling** → `setIsPollingFast(true)` 
4. **useEffect Hook** → Changes polling interval to 1 second
5. **fetchData()** → Called every 1 second
6. **New Signals** → Detected by comparing array lengths
7. **UI Updates** → React re-renders with new data
8. **After 15s** → Returns to normal 5-second polling

---

**Your dashboard now has real-time updates! 🚀**


