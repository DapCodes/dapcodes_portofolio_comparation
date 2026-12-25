import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('C:/Users/X13/Documents/9. Swamp/comparison_gladys_vanessa');
const results = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'results.json'), 'utf-8'));

const VIEWS = [
  { id: 'home_top', group: 'desktop', label: 'Home: Hero & Navbar', note: 'Navbar dan footer sama; posisi hero dibalik (Gladys: teks kiri + foto bundar kanan, Vanessa: foto rounded kiri + teks & tombol kanan)', route: '#/', w: 1280, h: 800 },
  { id: 'home_about', group: 'desktop', label: 'Home: About / Tentang Saya', note: 'Posisi dibalik (Gladys: panel kiri + bio kanan, Vanessa: bio kiri + panel Fokus Bidang kanan)', route: '#/', w: 1280, h: 800 },
  { id: 'home_skills', group: 'desktop', label: 'Home: What I do? / Kemampuan', note: 'Gladys: grid 2x2; Vanessa: grid 3x2 (3 kolom)', route: '#/', w: 1280, h: 800 },
  { id: 'home_contact', group: 'desktop', label: 'Home: Form Kontak & Footer', note: 'Gladys: form 2 kolom; Vanessa: form 1 kolom rapi di tengah, footer menempel di bawah', route: '#/', w: 1280, h: 800 },
  { id: 'works_top', group: 'desktop', label: 'Works: Banner Atas', note: 'Banner gambar + SliverAppBar dengan navbar transparan lembut', route: '#/works', w: 1280, h: 800 },
  { id: 'works_scrolled', group: 'desktop', label: 'Works: Scroll & Showcase', note: 'Gladys: baris selang-seling; Vanessa: grid kartu 2x2', route: '#/works', w: 1280, h: 800 },
  { id: 'blog_top', group: 'desktop', label: 'Blog: Banner & Artikel', note: 'Gladys: balok judul penuh warna; Vanessa: judul editorial bersih dengan garis pemisah', route: '#/blog', w: 1280, h: 800 },
  { id: 'blog_bottom', group: 'desktop', label: 'Blog: Sticky Footer (1280x960)', note: 'Pengecekan footer tetap menempel rapat di paling bawah layar tinggi', route: '#/blog', w: 1280, h: 960 },
  { id: 'about_top', group: 'desktop', label: 'About: Profil & Foto', note: 'Gladys: 2 kolom; Vanessa: foto rounded & bio rata tengah', route: '#/about', w: 1280, h: 800 },
  { id: 'about_scrolled', group: 'desktop', label: 'About: Layanan / Pengalaman', note: 'Gladys: baris zigzag; Vanessa: grid kartu 2x2', route: '#/about', w: 1280, h: 800 },
  { id: 'contact_top', group: 'desktop', label: 'Contact: Banner Atas', note: 'Gladys: info kontak + form 2 kolom; Vanessa: bersih tanpa disclaimer + form 1 kolom', route: '#/contact', w: 1280, h: 800 },
  { id: 'contact_bottom', group: 'desktop', label: 'Contact: Form & Footer', note: 'Form kontak dan footer menempel di paling bawah', route: '#/contact', w: 1280, h: 800 },
  { id: 'mobile_home', group: 'mobile', label: 'Mobile: Home (390x844)', note: 'Gladys: foto bundar & rata kiri; Vanessa: foto rounded & hero rata tengah', route: '#/', w: 390, h: 844 },
  { id: 'mobile_works', group: 'mobile', label: 'Mobile: Works (390x844)', note: 'Banner mobile + 1 ikon menu kanan', route: '#/works', w: 390, h: 844 },
  { id: 'mobile_blog', group: 'mobile', label: 'Mobile: Blog (390x844)', note: 'Banner mobile + back arrow + 1 ikon menu kanan', route: '#/blog', w: 390, h: 844 },
  { id: 'mobile_about', group: 'mobile', label: 'Mobile: About (390x844)', note: 'Gladys: foto bundar & rata kiri; Vanessa: foto rounded & rata tengah', route: '#/about', w: 390, h: 844 },
  { id: 'mobile_contact', group: 'mobile', label: 'Mobile: Contact (390x844)', note: 'Banner kontak mobile + form 1 kolom tanpa disclaimer', route: '#/contact', w: 390, h: 844 },
];

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatMB(filePath) {
  const bytes = fs.statSync(filePath).size;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const gZipName = 'Gladys_Portfolio_Flutter_Web.zip';
const vZipName = 'Vanessa_Portfolio_Flutter_Web.zip';
const gZipSize = formatMB(path.join(OUT_DIR, gZipName));
const vZipSize = formatMB(path.join(OUT_DIR, vZipName));

const g = results.gladys;
const v = results.vanessa;
const gErr = g.errors.length + g.failedRequests.length;
const vErr = v.errors.length + v.failedRequests.length;

const desktopCount = VIEWS.filter((x) => x.group === 'desktop').length;
const mobileCount = VIEWS.filter((x) => x.group === 'mobile').length;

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
            Gladys (#27): Lilac / English Teacher
          </figcaption>
          <img src="${g.shots[view.id]}" alt="Gladys ${escapeHtml(view.label)}" loading="lazy" onclick="openZoom(this.src, this.alt)">
        </figure>
        <figure class="shot-box">
          <figcaption>
            <span class="dot dot-walnut"></span>
            Vanessa Ivana (#28): Cream &amp; Walnut / Bisnis &amp; HR
          </figcaption>
          <img src="${v.shots[view.id]}" alt="Vanessa ${escapeHtml(view.label)}" loading="lazy" onclick="openZoom(this.src, this.alt)">
        </figure>
      </div>
    </section>`;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Handover &amp; Perbandingan Portofolio Flutter: Gladys (#27) &amp; Vanessa (#28)</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #f5f3f0;
      color: #26201c;
      line-height: 1.6;
    }
    a, button { cursor: pointer; }
    header {
      background: #ffffff;
      border-bottom: 1px solid #dfd9d1;
      padding: 20px 28px;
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
      color: #1f1915;
    }
    .sub {
      margin: 4px 0 0;
      font-size: 13.5px;
      color: #5c534b;
    }
    .main-tabs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .tab-btn {
      border: 1px solid #c9c0b6;
      background: #ffffff;
      color: #26201c;
      padding: 9px 18px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      min-height: 40px;
    }
    .tab-btn:hover { background: #f2ece5; }
    .tab-btn.active {
      background: #26201c;
      color: #ffffff;
      border-color: #26201c;
    }
    main {
      max-width: 1480px;
      margin: 24px auto 60px;
      padding: 0 24px;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      margin-bottom: 24px;
    }
    .summary-card {
      background: #ffffff;
      border: 1px solid #dfd9d1;
      border-radius: 12px;
      padding: 20px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }
    .summary-card h3 {
      margin: 0;
      font-size: 17px;
      color: #1f1915;
    }
    .swatches {
      display: flex;
      gap: 8px;
      margin: 10px 0 8px;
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
      border: 1px solid rgba(0,0,0,0.14);
      display: inline-block;
    }
    .status-ok { color: #1d6437; font-weight: 600; font-size: 13px; margin: 4px 0 0; }
    .status-err { color: #9c1f1f; font-weight: 600; font-size: 13px; margin: 4px 0 0; }
    .download-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding-top: 8px;
      border-top: 1px solid #ece7e0;
    }
    .dl-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 8px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
      min-height: 44px;
      transition: opacity 0.15s ease;
    }
    .dl-btn:hover { opacity: 0.9; }
    .dl-gladys {
      background: #6A4C9C;
      color: #ffffff;
    }
    .dl-vanessa {
      background: #795A3E;
      color: #ffffff;
    }
    .dl-meta {
      font-size: 12.5px;
      color: #5c534b;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .toolbar-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 18px;
    }
    .filters {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .filter-btn {
      border: 1px solid #c9c0b6;
      background: #ffffff;
      color: #26201c;
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 13.5px;
      font-weight: 600;
      min-height: 40px;
    }
    .filter-btn:hover { background: #f2ece5; }
    .filter-btn.active {
      background: #402711;
      color: #ffffff;
      border-color: #402711;
    }
    .compare-card {
      background: #ffffff;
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
      color: #5c534b;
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
      background: #ffffff;
      border-bottom: 1px solid #e3dcd4;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
      flex-shrink: 0;
    }
    .dot-lilac { background: #6A4C9C; }
    .dot-walnut { background: #795A3E; }
    .shot-box img {
      display: block;
      width: 100%;
      height: auto;
      cursor: zoom-in;
    }

    /* Setup Tutorial Section */
    .guide-wrap {
      max-width: 980px;
      margin: 0 auto;
    }
    .guide-intro {
      background: #ffffff;
      border: 1px solid #dfd9d1;
      border-radius: 12px;
      padding: 24px 28px;
      margin-bottom: 20px;
    }
    .guide-intro h2 {
      margin: 0 0 8px;
      font-size: 24px;
    }
    .guide-step {
      background: #ffffff;
      border: 1px solid #dfd9d1;
      border-radius: 12px;
      padding: 22px 26px;
      margin-bottom: 18px;
    }
    .step-head {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
    }
    .step-num {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: #26201c;
      color: #ffffff;
      font-weight: 700;
      font-size: 15px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .step-head h3 {
      margin: 0;
      font-size: 18px;
    }
    .guide-step p, .guide-step li {
      font-size: 14.5px;
      color: #362f2a;
    }
    .guide-step ul, .guide-step ol {
      margin: 8px 0 12px;
      padding-left: 22px;
    }
    .guide-step li { margin-bottom: 6px; }
    .os-tabs {
      display: flex;
      gap: 8px;
      margin: 12px 0;
    }
    .os-btn {
      border: 1px solid #c9c0b6;
      background: #faf8f5;
      color: #26201c;
      padding: 6px 14px;
      border-radius: 7px;
      font-size: 13.5px;
      font-weight: 600;
      min-height: 38px;
    }
    .os-btn.active {
      background: #6A4C9C;
      color: #ffffff;
      border-color: #6A4C9C;
    }
    .code-box {
      position: relative;
      background: #231e1b;
      color: #f6f2ed;
      border-radius: 10px;
      padding: 14px 16px;
      padding-right: 92px;
      margin: 10px 0 14px;
      overflow-x: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 13.5px;
      line-height: 1.55;
      white-space: pre;
    }
    .copy-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #3d3530;
      color: #ffffff;
      border: 1px solid #635852;
      border-radius: 6px;
      padding: 5px 10px;
      font-size: 12px;
      font-weight: 600;
      min-height: 32px;
    }
    .copy-btn:hover { background: #524741; }
    .note-box {
      background: #f8f4ee;
      border: 1px solid #dfd3c3;
      border-radius: 8px;
      padding: 12px 14px;
      font-size: 14px;
      color: #3d2c1c;
      margin: 10px 0;
    }
    table.folder-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 12px;
      font-size: 14px;
    }
    table.folder-table th, table.folder-table td {
      text-align: left;
      padding: 10px 12px;
      border-bottom: 1px solid #e6dfd7;
      vertical-align: top;
    }
    table.folder-table th {
      background: #faf8f5;
      font-weight: 700;
      color: #26201c;
    }
    code.inline {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      background: #f0ebe4;
      color: #3b2412;
      padding: 1px 6px;
      border-radius: 4px;
      font-size: 13px;
    }
    .trouble-item {
      border-top: 1px solid #ece7e0;
      padding: 12px 0;
    }
    .trouble-item:first-child { border-top: none; padding-top: 4px; }
    .trouble-item strong { display: block; margin-bottom: 4px; color: #1f1915; }

    .hidden { display: none !important; }
    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(20, 16, 14, 0.88);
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
      header { padding: 16px 18px; }
      main { padding: 0 16px; }
      .summary-grid, .pair { grid-template-columns: 1fr; }
      .guide-step { padding: 18px; }
    }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <div>
        <h1>Handover &amp; Perbandingan Portofolio Flutter</h1>
        <p class="sub">Gladys (#27) vs Vanessa Ivana (#28) | Unduh source code (.zip), cek perbandingan tampilan, dan ikuti panduan setup dari 0.</p>
      </div>
      <nav class="main-tabs" aria-label="Menu utama">
        <button class="tab-btn active" data-tab="compare">Perbandingan (${VIEWS.length})</button>
        <button class="tab-btn" data-tab="guide">Panduan Setup dari 0</button>
      </nav>
    </div>
  </header>

  <main>
    <section class="summary-grid" aria-label="Ringkasan dan unduh source code">
      <div class="summary-card">
        <div>
          <h3>Gladys (#27): English Teacher</h3>
          <div class="swatches">
            <span class="swatch"><i style="background:#FCFBFD"></i>#FCFBFD</span>
            <span class="swatch"><i style="background:#F2ECF9"></i>#F2ECF9</span>
            <span class="swatch"><i style="background:#B39DDB"></i>#B39DDB</span>
            <span class="swatch"><i style="background:#6A4C9C"></i>#6A4C9C</span>
            <span class="swatch"><i style="background:#231B30"></i>#231B30</span>
          </div>
          <p class="sub">Font: Lora + DM Sans | Folder asli: 27. FLUTTER WEB - PORTFOLIO GLADYS</p>
          <p class="${gErr === 0 ? 'status-ok' : 'status-err'}">
            Hasil cek otomatis: ${gErr} error (${g.errors.length} console, ${g.failedRequests.length} network)
          </p>
        </div>
        <div class="download-row">
          <a class="dl-btn dl-gladys" href="${gZipName}" download="${gZipName}">Download Source Code Gladys</a>
          <span class="dl-meta">${gZipName} (${gZipSize})</span>
        </div>
      </div>

      <div class="summary-card">
        <div>
          <h3>Vanessa Ivana (#28): Bisnis, Administrasi &amp; HR</h3>
          <div class="swatches">
            <span class="swatch"><i style="background:#F1E4D3"></i>#F1E4D3</span>
            <span class="swatch"><i style="background:#D5B39A"></i>#D5B39A</span>
            <span class="swatch"><i style="background:#B88C73"></i>#B88C73</span>
            <span class="swatch"><i style="background:#795A3E"></i>#795A3E</span>
            <span class="swatch"><i style="background:#402711"></i>#402711</span>
          </div>
          <p class="sub">Font: Playfair Display + Plus Jakarta Sans | Folder asli: 28. FLUTTER WEB - PORTFOLIO VANESSA</p>
          <p class="${vErr === 0 ? 'status-ok' : 'status-err'}">
            Hasil cek otomatis: ${vErr} error (${v.errors.length} console, ${v.failedRequests.length} network)
          </p>
        </div>
        <div class="download-row">
          <a class="dl-btn dl-vanessa" href="${vZipName}" download="${vZipName}">Download Source Code Vanessa</a>
          <span class="dl-meta">${vZipName} (${vZipSize})</span>
        </div>
      </div>
    </section>

    <!-- Panel Perbandingan Tampilan -->
    <div id="panel-compare">
      <div class="toolbar-row">
        <p class="sub" style="margin:0;">Klik gambar mana saja untuk memperbesar. Tekan tombol <code class="inline">Esc</code> untuk menutup.</p>
        <div class="filters" aria-label="Filter ukuran layar">
          <button class="filter-btn active" data-filter="all">Semua (${VIEWS.length})</button>
          <button class="filter-btn" data-filter="desktop">Desktop (${desktopCount})</button>
          <button class="filter-btn" data-filter="mobile">Mobile (${mobileCount})</button>
        </div>
      </div>
      ${cards}
    </div>

    <!-- Panel Panduan Setup dari 0 -->
    <div id="panel-guide" class="guide-wrap hidden">
      <div class="guide-intro">
        <h2>Panduan Setup Project Flutter Web dari 0 (Ramah Pemula)</h2>
        <p class="sub" style="font-size:14.5px; margin-top:6px;">
          Ikuti langkah 1 sampai 8 secara berurutan agar source code Gladys (<code class="inline">gladys_portfolio</code>)
          atau Vanessa (<code class="inline">vanessa_portfolio</code>) bisa langsung jalan di laptop Anda.
          Seluruh perintah memiliki tombol <strong>Salin</strong> di pojok kanan kotak.
        </p>
        <div class="note-box">
          <strong>Yang dibutuhkan sebelum mulai:</strong> Laptop/PC dengan koneksi internet, browser <strong>Google Chrome</strong>,
          dan ruang kosong disk sekitar <strong>5 GB</strong> (untuk Flutter SDK dan package). Anda <strong>tidak perlu</strong>
          menginstall Visual Studio C++ atau Android Emulator karena proyek ini dijalankan sebagai <strong>Flutter Web</strong>.
        </div>
      </div>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">1</span>
          <h3>Install Flutter SDK &amp; Tambahkan ke PATH</h3>
        </div>
        <p>Pilih sistem operasi laptop Anda:</p>
        <div class="os-tabs">
          <button class="os-btn active" data-os="windows">Windows</button>
          <button class="os-btn" data-os="macos">macOS</button>
        </div>

        <div class="os-panel" data-os-panel="windows">
          <ol>
            <li>Unduh <strong>Flutter SDK (stable) untuk Windows</strong> dari situs resmi: <a href="https://docs.flutter.dev/get-started/install/windows/web" target="_blank" rel="noopener noreferrer">docs.flutter.dev/get-started/install/windows/web</a>.</li>
            <li>Ekstrak file zip Flutter ke folder pendek tanpa spasi, misalnya: <code class="inline">C:\\src\\flutter</code> (hindari <code class="inline">C:\\Program Files\\</code>).</li>
            <li>Tekan tombol Windows, ketik <strong>Edit the system environment variables</strong>, lalu klik <strong>Environment Variables</strong>.</li>
            <li>Pada bagian <strong>User variables</strong>, pilih <strong>Path</strong> &gt; <strong>Edit</strong> &gt; <strong>New</strong>, lalu tambahkan path berikut:</li>
          </ol>
          <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>C:\\src\\flutter\\bin</div>
          <ol start="5">
            <li>Klik <strong>OK</strong> pada semua jendela, lalu <strong>tutup dan buka ulang</strong> PowerShell / CMD / VS Code.</li>
          </ol>
        </div>

        <div class="os-panel hidden" data-os-panel="macos">
          <ol>
            <li>Unduh <strong>Flutter SDK (stable) untuk macOS</strong> (pilih Apple Silicon atau Intel sesuai Mac Anda) dari: <a href="https://docs.flutter.dev/get-started/install/macos/web" target="_blank" rel="noopener noreferrer">docs.flutter.dev/get-started/install/macos/web</a>.</li>
            <li>Ekstrak ke folder misalnya <code class="inline">~/development/flutter</code>.</li>
            <li>Tambahkan Flutter ke PATH di terminal (zsh):</li>
          </ol>
          <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>echo 'export PATH="$HOME/development/flutter/bin:$PATH"' &gt;&gt; ~/.zshrc
source ~/.zshrc</div>
        </div>

        <p><strong>Cek apakah Flutter sudah berhasil terpasang:</strong></p>
        <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>flutter --version
flutter doctor</div>
        <div class="note-box">
          Pastikan baris <strong>Flutter</strong> dan <strong>Chrome</strong> bertanda centang hijau (<code class="inline">[✓]</code>).
          Jika muncul tanda silang pada <strong>Visual Studio</strong> atau <strong>Android toolchain</strong>, abaikan saja karena kita hanya menjalankan versi <strong>Web (Chrome)</strong>.
        </div>
      </article>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">2</span>
          <h3>Install Editor (VS Code) &amp; Google Chrome</h3>
        </div>
        <ol>
          <li>Pastikan <strong>Google Chrome</strong> sudah terpasang di laptop Anda.</li>
          <li>Install <strong>Visual Studio Code (VS Code)</strong> dari <a href="https://code.visualstudio.com/" target="_blank" rel="noopener noreferrer">code.visualstudio.com</a> (lebih ringan untuk pemula dibanding Android Studio).</li>
          <li>Buka VS Code, klik ikon <strong>Extensions</strong> (<code class="inline">Ctrl + Shift + X</code>), cari <strong>Flutter</strong> (publisher: <em>Dart Code</em>), lalu klik <strong>Install</strong>. Ekstensi <strong>Dart</strong> akan otomatis ikut terpasang.</li>
          <li>(Opsional) Jika kampus menggunakan <strong>Android Studio</strong>, buka Android Studio &gt; <strong>Plugins</strong> &gt; install plugin <strong>Flutter</strong> dan restart.</li>
        </ol>
      </article>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">3</span>
          <h3>Download &amp; Ekstrak File Source Code (.zip)</h3>
        </div>
        <ol>
          <li>Klik salah satu tombol download di atas:
            <ul>
              <li><strong>Gladys (#27):</strong> <a href="${gZipName}" download="${gZipName}">${gZipName}</a> (${gZipSize})</li>
              <li><strong>Vanessa (#28):</strong> <a href="${vZipName}" download="${vZipName}">${vZipName}</a> (${vZipSize})</li>
            </ul>
          </li>
          <li>Klik kanan file <code class="inline">.zip</code> yang sudah diunduh &gt; pilih <strong>Extract All...</strong> (jangan dibuka langsung dari dalam zip!).</li>
          <li>Simpan hasil ekstrak di folder yang mudah ditemukan, misalnya <code class="inline">C:\\flutter_projects\\</code>.</li>
          <li>Buka folder hasil ekstrak di VS Code: <strong>File &gt; Open Folder...</strong> &gt; pilih folder <code class="inline">gladys_portfolio</code> atau <code class="inline">vanessa_portfolio</code> (folder yang langsung berisi <code class="inline">pubspec.yaml</code> dan folder <code class="inline">lib</code>).</li>
        </ol>
        <div class="note-box">
          <strong>Penting:</strong> File zip ini sengaja tidak menyertakan folder cache <code class="inline">build/</code> dan <code class="inline">.dart_tool/</code> agar ukuran file kecil dan bersih. Keduanya akan otomatis dibuat ulang oleh Flutter pada Langkah 4.
        </div>
      </article>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">4</span>
          <h3>Install Dependencies &amp; Jalankan Website di Chrome</h3>
        </div>
        <p>Di dalam VS Code, buka terminal dengan <code class="inline">Ctrl + \`</code> (atau menu <strong>Terminal &gt; New Terminal</strong>), lalu pastikan terminal berada di dalam folder proyek (yang ada <code class="inline">pubspec.yaml</code>).</p>
        <p><strong>4a. Unduh package yang dipakai proyek</strong> (perlu internet saat pertama kali saja):</p>
        <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>flutter pub get</div>
        <p><strong>4b. Jalankan website di Google Chrome:</strong></p>
        <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>flutter run -d chrome</div>
        <p>Tunggu sekitar 15 sampai 45 detik hingga jendela Chrome terbuka otomatis menampilkan website portofolio.</p>
        <ul>
          <li>Tekan <strong><code class="inline">r</code></strong> di terminal untuk <strong>Hot Reload</strong> (lihat perubahan teks/warna secara instan).</li>
          <li>Tekan <strong><code class="inline">R</code></strong> (huruf besar) untuk <strong>Hot Restart</strong> (jika Anda mengubah rute atau file <code class="inline">assets</code>).</li>
          <li>Tekan <strong><code class="inline">q</code></strong> di terminal untuk <strong>berhenti</strong> menjalankan server lokal.</li>
        </ul>
      </article>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">5</span>
          <h3>Cek Error &amp; Build Versi Final (Siap Upload / Hosting)</h3>
        </div>
        <p>Sebelum mengumpulkan tugas atau mengupload ke internet, jalankan pengecekan dan build rilis:</p>
        <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>flutter analyze
flutter test
flutter build web --release</div>
        <p>Setelah selesai, hasil website siap pakai berada di folder <code class="inline">build/web/</code>.</p>
        <p><strong>Cara menayangkan online secara gratis (pilih salah satu):</strong></p>
        <ul>
          <li><strong>Netlify Drop:</strong> buka <a href="https://app.netlify.com/drop" target="_blank" rel="noopener noreferrer">app.netlify.com/drop</a> lalu drag-and-drop isi folder <code class="inline">build/web</code>.</li>
          <li><strong>Cloudflare Pages:</strong> buat project Direct Upload lalu upload folder <code class="inline">build/web</code>.</li>
          <li><strong>GitHub Pages / Vercel:</strong> push isi repo ke GitHub, atau upload output <code class="inline">build/web</code>.</li>
        </ul>
        <p><strong>Untuk mengetes hasil <code class="inline">build/web</code> secara lokal tanpa menjalankan <code class="inline">flutter run</code>:</strong></p>
        <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>python -m http.server 8080 --bind 127.0.0.1 --directory build/web</div>
        <p>Lalu buka <code class="inline">http://127.0.0.1:8080</code> di Chrome.</p>
      </article>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">6</span>
          <h3>Struktur Folder &amp; Cara Edit Konten / Warna / Foto</h3>
        </div>
        <p>Kedua proyek memakai struktur sederhana yang mudah dijelaskan saat presentasi:</p>
        <table class="folder-table">
          <thead>
            <tr>
              <th>File / Folder</th>
              <th>Fungsi</th>
              <th>Kalau Mau Diedit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code class="inline">lib/component.dart</code></td>
              <td>Pusat warna (<code class="inline">AppColors</code>), semua teks &amp; data (<code class="inline">GladysData</code> / <code class="inline">VanessaData</code>), kartu, form kontak, footer, dan <code class="inline">StickyFooterScrollView</code>.</td>
              <td><strong>Paling sering diedit.</strong> Ganti warna, nama, deskripsi, link, atau isi blog cukup di sini.</td>
            </tr>
            <tr>
              <td><code class="inline">lib/main.dart</code></td>
              <td>Titik awal aplikasi, font Google (<code class="inline">Lora</code> / <code class="inline">Playfair Display</code>), dan <code class="inline">ThemeData</code>.</td>
              <td>Ubah judul tab browser di <code class="inline">title</code> dan tema dasar.</td>
            </tr>
            <tr>
              <td><code class="inline">lib/routes.dart</code></td>
              <td>Daftar rute (<code class="inline">/</code>, <code class="inline">/works</code>, <code class="inline">/blog</code>, <code class="inline">/about</code>, <code class="inline">/contact</code>) dan pemisah Desktop/Mobile (<code class="inline">maxWidth &gt; 800</code>).</td>
              <td>Tambah halaman baru atau ubah batas lebar responsif.</td>
            </tr>
            <tr>
              <td><code class="inline">lib/NavBar.dart</code></td>
              <td>Navbar Desktop, tombol kembali Blog, tombol menu kanan, dan Drawer.</td>
              <td>Ubah nama label menu atau isi drawer profil.</td>
            </tr>
            <tr>
              <td><code class="inline">lib/webmain.dart</code> &amp; <code class="inline">lib/mobilemain.dart</code></td>
              <td>Halaman Home untuk layar Desktop dan Mobile.</td>
              <td>Ubah susunan bagian Hero, About, Skills, dan Contact.</td>
            </tr>
            <tr>
              <td><code class="inline">lib/Web/*</code> &amp; <code class="inline">lib/Mobile/*</code></td>
              <td>Halaman <code class="inline">works.dart</code>, <code class="inline">blog.dart</code>, <code class="inline">about.dart</code>, <code class="inline">contact.dart</code> dengan <code class="inline">NestedScrollView</code> + <code class="inline">SliverAppBar</code>.</td>
              <td>Ubah tinggi banner (<code class="inline">expandedHeight</code>) atau susunan kartu.</td>
            </tr>
            <tr>
              <td><code class="inline">assets/images/</code></td>
              <td>Foto profil dan 3 gambar banner (<code class="inline">works_banner.jpg</code>, <code class="inline">blog_banner.jpg</code>, <code class="inline">contact_banner.jpg</code>).</td>
              <td>Ganti file gambar dengan nama sama agar langsung tampil, atau daftarkan nama baru di <code class="inline">pubspec.yaml</code>.</td>
            </tr>
            <tr>
              <td><code class="inline">web/index.html</code></td>
              <td>Judul tab browser (<code class="inline">&lt;title&gt;</code>) dan deskripsi web.</td>
              <td>Ubah judul tab browser saat halaman dimuat.</td>
            </tr>
          </tbody>
        </table>
      </article>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">7</span>
          <h3>Solusi Masalah yang Sering Dialami Pemula (Troubleshooting)</h3>
        </div>
        <div class="trouble-item">
          <strong>1. Muncul error: 'flutter' is not recognized as an internal or external command</strong>
          Folder <code class="inline">C:\\src\\flutter\\bin</code> belum masuk ke Environment Variables <strong>Path</strong>, atau terminal belum ditutup lalu dibuka ulang setelah menambah Path. Ulangi Langkah 1 lalu restart VS Code.
        </div>
        <div class="trouble-item">
          <strong>2. Di flutter doctor muncul [X] Visual Studio - develop Windows apps</strong>
          Aman diabaikan. Visual Studio hanya dipakai kalau Anda membuat aplikasi Windows <code class="inline">.exe</code>. Untuk menjalankan <strong>Flutter Web</strong> cukup pastikan <strong>Flutter</strong> dan <strong>Chrome</strong> centang hijau (<code class="inline">[✓]</code>).
        </div>
        <div class="trouble-item">
          <strong>3. Muncul error package / font / dependency saat pertama run</strong>
          Jalankan perintah berikut di terminal (pastikan internet aktif), lalu coba run ulang:
          <div class="code-box"><button class="copy-btn" onclick="copyCode(this)">Salin</button>flutter clean
flutter pub get
flutter run -d chrome</div>
        </div>
        <div class="trouble-item">
          <strong>4. Gambar profil atau banner tidak muncul / error Unable to load asset</strong>
          Cek bahwa nama file di <code class="inline">assets/images/</code> sama persis (huruf besar/kecil berpengaruh), pastikan baris <code class="inline">- assets/images/</code> masih ada di <code class="inline">pubspec.yaml</code> dengan indentasi spasi yang benar, lalu hentikan dan jalankan ulang <code class="inline">flutter run -d chrome</code>.
        </div>
        <div class="trouble-item">
          <strong>5. Perubahan terbaru belum terlihat setelah rebuild</strong>
          Lakukan hard refresh di Chrome dengan menekan <code class="inline">Ctrl + Shift + R</code> agar cache browser terbarui.
        </div>
        <div class="trouble-item">
          <strong>6. Form kontak sudah dikirim tapi belum masuk ke email / database</strong>
          Memang saat ini form kontak melakukan validasi input dan menampilkan notifikasi konfirmasi lokal (<code class="inline">SnackBar</code>) karena belum disambungkan ke backend/Firebase. Jika nanti diminta dihubungkan ke Firebase/Email, cukup tambahkan logika pengiriman di dalam fungsi <code class="inline">_submitForm()</code> pada <code class="inline">lib/component.dart</code>.
        </div>
      </article>

      <article class="guide-step">
        <div class="step-head">
          <span class="step-num">8</span>
          <h3>Checklist Cepat Sebelum Presentasi / Kumpul Tugas</h3>
        </div>
        <ul>
          <li><code class="inline">flutter analyze</code> menampilkan <strong>No issues found!</strong></li>
          <li><code class="inline">flutter test</code> menampilkan <strong>All tests passed!</strong></li>
          <li>Semua 5 menu (<code class="inline">Home</code>, <code class="inline">Works</code>, <code class="inline">Blog</code>, <code class="inline">About</code>, <code class="inline">Contact</code>) sudah dicoba di layar lebar dan layar kecil (HP).</li>
          <li>Efek scroll banner <code class="inline">SliverAppBar</code> di halaman <code class="inline">Works</code>, <code class="inline">Blog</code>, dan <code class="inline">Contact</code> berjalan mulus tanpa double scroll.</li>
          <li>Footer menempel rapi di paling bawah meskipun artikel <code class="inline">Blog</code> ditutup.</li>
          <li>Siapkan link live (jika di-deploy) atau folder hasil ekstrak <code class="inline">.zip</code> beserta <code class="inline">build/web</code>.</li>
        </ul>
      </article>
    </div>
  </main>

  <div class="lightbox" id="lightbox" onclick="closeZoom()" role="dialog" aria-label="Perbesar gambar">
    <img id="lightbox-img" src="" alt="">
  </div>

  <script>
    // Tab utama: Perbandingan vs Panduan Setup
    const mainTabs = document.querySelectorAll('.tab-btn');
    const panelCompare = document.getElementById('panel-compare');
    const panelGuide = document.getElementById('panel-guide');
    mainTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        mainTabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.tab;
        panelCompare.classList.toggle('hidden', target !== 'compare');
        panelGuide.classList.toggle('hidden', target !== 'guide');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Filter Desktop / Mobile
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

    // Tab OS di Panduan Setup
    const osBtns = document.querySelectorAll('.os-btn');
    const osPanels = document.querySelectorAll('.os-panel');
    osBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        osBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const os = btn.dataset.os;
        osPanels.forEach(p => {
          p.classList.toggle('hidden', p.dataset.osPanel !== os);
        });
      });
    });

    // Tombol salin perintah
    function copyCode(btn) {
      const box = btn.parentElement;
      const text = box.textContent.replace(btn.textContent, '').trim();
      const markDone = () => {
        const original = btn.textContent;
        btn.textContent = 'Tersalin!';
        setTimeout(() => { btn.textContent = original; }, 1400);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(markDone).catch(() => fallbackCopy(text, markDone));
      } else {
        fallbackCopy(text, markDone);
      }
    }
    function fallbackCopy(text, done) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
      done();
    }

    // Lightbox zoom gambar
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

fs.writeFileSync(path.join(OUT_DIR, 'index.html'), html, 'utf-8');
console.log('Generated index.html successfully!', fs.statSync(path.join(OUT_DIR, 'index.html')).size, 'bytes');
