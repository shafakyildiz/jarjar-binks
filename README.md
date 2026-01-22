# German Flashcards Jar (Chrome Extension)

A **Manifest V3** Chrome extension built with **React + Vite**.

- Popup: shows a random German word “flashcard”
- Like it? click **Throw into Jar** (saved in `chrome.storage.local`)
- Options page: your **Jar** (browse/search/remove/clear)

## Run locally (dev)

```bash
npm install
npm run dev
```

Then open:

- `popup.html` (dev)
- `options.html` (dev)

## Build the extension

```bash
npm run build
```

Vite outputs the extension bundle to `dist/`.

## Load in Chrome

- Open `chrome://extensions`
- Enable **Developer mode**
- Click **Load unpacked**
- Select the **`dist`** folder in this project

Now click the extension icon to open the popup. Use **Open Jar** to view your saved cards.

## Files to know

- `public/manifest.json`: extension manifest
- `src/popup/*`: popup React UI
- `src/options/*`: jar (options page) React UI
- `src/shared/storage.ts`: `chrome.storage.local` persistence
- `src/shared/words.ts`: starter German word list

