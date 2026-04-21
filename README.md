# SakayoriChart

**Self-hosted chart playlist API and web interface for SakayoriMusic**

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A lightweight chart playlist server that provides curated playlists to [SakayoriMusic](https://music.sakayori.dev) and a web frontend for browsing charts. Playlists link directly into the SakayoriMusic app via deep links.

## Features

- JSON API serving chart playlists to the SakayoriMusic app
- Web frontend matching SakayoriWeb design (dark theme, editorial layout)
- Deep links to open playlists directly in SakayoriMusic
- Easy playlist management via `playlists.json`
- Zero database required

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/playlists` | Get chart playlists (JSON) |
| `GET` | `/` | Web interface |
| `GET` | `/health` | Health check |

## Setup

```bash
npm install
node server.js
```

Server runs on port **8989** by default.

## Managing Playlists

Edit `playlists.json` to add, remove, or reorder chart playlists:

```json
[
  {
    "id": "VLPL4fGSI1pDJn6puJdseH2Rt9sMvt9E2M4i",
    "title": "Top 100 Global",
    "description": "The most played tracks globally this week.",
    "thumbnail": "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg"
  }
]
```

Changes take effect immediately on next API request (no restart needed).

## Production

Route via Cloudflare Tunnel to `chart.sakayori.dev`:

```yaml
- hostname: chart.sakayori.dev
  service: http://127.0.0.1:8989
```

## License

MIT License — Sakayori Studio
