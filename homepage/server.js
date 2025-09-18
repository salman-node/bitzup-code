const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// Serve clean URLs like /assets/about => /public/assets/about
app.get('/assets/:page', (req, res) => {
  const pagePath = path.join(__dirname, 'public', 'assets', `${req.params.page}.html`);
  res.sendFile(pagePath, (err) => {
    if (err) {
      res.status(404).send('Page not found');
    }
  });
});



const PORT = 4006;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));