import fetch from 'node-fetch';
import { config } from '../config/config.js';

export const runCode = async (req, res) => {
  // Receives stdin from the frontend
  const { code, language, stdin } = req.body; 
  
  const languageMap = {
    'javascript': 63,
    'python': 71,
    'cpp': 52,
    'java': 62
  };

  const languageId = languageMap[language];
  const submissionsUrl = `${config.compilerApiUrl}/submissions`;

  try {
    // Step 1: Submit the code and get a token
    const submissionResponse = await fetch(submissionsUrl, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': config.compilerApiKey
      },
      body: JSON.stringify({
        source_code: code,
        language_id: languageId,
        stdin: stdin, // Passes user input to the compiler API
      }),
    });

    const submissionData = await submissionResponse.json();
    const token = submissionData.token;

    if (!token) {
        console.error('Compiler API did not return a submission token:', submissionData);
        return res.status(500).json({ output: 'Failed to create a code submission.' });
    }

    // Step 2: Poll for the submission result using the token
    let resultData = null;
    let retries = 0;
    const maxRetries = 10;
    const delay = 500; // milliseconds

    while (!resultData && retries < maxRetries) {
        const resultResponse = await fetch(`${submissionsUrl}/${token}`, {
            headers: { 
                'X-RapidAPI-Key': config.compilerApiKey
            }
        });
        resultData = await resultResponse.json();

        if (resultData.status && (resultData.status.id === 1 || resultData.status.id === 2)) {
            retries++;
            await new Promise(resolve => setTimeout(resolve, delay));
            resultData = null; // Continue the loop
        }
    }

    // Check if we got a valid result
    if (resultData && resultData.status && resultData.status.id) {
      if (resultData.status.id === 3) {
        return res.status(200).json({ output: resultData.stdout });
      } else {
        return res.status(200).json({ output: resultData.stderr || resultData.compile_output || 'Compilation failed.' });
      }
    } else {
      console.error('Compiler API polling failed:', resultData);
      return res.status(500).json({ output: 'Could not retrieve compilation results.' });
    }

  } catch (error) {
    console.error('Compiler API error:', error);
    res.status(500).json({ error: 'Failed to run code' });
  }
};