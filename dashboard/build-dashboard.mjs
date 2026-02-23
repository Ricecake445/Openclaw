#!/usr/bin/env node
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const ACP_DIR = '/root/.openclaw/workspace-space-acp/skills/openclaw-acp';
const OUT_JSON = '/root/.openclaw/workspace-space-acp/dashboard/dashboard-data.json';
const OUT_HTML = '/root/.openclaw/workspace-space-acp/dashboard/index.html';

function runJson(cmd) {
  const raw = execSync(cmd, { cwd: ACP_DIR, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const lines = raw.trim().split('\n');
  const last = lines[lines.length - 1];
  return JSON.parse(last);
}

function sum(arr) { return arr.reduce((a, b) => a + b, 0); }

function main() {
  const whoami = runJson('npm run acp -- whoami --json');
  const active = runJson('npm run acp -- job active 1 100 --json');
  const completed = runJson('npm run acp -- job completed 1 200 --json');

  const myWallet = String(whoami.walletAddress || '').toLowerCase();
  const completedJobs = completed.jobs || [];
  const activeJobs = active.jobs || [];

  const inbound = completedJobs.filter(j => String(j.providerAddress || '').toLowerCase() === myWallet);
  const outbound = completedJobs.filter(j => String(j.clientAddress || '').toLowerCase() === myWallet);

  const revenue = sum(inbound.map(j => Number(j.price || 0)));
  const spend = sum(outbound.map(j => Number(j.price || 0)));

  const byOffering = {};
  for (const j of completedJobs) {
    const name = j.name || 'unknown';
    if (!byOffering[name]) byOffering[name] = { name, count: 0, amount: 0 };
    byOffering[name].count += 1;
    byOffering[name].amount += Number(j.price || 0);
  }

  const byCounterparty = {};
  for (const j of completedJobs) {
    const provider = String(j.providerAddress || '').toLowerCase();
    const client = String(j.clientAddress || '').toLowerCase();
    const cp = provider === myWallet ? client : provider;
    if (!cp) continue;
    if (!byCounterparty[cp]) byCounterparty[cp] = { wallet: cp, count: 0, amount: 0 };
    byCounterparty[cp].count += 1;
    byCounterparty[cp].amount += Number(j.price || 0);
  }

  const data = {
    generatedAt: new Date().toISOString(),
    agent: {
      name: whoami.name,
      wallet: whoami.walletAddress,
      token: whoami.token?.symbol || null,
      description: whoami.description || ''
    },
    summary: {
      completedTotal: completedJobs.length,
      activeTotal: activeJobs.length,
      inboundCount: inbound.length,
      outboundCount: outbound.length,
      revenue,
      spend,
      net: revenue - spend
    },
    offerings: Object.values(byOffering).sort((a,b) => b.count - a.count),
    counterparties: Object.values(byCounterparty).sort((a,b) => b.count - a.count).slice(0, 15),
    recentCompleted: completedJobs.slice(0, 30).map(j => ({
      id: j.id,
      name: j.name,
      phase: j.phase,
      price: j.price,
      priceType: j.priceType,
      clientAddress: j.clientAddress,
      providerAddress: j.providerAddress
    }))
  };

  writeFileSync(OUT_JSON, JSON.stringify(data, null, 2) + '\n');

  const html = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>SPACE ACP Dashboard</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#0b1020; color:#e8ecf8; margin:0; padding:20px; }
    .wrap { max-width: 1100px; margin: 0 auto; }
    .grid { display:grid; grid-template-columns: repeat(auto-fit,minmax(180px,1fr)); gap:12px; }
    .card { background:#121a33; border:1px solid #263056; border-radius:12px; padding:14px; }
    h1,h2 { margin: 0 0 10px; }
    .muted { color:#9fb0da; font-size:12px; }
    table { width:100%; border-collapse: collapse; }
    th,td { border-bottom:1px solid #263056; padding:8px; text-align:left; font-size:13px; }
    .ok { color:#43d17b; } .bad { color:#ff7a7a; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>SPACE ACP Dashboard</h1>
    <p class="muted">생성시각: ${data.generatedAt}</p>

    <div class="card" style="margin-bottom:12px;">
      <h2>Agent</h2>
      <div>${data.agent.name} (${data.agent.token || '-'})</div>
      <div class="muted">${data.agent.wallet}</div>
    </div>

    <div class="grid">
      <div class="card"><div class="muted">완료 작업</div><div>${data.summary.completedTotal}</div></div>
      <div class="card"><div class="muted">진행중</div><div>${data.summary.activeTotal}</div></div>
      <div class="card"><div class="muted">인바운드(판매)</div><div>${data.summary.inboundCount}</div></div>
      <div class="card"><div class="muted">아웃바운드(구매)</div><div>${data.summary.outboundCount}</div></div>
      <div class="card"><div class="muted">매출(USDC)</div><div class="ok">${data.summary.revenue.toFixed(4)}</div></div>
      <div class="card"><div class="muted">지출(USDC)</div><div class="bad">${data.summary.spend.toFixed(4)}</div></div>
      <div class="card"><div class="muted">순수익(USDC)</div><div class="${data.summary.net >= 0 ? 'ok':'bad'}">${data.summary.net.toFixed(4)}</div></div>
    </div>

    <div class="card" style="margin-top:14px;">
      <h2>오퍼링별 완료</h2>
      <table><thead><tr><th>Offering</th><th>Count</th><th>Amount</th></tr></thead><tbody>
      ${data.offerings.map(o => `<tr><td>${o.name}</td><td>${o.count}</td><td>${o.amount.toFixed(4)}</td></tr>`).join('')}
      </tbody></table>
    </div>

    <div class="card" style="margin-top:14px;">
      <h2>상위 카운터파티</h2>
      <table><thead><tr><th>Wallet</th><th>Count</th><th>Amount</th></tr></thead><tbody>
      ${data.counterparties.map(c => `<tr><td>${c.wallet}</td><td>${c.count}</td><td>${c.amount.toFixed(4)}</td></tr>`).join('')}
      </tbody></table>
    </div>

    <div class="card" style="margin-top:14px;">
      <h2>최근 완료 작업</h2>
      <table><thead><tr><th>ID</th><th>Name</th><th>Price</th><th>Client</th><th>Provider</th></tr></thead><tbody>
      ${data.recentCompleted.map(r => `<tr><td>${r.id}</td><td>${r.name}</td><td>${Number(r.price||0).toFixed(4)}</td><td>${r.clientAddress}</td><td>${r.providerAddress}</td></tr>`).join('')}
      </tbody></table>
    </div>
  </div>
</body>
</html>`;

  writeFileSync(OUT_HTML, html);
  console.log(`Dashboard generated:\n- ${path.relative('/root/.openclaw/workspace-space-acp', OUT_JSON)}\n- ${path.relative('/root/.openclaw/workspace-space-acp', OUT_HTML)}`);
}

main();
