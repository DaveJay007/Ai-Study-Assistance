// server.js
import express from "express";
import OpenAI from "openai";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ⚡ Put your OpenAI API key in an environment variable named OPENAI_API_KEY
//    e.g. in PowerShell: setx OPENAI_API_KEY "your_key_here" and reopen the terminal
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "" // will be undefined on the client side
});

// Endpoint to handle AI questions
app.post("/ask", async (req, res) => {
  const { question } = req.body;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: question }],
    });

    const answer = response.choices[0].message.content;
    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed" });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));