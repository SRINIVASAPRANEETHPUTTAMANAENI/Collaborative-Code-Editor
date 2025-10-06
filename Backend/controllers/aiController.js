import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../config/config.js';

const genAI = new GoogleGenerativeAI(config.geminiApiKey);

export const analyzeCode = async (req, res) => {
  const { selectedCode, language } = req.body;
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `You are a helpful programming assistant. Analyze the following code snippet written in ${language} and provide a concise explanation of what it does, its purpose, and any common patterns.
    
    Code:
    ${selectedCode}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({
      explanation: text,
      selectedCode,
      timestamp: Date.now(),
    });

  } catch (error) {
    console.error('AI analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze code with AI' });
  }
};