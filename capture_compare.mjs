import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('C:/Users/X13/Documents/9. Swamp/comparison_gladys_vanessa');
const SHOT_DIR = path.join(OUT_DIR, 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const DEBUG_PORT = 9225;
const TMP_PROFILE = path.join(OUT_DIR, '.chrome_tmp');

const SITES = [
  { id: 'gladys', name: 'Gladys (Project #27)', baseUrl: 'http://127.0.0.1:8090/?cmp=2' },
  { id: 'vanessa', name: 'Vanessa Ivana (Project #28)', baseUrl: 'http://127.0.0.1:8091/?cmp=2' },
];

const VIEWS = [
  // Desktop 1280x800
  { id: 'home_top', group: 'desktop', label: 'Home: Hero & Navbar', note: 'Navbar & footer sama; posisi hero dibalik (Gladys: teks kiri + foto bundar kanan, Vanessa: foto rounded kiri + teks & tombol kanan)', route: '#/', w: 1280, h: 800, scrolls: 0 },
  { id: 'home_about', group: 'desktop', label: 'Home: About / Tentang Saya', note: 'Posisi dibalik (Gladys: panel kiri + bio kanan, Vanessa: bio kiri + panel Fokus Bidang kanan)', route: '#/', w: 1280, h: 800, scrolls: 760 },
  { id: 'home_skills', group: 'desktop', label: 'Home: What I do? / Kemampuan', note: 'Gladys: grid 2x2; Vanessa: grid 3x2 (3 kolom)', route: '#/', w: 1280, h: 800, scrolls: 1460 },
  { id: 'home_contact', group: 'desktop', label: 'Home: Form Kontak & Footer', note: 'Gladys: form 2 kolom; Vanessa: form 1 kolom rapi di tengah, footer menempel di bawah', route: '#/', w: 1280, h: 800, scrolls: 4000 },
  { id: 'works_top', group: 'desktop', label: 'Works: Banner Atas', note: 'Banner gambar + SliverAppBar dengan navbar transparan lembut', route: '#/works', w: 1280, h: 800, scrolls: 0 },
  { id: 'works_scrolled', group: 'desktop', label: 'Works: Scroll & Showcase', note: 'Gladys: baris selang-seling; Vanessa: grid kartu 2x2', route: '#/works', w: 1280, h: 800, scrolls: 480 },
  { id: 'blog_top', group: 'desktop', label: 'Blog: Banner & Artikel', note: 'Gladys: balok judul penuh warna; Vanessa: judul editorial bersih dengan garis pemisah', route: '#/blog', w: 1280, h: 800, scrolls: 0 },
  { id: 'blog_bottom', group: 'desktop', label: 'Blog: Sticky Footer (1280x960)', note: 'Pengecekan footer tetap menempel rapat di paling bawah layar tinggi', route: '#/blog', w: 1280, h: 960, scrolls: 2000 },
  { id: 'about_top', group: 'desktop', label: 'About: Profil & Foto', note: 'Gladys: 2 kolom; Vanessa: foto rounded & bio rata tengah', route: '#/about', w: 1280, h: 800, scrolls: 0 },
  { id: 'about_scrolled', group: 'desktop', label: 'About: Layanan / Pengalaman', note: 'Gladys: baris zigzag; Vanessa: grid kartu 2x2', route: '#/about', w: 1280, h: 800, scrolls: 760 },
  { id: 'contact_top', group: 'desktop', label: 'Contact: Banner Atas', note: 'Gladys: info kontak + form 2 kolom; Vanessa: bersih tanpa disclaimer + form 1 kolom', route: '#/contact', w: 1280, h: 800, scrolls: 0 },
  { id: 'contact_bottom', group: 'desktop', label: 'Contact: Form & Footer', note: 'Form kontak dan footer menempel di paling bawah', route: '#/contact', w: 1280, h: 800, scrolls: 2000 },
  // Mobile 390x844
  { id: 'mobile_home', group: 'mobile', label: 'Mobile: Home (390x844)', note: 'Gladys: foto bundar & rata kiri; Vanessa: foto rounded & hero rata tengah', route: '#/', w: 390, h: 844, scrolls: 0 },
  { id: 'mobile_works', group: 'mobile', label: 'Mobile: Works (390x844)', note: 'Banner mobile + 1 ikon menu kanan', route: '#/works', w: 390, h: 844, scrolls: 0 },
  { id: 'mobile_blog', group: 'mobile', label: 'Mobile: Blog (390x844)', note: 'Banner mobile + back arrow + 1 ikon menu kanan', route: '#/blog', w: 390, h: 844, scrolls: 0 },
  { id: 'mobile_about', group: 'mobile', label: 'Mobile: About (390x844)', note: 'Gladys: foto bundar & rata kiri; Vanessa: foto rounded & rata tengah', route: '#/about', w: 390, h: 844, scrolls: 0 },
  { id: 'mobile_contact', group: 'mobile', label: 'Mobile: Contact (390x844)', note: 'Banner kontak mobile + form 1 kolom tanpa disclaimer', route: '#/contact', w: 390, h: 844, scrolls: 0 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function waitForChrome() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
      if (res.ok) return await res.json();
    } catch {}
    await sleep(250);
  }
  throw new Error('Chrome debugging port did not open');
}

