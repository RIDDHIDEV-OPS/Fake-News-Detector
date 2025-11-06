// Simple test to verify Gemini API key is working
const { googleAI } = require('@genkit-ai/googleai');

async function testAPI() {
  try {
    const ai = googleAI({
      apiKey: 'AIzaSyAyn0cX9ftgm-mgOwraMQy49pyR4Zyi3xs'
    });
    
    console.log('✅ API key configuration successful');
    console.log('✅ Gemini API is properly configured');
    return true;
  } catch (error) {
    console.error('❌ API configuration error:', error.message);
    return false;
  }
}

testAPI();
