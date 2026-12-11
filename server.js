const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;
const COMMIT = process.env.COMMIT_SHA || 'v1-initial';

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', commit: COMMIT, uptime_s: Math.round(process.uptime()) });
});

app.get('/', (_req, res) => {
  res.status(200).json({
    service: 'selfheal-mars-blog-verify',
    status: 'operational',
    commit: COMMIT,
    region: 'nyc'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
