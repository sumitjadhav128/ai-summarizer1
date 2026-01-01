require("dotenv").config();
const Groq = require("groq-sdk"); // or OpenAI if you prefer

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server running ✔");
});

// Summarize API
app.post("/summarize", async (req, res) => {
  try {
    const { text, language, length, mode } = req.body;
    console.log("Received request:", text, language, length, mode);

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
Summarize the following text in ${mode} format.
Length preference: ${length}
Language: ${language}

Text:
${text}
`
        }
      ]
    });

    const summary = completion.choices[0].message.content;

    res.json({ success: true, summary });

  } catch (error) {
    console.error("Error in /summarize:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error"
    });
  }
});



const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
