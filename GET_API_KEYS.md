# 🔑 How to Get API Keys

## 1. Google DeepMind — Gemini API Key

### **Step-by-Step Instructions:**

1. **Go to Google AI Studio:**
   - Open: https://aistudio.google.com/apikey
   - Or search: "Google AI Studio API key"

2. **Sign in:**
   - Use your Google account
   - If you don't have one, create a free account

3. **Create API Key:**
   - Click **"Create API Key"** button
   - Select **"Create API key in new project"** (or use existing project)
   - Click **"Create API key"**

4. **Copy the Key:**
   - Your API key will appear (looks like: `AIzaSy...`)
   - **IMPORTANT**: Copy it immediately - you won't see it again!
   - Format: `AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`

5. **Add to `.env` file:**
   ```bash
   # In your project root: ~/TopDog-Competitor-WebWatcher/.env
   GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```
   (Replace with your actual key)

### **Quick Link:**
🔗 **https://aistudio.google.com/apikey**

### **Notes:**
- ✅ **Free tier available** - No credit card needed for basic usage
- ✅ **Instant activation** - Works immediately
- ✅ **Generous free quota** - Enough for hackathon testing
- ⚠️ **Keep it secret** - Don't commit to git!

---

## 2. Braintrust API Key (Optional but Recommended)

### **Step-by-Step Instructions:**

1. **Go to Braintrust:**
   - Open: https://www.braintrust.dev
   - Click **"Sign Up"** or **"Log In"**

2. **Create Account:**
   - Sign up with email or GitHub
   - Verify your email if needed

3. **Get API Key:**
   - Go to **Settings** → **API Keys**
   - Click **"Create API Key"**
   - Give it a name (e.g., "WebWatcher Hackathon")
   - Copy the key

4. **Add to `.env` file:**
   ```bash
   BRAINTRUST_API_KEY=br_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

### **Quick Link:**
🔗 **https://www.braintrust.dev**

### **Notes:**
- ✅ **Free tier available**
- ⚠️ **Optional** - Agent works without it (logs locally)
- ✅ **Recommended** - Shows sponsor tool integration

---

## 3. Lightdash API Key (Optional)

### **Step-by-Step Instructions:**

1. **Go to Lightdash:**
   - Open: https://app.lightdash.cloud
   - Sign up or log in

2. **Get API Key:**
   - Go to **Settings** → **API Tokens**
   - Click **"Create API Token"**
   - Copy the token

3. **Get Project UUID:**
   - In Lightdash, go to your project
   - The UUID is in the URL or project settings

4. **Add to `.env` file:**
   ```bash
   LIGHTDASH_API_KEY=your_token_here
   LIGHTDASH_PROJECT_UUID=your_uuid_here
   ```

### **Quick Link:**
🔗 **https://app.lightdash.cloud**

### **Notes:**
- ⚠️ **Optional** - Can use embedded charts as fallback
- ✅ **Recommended** - Shows sponsor tool integration

---

## 📝 Complete `.env` File Template

Create or edit `~/TopDog-Competitor-WebWatcher/.env`:

```bash
# Required
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX

# Optional but recommended
BRAINTRUST_API_KEY=br_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX

# Optional
LIGHTDASH_API_KEY=your_lightdash_token
LIGHTDASH_PROJECT_UUID=your_project_uuid

# Server config
PORT=3001
NODE_ENV=development
```

---

## ✅ Quick Checklist

- [ ] Get Gemini API key from https://aistudio.google.com/apikey
- [ ] Add `GEMINI_API_KEY` to `.env` file
- [ ] (Optional) Get Braintrust key from https://www.braintrust.dev
- [ ] (Optional) Get Lightdash key from https://app.lightdash.cloud
- [ ] Test: `npm run run:agent`

---

## 🧪 Test Your API Key

After adding the key, test it:

```bash
# Test agent with API key
npm run run:agent
```

**Expected output:**
```
🔍 Running agent cycle...
✅ Signal detected: OpenAI - [change description]
✅ Agent cycle complete
```

---

## 🆘 Troubleshooting

**"API key not found" error?**
- Make sure `.env` file is in project root
- Check for typos in variable name: `GEMINI_API_KEY` (not `GEMINI_KEY`)
- Restart terminal/process after adding key

**"Invalid API key" error?**
- Check you copied the full key (starts with `AIzaSy`)
- Make sure no extra spaces in `.env` file
- Verify key is active in Google AI Studio

**"Quota exceeded" error?**
- Free tier has limits
- Wait a few minutes and try again
- Or create a new API key

---

## 🔒 Security Reminder

- ❌ **NEVER** commit `.env` to git
- ✅ `.env` is already in `.gitignore`
- ✅ Use `.env.example` for templates
- ✅ Keep your API keys secret!

---

**Start with Gemini API key - that's the most important one! 🚀**


