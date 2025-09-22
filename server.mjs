import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = process.env.PORT || 3000;

const ai = new GoogleGenAI({ apiKey: 'AIzaSyDN5GXUOooj_wq1J9t4_GhLHRXKrve77d8' });

app.use(cors());
app.use(express.json());
app.use(express.static('public'));  // serve frontend files

app.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: question,
      config: {
        systemInstruction: `
          You are a Data structure and Algorithm Instructor.
          You only reply to Data structure and Algorithm problems.
          Solve queries simply.
          If unrelated, reply rudely.
        `,
      },
    });

    res.json({ text: response.text });

  } catch (err) {
    res.status(500).json({ text: 'Error processing your request.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
