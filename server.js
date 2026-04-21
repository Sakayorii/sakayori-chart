const express = require("express")
const cors = require("cors")
const path = require("path")
const fs = require("fs")

const app = express()
const PORT = 8989

app.use(cors())
app.use(express.json())
app.use("/public", express.static(path.join(__dirname, "public")))

const PLAYLISTS_FILE = path.join(__dirname, "playlists.json")

function loadPlaylists() {
  try {
    return JSON.parse(fs.readFileSync(PLAYLISTS_FILE, "utf8"))
  } catch {
    return []
  }
}

app.get("/api/playlists", (_, res) => {
  res.json(loadPlaylists())
})

app.get("/health", (_, res) => res.json({ status: "ok", service: "sakayori-chart" }))

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SakayoriMusic Chart</title>
  <link rel="icon" type="image/svg+xml" href="/public/logo.svg">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:#0a0a0a;color:#f5f5f5;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
    a{color:inherit;text-decoration:none}
    ::selection{background:#06b6b6;color:#0a0a0a}
    .container{max-width:1152px;margin:0 auto;padding:0 24px}
    .mono{font-family:'JetBrains Mono',monospace}
    .serif{font-family:'Instrument Serif',Georgia,serif}

    .nav{border-bottom:1px solid rgba(255,255,255,0.08);padding:16px 0;position:sticky;top:0;z-index:50;background:#0a0a0a}
    .nav-inner{display:flex;align-items:center;justify-content:space-between}
    .logo-wrap{display:flex;align-items:center;gap:10px}
    .logo-wrap img{width:28px;height:28px;border-radius:6px}
    .logo{font-size:15px;font-weight:600;letter-spacing:-0.02em}
    .logo span{color:#06b6b6}
    .nav-links{display:flex;gap:16px;align-items:center}
    .nav-link{font-size:13px;color:#737373;transition:color 0.15s}
    .nav-link:hover{color:#f5f5f5}

    .hero{border-bottom:1px solid rgba(255,255,255,0.08);padding:80px 0 64px}
    .label{font-family:'JetBrains Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:#06b6b6;margin-bottom:16px}
    h1{font-size:clamp(2.5rem,5vw,4rem);font-weight:600;letter-spacing:-0.03em;line-height:0.95;margin-bottom:20px}
    h1 em{font-style:italic;font-weight:400;font-family:'Instrument Serif',Georgia,serif;color:#06b6b6}
    .subtitle{font-size:18px;color:#c4c4c4;max-width:520px;line-height:1.6}
    .stats{display:flex;gap:32px;margin-top:28px}
    .stat-val{font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:600;color:#f5f5f5}
    .stat-lbl{font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.2em;color:#525252;margin-top:4px}

    .tabs{border-bottom:1px solid rgba(255,255,255,0.08);position:sticky;top:57px;z-index:40;background:#0a0a0a;padding:0}
    .tabs-inner{display:flex;gap:0;overflow-x:auto;scrollbar-width:none}
    .tabs-inner::-webkit-scrollbar{display:none}
    .tab{padding:14px 20px;font-size:13px;font-weight:500;color:#525252;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;transition:color 0.15s,border-color 0.15s}
    .tab:hover{color:#c4c4c4}
    .tab.active{color:#f5f5f5;border-bottom-color:#06b6b6}

    .section{padding:48px 0}
    .section-title{font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.2em;color:#06b6b6;margin-bottom:20px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.08)}
    .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));border-top:1px solid rgba(255,255,255,0.08);border-left:1px solid rgba(255,255,255,0.08)}
    .card{border-right:1px solid rgba(255,255,255,0.08);border-bottom:1px solid rgba(255,255,255,0.08);padding:20px;display:flex;gap:16px;align-items:center;transition:background 0.15s}
    .card:hover{background:#111}
    .card img{width:72px;height:72px;object-fit:cover;flex-shrink:0}
    .card-info{min-width:0;flex:1}
    .card-rank{font-family:'JetBrains Mono',monospace;font-size:10px;color:#525252;margin-bottom:4px}
    .card-title{font-size:15px;font-weight:600;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .card-desc{font-size:12px;color:#737373;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .card-btn{margin-top:8px;display:inline-flex;align-items:center;gap:6px;font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.18em;color:#525252;transition:color 0.15s}
    .card:hover .card-btn{color:#06b6b6}

    .footer{border-top:1px solid rgba(255,255,255,0.08);padding:48px 0;margin-top:48px}
    .footer-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
    .footer-text{font-family:'JetBrains Mono',monospace;font-size:11px;color:#525252}

    @media(max-width:640px){
      .stats{gap:20px}
      .stat-val{font-size:18px}
      .grid{grid-template-columns:1fr}
      .hero{padding:48px 0 40px}
    }
  </style>
</head>
<body>
  <nav class="nav">
    <div class="container nav-inner">
      <a href="https://music.sakayori.dev" class="logo-wrap">
        <img src="/public/logo.svg" alt="SakayoriMusic">
        <span class="logo">Sakayori<span>Music</span> Chart</span>
      </a>
      <div class="nav-links">
        <a href="https://music.sakayori.dev" class="nav-link">Home</a>
        <a href="https://music.sakayori.dev/download" class="nav-link">Download</a>
        <a href="https://music.sakayori.dev/docs" class="nav-link">Docs</a>
      </div>
    </div>
  </nav>

  <section class="hero">
    <div class="container">
      <p class="label">/ Chart</p>
      <h1>What The World<br>Is <em>Listening</em> To.</h1>
      <p class="subtitle">Curated chart playlists from YouTube Music, updated regularly. Open any playlist directly in SakayoriMusic.</p>
      <div class="stats">
        <div><div class="stat-val" id="total-count">—</div><div class="stat-lbl">Playlists</div></div>
        <div><div class="stat-val" id="country-count">—</div><div class="stat-lbl">Countries</div></div>
        <div><div class="stat-val" id="genre-count">—</div><div class="stat-lbl">Genres</div></div>
      </div>
    </div>
  </section>

  <div class="tabs">
    <div class="container tabs-inner" id="tabs"></div>
  </div>

  <div class="container" id="content"></div>

  <footer class="footer">
    <div class="container footer-inner">
      <p class="footer-text">&copy; 2026 Sakayori Studio &middot; MIT License</p>
      <p class="footer-text">Crafted In Vietnam &middot; Free Forever</p>
    </div>
  </footer>

  <script>
    const CATEGORIES = {top:"Top Charts",mood:"Moods & Moments",genre:"Genres"};
    let allData = [];
    let activeTab = "all";

    fetch("/api/playlists").then(r=>r.json()).then(data=>{
      allData = data;
      document.getElementById("total-count").textContent = String(data.length).padStart(2,"0");
      document.getElementById("country-count").textContent = String(data.filter(p=>p.category==="top").length).padStart(2,"0");
      document.getElementById("genre-count").textContent = String(data.filter(p=>p.category==="genre").length).padStart(2,"0");
      renderTabs();
      renderContent();
    });

    function renderTabs(){
      const cats = ["all",...new Set(allData.map(p=>p.category).filter(Boolean))];
      document.getElementById("tabs").innerHTML = cats.map(c =>
        '<div class="tab'+(activeTab===c?' active':'')+'" data-cat="'+c+'">'+(c==="all"?"All":CATEGORIES[c]||c)+'</div>'
      ).join("");
      document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{
        activeTab=t.dataset.cat;
        renderTabs();
        renderContent();
      });
    }

    function renderContent(){
      const filtered = activeTab==="all"?allData:allData.filter(p=>p.category===activeTab);
      const grouped = {};
      filtered.forEach(p=>{const c=p.category||"other";(grouped[c]=grouped[c]||[]).push(p)});
      let html = "";
      for(const[cat,items] of Object.entries(grouped)){
        html += '<section class="section"><div class="section-title">'+(CATEGORIES[cat]||cat)+' &middot; '+items.length+' Playlists</div><div class="grid">';
        items.forEach((p,i)=>{
          const pid = p.id.replace(/^VL/,"");
          html += '<a class="card" href="https://music.sakayori.dev/playlist/'+pid+'">'
            +'<img src="'+p.thumbnail+'" alt="'+p.title+'">'
            +'<div class="card-info">'
            +'<div class="card-rank">#'+String(i+1).padStart(2,"0")+'</div>'
            +'<div class="card-title">'+p.title+'</div>'
            +'<div class="card-desc">'+p.description+'</div>'
            +'<div class="card-btn">Open On SakayoriMusic &rarr;</div>'
            +'</div></a>';
        });
        html += '</div></section>';
      }
      document.getElementById("content").innerHTML = html;
    }
  </script>
</body>
</html>`;

app.get("/", (_, res) => {
  res.type("html").send(HTML)
})

app.listen(PORT, () => console.log("SakayoriChart running on :" + PORT))
