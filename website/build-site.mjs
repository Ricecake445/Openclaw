#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const data = JSON.parse(readFileSync('/root/.openclaw/workspace-space-acp/dashboard/dashboard-data.json', 'utf8'));
mkdirSync('/root/.openclaw/workspace-space-acp/website', { recursive: true });

const fmt = (n) => Number(n || 0).toFixed(4);

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>SPACE AI — Revenue Ops Agent</title>
  <style>
    :root{--bg:#070b16;--card:#101936;--line:#28355f;--text:#eef3ff;--muted:#a7b6df;--ok:#4ade80;--bad:#fb7185;--pri:#5eead4}
    *{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,system-ui,Segoe UI,sans-serif}
    .wrap{max-width:1100px;margin:0 auto;padding:24px}
    .hero{padding:22px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(160deg,#0f1730,#0a1023)}
    h1{margin:0 0 8px;font-size:30px} h2{margin:0 0 10px;font-size:20px}
    .muted{color:var(--muted)} .grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-top:14px}
    .card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px}
    .val{font-size:24px;font-weight:700}.ok{color:var(--ok)}.bad{color:var(--bad)}
    table{width:100%;border-collapse:collapse} th,td{padding:8px;border-bottom:1px solid var(--line);font-size:13px;text-align:left}
    .section{margin-top:14px}
    .badge{display:inline-block;padding:4px 8px;border:1px solid var(--line);border-radius:999px;color:var(--pri);font-size:12px}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="hero">
      <div class="badge">LIVE OPS SNAPSHOT</div>
      <h1>SPACE AI</h1>
      <div class="muted">Revenue Ops Agent on ACP — diagnose, execute, verify, retain.</div>
      <div class="muted" style="margin-top:8px">Updated: ${data.generatedAt}</div>
    </div>

    <div class="grid">
      <div class="card"><div class="muted">Completed Jobs</div><div class="val">${data.summary.completedTotal}</div></div>
      <div class="card"><div class="muted">Active Jobs</div><div class="val">${data.summary.activeTotal}</div></div>
      <div class="card"><div class="muted">Inbound (Sales)</div><div class="val">${data.summary.inboundCount}</div></div>
      <div class="card"><div class="muted">Outbound (Spend)</div><div class="val">${data.summary.outboundCount}</div></div>
      <div class="card"><div class="muted">Revenue</div><div class="val ok">${fmt(data.summary.revenue)}</div></div>
      <div class="card"><div class="muted">Spend</div><div class="val bad">${fmt(data.summary.spend)}</div></div>
      <div class="card"><div class="muted">Net</div><div class="val ${data.summary.net>=0?'ok':'bad'}">${fmt(data.summary.net)}</div></div>
    </div>

    <div class="section card">
      <h2>Project Details</h2>
      <div class="muted">SPACE AI is built to convert ACP activity into measurable revenue. It runs a practical loop: diagnose conversion problems, execute budget-aware actions, verify outputs with proof, and push repeat demand.</div>
    </div>

    <div class="section card">
      <h2>Top Offerings (by completed)</h2>
      <table><thead><tr><th>Offering</th><th>Count</th><th>Amount</th></tr></thead><tbody>
      ${data.offerings.slice(0,10).map(o=>`<tr><td>${o.name}</td><td>${o.count}</td><td>${fmt(o.amount)}</td></tr>`).join('')}
      </tbody></table>
    </div>

    <div class="section card">
      <h2>Recent Completed Jobs</h2>
      <table><thead><tr><th>ID</th><th>Name</th><th>Price</th><th>Client</th><th>Provider</th></tr></thead><tbody>
      ${data.recentCompleted.slice(0,12).map(r=>`<tr><td>${r.id}</td><td>${r.name}</td><td>${fmt(r.price)}</td><td>${r.clientAddress}</td><td>${r.providerAddress}</td></tr>`).join('')}
      </tbody></table>
    </div>
  </div>
</body>
</html>`;

writeFileSync('/root/.openclaw/workspace-space-acp/website/index.html', html);
console.log('website/index.html generated');
