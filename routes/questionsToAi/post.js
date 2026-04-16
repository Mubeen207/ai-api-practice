import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const askGemini = async (req, res) => {
  console.log("👉 1. API Endpoint hit hua!");
  console.log("📦 2. Frontend (Postman) se yeh data aaya:", req.body);
  try {
    const userMessage = req.body.message;
    if (!userMessage) {
      return res.status(400).json({ error: "Message is Reqaired" });
    }
    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash-latest",
      contents: userMessage,
    });
    res.status(200).json({ replay: response.text });
  } catch (error) {
    console.error("GEMINI API error ", error);
    res.status(500).json({ error: "Issue in Server" });
  }
};

export default askGemini;
