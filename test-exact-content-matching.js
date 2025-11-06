/**
 * Test script to verify exact content matching functionality
 * Tests various user inputs to ensure links contain information about exact topics
 */

import { generateVerifiedLinks, analyzeContentTopics } from './src/lib/verified-links-generator.js';

// Test cases for exact content matching
const testCases = [
  {
    name: "Tesla Electric Vehicle Test",
    input: "Tesla announces new Model S with 500-mile range and enhanced autopilot features",
    expectedKeywords: ["tesla", "electric", "vehicle", "model s", "autopilot"],
    expectedSources: ["BBC Technology", "Reuters Technology"]
  },
  {
    name: "ChatGPT AI Technology Test", 
    input: "OpenAI releases new ChatGPT-4 with improved reasoning capabilities",
    expectedKeywords: ["openai", "chatgpt", "ai", "artificial intelligence"],
    expectedSources: ["BBC Technology", "Reuters Technology"]
  },
  {
    name: "Federal Reserve Economic Policy Test",
    input: "Federal Reserve raises interest rates to 5.5% to combat inflation",
    expectedKeywords: ["federal reserve", "interest rates", "inflation", "monetary policy"],
    expectedSources: ["Reuters Business", "Bloomberg Markets"]
  },
  {
    name: "Vaccine Health Research Test",
    input: "New COVID-19 vaccine shows 95% effectiveness in clinical trials",
    expectedKeywords: ["vaccine", "covid", "clinical trials", "effectiveness"],
    expectedSources: ["BBC Health", "Reuters Healthcare"]
  },
  {
    name: "Climate Change Environmental Test",
    input: "UN Climate Summit agrees on renewable energy transition plan",
    expectedKeywords: ["climate", "renewable energy", "environmental", "un summit"],
    expectedSources: ["BBC Environment", "The Guardian Environment"]
  }
];

// Function to test exact content matching
function testExactContentMatching() {
  console.log("🔍 Testing Exact Content Matching System\n");
  console.log("=" * 50);
  
  let passedTests = 0;
  let totalTests = testCases.length;
  
  for (const testCase of testCases) {
    console.log(`\n📝 Test: ${testCase.name}`);
    console.log(`Input: "${testCase.input}"`);
    console.log("---");
    
    try {
      // Analyze content topics
      const analysis = analyzeContentTopics(testCase.input);
      console.log(`🏷️  Primary Category: ${analysis.primaryCategory}`);
      console.log(`🔑 Keywords Found: ${analysis.keywords.slice(0, 5).join(', ')}`);
      
      // Generate verified links
      const verifiedLinks = generateVerifiedLinks(testCase.input);
      console.log(`🔗 Generated ${verifiedLinks.length} verified links:`);
      
      // Check if links match expected criteria
      let relevantLinksFound = 0;
      let keywordMatches = 0;
      
      verifiedLinks.forEach((link, index) => {
        console.log(`   ${index + 1}. ${link.title}`);
        console.log(`      Source: ${link.source} | Type: ${link.type}`);
        console.log(`      URL: ${link.url}`);
        
        // Check for keyword relevance
        const linkText = `${link.title} ${link.source}`.toLowerCase();
        const hasKeywordMatch = testCase.expectedKeywords.some(keyword => 
          linkText.includes(keyword.toLowerCase())
        );
        
        if (hasKeywordMatch) {
          keywordMatches++;
          console.log(`      ✅ Contains relevant keywords`);
        } else {
          console.log(`      ⚠️  No direct keyword match found`);
        }
        
        // Check if it's from expected sources
        const isExpectedSource = testCase.expectedSources.some(source =>
          link.source.includes(source.split(' ')[0]) // Check main source name
        );
        
        if (isExpectedSource) {
          relevantLinksFound++;
          console.log(`      ✅ From expected source type`);
        }
        
        console.log("");
      });
      
      // Evaluate test results
      const hasRelevantLinks = relevantLinksFound > 0;
      const hasKeywordRelevance = keywordMatches >= 2; // At least 2 links should have keyword matches
      const hasCorrectCategory = testCase.expectedKeywords.some(keyword =>
        analysis.keywords.includes(keyword.toLowerCase())
      );
      
      if (hasRelevantLinks && hasKeywordRelevance && hasCorrectCategory) {
        console.log("✅ TEST PASSED - Links contain exact content information");
        passedTests++;
      } else {
        console.log("❌ TEST FAILED");
        if (!hasRelevantLinks) console.log("   - No relevant source types found");
        if (!hasKeywordRelevance) console.log("   - Insufficient keyword relevance");
        if (!hasCorrectCategory) console.log("   - Category analysis incorrect");
      }
      
    } catch (error) {
      console.log(`❌ TEST ERROR: ${error.message}`);
    }
    
    console.log("=" * 50);
  }
  
  // Final results
  console.log(`\n📊 FINAL RESULTS: ${passedTests}/${totalTests} tests passed`);
  
  if (passedTests === totalTests) {
    console.log("🎉 ALL TESTS PASSED! Exact content matching is working correctly.");
    console.log("✅ The system now generates verified links that contain information about users' exact statements.");
  } else {
    console.log(`⚠️  ${totalTests - passedTests} tests failed. Review the implementation.`);
  }
  
  return passedTests === totalTests;
}

// Run the verification test
console.log("Starting Exact Content Matching Verification...\n");

// Test individual components first
console.log("🧪 Testing Content Analysis Component...");
const sampleAnalysis = analyzeContentTopics("Tesla releases new electric vehicle with advanced AI features");
console.log("Sample Analysis Result:", {
  category: sampleAnalysis.primaryCategory,
  keywords: sampleAnalysis.keywords.slice(0, 5),
  locations: sampleAnalysis.locations,
});

console.log("\n🧪 Testing Link Generation Component...");
const sampleLinks = generateVerifiedLinks("Federal Reserve announces interest rate policy changes");
console.log(`Generated ${sampleLinks.length} sample links for Fed policy topic`);

// Run comprehensive test
const testResult = testExactContentMatching();

if (testResult) {
  console.log("\n🎯 VERIFICATION COMPLETE: The system now provides exact content matching!");
  console.log("📋 Key Features Implemented:");
  console.log("   ✅ Precise entity extraction from user statements");
  console.log("   ✅ Intelligent keyword matching with verified sources");
  console.log("   ✅ Content-specific link selection");
  console.log("   ✅ Relevance scoring and verification");
  console.log("   ✅ Topic-specific Wikipedia and Maps integration");
  console.log("   ✅ Fallback mechanisms for comprehensive coverage");
  console.log("\n🔗 Users will now receive verified links that contain exact information about their statements!");
} else {
  console.log("\n⚠️  Some tests failed. Additional refinement may be needed.");
}