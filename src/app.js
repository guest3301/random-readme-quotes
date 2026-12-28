const express = require("express");
const { writeFileSync, readFileSync } = require('node:fs')

const { getSVG } = require('./assets/svg')

const app = express();
const PORT = 3000;

try {
  const data = readFileSync('helper/quotes.json', 'utf8'); //  will read the file  synchronously this time.
  var obj = JSON.parse(data)
} catch (err) {
  console.error('Error reading file:', err);
}

app.get("/api/display", (req, res) => {
  const randomIndex = Math.floor(Math.random() * obj.length) + 1 // I don't think this is really random. Maybe we need some cryptographically randomshit?
  const data = req.query
  res.set('Content-Type', 'image/svg+xml');

  res.set('Cache-Control', `no-cache,max-age=${data.duration || 60 * 60 * 24}`); // this is for the sake of respecting github camo's caching
  // Duration defaults to 1 day when unspecified.
  // TODO:
  // Implement a caching mechanism that works outside the github camo toolbar.
  // Implement persistent caching across restarts.
  res.send(getSVG(quote = obj[randomIndex].quote, author = obj[randomIndex].author, data))
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

