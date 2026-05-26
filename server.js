const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// In-memory storage for URL mappings
const urlMap = new Map();

// Function to generate a short code
function generateShortCode() {
  return Math.random().toString(36).substring(2, 8);
}

// Route to shorten URL
app.post('/shorten', (req, res) => {
  const longUrl = req.body.url;
  if (!longUrl) {
    return res.status(400).send('URL is required');
  }
  const shortCode = generateShortCode();
  urlMap.set(shortCode, longUrl);
  const shortUrl = `http://localhost:${port}/${shortCode}`;
  res.send(`Short URL: <a href="${shortUrl}">${shortUrl}</a>`);
});

// Route to redirect to original URL
app.get('/:shortCode', (req, res) => {
  const longUrl = urlMap.get(req.params.shortCode);
  if (longUrl) {
    res.redirect(longUrl);
  } else {
    res.status(404).send('Short URL not found');
  }
});

app.listen(port, () => {
  console.log(`URL Shortener app listening at http://localhost:${port}`);
});