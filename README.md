# PalixLabs

> Desktop admin app for WooCommerce stores — Electron + React + TypeScript.

![version](https://img.shields.io/badge/version-0.1.0-7C3AFF) ![electron](https://img.shields.io/badge/electron-33-22D3EE) ![react](https://img.shields.io/badge/react-18-EC4899)

---

## 🚀 Ach khassek install 9bel

1. **Node.js LTS** → https://nodejs.org
2. **VS Code** → https://code.visualstudio.com
3. **Git** → https://git-scm.com/download/win

Verifi f PowerShell:
```bash
node --version
npm --version
git --version
```

Ila kolshi kay3tik version, ready l bdaya.

---

## 📦 Setup awel mra

Hel PowerShell f folder dyal project w kteb:

```bash
npm install
```

Ghadi takhod 2-5 dqayiq. Ignore warnings dyal `deprecated` w `vulnerabilities` — normal.

---

## 🖥️ Dev mode (khdma yawmia)

```bash
npm run dev
```

App kat-hel m3a hot-reload — kol change f code katban direct.

**Shortcuts:**
- `Ctrl + K` — Command palette
- `Ctrl + S` — Save (trigger hot reload)
- `Esc` — Close modals

---

## 🔗 Setup Git + GitHub (mera wa7da)

### 1. Configure Git
```bash
git config --global user.name "Soulaiman"
git config --global user.email "your-email@example.com"
```

### 2. Initialize repo w push l GitHub
F folder dyal project:

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/palix-dev/palixlabs.git
git push -u origin main
```

F awel push, GitHub ghadi yswellek credentials — dkhol:
- **Username:** `palix-dev`
- **Password:** token dyalek (li save-ti f Notepad, mashi password GitHub)

### 3. Workflow dyal changements yawmi

```bash
git add .
git commit -m "ach derti"
git push
```

Kolshi kay-sync auto l GitHub = backup + version history.

---

## 🏗️ Build `.exe` m3a auto-update

### 1. Set GH_TOKEN f PowerShell (mera kol session):
```bash
$env:GH_TOKEN="github_pat_xxxxx..."
```

### 2. Build:
```bash
npm run build:win
```

Ghadi idir 3 7wayej:
- Yb-ni `PalixLabs-Setup-0.1.0.exe` f folder `release/`
- Yb-ni `latest.yml` (metadata l auto-updater)
- Y-upload juj auto l GitHub Releases

### 3. Kayin daba f GitHub:
```
github.com/palix-dev/palixlabs/releases
  └─ v0.1.0
     ├─ PalixLabs-Setup-0.1.0.exe
     └─ latest.yml
```

---

## 🔄 Workflow updates

Mli b-ghit tdir update jdida (mathalan v0.2.0):

1. F `package.json`, bdel `"version": "0.1.0"` l `"0.2.0"`
2. `git add . && git commit -m "v0.2.0" && git push`
3. `npm run build:win`

Kol PC f denya fiho PalixLabs ghadi y-cheki GitHub f startup jay → y-telecharga update → restart w khlast. **Bla ma tdir walu**.

---

## ⚙️ Setup credentials f app

### 1. WooCommerce API keys
WP Admin → WooCommerce → Settings → Advanced → REST API → **Add key**
- Permissions: **Read/Write**
- Copy Consumer Key (`ck_...`) + Consumer Secret (`cs_...`)

### 2. WordPress Application Password
WP Admin → Users → Profile → Application Passwords
- Kteb name "PalixLabs"
- Copy password (xxxx xxxx xxxx xxxx)

### 3. Dkhlhom f PalixLabs
App → Settings → Credentials → 3mar kolshi → Save.

Kolshi encrypted b Windows DPAPI. Jamais plain text, jamais f cloud.

---

## 📁 Structure

```
palixlabs/
├── electron/          # Main + preload process
├── src/
│   ├── components/    # Sidebar, TopBar, CommandPalette
│   ├── pages/         # Dashboard, Products, Orders, etc.
│   ├── lib/           # API client + utils
│   ├── store/         # Zustand global state
│   └── ...
├── package.json
├── electron-builder.json
└── ...
```

---

## 🎨 Design

Dark theme only. Brand purple (#7C3AFF) + cyan + pink accents. Geist + JetBrains Mono.

---

## ❓ Troubleshooting

**"running scripts is disabled"** (PowerShell):
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**"npm not recognized"** → Sed PowerShell, hel jdida.

**Windows SmartScreen f awel install** → Click "More info" → "Run anyway". Normal l apps ma-signées.

**Push l GitHub kay-fail** → Token expired wla wrong. Regenerate mn `github.com/settings/tokens`.

---

Built by Soulaiman × PalixLabs
