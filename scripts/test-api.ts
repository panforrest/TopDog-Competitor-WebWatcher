// Simple API test script
const API_URL = 'http://localhost:3001';

async function testAPI() {
  console.log('🧪 Testing API endpoints...\n');

  try {
    // Test health
    console.log('1️⃣ Testing /api/health...');
    const healthRes = await fetch(`${API_URL}/api/health`);
    const health = await healthRes.json();
    console.log('   ✅ Health check:', health);
    
    // Test signals
    console.log('\n2️⃣ Testing /api/signals...');
    const signalsRes = await fetch(`${API_URL}/api/signals`);
    const signals = await signalsRes.json();
    console.log(`   ✅ Signals: ${signals.length} found`);
    
    // Test scores
    console.log('\n3️⃣ Testing /api/scores...');
    const scoresRes = await fetch(`${API_URL}/api/scores`);
    const scores = await scoresRes.json();
    console.log(`   ✅ Scores: ${scores.length} found`);
    
    // Test prompt
    console.log('\n4️⃣ Testing /api/prompt...');
    const promptRes = await fetch(`${API_URL}/api/prompt`);
    const prompt = await promptRes.json();
    console.log(`   ✅ Prompt version: ${prompt.currentVersion}`);
    
    console.log('\n✨ All API endpoints working!');
    console.log('\n💡 To trigger agent:');
    console.log('   POST /api/run');
    
  } catch (error: any) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ API server not running!');
      console.log('   Start it with: npm run dev:api');
    } else {
      console.log('❌ Error:', error.message);
    }
  }
}

testAPI();


