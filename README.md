# Sahayak AI v4.0 — 100% Free, Zero-API-Key Voice Assistant, Daily Life OS & PWA

Ek **bina API key**, offline-ready Hinglish, Hindi aur English **Voice Assistant + Daily Life OS + Insights + Installable PWA + Android APK** jo browser APIs aur `localStorage` par 100% free chalta hai.

## Android APK Download (v4.1.0)

- **Direct Download (102 KB):** https://github.com/Javedak47/sahayak-ai/raw/main/releases/sahayak-ai-v4.1.apk
- **Package:** `com.sahayakai.app` (`versionCode 5`, `minSdk 24` / Android 7.0+, `targetSdk 35` / Android 15 — installs right over v4.0.0!)
- **SHA-256:** `fc013189aa1b5e4a4589e1611b695a29bc4099111a931e6d86e4d556fb8f76e9`
- **v4.1.0 Chat Upgrade:** Hindi/Devanagari (`हेलो`, `नमस्ते`, `कैसे हो`, `मेरा नाम ... है`), direct free live HTTPS lookup inside APK (Open-Meteo weather, Hindi/English Wikipedia, Dictionary), mode-aware **Coding / Writing / Study / Translator** responses, multiplication tables (`12 ka pahada`), full forms, paheli, instant user bubble + thinking indicator, and smooth scroll fix.
- **Install:** Phone par link tap karke APK download aur open karein; prompt aane par **"Install unknown apps"** allow karein.
- **Native Bridge:** Android `SpeechRecognizer` (Hindi/English voice input), `TextToSpeech`, file/photo picker, aur `Downloads` folder mein CSV / JSON backup export included.

## Phase-4 Insights, Backup, Stopwatch & PWA (v4.1.0)

- **7-Day Insights & Daily Report (`Insights & Backup` tab):**
  - Pure CSS **7-Day Spending Bar Chart**, **7-Day Habit Completion %**, **Best Streak**, **Tasks Done**, aur **Cards Mastered** counters.
  - **Copy Report** button (WhatsApp/Notes ke liye ready daily summary).
  - Voice/Chat commands: *"meri report batao"*, *"weekly summary"*, *"daily insights"*, `/insights`.
- **Full JSON Backup & Restore (Cross-Compatible):**
  - Saare chats, notes/tasks, expenses, budget, habits, flashcards, macros, custom INR rates, aur preferences ek single `sahayak-backup-YYYY-MM-DD.json` file mein export/import karein (strict schema validation + 5 MB safety limit).
  - Accessible from **Settings** (`index.html`) aur **Kharcha & Habits → Insights & Backup** dono jagah + `/backup` command.
- **Transaction Search, Category Filter & Undo Delete:**
  - Live search box + category filter dropdown (`All`, `Food`, `Travel`, `Bills`, `Shopping`, `Health`, `Study`, `Salary`, `Other`).
  - Voice/Chat commands: *"last kharcha delete karo"* + *"undo delete"* (notes/tasks aur deleted transactions dono wapas laata hai).
- **Flashcard Practice Upgrades:** **Shuffle**, **Weakest First** (lowest mastery pehle), aur **Delete Card** buttons.
- **Stopwatch & Laps:** Focus Timer / Timers & Alarms tab mein live tenths-second stopwatch (`Start / Pause / Resume / Lap / Reset`).
- **New Offline Finance & Utility Commands:**
  - Simple Interest: `/si 10000 8 2`
  - Compound Interest: `/ci 10000 8 2`
  - Electricity Bill Estimator: `/bill 250 8` (default ₹8/unit)
- **Installable Offline PWA (`public/` app):** `manifest.webmanifest`, `icon.svg`, aur `sw.js` (offline static shell cache; `/api/*` network-only). Host karne par Android/Chrome mein **"Add to Home Screen"** se app ki tarah install ho sakta hai!

## Phase-3 Daily Life OS (v3.0.0)

- **Kharcha & Budget Tracker (₹ INR):** Monthly KPIs, warning/over budget progress bar, category breakdown bars, aur formula-safe CSV export.
- **Daily Habit & Streak Tracker:** Pre-seeded habits + custom habit builder, IST date-based streak counter (`🔥 Nd`).
- **Offline Study Flashcards:** 6 India GK / Science / JS / Vocab starter cards + custom card builder, click/Enter/Space flip, mastery counter (`Got It ✅`).
- **Browser Reminder Notifications:** Permission-safe `Enable Alerts` button for timer/alarm alerts.
- **Live Language Copy Switch:** Header se `Hinglish` / `हिन्दी` / `English` change karte hi UI copy live update hota hai.

## Phase-2 Pro Voice Features

- **Custom Wake Word:** *"Hey Sahayak"* / *"Suno Sahayak"* toggle (low-power continuous listening + auto active mode).
- **Barge-In / Auto-Interrupt:** Bolte waqt (`Speaking…`) mic tap karne, Spacebar hold karne, ya beech mein bolne par TTS turant rukkar naya command sunta hai.
- **Smart Hinglish Contextual Memory:** Pichle 5 turns aur last result yaad rakhta hai (*"1000 mein 18 percent GST"* → *"usme 500 aur jod do"* → *"uska aadha"* → *"us par 10% discount"*).
- **Editable INR Rates & Unit Converter:** *"100 dollar kitne rupaye"*, *"5 km mein kitne meter"*, *"dollar rate 87 set karo"*, Indian units (`tola`, `gaj`, `bigha`, `quintal`).
- **Natural Age/DOB & BMI:** *"meri date of birth 15 August 1998 hai, meri umar kya hai"*, `/bmi 70 175`.
- **Task & Note CRUD + Undo:** *"Mere tasks padh kar sunao"*, *"Pehla task complete mark karo"*, *"Saare notes delete karo"*, *"undo delete"*.
- **Multiple Named Timers & Clock Alarms:** *"Chai ke liye 5 minute ka timer lagao"*, *"Padhai ke liye 30 minute ka timer"*, *"Chai ka timer band karo"*, *"alarm 07:30"*.
- **Custom Voice Shortcuts / Macros:** `"Good morning"`, `"Daily brief"`, `"Focus time"` + custom multi-step macros (`date`, `time`, `tasks`, `expense`, `habits`, `notes`, `timers`, `joke`, `shayari`, `timer:25:Focus`, `say:...`).
- **Web Audio API Sound FX & Walkie-Talkie:** Bina `.mp3` files ke synthesized chimes + `Spacebar` hold karke baat karna.

## All-in-One Tools & Free Server Extras

- Scientific Calculator, EMI, SIP, GST, BMI, SI/CI, Electricity Bill, Bill Split, Password Generator, JSON/Text/Regex/Base64 Toolkit, GK/Math Quiz, Jokes, Shayari, Coin Toss, Dice, Image Color Palette + CSV/JSON/Code File Analysis.
- Optional no-API-key server routes (`server.js`): `/api/weather` (Open-Meteo), `/api/wiki` (Wikipedia), `/api/dict` (Free Dictionary API).

## Run Locally

```bash
npm install
npm start
```

Kisi API key ya `.env` file ki zaroorat nahi hai!
