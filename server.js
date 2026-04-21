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
  <meta name="description" content="SakayoriMusic Chart — curated YouTube Music playlists. Top charts, moods, genres. Open directly in SakayoriMusic.">
  <meta name="theme-color" content="#0a0a0a">
  <title>Chart — SakayoriMusic</title>
  <link rel="icon" type="image/svg+xml" href="/public/logo.svg">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    :root{
      --accent:#00BCD4;
      --accent-hover:#26C6DA;
      --accent-soft:rgba(0,188,212,0.15);
      --bg:#0a0a0a;
      --bg-elevated:#111;
      --border:rgba(255,255,255,0.08);
      --border-strong:rgba(255,255,255,0.14);
      --text:#f5f5f5;
      --text-soft:#c4c4c4;
      --text-muted:#737373;
      --text-faint:#525252;
    }
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:var(--bg);color:var(--text);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
    a{color:inherit;text-decoration:none}
    ::selection{background:var(--accent);color:var(--bg)}
    .container{max-width:1152px;margin:0 auto;padding:0 24px}
    .mono{font-family:'JetBrains Mono',monospace}
    .serif{font-family:'Instrument Serif',Georgia,serif}

    .stats-bar{background:#050505;border-bottom:1px solid var(--border);padding:10px 0;font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.18em}
    .stats-bar-inner{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;color:var(--text-faint)}
    .stats-bar-left{display:flex;align-items:center;gap:16px}
    .status-dot{width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 3px rgba(0,188,212,0.2);animation:pulse 2s ease infinite}
    @keyframes pulse{0%,100%{box-shadow:0 0 0 3px rgba(0,188,212,0.2)}50%{box-shadow:0 0 0 6px rgba(0,188,212,0.05)}}
    .stats-bar .ok{color:var(--accent)}
    .stats-bar-sep{color:rgba(255,255,255,0.15)}

    .nav{border-bottom:1px solid var(--border);padding:16px 0;position:sticky;top:0;z-index:50;background:rgba(10,10,10,0.85);backdrop-filter:blur(12px)}
    .nav-inner{display:flex;align-items:center;justify-content:space-between}
    .logo-wrap{display:flex;align-items:center;gap:10px}
    .logo-wrap img{width:28px;height:28px;border-radius:6px}
    .logo{font-size:15px;font-weight:600;letter-spacing:-0.02em}
    .logo span{color:var(--accent)}
    .logo-pill{display:inline-block;margin-left:8px;padding:2px 8px;font-family:'JetBrains Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:0.18em;background:var(--accent-soft);color:var(--accent);border:1px solid var(--accent)}
    .nav-links{display:flex;gap:16px;align-items:center}
    .nav-link{font-size:13px;color:var(--text-muted);transition:color 0.15s}
    .nav-link:hover{color:var(--text)}
    .nav-cta{background:var(--accent);color:var(--bg);padding:7px 14px;font-size:12px;font-weight:600;transition:background 0.15s}
    .nav-cta:hover{background:var(--accent-hover)}

    .hero{border-bottom:1px solid var(--border);padding:80px 0 64px;position:relative;overflow:hidden}
    .hero::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 20%,rgba(0,188,212,0.08),transparent 60%);pointer-events:none}
    .hero-inner{position:relative;z-index:1}
    .label{font-family:'JetBrains Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:var(--accent);margin-bottom:16px}
    h1{font-size:clamp(2.5rem,5vw,4rem);font-weight:600;letter-spacing:-0.03em;line-height:0.95;margin-bottom:20px}
    h1 em{font-style:italic;font-weight:400;font-family:'Instrument Serif',Georgia,serif;color:var(--accent)}
    .subtitle{font-size:18px;color:var(--text-soft);max-width:540px;line-height:1.6}
    .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:0;margin-top:40px;border-top:1px solid var(--border);border-left:1px solid var(--border)}
    .stat{padding:20px;border-right:1px solid var(--border);border-bottom:1px solid var(--border)}
    .stat-val{font-family:'JetBrains Mono',monospace;font-size:28px;font-weight:600;color:var(--text);line-height:1}
    .stat-lbl{font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.2em;color:var(--text-faint);margin-top:8px}

    .tabs{border-bottom:1px solid var(--border);position:sticky;top:57px;z-index:40;background:rgba(10,10,10,0.85);backdrop-filter:blur(12px);padding:0}
    .tabs-inner{display:flex;gap:0;overflow-x:auto;scrollbar-width:none}
    .tabs-inner::-webkit-scrollbar{display:none}
    .tab{padding:14px 20px;font-size:13px;font-weight:500;color:var(--text-faint);cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;transition:color 0.15s,border-color 0.15s;display:flex;align-items:center;gap:8px}
    .tab:hover{color:var(--text-soft)}
    .tab.active{color:var(--text);border-bottom-color:var(--accent)}
    .tab-count{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text-faint);padding:1px 6px;background:rgba(255,255,255,0.04);border:1px solid var(--border)}
    .tab.active .tab-count{color:var(--accent);border-color:var(--accent);background:var(--accent-soft)}

    .section{padding:48px 0}
    .section-title{font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.2em;color:var(--accent);margin-bottom:20px;padding-bottom:12px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
    .section-title span{color:var(--text-faint)}
    .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));border-top:1px solid var(--border);border-left:1px solid var(--border)}
    .card-wrap{position:relative}
    .card-wrap:hover .card-share{opacity:1}
    .card-share{position:absolute;top:12px;right:12px;width:28px;height:28px;background:rgba(10,10,10,0.8);border:1px solid var(--border);color:var(--text-muted);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;transition:all 0.15s;border-radius:4px;z-index:2}
    .card-share:hover{color:var(--accent);border-color:var(--accent);background:var(--accent-soft)}
    .card-share-copied{opacity:1!important;color:var(--accent);border-color:var(--accent);background:var(--accent-soft)}
    .card{border-right:1px solid var(--border);border-bottom:1px solid var(--border);padding:20px;display:flex;gap:16px;align-items:center;transition:background 0.15s,border-color 0.15s;position:relative}
    .card{animation:fadeIn 0.3s ease}
    .card:hover{background:var(--bg-elevated)}
    .card::after{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--accent);transform:scaleY(0);transform-origin:center;transition:transform 0.2s}
    .card:hover::after{transform:scaleY(1)}
    @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
    .search-wrap{padding:16px 0;position:relative}
    .search{width:100%;background:var(--bg-elevated);border:1px solid var(--border);padding:12px 48px 12px 42px;color:var(--text);font-size:14px;outline:none;font-family:inherit;transition:border-color 0.15s}
    .search-hint{position:absolute;right:14px;top:50%;transform:translateY(-50%);font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text-faint);border:1px solid var(--border);padding:2px 6px;pointer-events:none}
    .search::placeholder{color:var(--text-faint)}
    .search:focus{border-color:var(--accent)}
    .search-icon{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--text-faint);pointer-events:none}
    .card img{width:72px;height:72px;object-fit:cover;flex-shrink:0;background:var(--bg-elevated)}
    .card-info{min-width:0;flex:1}
    .card-rank{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text-faint);margin-bottom:4px;letter-spacing:0.12em}
    .card-title{font-size:15px;font-weight:600;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 0.15s}
    .card:hover .card-title{color:var(--accent)}
    .card-desc{font-size:12px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .card-btn{margin-top:8px;display:inline-flex;align-items:center;gap:6px;font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.18em;color:var(--text-faint);transition:color 0.15s}
    .card:hover .card-btn{color:var(--accent)}

    .empty{padding:80px 24px;text-align:center;border:1px dashed var(--border)}
    .empty-title{font-size:15px;font-weight:600;margin-bottom:6px}
    .empty-desc{font-size:13px;color:var(--text-muted)}

    .ecosystem{border-top:1px solid var(--border);padding:48px 0 32px;margin-top:32px}
    .eco-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0;border-top:1px solid var(--border);border-left:1px solid var(--border)}
    .eco-card{display:block;padding:20px;border-right:1px solid var(--border);border-bottom:1px solid var(--border);transition:background 0.15s;position:relative}
    .eco-card:hover{background:var(--bg-elevated)}
    .eco-card-current{background:rgba(0,188,212,0.03)}
    .eco-card-current::before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--accent)}
    .eco-card-static{cursor:default}
    .eco-card-static:hover{background:transparent}
    .eco-label{font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:0.2em;color:var(--accent);margin-bottom:6px;display:flex;align-items:center;gap:6px}
    .eco-ping{display:inline-block;width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,0.2);transition:background 0.3s}
    .eco-ping-ok{background:#4ade80;box-shadow:0 0 0 3px rgba(74,222,128,0.15);animation:eco-pulse 2s ease infinite}
    .eco-ping-down{background:#ef4444;box-shadow:0 0 0 3px rgba(239,68,68,0.15)}
    @keyframes eco-pulse{0%,100%{box-shadow:0 0 0 3px rgba(74,222,128,0.15)}50%{box-shadow:0 0 0 6px rgba(74,222,128,0.05)}}
    .eco-title{font-size:16px;font-weight:600;margin-bottom:6px;font-family:'JetBrains Mono',monospace}
    .eco-card:hover .eco-title{color:var(--accent)}
    .eco-desc{font-size:12px;color:var(--text-muted);line-height:1.5;margin-bottom:12px}
    .eco-stat{display:flex;align-items:baseline;gap:8px;padding-top:10px;border-top:1px solid var(--border)}
    .eco-stat-val{font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:600;color:var(--accent)}
    .eco-stat-lbl{font-family:'JetBrains Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:0.2em;color:var(--text-faint)}
    .footer{border-top:1px solid var(--border);padding:48px 0;margin-top:0}
    .footer-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
    .footer-text{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text-faint)}
    .footer-text a{color:var(--text-muted);transition:color 0.15s}
    .footer-text a:hover{color:var(--accent)}

    @media(max-width:640px){
      .stat-val{font-size:22px}
      .grid{grid-template-columns:1fr}
      .hero{padding:48px 0 40px}
      .nav-links .nav-link:not(:last-child){display:none}
      .stats-bar-inner{justify-content:center;text-align:center}
    }
  </style>
</head>
<body>
  <div class="stats-bar">
    <div class="container stats-bar-inner">
      <div class="stats-bar-left">
        <span><span class="status-dot"></span> <span class="ok">Live</span></span>
        <span class="stats-bar-sep">·</span>
        <span>Updated <span id="last-updated">—</span></span>
      </div>
      <div>
        <span>Open Source</span>
        <span class="stats-bar-sep">·</span>
        <span>Free Forever</span>
        <span class="stats-bar-sep">·</span>
        <span>No Tracking</span>
      </div>
    </div>
  </div>

  <nav class="nav">
    <div class="container nav-inner">
      <a href="https://music.sakayori.dev" class="logo-wrap">
        <img src="/public/logo.svg" alt="SakayoriMusic">
        <span class="logo">Sakayori<span>Music</span></span>
        <span class="logo-pill">Chart</span>
      </a>
      <div class="nav-links">
        <a href="https://music.sakayori.dev" class="nav-link">Home</a>
        <a href="https://music.sakayori.dev/docs" class="nav-link">Docs</a>
        <a href="https://music.sakayori.dev/download" class="nav-cta">Download</a>
      </div>
    </div>
  </nav>

  <section class="hero">
    <div class="container hero-inner">
      <p class="label">/ Chart</p>
      <h1>What The World<br>Is <em>Listening</em> To.</h1>
      <p class="subtitle">Curated chart playlists from YouTube Music, updated regularly. Open any playlist directly in SakayoriMusic.</p>
      <div class="stats">
        <div class="stat"><div class="stat-val" id="total-count">—</div><div class="stat-lbl">Playlists</div></div>
        <div class="stat"><div class="stat-val" id="top-count">—</div><div class="stat-lbl">Top Charts</div></div>
        <div class="stat"><div class="stat-val" id="mood-count">—</div><div class="stat-lbl">Moods</div></div>
        <div class="stat"><div class="stat-val" id="genre-count">—</div><div class="stat-lbl">Genres</div></div>
      </div>
    </div>
  </section>

  <div class="tabs">
    <div class="container tabs-inner" id="tabs"></div>
  </div>

  <div class="container">
    <div class="search-wrap">
      <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input class="search" id="search" type="text" placeholder="Search playlists, moods, genres...">
      <span class="search-hint">Press /</span>
    </div>
    <div id="content"></div>
  </div>

  <section class="ecosystem">
    <div class="container">
      <div class="section-title"><span>Sakayori Ecosystem</span><span>3 Services</span></div>
      <div class="eco-grid">
        <a class="eco-card" href="https://music.sakayori.dev">
          <div class="eco-label"><span id="ping-web" class="eco-ping"></span> App</div>
          <div class="eco-title">music.sakayori.dev</div>
          <div class="eco-desc">Desktop + Mobile music client. Free forever, no ads, open source.</div>
          <div class="eco-stat"><span class="eco-stat-val" id="eco-ver">—</span><span class="eco-stat-lbl">Version</span></div>
        </a>
        <a class="eco-card" href="https://lyrics.sakayori.dev" target="_blank" rel="noopener">
          <div class="eco-label"><span id="ping-lyrics" class="eco-ping"></span> Lyrics API</div>
          <div class="eco-title">lyrics.sakayori.dev</div>
          <div class="eco-desc" id="eco-lyrics-desc">Community-sourced word-by-word lyrics. Anonymous lookup.</div>
          <div class="eco-stat"><span class="eco-stat-val" id="eco-lyrics">—</span><span class="eco-stat-lbl">Lyrics Stored</span></div>
        </a>
        <div class="eco-card eco-card-current">
          <div class="eco-label">Chart</div>
          <div class="eco-title">chart.sakayori.dev</div>
          <div class="eco-desc">Curated YouTube Music playlists. You are here.</div>
          <div class="eco-stat"><span class="eco-stat-val" id="eco-count">—</span><span class="eco-stat-lbl">Playlists</span></div>
        </div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container footer-inner">
      <p class="footer-text">&copy; 2026 <a href="https://music.sakayori.dev">Sakayori Studio</a> &middot; MIT License</p>
      <p class="footer-text">Crafted In Vietnam &middot; <a href="https://github.com/Sakayorii/sakayori-music">GitHub</a> &middot; <a href="https://ko-fi.com/sakayori">Support</a></p>
    </div>
  </footer>

  <script>
    const CATEGORIES = {top:"Top Charts",mood:"Moods & Moments",genre:"Genres"};
    let allData = [];
    let activeTab = "all";

    const now = new Date();
    document.getElementById("last-updated").textContent = now.toLocaleDateString("en-US",{month:"short",day:"numeric"});

    document.addEventListener("keydown",e=>{
      if(e.target.tagName==="INPUT"){
        if(e.key==="Escape"){e.target.value="";renderContent("")}
        return;
      }
      if(e.key==="/"){e.preventDefault();document.getElementById("search").focus()}
      if(e.key==="1"){activeTab="all";renderTabs();renderContent("")}
      if(e.key==="2"){activeTab="top";renderTabs();renderContent("")}
      if(e.key==="3"){activeTab="mood";renderTabs();renderContent("")}
      if(e.key==="4"){activeTab="genre";renderTabs();renderContent("")}
    });

    fetch("/api/playlists").then(r=>r.json()).then(data=>{
      allData = data;
      document.getElementById("total-count").textContent = String(data.length).padStart(2,"0");
      document.getElementById("top-count").textContent = String(data.filter(p=>p.category==="top").length).padStart(2,"0");
      document.getElementById("mood-count").textContent = String(data.filter(p=>p.category==="mood").length).padStart(2,"0");
      document.getElementById("genre-count").textContent = String(data.filter(p=>p.category==="genre").length).padStart(2,"0");
      document.getElementById("eco-count").textContent = String(data.length);
      renderTabs();
      renderContent();
      document.getElementById("search").addEventListener("input",e=>{renderContent(e.target.value)});
    });

    fetch("https://api.github.com/repos/Sakayorii/sakayori-music/releases/latest")
      .then(r=>r.json())
      .then(r=>{document.getElementById("eco-ver").textContent=r.tag_name||"—"})
      .catch(()=>{document.getElementById("eco-ver").textContent="—"});

    fetch("https://lyrics.sakayori.dev/stats")
      .then(r=>r.json())
      .then(d=>{
        const total=d.totalLyrics||0;
        const synced=d.syncedCount||0;
        const richSync=d.richSyncCount||0;
        const el=document.getElementById("eco-lyrics");
        el.textContent=String(total);
        const desc=document.getElementById("eco-lyrics-desc");
        if(desc&&total>0){
          desc.textContent=synced+" synced · "+richSync+" word-level";
        }
      })
      .catch(()=>{document.getElementById("eco-lyrics").textContent="—"});

    const SERVICES=[
      {id:"ping-lyrics",url:"https://lyrics.sakayori.dev/health"},
      {id:"ping-web",url:"https://music.sakayori.dev"},
    ];
    SERVICES.forEach(svc=>{
      fetch(svc.url,{mode:"no-cors",cache:"no-store"})
        .then(()=>{const el=document.getElementById(svc.id);if(el){el.className="eco-ping eco-ping-ok";el.title="Operational"}})
        .catch(()=>{const el=document.getElementById(svc.id);if(el){el.className="eco-ping eco-ping-down";el.title="Unreachable"}});
    });

    function renderTabs(){
      const cats = ["all",...new Set(allData.map(p=>p.category).filter(Boolean))];
      document.getElementById("tabs").innerHTML = cats.map(c =>{
        const count = c==="all"?allData.length:allData.filter(p=>p.category===c).length;
        const label = c==="all"?"All":CATEGORIES[c]||c;
        return '<div class="tab'+(activeTab===c?' active':'')+'" data-cat="'+c+'">'+label+'<span class="tab-count">'+count+'</span></div>';
      }).join("");
      document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{
        activeTab=t.dataset.cat;
        renderTabs();
        renderContent(document.getElementById("search").value||"");
      });
    }

    window.copyPlaylistLink=function(event,url){
      event.preventDefault();
      event.stopPropagation();
      navigator.clipboard.writeText(url).then(()=>{
        const btn=event.currentTarget;
        btn.classList.add("card-share-copied");
        btn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
        setTimeout(()=>{
          btn.classList.remove("card-share-copied");
          btn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
        },1500);
      });
    };

    function renderContent(query=""){
      let filtered = activeTab==="all"?allData:allData.filter(p=>p.category===activeTab);
      if(query)filtered=filtered.filter(p=>p.title.toLowerCase().includes(query.toLowerCase())||p.description.toLowerCase().includes(query.toLowerCase()));
      if(filtered.length===0){
        document.getElementById("content").innerHTML = '<div class="empty"><div class="empty-title">No Playlists Found</div><div class="empty-desc">Try a different search term or switch tabs.</div></div>';
        return;
      }
      const grouped = {};
      filtered.forEach(p=>{const c=p.category||"other";(grouped[c]=grouped[c]||[]).push(p)});
      let html = "";
      for(const[cat,items] of Object.entries(grouped)){
        html += '<section class="section"><div class="section-title"><span>'+(CATEGORIES[cat]||cat)+'</span><span>'+items.length+' Playlists</span></div><div class="grid">';
        items.forEach((p,i)=>{
          const pid = p.id.replace(/^VL/,"");
          const shareUrl="https://music.sakayori.dev/playlist/"+pid;
          html += '<div class="card-wrap">'
            +'<a class="card" href="'+shareUrl+'">'
            +'<img src="'+p.thumbnail+'" alt="'+p.title+'" loading="lazy">'
            +'<div class="card-info">'
            +'<div class="card-rank">#'+String(i+1).padStart(2,"0")+'</div>'
            +'<div class="card-title">'+p.title+'</div>'
            +'<div class="card-desc">'+p.description+'</div>'
            +'<div class="card-btn">Open On SakayoriMusic &rarr;</div>'
            +'</div></a>'
            +'<button class="card-share" title="Copy link" onclick="copyPlaylistLink(event,\''+shareUrl+'\')">'
            +'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
            +'</button>'
            +'</div>';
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
