import { GoogleGenerativeAI } from "@google/generative-ai";

const ai = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY);

function extractJsonFromResponse(text) {
  try {
    // Remove ```json ... ``` wrapper if present
    if (text.startsWith("```json") || text.startsWith("```")) {
      text = text.replace(/```json|```/g, "").trim();
    }

    const jsonData = JSON.parse(text);
    // console.log(jsonData);
    
    return jsonData;
  } catch (err) {
    console.error("❌ extractJsonFromResponse failed:", err);
    throw err;
  }
}




export async function sendPromptToGemini(promptText) {
  const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

  // 🧠 Force model to respond ONLY in JSON format
  const fullPrompt = `
    ${promptText}

    ⚠️ Please respond ONLY with a valid JSON object using double quotes.
    Do not include explanations, markdown, or any text outside the JSON object.
  `;

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: fullPrompt.trim() }] }],
  });

  const rawText = result.response.text();

  try {
    const parsedData = extractJsonFromResponse(rawText);
    console.log(parsedData);
    return parsedData; // ✅ returning actual JS object
    
  } catch (err) {
    console.error("❌ Failed to parse JSON:", err);
    return rawText; // fallback to raw Gemini response
  }
}











