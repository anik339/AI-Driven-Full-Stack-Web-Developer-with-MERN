// Lesson 06: Express URL Query
// Run: npm run express:lesson:06
// বাংলা: req.query দিয়ে filtering, searching, pagination।
const express = require('express');
const app = express();
const products = [{ name: 'Mouse', category: 'tech' }, { name: 'Pen', category: 'office' }];
app.get('/products', (req, res) => { // /products?category=tech
  const category = typeof req.query.category === 'string' ? req.query.category : '';
  res.json(products.filter(p => !category || p.category === category));
});
app.get('/', (req, res) => res.send('Try /products?category=tech'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4306;
  app.listen(port, () => console.log('Lesson 06: http://localhost:' + port));
}
module.exports = app;