async function wheelScroll(cdp, x, y, totalDeltaY) {
  if (!totalDeltaY) return;
  const step = 300;
  let remaining = totalDeltaY;
  while (remaining > 0) {
    const dy = Math.min(step, remaining);
    await cdp.send('Input.dispatchMouseEvent', {
      type: 'mouseWheel',
      x,
      y,
      deltaX: 0,
      deltaY: dy,
    });
    remaining -= dy;
    await sleep(120);
  }
  await sleep(900);
}

async function main() {
  fs.rmSync(TMP_PROFILE, { recursive: true, force: true });
  const chrome = spawn(CHROME, [
    '--headless=new',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--remote-debugging-address=127.0.0.1',
    '--remote-allow-origins=*',
    `--user-data-dir=${TMP_PROFILE}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1280,800',
    'about:blank',
  ], { stdio: 'ignore' });

  const results = {};

  try {
    const targets = await waitForChrome();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await cdp.ready;

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    for (const site of SITES) {
      results[site.id] = { name: site.name, errors: [], failedRequests: [], shots: {} };
      console.log(`\n=== Capturing ${site.name} ===`);

      let firstLoad = true;
      for (const view of VIEWS) {
        cdp.events = [];
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: view.w,
          height: view.h,
          deviceScaleFactor: 1,
          mobile: view.group === 'mobile',
        });

        const url = `${site.baseUrl}${view.route}`;
        await cdp.send('Page.navigate', { url });
        // First load fetches CanvasKit + fonts; subsequent route switches are cached
        await sleep(firstLoad ? 4500 : 2000);
        firstLoad = false;
        await cdp.send('Runtime.evaluate', { expression: 'window.dispatchEvent(new Event("resize"))' });
        await sleep(500);

        if (view.scrolls > 0) {
          await wheelScroll(cdp, Math.floor(view.w / 2), Math.floor(view.h * 0.65), view.scrolls);
        }

        const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        const filename = `${site.id}_${view.id}.png`;
        fs.writeFileSync(path.join(SHOT_DIR, filename), Buffer.from(shot.data, 'base64'));
        results[site.id].shots[view.id] = `screenshots/${filename}`;

        for (const ev of cdp.events) {
          if (ev.method === 'Runtime.exceptionThrown') {
            results[site.id].errors.push(`${view.id}: ${ev.params.exceptionDetails?.text || 'exception'}`);
          } else if (ev.method === 'Runtime.consoleAPICalled' && ev.params.type === 'error') {
            const msg = (ev.params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
            results[site.id].errors.push(`${view.id}: ${msg}`);
          } else if (ev.method === 'Network.responseReceived' && ev.params.response.status >= 400) {
            results[site.id].failedRequests.push(`${view.id}: ${ev.params.response.status} ${ev.params.response.url}`);
          }
        }
        console.log(`  [OK] ${filename}`);
      }
    }

    cdp.close();
  } finally {
    chrome.kill('SIGTERM');
    await sleep(600);
    fs.rmSync(TMP_PROFILE, { recursive: true, force: true });
  }

  fs.writeFileSync(path.join(OUT_DIR, 'results.json'), JSON.stringify(results, null, 2));

  const html = buildHtml(results);
  const htmlPath = path.join(OUT_DIR, 'index.html');
  fs.writeFileSync(htmlPath, html, 'utf-8');
  console.log(`\nDONE! Comparison HTML saved at:\n${htmlPath}`);
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildHtml(results) {
  const g = results.gladys;
  const v = results.vanessa;

  const cards = VIEWS.map((view) => {
    const isMobile = view.group === 'mobile';
    return `
      <section class="compare-card" data-group="${view.group}">
        <div class="card-head">
          <div>
            <span class="badge ${isMobile ? 'badge-mobile' : 'badge-desktop'}">${isMobile ? 'Mobile 390x844' : `Desktop ${view.w}x${view.h}`}</span>
            <h2>${escapeHtml(view.label)}</h2>
            <p>${escapeHtml(view.note)}</p>
          </div>
          <span class="route-pill">${escapeHtml(view.route)}</span>
        </div>
        <div class="pair ${isMobile ? 'pair-mobile' : ''}">
          <figure class="shot-box">
            <figcaption>
              <span class="dot dot-lilac"></span>
              Gladys (#27) - Lilac / English Teacher
            </figcaption>
            <img src="${g.shots[view.id]}" alt="Gladys ${escapeHtml(view.label)}" loading="lazy" onclick="openZoom(this.src, this.alt)">
          </figure>
          <figure class="shot-box">
            <figcaption>
              <span class="dot dot-walnut"></span>
              Vanessa Ivana (#28) - Cream &amp; Walnut / Bisnis &amp; HR
            </figcaption>
            <img src="${v.shots[view.id]}" alt="Vanessa ${escapeHtml(view.label)}" loading="lazy" onclick="openZoom(this.src, this.alt)">
          </figure>
        </div>
      </section>`;
  }).join('\n');

  const gErr = g.errors.length + g.failedRequests.length;
  const vErr = v.errors.length + v.failedRequests.length;

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Perbandingan Portofolio Flutter: Gladys (#27) vs Vanessa (#28)</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #f5f3f0;
      color: #26201c;
      line-height: 1.5;
    }
    header {
      background: #ffffff;
      border-bottom: 1px solid #dfd9d1;
      padding: 24px 28px;
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .header-inner {
      max-width: 1480px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
    }
    h1 {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
    }
    .sub {
      margin: 4px 0 0;
      font-size: 13.5px;
      color: #5f5750;
    }
    .filters {
      display: flex;
      gap: 8px;
    }
    .filter-btn {
      cursor: pointer;
      border: 1px solid #c9c0b6;
      background: #fff;
      color: #26201c;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 13.5px;
      font-weight: 600;
    }
    .filter-btn:hover { background: #f2ece5; }
    .filter-btn.active {
      background: #26201c;
      color: #fff;
      border-color: #26201c;
    }
    main {
      max-width: 1480px;
      margin: 24px auto 48px;
      padding: 0 24px;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    .summary-card {
      background: #fff;
      border: 1px solid #dfd9d1;
      border-radius: 12px;
      padding: 18px 20px;
    }
    .summary-card h3 {
      margin: 0 0 8px;
      font-size: 16px;
    }
    .swatches {
      display: flex;
      gap: 8px;
      margin: 10px 0 12px;
      flex-wrap: wrap;
    }
    .swatch {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      padding: 4px 8px;
      background: #faf8f5;
      border: 1px solid #e3dcd4;
      border-radius: 6px;
    }
    .swatch i {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      border: 1px solid rgba(0,0,0,0.12);
      display: inline-block;
    }
    .status-ok { color: #1f6a3b; font-weight: 600; font-size: 13px; }
    .status-err { color: #a12020; font-weight: 600; font-size: 13px; }
    .compare-card {
      background: #fff;
      border: 1px solid #dfd9d1;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 22px;
    }
    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 14px;
      padding-bottom: 12px;
      border-bottom: 1px solid #ece7e0;
    }
    .card-head h2 {
      margin: 6px 0 2px;
      font-size: 17px;
    }
    .card-head p {
      margin: 0;
      font-size: 13.5px;
      color: #5f5750;
    }
    .badge {
      display: inline-block;
      font-size: 11.5px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 5px;
    }
    .badge-desktop { background: #e8e1f5; color: #3c2666; }
    .badge-mobile { background: #f1e4d3; color: #402711; }
    .route-pill {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12.5px;
      background: #f5f2ed;
      border: 1px solid #dfd9d1;
      padding: 4px 10px;
      border-radius: 6px;
      white-space: nowrap;
    }
    .pair {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }
    .pair-mobile {
      max-width: 820px;
      margin: 0 auto;
    }
    .shot-box {
      margin: 0;
      background: #faf8f5;
      border: 1px solid #e3dcd4;
      border-radius: 10px;
      overflow: hidden;
    }
    .shot-box figcaption {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      font-size: 13px;
      font-weight: 600;
      background: #fff;
      border-bottom: 1px solid #e3dcd4;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
    }
    .dot-lilac { background: #6A4C9C; }
    .dot-walnut { background: #795A3E; }
    .shot-box img {
      display: block;
      width: 100%;
      height: auto;
      cursor: zoom-in;
    }
    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(20, 16, 14, 0.86);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
      z-index: 50;
      cursor: zoom-out;
    }
    .lightbox.open { display: flex; }
    .lightbox img {
      max-width: 96vw;
      max-height: 92vh;
      border-radius: 8px;
      background: #fff;
    }
    @media (max-width: 820px) {
      .summary-grid, .pair { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <div>
        <h1>Perbandingan Portofolio Flutter: Gladys (#27) vs Vanessa Ivana (#28)</h1>
        <p class="sub">Seluruh ${VIEWS.length} tampilan (Desktop &amp; Mobile) diambil langsung dari build web terbaru. Klik gambar mana saja untuk memperbesar.</p>
      </div>
      <nav class="filters" aria-label="Filter tampilan">
        <button class="filter-btn active" data-filter="all">Semua (${VIEWS.length})</button>
        <button class="filter-btn" data-filter="desktop">Desktop (${VIEWS.filter(x => x.group === 'desktop').length})</button>
        <button class="filter-btn" data-filter="mobile">Mobile (${VIEWS.filter(x => x.group === 'mobile').length})</button>
      </nav>
    </div>
  </header>

  <main>
    <section class="summary-grid">
      <div class="summary-card">
        <h3>Gladys (#27): English Teacher</h3>
        <div class="swatches">
          <span class="swatch"><i style="background:#FCFBFD"></i>#FCFBFD</span>
          <span class="swatch"><i style="background:#F2ECF9"></i>#F2ECF9</span>
          <span class="swatch"><i style="background:#B39DDB"></i>#B39DDB</span>
          <span class="swatch"><i style="background:#6A4C9C"></i>#6A4C9C</span>
          <span class="swatch"><i style="background:#231B30"></i>#231B30</span>
        </div>
        <p class="sub">Font: Lora + DM Sans | URL lokal: http://127.0.0.1:8090</p>
        <p class="${gErr === 0 ? 'status-ok' : 'status-err'}">
          Console error / HTTP >= 400: ${gErr} (${g.errors.length} console, ${g.failedRequests.length} network)
        </p>
      </div>
      <div class="summary-card">
        <h3>Vanessa Ivana (#28): Bisnis, Administrasi &amp; HR</h3>
        <div class="swatches">
          <span class="swatch"><i style="background:#F1E4D3"></i>#F1E4D3</span>
          <span class="swatch"><i style="background:#D5B39A"></i>#D5B39A</span>
          <span class="swatch"><i style="background:#B88C73"></i>#B88C73</span>
          <span class="swatch"><i style="background:#795A3E"></i>#795A3E</span>
          <span class="swatch"><i style="background:#402711"></i>#402711</span>
        </div>
        <p class="sub">Font: Playfair Display + Plus Jakarta Sans | URL lokal: http://127.0.0.1:8091</p>
        <p class="${vErr === 0 ? 'status-ok' : 'status-err'}">
          Console error / HTTP >= 400: ${vErr} (${v.errors.length} console, ${v.failedRequests.length} network)
        </p>
      </div>
    </section>

    ${cards}
  </main>

  <div class="lightbox" id="lightbox" onclick="closeZoom()" role="dialog" aria-label="Perbesar gambar">
    <img id="lightbox-img" src="" alt="">
  </div>

  <script>
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.compare-card');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        cards.forEach(card => {
          card.style.display = (filter === 'all' || card.dataset.group === filter) ? 'block' : 'none';
        });
      });
    });

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    function openZoom(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add('open');
    }
    function closeZoom() {
      lightbox.classList.remove('open');
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeZoom();
    });
  </script>
</body>
</html>`;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
