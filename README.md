# Gestione Scorte & Ordini Fornitori — PWA Installabile (2027)

Questa versione include il supporto **Progressive Web App (PWA)** per installare l'applicazione su **iPhone/iPad (iOS)**, **Android**, **Windows/Mac** o **ChromeOS**, con cache offline e salvataggio locale automatico.

## 1. Avvio in locale
```bash
npm install
npm run dev
```

## 2. Pubblicazione online (consigliata per installarla su iPhone/Android/PC)
Le PWA richiedono **HTTPS** (oppure `localhost`) per essere installate:
1. Carica il progetto su **Vercel**, **Netlify** o **GitHub Pages** (`npm run build` genera la cartella `dist/`).
2. Apri l'URL `https://...` nel browser del dispositivo:
   - **iPhone / iPad (Safari):** tocca **Condividi** (icona con quadrato e freccia in alto) → **Aggiungi a Home**.
   - **Android / Chrome / Edge:** tocca il menu (`⋮`) o il pulsante **Installa App** nell'intestazione → **Installa**.

## 3. Opzione app nativa / desktop (facoltativa)
- **Desktop (Windows / macOS / Linux):** puoi anche impacchettarla con **Electron** o **Tauri**.
- **Android / iOS nativo:** puoi avvolgere la build `dist/` con **Capacitor**.
