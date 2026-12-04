// Lesson 14: AI API Integration (Supplement)
// Run: npm run express:lesson:14
// বাংলা: Screenshot extra: frontend থেকে নিজের Express backend ডাকো; provider secret browser-এ নয়।
const express = require('express');
const app = express();
app.use(express.json({ limit: '8kb' }));
app.get('/', (req, res) => res.type('html').send(`<form id="f"><input name="question" placeholder="Ask about Node.js"><button>Ask</button></form><pre id="out"></pre><script>document.getElementById('f').onsubmit=async(e)=>{e.preventDefault();const r=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:e.target.question.value})});document.getElementById('out').textContent=JSON.stringify(await r.json(),null,2);}</script>`));
app.post('/api/ask', async (req, res) => {
  const question = req.body?.question;
  if (typeof question !== 'string' || question.trim().length < 3 || question.length > 300) return res.status(400).json({ error: 'question must be 3–300 characters' });
  // Offline demo ONLY. Never call a paid AI provider directly from client JS.
  res.json({ mode: 'offline-demo-not-generative-ai', answer: `You asked: ${question.trim()}. Next: try the Express documentation.` });
});

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4314;
  app.listen(port, () => console.log('Lesson 14: http://localhost:' + port));
}
module.exports = app;
