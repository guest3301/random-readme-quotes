const express = require("express");
const { writeFileSync, readFileSync } = require('node:fs')
const { createSVGWindow } = require('svgdom')
const { SVG, registerWindow } = require('@svgdotjs/svg.js')

const { getSVG } = require('./assets/svg')

const app = express();
const PORT = 3000;

try {
  const data = readFileSync('helper/quotes.json', 'utf8');
  var obj = JSON.parse(data)
} catch (err) {
  console.error('Error reading file:', err);
}

app.get("/api/display", (req, res) => {
  var randomIndex = Math.floor(Math.random() * obj.length) + 1
  const data = req.query
  res.set('Content-Type', 'image/svg+xml');
  res.set('Cache-Control', `no-cache,max-age=${data.duration}`);
  // console.log(obj[randomIndex].quote)
  // console.log('index', [randomIndex])
  res.send(getSVG(quote = obj[randomIndex].quote, author = obj[randomIndex].author, data))
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


// function getSVG() {
//   const window = createSVGWindow()
//   const document = window.document

//   registerWindow(window, document)

//   const canvas = SVG(document.documentElement).size(300, 300)

//   canvas.rect(100, 100).fill('#f06').move(50, 50)
//   canvas.circle(80).fill('none').stroke({ color: '#000', width: 4 }).move(160, 70)

//   writeFileSync('drawing.svg', canvas.svg())
//   return '../drawing.svg'
// }

