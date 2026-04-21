const express = require("express")
const cors = require("cors")
const path = require("path")
const fs = require("fs")

const app = express()
const PORT = 8989

app.use(cors())
app.use(express.json())

const PLAYLISTS_FILE = path.join(__dirname, "playlists.json")

function loadPlaylists() {
  try {
    return JSON.parse(fs.readFileSync(PLAYLISTS_FILE, "utf8"))
  } catch {
    return getDefaultPlaylists()
  }
}

function getDefaultPlaylists() {
  return [
    {
      id: "VLPL4fGSI1pDJn6puJdseH2Rt9sMvt9E2M4i",
      title: "Top 100 Global",
      description: "The most played tracks globally this week.",
      thumbnail: "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    },
    {
      id: "VLRDCLAK5uy_kmPRjHDrRBhidO2P0e7DKPT0mXkSPbVQ",
      title: "Vietnam Top Songs",
      description: "Trending songs in Vietnam right now.",
      thumbnail: "https://i.ytimg.com/vi/qI3TZ7dKi5c/hqdefault.jpg",
    },
    {
      id: "VLRDCLAK5uy_kOpPMwAMox4eQIUGYP0e-xihhMHmYJ-n4",
      title: "Japan Top Songs",
      description: "Trending songs in Japan right now.",
      thumbnail: "https://i.ytimg.com/vi/8iGknPiMaWI/hqdefault.jpg",
    },
    {
      id: "VLRDCLAK5uy_lMQXJA0aaEXGz7-a_4kf55xLqBzfmOio",
      title: "K-Pop Hot 50",
      description: "The hottest K-Pop tracks right now.",
      thumbnail: "https://i.ytimg.com/vi/CuklIb9d3fI/hqdefault.jpg",
    },
    {
      id: "VLRDCLAK5uy_nmT91n9cOTW6NKKZ_lP_nvC_XJyGSbBuA",
      title: "US Top Songs",
      description: "What's trending in the United States.",
      thumbnail: "https://i.ytimg.com/vi/kTJczUoc26U/hqdefault.jpg",
    },
    {
      id: "VLRDCLAK5uy_n9c_7uGJFNVvntMiypkDR3SjpUCrOUH4I",
      title: "Chill Vibes",
      description: "Relax with the best chill music.",
      thumbnail: "https://i.ytimg.com/vi/5qap5aO4i9A/hqdefault.jpg",
    },
  ]
}

app.get("/api/playlists", (_, res) => {
  res.json(loadPlaylists())
})

app.get("/health", (_, res) => res.json({ status: "ok", service: "sakayori-chart" }))

const HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SakayoriMusic Chart</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0a0a; color: #f5f5f5; font-family: Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
    a { color: inherit; text-decoration: none; }
    .container { max-width: 1152px; margin: 0 auto; padding: 0 24px; }
    .nav { border-bottom: 1px solid rgba(255,255,255,0.08); padding: 16px 0; }
    .nav-inner { display: flex; align-items: center; justify-content: space-between; }
    .logo { font-size: 15px; font-weight: 600; letter-spacing: -0.02em; }
    .logo span { color: #06b6b6; }
    .nav-link { font-size: 13px; color: #737373; transition: color 0.15s; }
    .nav-link:hover { color: #f5f5f5; }
    .hero { border-bottom: 1px solid rgba(255,255,255,0.08); padding: 80px 0 64px; }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; color: #06b6b6; margin-bottom: 16px; }
    h1 { font-size: clamp(2.5rem, 5vw, 3.5rem); font-weight: 600; letter-spacing: -0.03em; line-height: 1; margin-bottom: 16px; }
    h1 em { font-style: italic; font-weight: 400; font-family: Georgia, serif; color: #06b6b6; }
    .subtitle { font-size: 18px; color: #c4c4c4; max-width: 520px; line-height: 1.6; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); border-top: 1px solid rgba(255,255,255,0.08); border-left: 1px solid rgba(255,255,255,0.08); }
    .card { border-right: 1px solid rgba(255,255,255,0.08); border-bottom: 1px solid rgba(255,255,255,0.08); padding: 24px; display: flex; gap: 16px; align-items: center; transition: background 0.15s; }
    .card:hover { background: #111; }
    .card img { width: 80px; height: 80px; object-fit: cover; flex-shrink: 0; }
    .card-info { min-width: 0; }
    .card-title { font-size: 16px; font-weight: 600; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .card-desc { font-size: 13px; color: #737373; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .card-btn { margin-top: 8px; display: inline-flex; align-items: center; gap: 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.18em; color: #737373; transition: color 0.15s; }
    .card-btn:hover { color: #06b6b6; }
    .footer { border-top: 1px solid rgba(255,255,255,0.08); padding: 48px 0; margin-top: 80px; }
    .footer-inner { display: flex; justify-content: space-between; align-items: center; }
    .footer-text { font-size: 11px; color: #525252; }
    .section { padding: 80px 0; }
  </style>
</head>
<body>
  <nav class="nav">
    <div class="container nav-inner">
      <a href="https://music.sakayori.dev" class="logo">Sakayori<span>Music</span></a>
      <div style="display:flex;gap:16px;align-items:center;">
        <a href="https://music.sakayori.dev" class="nav-link">Home</a>
        <a href="https://music.sakayori.dev/download" class="nav-link">Download</a>
        <a href="https://music.sakayori.dev/docs" class="nav-link">Docs</a>
      </div>
    </div>
  </nav>
  <section class="hero">
    <div class="container">
      <p class="mono label">/ Chart</p>
      <h1>What The World<br>Is <em>Listening</em> To.</h1>
      <p class="subtitle">Curated chart playlists updated regularly. Open any playlist directly in SakayoriMusic.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="grid" id="playlists"></div>
    </div>
  </section>
  <footer class="footer">
    <div class="container footer-inner">
      <p class="footer-text mono">&copy; 2026 Sakayori Studio &middot; MIT License</p>
      <p class="footer-text mono">Crafted In Vietnam &middot; Free Forever</p>
    </div>
  </footer>
  <script>
    fetch("/api/playlists")
      .then(r => r.json())
      .then(data => {
        const grid = document.getElementById("playlists");
        grid.innerHTML = data.map(p => {
          const playlistId = p.id.replace(/^VL/, "");
          return '<a class="card" href="https://music.sakayori.dev/playlist/' + playlistId + '">' +
            '<img src="' + p.thumbnail + '" alt="' + p.title + '">' +
            '<div class="card-info">' +
            '<div class="card-title">' + p.title + '</div>' +
            '<div class="card-desc">' + p.description + '</div>' +
            '<div class="card-btn">Open On SakayoriMusic <span class="mono">&rarr;</span></div>' +
            '</div></a>';
        }).join("");
      });
  </script>
</body>
</html>`

app.get("/", (_, res) => {
  res.type("html").send(HTML_TEMPLATE)
})

app.listen(PORT, () => console.log(`SakayoriChart running on :${PORT}`))
