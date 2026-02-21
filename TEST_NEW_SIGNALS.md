# 🧪 Testing New Signal Detection

## How to Test

### **Step 1: Clear Existing Signals (Optional)**
```bash
# Backup current signals
cp data/signals.json data/signals.json.backup

# Clear signals (optional - for clean test)
echo "[]" > data/signals.json
echo "[]" > data/scores.json
```

### **Step 2: Open Dashboard**
```
http://localhost:5173
```

### **Step 3: Check Browser Console**
- Open Developer Tools (F12)
- Go to Console tab
- You should see logs when new signals are detected

### **Step 4: Click "Run Agent"**
- Watch the console for: `✨ X new signal(s) detected!`
- Look for the green banner at top of signal feed
- Banner should appear for 4 seconds

### **Step 5: Verify Signals**
- Check that new signals appear in the feed
- Banner should show "✨ New signals detected!"
- Signals should appear at the top (newest first)

---

## Troubleshooting

**Banner still not showing?**

1. **Check Browser Console:**
   - Look for: `✨ X new signal(s) detected!`
   - If you see this, detection is working but banner might not be visible
   - Check CSS/styling

2. **Check Signal IDs:**
   - Open browser console
   - Type: `document.querySelector('.new-signals-indicator')`
   - If it returns an element, banner exists but might be hidden

3. **Force a Test:**
   - Open browser console
   - Run: `localStorage.setItem('test', 'true')`
   - Refresh page
   - Click "Run Agent"
   - Check if banner appears

4. **Check Signal Count:**
   - Before clicking: Note the signal count in footer
   - After clicking: Count should increase
   - If count increases but no banner, it's a display issue

---

## Expected Behavior

✅ **When Working:**
- Click "Run Agent"
- Wait 2-3 seconds
- Green banner appears: "✨ New signals detected!"
- Banner stays for 4 seconds
- New signals appear at top of feed
- Console shows: `✨ X new signal(s) detected!`

❌ **If Not Working:**
- No banner appears
- Signals still appear (detection might be working)
- Check console for errors
- Check if banner CSS is loading

---

## Manual Test

You can manually trigger the banner by running this in browser console:

```javascript
// Force show banner
const feed = document.querySelector('.signal-feed');
const banner = document.createElement('div');
banner.className = 'new-signals-indicator';
banner.textContent = '✨ New signals detected!';
feed.insertBefore(banner, feed.firstChild);
setTimeout(() => banner.remove(), 4000);
```

If this shows the banner, then the styling works and it's a detection issue.

---

**The banner should now work! Check the browser console for debug logs.**


