import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const OUT_DIR = path.resolve('client/public/media')
const VIDEO_PATH = path.join(OUT_DIR, 'fixit-ops-showcase.webm')
const POSTER_PATH = path.join(OUT_DIR, 'fixit-ops-poster.png')
const VTT_PATH = path.join(OUT_DIR, 'fixit-ops-subtitles.vtt')

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

const VTT_CONTENT = `WEBVTT

00:00.000 --> 00:05.000
Introducing FIXIT OPS — Smart Repair Management. Simplified.

00:05.000 --> 00:11.000
Less paperwork. More control across every repair bench.

00:11.000 --> 00:18.000
Every customer and every device, properly recorded from intake.

00:18.000 --> 00:25.000
Smarter inspections with AI-assisted insights, verified by your technician.

00:25.000 --> 00:32.000
Keep every repair moving from diagnosis to quality check.

00:32.000 --> 00:39.000
Understand your business at a glance with live inventory and profit analytics.

00:39.000 --> 00:46.000
Transparent service and better customer experiences with QR repair reports.

00:46.000 --> 00:54.000
Your Repair Business. One Intelligent Workspace. FIXIT OPS.
`

const HTML_RENDERER = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { margin: 0; background: #081426; overflow: hidden; }
  canvas { display: block; width: 1920px; height: 1080px; }
</style>
</head>
<body>
<canvas id="c" width="1920" height="1080"></canvas>
<script>
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const W = 1920, H = 1080;
const DURATION = 54; // seconds

const flakes = Array.from({ length: 42 }, (_, i) => ({
  x: (i * 197) % W,
  y: (i * 89) % H,
  r: 2 + (i % 4) * 1.2,
  speed: 28 + (i % 5) * 14,
  drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 6),
}));

