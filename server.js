const express = require('express');
const app = express();

// Fail fast when the database connection string is missing.
if (!process.env.DATABASE_URL) {
  console.error('FATAL: DATABASE_URL is required');
  process.exit(1);
}

const PORT = process.env.PORT || 8080;
const DEPLOYED_AT = new Date().toISOString();

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', version: 'v3-bad-commit', deployed_at: DEPLOYED_AT });
});

app.get('/', (_req, res) => {
  res.status(200).send('v3-bad-commit');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
