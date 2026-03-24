const express = require("express");
const app = express();

app.use(express.json());

// Fake DB
let disputes = [];

// Create dispute
app.post("/api/dispute", (req, res) => {
  const data = req.body;
  disputes.push(data);
  res.json({ message: "Dispute submitted", data });
});

// Get all disputes
app.get("/api/disputes", (req, res) => {
  res.json(disputes);
});

app.listen(5000, () => console.log("Server running on port 5000"));

const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `Analyze this dispute: ${description}`
      }
    ]
  })
});

fetch("http://localhost:5000/api/dispute", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "Case Title",
    description: "Problem..."
  })
});