// Lesson 18: Router and Controllers
// Run: npm run express:lesson:18
// বাংলা: express.Router দিয়ে logical routes split, reusable module।
const express = require('express');
const app = express();
const router = express.Router(); // Mini Express app
router.get('/', (req, res) => res.json([{ id: 1, title: 'Book A' }]));
router.get('/:id', (req, res) => res.json({ id: req.params.id, title: 'Book A' }));
app.use('/api/books', router); // Prefix mounts ALL router routes.
app.get('/', (req, res) => res.send('Try /api/books'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4318;
  app.listen(port, () => console.log('Lesson 18: http://localhost:' + port));
}
module.exports = app;