function easeOutCubic(x) {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawBg(t) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#081426');
  g.addColorStop(0.55, '#0b1d2e');
  g.addColorStop(1, '#103B30');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Warm gold glow
  const glow = ctx.createRadialGradient(W * 0.5, H * 0.35, 40, W * 0.5, H * 0.35, 760);
  glow.addColorStop(0, 'rgba(216,182,107,0.14)');
  glow.addColorStop(0.5, 'rgba(71,120,255,0.10)');
  glow.addColorStop(1, 'rgba(8,20,38,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Snowflakes
  ctx.fillStyle = 'rgba(247,250,255,0.32)';
  for (const f of flakes) {
    const y = (f.y + t * f.speed) % (H + 20) - 10;
    const x = (f.x + Math.sin(t + f.y) * f.drift + W) % W;
    ctx.beginPath();
    ctx.arc(x, y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCaption(sceneLabel, title, subtitle, progress) {
  const a = easeOutCubic(Math.min(1, progress * 3));
  ctx.save();
  ctx.globalAlpha = a;
  ctx.fillStyle = '#D8B66B';
  ctx.font = '700 22px Inter, Segoe UI, sans-serif';
  ctx.fillText(sceneLabel, 120, 108);

  ctx.fillStyle = '#F7FAFF';
  ctx.font = '800 54px Inter, Segoe UI, sans-serif';
  ctx.fillText(title, 120, 174);

  if (subtitle) {
    ctx.fillStyle = '#B9D8F5';
    ctx.font = '500 28px Inter, Segoe UI, sans-serif';
    ctx.fillText(subtitle, 120, 222);
  }
  ctx.restore();
}

function drawCard(x, y, w, h, title, accent = '#4778FF') {
  ctx.save();
  ctx.fillStyle = 'rgba(18, 30, 48, 0.92)';
  ctx.strokeStyle = 'rgba(185, 216, 245, 0.18)';
  ctx.lineWidth = 2;
  roundRect(x, y, w, h, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  roundRect(x + 28, y + 28, 12, 32, 6);
  ctx.fill();

  ctx.fillStyle = '#F7FAFF';
  ctx.font = '700 28px Inter, Segoe UI, sans-serif';
  ctx.fillText(title, x + 56, y + 54);
  ctx.restore();
}

function drawFrame(t) {
  drawBg(t);

  // Scene 1: 0-5s Intro
  if (t < 5) {
    const p = easeOutCubic(t / 1.8);
    ctx.save();
    ctx.globalAlpha = p;
    // Logo badge
    const lx = W / 2 - 64, ly = 280 - (1 - p) * 20;
    const lg = ctx.createLinearGradient(lx, ly, lx + 128, ly + 128);
    lg.addColorStop(0, '#4778FF');
    lg.addColorStop(1, '#26C6DA');
    ctx.fillStyle = lg;
    roundRect(lx, ly, 128, 128, 32);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 54px Inter, Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('F', W / 2, ly + 82);

    ctx.fillStyle = '#D8B66B';
    ctx.font = '700 24px Inter, Segoe UI, sans-serif';
    ctx.fillText('SEASON\\'S GREETINGS · FIXIT OPS', W / 2, 470);

    ctx.fillStyle = '#F7FAFF';
    ctx.font = '800 84px Inter, Segoe UI, sans-serif';
    ctx.fillText('Introducing FIXIT OPS', W / 2, 575);

    ctx.fillStyle = '#B9D8F5';
    ctx.font = '500 38px Inter, Segoe UI, sans-serif';
    ctx.fillText('Smart Repair Management. Simplified.', W / 2, 645);
    ctx.restore();
  }
  // Scene 2: 5-11s The Problem
  else if (t < 11) {
    const lt = t - 5;
    const p = easeOutCubic(lt / 2.5);
    drawCaption('SCENE 02 · THE CHALLENGE', 'Less paperwork. More control.', 'Replace scattered repair slips with one structured digital workspace.', lt);
    const items = ['Paper Customer Slips', 'Unclear Job Status', 'Lost Spare Part Costs', 'Manual Profit Guesswork'];
    items.forEach((txt, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const sx = 240 + col * 740 + (1 - p) * (i % 2 === 0 ? -90 : 90);
      const sy = 330 + row * 260 + (1 - p) * (row === 0 ? -40 : 40);
      drawCard(sx, sy, 680, 210, txt, i % 2 === 0 ? '#B8323C' : '#D8B66B');
      ctx.fillStyle = '#A5B2C5';
      ctx.font = '500 24px Inter, Segoe UI, sans-serif';
      ctx.fillText('Organized automatically inside FIXIT OPS →', sx + 56, sy + 125);
    });
  }
  // Scene 3: 11-18s Customer Intake
  else if (t < 18) {
    const lt = t - 11;
    const p = easeOutCubic(lt / 2);
    drawCaption('SCENE 03 · CUSTOMER INTAKE', 'Every customer. Every device. Properly recorded.', 'Guided 3-step counter wizard synced straight to your records.', lt);
    drawCard(140, 290, 1640, 640, 'New Repair Intake · FIX-2026-0042', '#4778FF');
    const fields = [
      ['Customer Name', 'Sharma'.slice(0, Math.ceil(6 * p))],
      ['Phone Number', '8456242532'.slice(0, Math.ceil(10 * p))],
      ['Device Model', 'Oppo F31 5G'.slice(0, Math.ceil(11 * p))],
      ['Reported Issue', 'Display cracked after drop — touch unresponsive'.slice(0, Math.ceil(44 * p))],
    ];
    fields.forEach(([label, val], idx) => {
      const fy = 385 + idx * 120;
      ctx.fillStyle = '#A5B2C5';
      ctx.font = '600 22px Inter, Segoe UI, sans-serif';
      ctx.fillText(label, 210, fy);
      ctx.fillStyle = '#0D1524';
      roundRect(210, fy + 16, 1500, 64, 14);
      ctx.fill();
      ctx.fillStyle = '#F7FAFF';
      ctx.font = '600 28px Inter, Segoe UI, sans-serif';
      ctx.fillText(val, 236, fy + 58);
    });
  }
  // Scene 4: 18-25s AI Diagnostics
  else if (t < 25) {
    const lt = t - 18;
    const p = easeOutCubic(lt / 2);
    drawCaption('SCENE 04 · AI-ASSISTED DIAGNOSTICS', 'Smarter inspections with AI-assisted insights.', 'Suggestions are verified by a technician before affecting quotes or parts.', lt);
    drawCard(140, 290, 760, 640, 'Uploaded Device Photo', '#26C6DA');
    ctx.fillStyle = '#0D1524';
    roundRect(200, 385, 640, 480, 20);
    ctx.fill();
    ctx.fillStyle = '#B9D8F5';
    ctx.font = '700 32px Inter, Segoe UI, sans-serif';
    ctx.fillText('Smartphone · Front Glass', 250, 610);
    ctx.fillStyle = '#26C6DA';
    ctx.font = '500 24px Inter, Segoe UI, sans-serif';
    ctx.fillText('Scan confidence: ' + Math.round(92 * p) + '%', 250, 660);

    drawCard(960, 290, 820, 640, 'Suggested Fault & Verification', '#D8B66B');
    ctx.fillStyle = '#F7FAFF';
    ctx.font = '700 30px Inter, Segoe UI, sans-serif';
    ctx.fillText('OLED Display Assembly Damage', 1020, 430);
    ctx.fillStyle = '#A5B2C5';
    ctx.font = '500 24px Inter, Segoe UI, sans-serif';
    ctx.fillText('AI Label: Suggestion (not guaranteed)', 1020, 485);
    ctx.fillStyle = p > 0.7 ? '#10B981' : '#D8B66B';
    roundRect(1020, 560, 520, 74, 16);
    ctx.fill();
    ctx.fillStyle = '#081426';
    ctx.font = '800 26px Inter, Segoe UI, sans-serif';
    ctx.fillText(p > 0.7 ? '✓ Technician Verified on Bench' : 'Awaiting Technician Verification…', 1055, 606);
  }
  // Scene 5: 25-32s Technician Workflow
  else if (t < 32) {
    const lt = t - 25;
    const activeIdx = Math.min(4, Math.floor(lt / 1.3));
    drawCaption('SCENE 05 · TECHNICIAN WORKFLOW', 'Keep every repair moving.', 'Real-time status transitions from assignment to quality check.', lt);
    const stages = ['Assigned to Tech', 'Inspection Confirmed', 'Parts Deducted', 'Repair In Progress', 'Quality Check Passed'];
    stages.forEach((st, i) => {
      const y = 300 + i * 125;
      const active = i <= activeIdx;
      drawCard(180, y, 1560, 100, st, active ? '#10B981' : '#4778FF');
      ctx.fillStyle = active ? '#10B981' : '#A5B2C5';
      ctx.font = '700 24px Inter, Segoe UI, sans-serif';
      ctx.fillText(active ? 'COMPLETED' : 'QUEUED', 1520, y + 60);
    });
  }
  // Scene 6: 32-39s Inventory & Analytics
  else if (t < 39) {
    const lt = t - 32;
    const p = easeOutCubic(lt / 2.2);
    drawCaption('SCENE 06 · INVENTORY & ANALYTICS', 'Understand your business at a glance.', 'Demonstration figures · Revenue − Parts Cost − Expenses − Incentives.', lt);
    const metrics = [
      ['Monthly Revenue (Demo)', '₹' + Math.round(184500 * p).toLocaleString('en-IN'), '#4778FF'],
      ['Repairs Completed (Demo)', String(Math.round(68 * p)), '#26C6DA'],
      ['Parts Stock Alert', '2 Low-Stock SKUs', '#B8323C'],
      ['Net Profit (Demo)', '₹' + Math.round(74200 * p).toLocaleString('en-IN'), '#10B981'],
    ];
    metrics.forEach(([lbl, val, col], i) => {
      const x = 140 + (i % 2) * 840;
      const y = 310 + Math.floor(i / 2) * 310;
      drawCard(x, y, 780, 260, lbl, col);
      ctx.fillStyle = '#F7FAFF';
      ctx.font = '800 64px Inter, Segoe UI, sans-serif';
      ctx.fillText(val, x + 56, y + 180);
    });
  }
  // Scene 7: 39-46s Customer QR Report
  else if (t < 46) {
    const lt = t - 39;
    drawCaption('SCENE 07 · CUSTOMER QR REPORT', 'Transparent service. Better customer experiences.', 'Private tokenized report — internal purchase costs and profit excluded.', lt);
    drawCard(140, 290, 620, 620, 'Scan QR Service Report', '#26C6DA');
    ctx.fillStyle = '#FFFFFF';
    roundRect(260, 410, 380, 380, 24);
    ctx.fill();
    ctx.fillStyle = '#081426';
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if ((r + c) % 2 === 0 || (r < 2 && c < 2) || (r > 4 && c < 2) || (r < 2 && c > 4)) {
          ctx.fillRect(305 + c * 42, 455 + r * 42, 32, 32);
        }
      }
    }
    drawCard(820, 290, 960, 620, 'Customer View · FIX-2026-0042', '#10B981');
    const lines = [
      'Device: Oppo F31 5G · Delivered',
      'Diagnosis: Display Assembly Replaced',
      'Parts Used: OLED Display Module (1)',
      'Total Paid: ₹4,200 · Balance: ₹0',
      'Internal Costs & Margins: Hidden from Customer',
    ];
    lines.forEach((line, idx) => {
      ctx.fillStyle = idx === 4 ? '#D8B66B' : '#F7FAFF';
      ctx.font = '600 28px Inter, Segoe UI, sans-serif';
      ctx.fillText(line, 880, 425 + idx * 84);
    });
  }
  // Scene 8: 46-54s Final Brand Reveal
  else {
    const lt = t - 46;
    const p = easeOutCubic(lt / 2);
    ctx.save();
    ctx.globalAlpha = p;
    // Minimal geometric Christmas tree accent in background
    ctx.fillStyle = 'rgba(16, 59, 48, 0.75)';
    ctx.beginPath();
    ctx.moveTo(W / 2, 160);
    ctx.lineTo(W / 2 - 220, 560);
    ctx.lineTo(W / 2 + 220, 560);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#D8B66B';
    ctx.font = '700 26px Inter, Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FIXIT OPS · HOLIDAY EDITION', W / 2, 420);

    ctx.fillStyle = '#F7FAFF';
    ctx.font = '800 72px Inter, Segoe UI, sans-serif';
    ctx.fillText('Your Repair Business.', W / 2, 520);
    ctx.fillText('One Intelligent Workspace.', W / 2, 608);

    ctx.fillStyle = '#4778FF';
    roundRect(W / 2 - 200, 670, 400, 82, 20);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 30px Inter, Segoe UI, sans-serif';
    ctx.fillText('Discover FIXIT OPS', W / 2, 722);
    ctx.restore();
  }
}

window.renderPoster = () => {
  drawFrame(2.2);
};

window.recordShowcase = () => new Promise((resolve, reject) => {
  const stream = canvas.captureStream(30);
  const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';
  const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4500000 });
  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  recorder.onstop = async () => {
    const blob = new Blob(chunks, { type: mime });
    const buf = await blob.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = '';
    const step = 0x8000;
    for (let i = 0; i < bytes.length; i += step) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
    }
    resolve(btoa(bin));
  };
  recorder.onerror = (e) => reject(e.error || new Error('Recorder error'));

  const start = performance.now();
  recorder.start(250);
  function tick() {
    const elapsed = (performance.now() - start) / 1000;
    if (elapsed >= DURATION) {
      drawFrame(DURATION - 0.05);
      setTimeout(() => recorder.stop(), 150);
      return;
    }
    drawFrame(elapsed);
    requestAnimationFrame(tick);
  }
  tick();
});
</script>
</body>
</html>`

async function main() {
  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(VTT_PATH, VTT_CONTENT, 'utf8')

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })

  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 })
    await page.setContent(HTML_RENDERER)

    // Capture crisp 1920x1080 poster thumbnail
    await page.evaluate(() => (window as any).renderPoster())
    await page.screenshot({ path: POSTER_PATH, type: 'png' })
    console.log(`[video] poster saved: ${POSTER_PATH}`)

    // Record 54s 1920x1080 30FPS WebM
    console.log('[video] recording 54s 1920x1080 30FPS product showcase...')
    const base64 = (await page.evaluate(() => (window as any).recordShowcase())) as string
    writeFileSync(VIDEO_PATH, Buffer.from(base64, 'base64'))
    console.log(`[video] video saved: ${VIDEO_PATH}`)
  } finally {
    await browser.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
