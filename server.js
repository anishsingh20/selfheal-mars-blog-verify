const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;
const DEPLOYED_AT = new Date().toISOString();

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', version: 'v2-status-page', deployed_at: DEPLOYED_AT, uptime_s: Math.round(process.uptime()) });
});

app.get('/', (_req, res) => {
  res.status(200).type('html').send(`<!doctype html>
<html><head><meta charset="utf-8"><title>Deploy Status — selfheal-mars-blog-verify</title>
<style>body{font-family:Inter,system-ui,sans-serif;background:#07111a;color:#eef4f6;padding:48px;max-width:720px;margin:auto}
.card{background:#0f1d2a;border:1px solid #1f3b4d;border-radius:14px;padding:28px;margin-top:24px}
.pill{display:inline-block;background:#0b3b2e;color:#4be8a8;padding:4px 12px;border-radius:999px;font-weight:600;font-size:14px}
code{background:#16293a;padding:2px 6px;border-radius:4px}</style></head>
<body><h1>Deploy Status</h1><div class="card"><span class="pill">Operational</span>
<h2>selfheal-mars-blog-verify</h2><p>Service: <code>web</code> · Region: <code>nyc</code> · Version: <code>v2-status-page</code></p>
<p>Deployed at: <code>${DEPLOYED_AT}</code></p></div></body></html>`);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
