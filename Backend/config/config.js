import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  mongodbUri: process.env.MONGODB_URI,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  compilerApiUrl: process.env.COMPILER_API_URL,
  compilerApiKey: process.env.COMPILER_API_KEY,
  geminiApiKey: process.env.GEMINI_API_KEY
  
};

export { config };