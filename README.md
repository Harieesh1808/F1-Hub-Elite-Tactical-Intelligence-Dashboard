# F1 Hub

F1 Hub — Elite Tactical Intelligence Dashboard built with Electron.

## Features

- **Dashboard** — Central overview of race weekend data and key metrics
- **Circuit Explorer** — Interactive circuit layouts and track details
- **Drivers & Teams** — Driver profiles and constructor standings/information
- **Stats & Strategy** — Race statistics and tactical strategy views
- **Calendar** — Season race schedule
- **Fan Zone** — Community and fan-focused features

## Tech Stack

- **Desktop Runtime:** Electron (`^33.0.0`)
- **Packaging:** electron-builder (`^26.8.1`)
- **Frontend:** HTML, CSS, JavaScript

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (with npm)

### Installation

```bash
git clone https://github.com/<your-username>/f1-hub.git
cd f1-hub
npm install
```

### Running the App

```bash
# Start the Electron app
npm start

# Start in development mode
npm run dev
```

### Building for Windows

```bash
npm run build
```

The portable Windows build will be output to the `dist/` directory.

## Project Structure

```text
f1-hub/
├── assets/             # Brand assets and media
├── calendar/           # Race calendar module
├── circuit_explorer/   # Circuit explorer module
├── contact_us/         # Contact page
├── dashboard/          # Main dashboard view
├── data/               # Application data
├── drivers/            # Drivers module
├── electron/           # Electron main process (main.js)
├── fan_zone/           # Fan zone module
├── scripts/            # Utility scripts
├── stats/              # Statistics module
├── strategy/           # Race strategy module
├── teams/              # Teams module
├── app.js              # Core application script
├── index.html          # Entry HTML
├── style.css           # Global styles
└── package.json
```
