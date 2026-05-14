const express = require('express');
const { chromium } = require('playwright');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

// Health check pour Render
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Route principale de scraping
app.post('/scrape', async (req, res) => {
  const { matchUrl } = req.body;

  if (!matchUrl) {
    return res.status(400).json({ error: 'matchUrl requis' });
  }

  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--no-sandbox',
        '--disable-setuid-sandbox',
      ],
    });

    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    });

    const page = await context.newPage();

    // TODO: Ajouter la logique de scraping spécifique
    // Pour l'instant, on renvoie un placeholder
    const result = {
      status: 'success',
      message: 'Scraper opérationnel - prêt à recevoir la logique de scraping',
      matchUrl,
      timestamp: new Date().toISOString(),
    };

    await browser.close();
    res.json(result);

  } catch (error) {
    console.error('Erreur scraping:', error);
    if (browser) await browser.close();
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Scraper API running on port ${PORT}`);
});