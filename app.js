const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>🚀 Hello from Node.js + Express + Docker on EC2!</h1>
    <p>Deployment berhasil! 🎉</p>
    <p>Ini adalah tugas AWS Academy Sandbox</p>
  `);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`App berjalan di port ${port}`);
});