import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

async function listModels() {
  try {
    // Try to list models
    const models = await genAI.listModels();
    console.log('Available models:');
    models.forEach((model: any) => {
      console.log(`- ${model.name}`);
    });
  } catch (error: any) {
    console.log('Error listing models:', error.message);
    console.log('\nTrying common model names...');
    
    // Try common model names
    const commonModels = [
      'gemini-pro',
      'gemini-1.5-pro',
      'gemini-1.5-flash',
      'gemini-1.5-flash-latest',
      'gemini-1.0-pro',
      'models/gemini-pro',
      'models/gemini-1.5-flash'
    ];
    
    for (const modelName of commonModels) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('test');
        console.log(`✅ ${modelName} works!`);
        break;
      } catch (e: any) {
        console.log(`❌ ${modelName}: ${e.message.split('\n')[0]}`);
      }
    }
  }
}

listModels();


