(() => {
  'use strict';

  const STORAGE_KEYS = {
    chats: 'sahayak_chats_v2',
    items: 'sahayak_items_v2',
    prefs: 'sahayak_prefs_v2',
    rates: 'sahayak_rates_v2',
    timers: 'sahayak_timers_v2',
    macros: 'sahayak_macros_v2',
    context: 'sahayak_context_v2',
    txs: 'sahayak_txs_v3',
    budget: 'sahayak_budget_v3',
    habits: 'sahayak_habits_v3',
    cards: 'sahayak_cards_v3',
    theme: 'sahayak-color-scheme',
  };

  const DEFAULT_HABITS = [
    { id: 'hb_water', name: 'Paani 8 Glass', doneDates: [] },
    { id: 'hb_walk', name: '30 Min Walk / Workout', doneDates: [] },
    { id: 'hb_study', name: 'Padhai / Coding', doneDates: [] },
    { id: 'hb_food', name: 'No Junk Food', doneDates: [] },
  ];

  const DEFAULT_CARDS = [
    { id: 'fc_1', q: 'Bharat ka rashtriya pakshi (National Bird) kaunsa hai?', a: 'Mor (Indian Peacock)', mastered: 0 },
    { id: 'fc_2', q: 'JavaScript mein JSON string ko object banane ka method?', a: 'JSON.parse(str)', mastered: 0 },
    { id: 'fc_3', q: 'ISRO ka headquarters kahan hai?', a: 'Bengaluru, Karnataka', mastered: 0 },
    { id: 'fc_4', q: 'Paani (Water) ka chemical formula kya hai?', a: 'H2O', mastered: 0 },
    { id: 'fc_5', q: 'HTML mein accessibility ke liye image par kaunsa attribute zaroori hai?', a: 'alt attribute', mastered: 0 },
    { id: 'fc_6', q: 'English word "Resilient" ka Hindi matlab kya hai?', a: 'Lachila / Mushkil se jaldi ubharne wala', mastered: 0 },
  ];

  const LANG_COPY = {
    hinglish: {
      hero: 'Namaste! Bina API ke sab kaam ready hai.',
      composer: 'Kuch bhi poochein ya / type karein commands ke liye...',
      vaIdle: 'Mic dabayein, "Hey Sahayak" bolein, ya Space hold karein…',
    },
    hindi: {
      hero: 'नमस्ते! बिना किसी API के सब काम तैयार है।',
      composer: 'कुछ भी पूछें या कमांड के लिए / लिखें...',
      vaIdle: 'माइक दबाएं, "Hey Sahayak" बोलें, या Space दबाए रखें…',
    },
    english: {
      hero: 'Hello! Everything works offline with zero API keys.',
      composer: 'Ask anything or type / for quick commands...',
      vaIdle: 'Tap the mic, say "Hey Sahayak", or hold Space…',
    },
  };

  const DEFAULT_INR_RATES = {
    INR: 1,
    USD: 86.5,
    EUR: 94.0,
    GBP: 109.5,
    AED: 23.55,
    SAR: 23.06,
    SGD: 64.0,
    JPY: 0.56,
    CAD: 60.9,
    AUD: 55.4,
  };

  const DEFAULT_MACROS = [
    { id: 'mac_gm', trigger: 'good morning', actions: 'date; time; tasks; habits' },
    { id: 'mac_brief', trigger: 'daily brief', actions: 'time; tasks; expense; habits; timers; shayari' },
    { id: 'mac_focus', trigger: 'focus time', actions: 'timer:25:Deep Focus; say:25 minute ka focus timer shuru ho gaya hai. All the best!' },
  ];

  const SLASH_COMMANDS = [
    { cmd: '/calc ', desc: 'Math, % ya GST (e.g. /calc 18% of 4500)' },
    { cmd: '/emi ', desc: 'EMI calc (e.g. /emi 500000 9.5 36)' },
    { cmd: '/sip ', desc: 'SIP return (e.g. /sip 5000 12 10)' },
    { cmd: '/bmi ', desc: 'BMI check (e.g. /bmi 70 175)' },
    { cmd: '/age ', desc: 'Age calc (e.g. /age 15 August 1998)' },
    { cmd: '/split ', desc: 'Bill split (e.g. /split 2400 4)' },
    { cmd: '/convert ', desc: 'Unit/Currency (e.g. /convert 100 USD to INR)' },
    { cmd: '/expense ', desc: 'Kharcha add (e.g. /expense 250 chai)' },
    { cmd: '/income ', desc: 'Income add (e.g. /income 15000 salary)' },
    { cmd: '/budget ', desc: 'Monthly budget set (e.g. /budget 20000)' },
    { cmd: '/habits', desc: 'Aaj ki habits aur streaks dekhein' },
    { cmd: '/card', desc: 'Agla study flashcard poochein' },
    { cmd: '/insights', desc: '7-day spending, habits & report dekhein' },
    { cmd: '/si ', desc: 'Simple interest (e.g. /si 10000 8 2)' },
    { cmd: '/ci ', desc: 'Compound interest (e.g. /ci 10000 8 2)' },
    { cmd: '/bill ', desc: 'Electricity bill (e.g. /bill 250 8)' },
    { cmd: '/backup', desc: 'Poora local data JSON backup download' },
    { cmd: '/todo ', desc: 'Naya task save karein' },
    { cmd: '/note ', desc: 'Naya note save karein' },
    { cmd: '/tasks', desc: 'Saved tasks chat mein dekhein' },
    { cmd: '/timer ', desc: 'Named timer (e.g. /timer Chai 5)' },
    { cmd: '/alarm ', desc: 'Clock alarm (e.g. /alarm 07:30)' },
    { cmd: '/pass ', desc: 'Strong password (e.g. /pass 18)' },
    { cmd: '/json ', desc: 'JSON validate & format' },
    { cmd: '/summary ', desc: 'Text ko bullet points mein summarize' },
    { cmd: '/keywords ', desc: 'Top keywords nikalein' },
    { cmd: '/clean ', desc: 'Extra spaces/duplicate lines hatayein' },
    { cmd: '/regex ', desc: 'Test regex: /regex \\d+ | Order 42' },
    { cmd: '/base64enc ', desc: 'Text ko Base64 encode karein' },
    { cmd: '/base64dec ', desc: 'Base64 ko decode karein' },
    { cmd: '/wiki ', desc: 'Free Wikipedia summary (server mode)' },
    { cmd: '/define ', desc: 'English word meaning (server mode)' },
    { cmd: '/weather ', desc: 'Live weather check (server mode)' },
    { cmd: '/quiz', desc: 'Interactive GK / Math quiz' },
    { cmd: '/help', desc: 'Saare commands dekhein' },
  ];

  const TEMPLATES = [
    { cat: 'Insights', title: '7-Day Report & Insights', desc: 'Spending, habits, streak & tasks summary', prompt: 'meri report batao' },
    { cat: 'Finance', title: 'Electricity Bill Estimator', desc: '250 units @ ₹8/unit quick estimate', prompt: '/bill 250 8' },
    { cat: 'Life OS', title: 'Kharcha Add (₹250 Chai)', desc: 'Daily expense auto-categorize karke save', prompt: 'kharcha add karo 250 chai' },
    { cat: 'Life OS', title: 'Habit Status & Streaks', desc: 'Aaj ki completed habits check karein', prompt: 'habit status batao' },
    { cat: 'Voice Macro', title: 'Good Morning Routine', desc: 'Date, time, tasks aur habits ek saath', prompt: 'Good morning' },
    { cat: 'Follow-up', title: '1000 + 18% GST', desc: 'Phir bolo: "Usme 500 aur jod do"', prompt: '1000 mein 18 percent GST' },
    { cat: 'Finance', title: 'Loan EMI & Interest', desc: '5 lakh @ 9.5% for 36 months', prompt: '/emi 500000 9.5 36' },
    { cat: 'Finance', title: 'SIP Wealth Plan', desc: '₹5,000/month @ 12% for 10 yrs', prompt: '/sip 5000 12 10' },
    { cat: 'Finance', title: 'Restaurant Bill Split', desc: '₹2,400 ko 4 logon mein split', prompt: '/split 2400 4' },
    { cat: 'Timers', title: 'Chai 5 Min Timer', desc: 'Naam wala timer chalayein', prompt: 'Chai ke liye 5 minute ka timer lagao' },
    { cat: 'Writing', title: 'Sick Leave Application', desc: 'Office/College ke liye polite application', prompt: 'Ek polite leave application likho kal ki chhutti ke liye reason fever' },
    { cat: 'Writing', title: 'Birthday Wish (Hinglish)', desc: 'Dost ya family ke liye special wish', prompt: 'Birthday wish likho mere dost Aman ke liye' },
    { cat: 'Writing', title: 'Job Application Email', desc: 'Professional email draft with placeholders', prompt: 'Job application email likho Software Developer role ke liye' },
    { cat: 'Coding', title: 'Phone Regex + Password JS', desc: 'Indian mobile regex & password validator', prompt: 'Indian phone number regex aur password validator JS code do' },
    { cat: 'Coding', title: 'Fibonacci & Prime Python', desc: 'Clean Python functions ready to copy', prompt: 'Python fibonacci aur prime number code do' },
    { cat: 'Convert', title: 'Gold Weight (Tola → g)', desc: 'Indian unit conversion', prompt: '/convert 5 tola to g' },
    { cat: 'Convert', title: 'Land Area (Bigha → sqft)', desc: 'Real estate quick conversion', prompt: '/convert 1 bigha to sqft' },
    { cat: 'Fun', title: 'Interactive GK Quiz', desc: 'Score track hone wala quiz khelein', prompt: 'GK quiz shuru karo' },
  ];

  const UNIT_DEFS = {
    currency: { base: 'INR', note: 'Editable offline INR rates (localStorage)', dynamic: true, units: DEFAULT_INR_RATES },
    length: { base: 'm', units: { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, mi: 1609.344, yd: 0.9144, gaj: 0.9144 } },
    weight: { base: 'kg', units: { kg: 1, g: 0.001, mg: 0.000001, tola: 0.0116638, lb: 0.45359237, oz: 0.0283495, quintal: 100, ton: 1000 } },
    area: { base: 'sqft', units: { sqft: 1, sqm: 10.7639, gaj: 9, acre: 43560, hectare: 107639.1, bigha: 27000 } },
    data: { base: 'B', units: { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 } },
    speed: { base: 'm/s', units: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knot: 0.514444 } },
    temp: { special: true, units: { C: 1, F: 1, K: 1 } },
  };

  const UNIT_ALIASES = {
    meter: 'm', meters: 'm', metre: 'm', metres: 'm', m: 'm',
    kilometer: 'km', kilometers: 'km', kilometre: 'km', km: 'km',
    centimeter: 'cm', cm: 'cm', mm: 'mm', feet: 'ft', foot: 'ft', ft: 'ft',
    inch: 'in', inches: 'in', in: 'in', mile: 'mi', miles: 'mi', mi: 'mi',
    yard: 'yd', yd: 'yd', gaj: 'gaj',
    kilogram: 'kg', kilo: 'kg', kg: 'kg', gram: 'g', grams: 'g', gm: 'g', g: 'g',
    mg: 'mg', tola: 'tola', pound: 'lb', pounds: 'lb', lb: 'lb', oz: 'oz', quintal: 'quintal', ton: 'ton',
    sqft: 'sqft', sqm: 'sqm', acre: 'acre', hectare: 'hectare', bigha: 'bigha',
    c: 'C', celsius: 'C', f: 'F', fahrenheit: 'F', k: 'K', kelvin: 'K',
    b: 'B', kb: 'KB', mb: 'MB', gb: 'GB', tb: 'TB',
    dollar: 'USD', dollars: 'USD', usd: 'USD',
    rupee: 'INR', rupees: 'INR', rupaya: 'INR', rupaye: 'INR', inr: 'INR', rs: 'INR',
    euro: 'EUR', euros: 'EUR', eur: 'EUR',
    gbp: 'GBP', dirham: 'AED', aed: 'AED', riyal: 'SAR', sar: 'SAR',
    sgd: 'SGD', jpy: 'JPY', yen: 'JPY', cad: 'CAD', aud: 'AUD',
  };

  const MONTHS = {
    jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2, apr: 3, april: 3,
    may: 4, jun: 5, june: 5, jul: 6, july: 6, aug: 7, august: 7, sep: 8, sept: 8,
    september: 8, oct: 9, october: 9, nov: 10, november: 10, dec: 11, december: 11,
  };

  const PHRASE_DICT = [
    ['नमस्ते', 'Hello / Greetings'], ['हेलो', 'Hello'], ['धन्यवाद', 'Thank you'], ['शुक्रिया', 'Thank you'],
    ['आप कैसे हैं', 'How are you?'], ['मैं ठीक हूँ', 'I am fine'], ['मेरा नाम', 'My name is'],
    ['मुझे मदद चाहिए', 'I need help'], ['आज का समय', 'current time'], ['कल मिलते हैं', 'See you tomorrow'],
    ['namaste', 'Hello'], ['kaise ho', 'how are you'], ['main theek hoon', 'I am fine'],
    ['aapka naam kya hai', 'what is your name'], ['mera naam', 'my name is'],
    ['dhanyawad', 'thank you'], ['shukriya', 'thank you'], ['maaf kijiye', 'excuse me / sorry'],
    ['kal subah', 'tomorrow morning'], ['aaj raat', 'tonight'], ['aaj', 'today'],
    ['kal', 'tomorrow / yesterday'], ['abhi', 'right now'], ['baad mein', 'later'],
    ['meeting schedule karni hai', 'need to schedule a meeting'], ['chhutti chahiye', 'need a day off'],
    ['kaam ho gaya', 'the work is done'], ['thoda wait karo', 'please wait a moment'],
    ['madad chahiye', 'need help'], ['samajh gaya', 'understood'], ['bahut accha', 'very good'],
    ['paisa', 'money'], ['ghar', 'home'], ['paani', 'water'], ['khana', 'food'], ['dost', 'friend'],
    ['good morning', 'Suprabhat'], ['good night', 'Shubh ratri'], ['thank you', 'Dhanyawad'],
    ['how are you', 'Kaise ho?'], ['i am fine', 'Main theek hoon'], ['where are you', 'Kahan ho?'],
    ['please help me', 'Kripya meri madad karein'], ['congratulations', 'Badhai ho!'],
    ['happy birthday', 'Janamdin mubarak ho!'], ['sorry', 'Maaf kijiye'],
  ];

  const QUIZ_BANK = [
    { q: 'Bharat ka rashtriya pakshi (National Bird) kaunsa hai?', opts: ['A) Mor (Peacock)', 'B) Koyal', 'C) Hans', 'D) Garud'], ans: 'A', exp: 'Mor (Indian Peacock) Bharat ka rashtriya pakshi hai.' },
    { q: 'HTML ka full form kya hota hai?', opts: ['A) High Text Machine Language', 'B) HyperText Markup Language', 'C) Hyper Tool Multi Language', 'D) Home Tool Markup List'], ans: 'B', exp: 'HTML = HyperText Markup Language.' },
    { q: 'Solar System ka sabse bada grah (planet) kaunsa hai?', opts: ['A) Shani (Saturn)', 'B) Prithvi (Earth)', 'C) Brihaspati (Jupiter)', 'D) Mangal (Mars)'], ans: 'C', exp: 'Jupiter (Brihaspati) sabse bada planet hai.' },
    { q: 'Bharat mein GST kis saal lagu hua tha?', opts: ['A) 2015', 'B) 2016', 'C) 2017', 'D) 2018'], ans: 'C', exp: 'GST 1 July 2017 ko lagu hua tha.' },
    { q: '25% of 400 kitna hota hai?', opts: ['A) 50', 'B) 80', 'C) 100', 'D) 120'], ans: 'C', exp: '0.25 × 400 = 100.' },
    { q: 'ISRO ka headquarters kahan sthit hai?', opts: ['A) Mumbai', 'B) Hyderabad', 'C) Bengaluru', 'D) New Delhi'], ans: 'C', exp: 'ISRO ka headquarter Bengaluru, Karnataka mein hai.' },
    { q: 'Paani (Water) ka chemical formula kya hai?', opts: ['A) CO2', 'B) H2O', 'C) O2', 'D) NaCl'], ans: 'B', exp: 'Water = H₂O.' },
  ];

  const JOKES = [
    'Teacher: "Homework kyun nahi kiya?"\nStudent: "Sir, light chali gayi thi."\nTeacher: "To mombatti jala lete!"\nStudent: "Matchis nahi thi."\nTeacher: "Kyun?"\nStudent: "Pooja room mein thi, main naha kar nahi gaya tha!" 😄',
    'Programmer ka doctor se sawaal:\n"Doctor saab, neend nahi aati."\nDoctor: "Sojao aur bugs mat socho."\nProgrammer: "Par neend na aana bhi toh ek bug hai!" 💻',
    'Why do programmers prefer dark mode?\nBecause light attracts bugs! 🐛',
    'Biwi: "Suno ji, mujhe shopping pe le chalo."\nPati: "Budget dekh kar..."\nBiwi: "Achha theek hai, main akele chali jaati hoon."\nPati: "Chalo, budget se zyada zaroori sukoon hai!" 😂',
  ];

  const SHAYARI = [
    'Manzil unhi ko milti hai, jinke sapno mein jaan hoti hai,\nPankhon se kuch nahi hota, hauslon se udaan hoti hai. ✨',
    'Waqt lagta hai par badalta zaroor hai,\nMehnat ka phal meetha milta zaroor hai. 🌟',
    'Chalte raho apne raaste par bina ruke,\nKal ki kamyabi aaj ki mehnat se hi banti hai. 🚀',
    'Koshish karne walon ki kabhi haar nahi hoti,\nLehron se dar kar nauka paar nahi hoti. 🌊',
  ];

  const RIDDLES = [
    '**Paheli:** Aisi kaunsi cheez hai jo jitni baantoge, utni badhegi?\n- **Jawab:** Gyaan (Knowledge)! 🧠',
    '**Paheli:** Bina pair ke chalta hai, bina haath ke maarta hai — batao kya?\n- **Jawab:** Samay (Waqt)! ⏰',
    '**Paheli:** Subah char pair, dopahar do pair, shaam teen pair — kaun?\n- **Jawab:** Insaan (bachpan, jawani, budhapa)! 🤔',
  ];

  const FULL_FORMS = {
    html: 'HyperText Markup Language — web pages ka structure banane ke liye.',
    css: 'Cascading Style Sheets — web pages ki styling aur layout ke liye.',
    js: 'JavaScript — websites mein interactivity aur logic add karne ke liye.',
    api: 'Application Programming Interface — do apps/servers ke beech data exchange ka zariya.',
    http: 'HyperText Transfer Protocol — web browser aur server ke beech communication.',
    https: 'HyperText Transfer Protocol Secure — encrypted aur safe web connection.',
    sql: 'Structured Query Language — relational databases query karne ke liye.',
    ram: 'Random Access Memory — fast temporary memory jo running apps rakhti hai.',
    cpu: 'Central Processing Unit — computer ka brain.',
    json: 'JavaScript Object Notation — lightweight data format.',
    pdf: 'Portable Document Format — fixed layout documents.',
    url: 'Uniform Resource Locator — web address.',
    ai: 'Artificial Intelligence — machines jo smart tasks karti hain.',
    gst: 'Goods and Services Tax — Bharat ka unified indirect tax (1 July 2017 se).',
    upi: 'Unified Payments Interface — instant mobile bank transfer system.',
    isro: 'Indian Space Research Organisation — headquarters: Bengaluru.',
  };

  const WMO_CODES = {
    0: 'Clear sky ☀️', 1: 'Mainly clear 🌤️', 2: 'Partly cloudy ⛅', 3: 'Overcast ☁️',
    45: 'Foggy 🌫️', 48: 'Rime fog 🌫️', 51: 'Light drizzle 🌦️', 53: 'Drizzle 🌦️',
    55: 'Dense drizzle 🌧️', 61: 'Light rain 🌦️', 63: 'Moderate rain 🌧️', 65: 'Heavy rain 🌧️',
    71: 'Light snow ❄️', 73: 'Snowfall ❄️', 80: 'Rain showers 🌦️', 81: 'Moderate showers 🌧️',
    82: 'Heavy showers ⛈️', 95: 'Thunderstorm ⛈️',
  };

  const WAKE_WORD_RE = /\b(?:hey|hay|suno|hello|ok|okay)\s+(?:sahayak|sayak|sahayek|shayak|assistant)\b/i;

  function loadJson(key, fallback) {
    try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
    catch { return fallback; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch (err) {
      if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
        if (typeof showToast === 'function') showToast('Browser storage full hai — backup export karke purani chats clear karein.');
      }
    }
  }

  const state = {
    chats: loadJson(STORAGE_KEYS.chats, []),
    items: loadJson(STORAGE_KEYS.items, []),
    prefs: Object.assign(
      { mode: 'general', language: 'hinglish', userName: '', voiceLang: 'hi-IN', autoSpeak: false, sfxEnabled: true, wakeWord: false },
      loadJson(STORAGE_KEYS.prefs, {})
    ),
    currencyRates: Object.assign({}, DEFAULT_INR_RATES, loadJson(STORAGE_KEYS.rates, {})),
    timers: loadJson(STORAGE_KEYS.timers, []),
    macros: loadJson(STORAGE_KEYS.macros, DEFAULT_MACROS),
    context: Object.assign({ lastNumber: null, lastLabel: '', history: [] }, loadJson(STORAGE_KEYS.context, {})),
    txs: loadJson(STORAGE_KEYS.txs, []),
    budget: Number(loadJson(STORAGE_KEYS.budget, 15000)) || 15000,
    habits: loadJson(STORAGE_KEYS.habits, DEFAULT_HABITS),
    cards: loadJson(STORAGE_KEYS.cards, DEFAULT_CARDS),
    fcIndex: 0,
    fcFlipped: false,
    notifEnabled: typeof Notification !== 'undefined' && Notification.permission === 'granted',
    lastDeletedItems: null,
    lastDeletedTx: null,
    sw: { running: false, elapsedMs: 0, startMs: 0, id: null, laps: [] },
    activeChatId: null,
    pendingAttachments: [],
    recognition: null,
    isRecording: false,
    itemFilter: 'all',
    activeQuiz: null,
    quizScore: 0,
    timer: { totalSec: 25 * 60, remainSec: 25 * 60, id: null, running: false },
    tickerId: null,
  };

  UNIT_DEFS.currency.units = state.currencyRates;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const formatINR = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(n);

  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2700);
  }

  // Web Audio API Sound Effects Synthesizer (zero external MP3 files!)
  function playSound(type = 'ok') {
    if (!state.prefs.sfxEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const seqMap = {
        start: [[440, 0.08], [620, 0.1]],
        wake: [[523, 0.07], [659, 0.07], [784, 0.12]],
        ok: [[660, 0.07], [880, 0.09]],
        error: [[240, 0.11], [185, 0.14]],
        alarm: [[784, 0.14], [988, 0.14], [784, 0.14], [1046, 0.24], [784, 0.14], [988, 0.14]],
      };
      const notes = seqMap[type] || seqMap.ok;
      let t = ctx.currentTime;
      for (const [freq, dur] of notes) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type === 'error' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(type === 'alarm' ? 0.11 : 0.06, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
        t += dur + 0.03;
      }
      setTimeout(() => ctx.close().catch(() => {}), Math.ceil((t - ctx.currentTime + 0.15) * 1000));
    } catch {}
  }

  // Safe Math Expression Parser (zero eval / no Function!)
  function evalMathExpression(raw) {
    const txt = String(raw || '').trim();
    const pctOf = txt.match(/^(-?\d+(?:\.\d+)?)\s*%\s*of\s*(-?\d+(?:\.\d+)?)(?:\s*\+\s*(-?\d+(?:\.\d+)?))?$/i);
    if (pctOf) {
      const part = (Number(pctOf[1]) / 100) * Number(pctOf[2]);
      return Math.round((pctOf[3] ? part + Number(pctOf[3]) : part) * 1e8) / 1e8;
    }
    const disc = txt.match(/^(-?\d+(?:\.\d+)?)\s*%\s*discount\s+(?:on|of)\s+(-?\d+(?:\.\d+)?)$/i);
    if (disc) return Math.round((Number(disc[2]) * (1 - Number(disc[1]) / 100)) * 1e8) / 1e8;
    const gstAdd = txt.match(/^(-?\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)\s*%\s*(?:gst)?$/i);
    if (gstAdd) return Math.round((Number(gstAdd[1]) * (1 + Number(gstAdd[2]) / 100)) * 1e8) / 1e8;

    const cleaned = txt.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/\s+/g, '');
    if (!cleaned || cleaned.length > 200) throw new Error('Invalid expression');

    const tokens = [];
    for (let i = 0; i < cleaned.length;) {
      const ch = cleaned[i];
      if (/[\d.]/.test(ch)) {
        let num = '';
        while (i < cleaned.length && /[\d.]/.test(cleaned[i])) num += cleaned[i++];
        if ((num.match(/\./g) || []).length > 1) throw new Error('Invalid number');
        tokens.push({ type: 'num', val: Number(num) });
      } else if (/[a-zA-Z]/.test(ch)) {
        let id = '';
        while (i < cleaned.length && /[a-zA-Z]/.test(cleaned[i])) id += cleaned[i++];
        tokens.push({ type: 'id', val: id.toLowerCase() });
      } else if ('+-*/%^()'.includes(ch)) {
        tokens.push({ type: 'op', val: ch });
        i++;
      } else {
        throw new Error(`Unexpected char: ${ch}`);
      }
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const eat = () => tokens[pos++];
    const parseExpr = () => {
      let l = parseTerm();
      while (peek()?.type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = eat().val; const r = parseTerm(); l = op === '+' ? l + r : l - r;
      }
      return l;
    };
    const parseTerm = () => {
      let l = parsePow();
      while (peek()?.type === 'op' && ['*', '/', '%'].includes(peek().val)) {
        const op = eat().val; const r = parsePow();
        if (op === '*') l *= r;
        else if (op === '/') { if (r === 0) throw new Error('Divide by zero'); l /= r; }
        else l %= r;
      }
      return l;
    };
    const parsePow = () => { let b = parseUnary(); if (peek()?.type === 'op' && peek().val === '^') { eat(); b = b ** parsePow(); } return b; };
    const parseUnary = () => peek()?.val === '+' ? (eat(), parseUnary()) : peek()?.val === '-' ? (eat(), -parseUnary()) : parsePrimary();
    const parsePrimary = () => {
      const tok = peek();
      if (!tok) throw new Error('Incomplete');
      if (tok.type === 'num') { eat(); return tok.val; }
      if (tok.val === '(') { eat(); const v = parseExpr(); if (peek()?.val !== ')') throw new Error('Missing )'); eat(); return v; }
      if (tok.type === 'id') {
        eat();
        if (tok.val === 'pi') return Math.PI;
        if (tok.val === 'e') return Math.E;
        if (peek()?.val !== '(') throw new Error(`Expected ( after ${tok.val}`);
        eat(); const arg = parseExpr(); if (peek()?.val !== ')') throw new Error('Missing )'); eat();
        const fns = {
          sqrt: Math.sqrt, abs: Math.abs, round: Math.round, floor: Math.floor, ceil: Math.ceil,
          sin: (x) => Math.sin((x * Math.PI) / 180), cos: (x) => Math.cos((x * Math.PI) / 180),
          tan: (x) => Math.tan((x * Math.PI) / 180), log: Math.log10, ln: Math.log,
        };
        if (!(tok.val in fns)) throw new Error(`Unknown function: ${tok.val}`);
        return fns[tok.val](arg);
      }
      throw new Error('Syntax error');
    };
    const res = parseExpr();
    if (pos !== tokens.length || !Number.isFinite(res)) throw new Error('Invalid result');
    return Math.round(res * 1e10) / 1e10;
  }

  function convertValue(category, val, from, to) {
    const def = UNIT_DEFS[category];
    if (!def || !Number.isFinite(val)) return NaN;
    if (def.special && category === 'temp') {
      let c = from === 'F' ? (val - 32) * (5 / 9) : from === 'K' ? val - 273.15 : val;
      return to === 'F' ? c * (9 / 5) + 32 : to === 'K' ? c + 273.15 : c;
    }
    if (category === 'currency') {
      const fromINR = state.currencyRates[from] || 1;
      const toINR = state.currencyRates[to] || 1;
      return (val * fromINR) / toINR;
    }
    return (val * def.units[from]) / def.units[to];
  }

  function generatePassword(len = 16, upper = true, num = true, sym = true) {
    const chars = ['abcdefghijklmnopqrstuvwxyz'];
    if (upper) chars.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (num) chars.push('0123456789');
    if (sym) chars.push('!@#$%^&*-_=+?');
    const pool = chars.join('');
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    return Array.from(arr, (n) => pool[n % pool.length]).join('');
  }

  // Contextual Memory Helpers (remembers last 5 turns + lastNumber!)
  function updateContext(userText, replyText, numVal = null, label = '') {
    if (numVal !== null && Number.isFinite(numVal)) {
      state.context.lastNumber = Math.round(numVal * 1e6) / 1e6;
      state.context.lastLabel = label || String(formatINR(state.context.lastNumber));
    }
    state.context.history = (state.context.history || []).concat([{
      user: String(userText || '').slice(0, 120),
      reply: String(replyText || '').slice(0, 160),
      number: state.context.lastNumber,
    }]).slice(-5);
    saveJson(STORAGE_KEYS.context, state.context);
    renderContextChip();
  }

  function renderContextChip() {
    const chip = $('#va-context-chip');
    if (!chip) return;
    if (state.context.lastNumber === null) {
      chip.hidden = true;
      return;
    }
    chip.hidden = false;
    chip.textContent = `Context: ${formatINR(state.context.lastNumber)} ${state.context.lastLabel && state.context.lastLabel !== formatINR(state.context.lastNumber) ? `(${state.context.lastLabel})` : ''} ×`;
  }

  // Safe DOM Markdown renderer (zero innerHTML)
  function renderInline(parent, text) {
    const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))/g;
    let lastIndex = 0; let m;
    while ((m = pattern.exec(text)) !== null) {
      if (m.index > lastIndex) parent.appendChild(document.createTextNode(text.slice(lastIndex, m.index)));
      const t = m[0];
      if (t.startsWith('`')) { const el = document.createElement('code'); el.textContent = t.slice(1, -1); parent.appendChild(el); }
      else if (t.startsWith('**')) { const el = document.createElement('strong'); el.textContent = t.slice(2, -2); parent.appendChild(el); }
      else if (t.startsWith('*')) { const el = document.createElement('em'); el.textContent = t.slice(1, -1); parent.appendChild(el); }
      else if (m[2] && m[3]) { const a = document.createElement('a'); a.textContent = m[2]; a.href = m[3]; a.target = '_blank'; a.rel = 'noopener noreferrer'; parent.appendChild(a); }
      lastIndex = pattern.lastIndex;
    }
    if (lastIndex < text.length) parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }

  function renderMarkdown(container, md) {
    container.replaceChildren();
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    for (let i = 0; i < lines.length;) {
      const line = lines[i];
      if (line.trim().startsWith('```')) {
        const lang = line.trim().slice(3).trim() || 'code';
        const codeLines = []; i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) codeLines.push(lines[i++]);
        i++;
        const wrap = document.createElement('div'); wrap.className = 'code-block';
        const header = document.createElement('div'); header.className = 'code-header';
        const ls = document.createElement('span'); ls.textContent = lang;
        const cp = document.createElement('button'); cp.type = 'button'; cp.className = 'code-copy-btn'; cp.textContent = 'Copy';
        const codeText = codeLines.join('\n');
        cp.addEventListener('click', () => navigator.clipboard?.writeText(codeText).then(() => showToast('Code copied!')));
        header.append(ls, cp);
        const pre = document.createElement('pre'); const code = document.createElement('code'); code.textContent = codeText;
        pre.appendChild(code); wrap.append(header, pre); container.appendChild(wrap);
        continue;
      }
      if (!line.trim()) { i++; continue; }
      const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (hMatch) { const h = document.createElement(`h${hMatch[1].length}`); renderInline(h, hMatch[2]); container.appendChild(h); i++; continue; }
      if (line.trim().startsWith('> ')) { const bq = document.createElement('blockquote'); renderInline(bq, line.trim().slice(2)); container.appendChild(bq); i++; continue; }
      if (/^[-*]\s+/.test(line.trim())) {
        const ul = document.createElement('ul');
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          const li = document.createElement('li'); renderInline(li, lines[i].trim().replace(/^[-*]\s+/, '')); ul.appendChild(li); i++;
        }
        container.appendChild(ul); continue;
      }
      if (/^\d+\.\s+/.test(line.trim())) {
        const ol = document.createElement('ol');
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          const li = document.createElement('li'); renderInline(li, lines[i].trim().replace(/^\d+\.\s+/, '')); ol.appendChild(li); i++;
        }
        container.appendChild(ol); continue;
      }
      const p = document.createElement('p'); renderInline(p, line); container.appendChild(p); i++;
    }
  }

  // Local Image/CSV/JSON/Code analyzer
  async function analyzeAttachmentLocally(att) {
    if (att.isImage && att.previewUrl) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement('canvas'); c.width = 48; c.height = 48;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, 48, 48);
          const data = ctx.getImageData(0, 0, 48, 48).data;
          const buckets = new Map(); let lumSum = 0;
          for (let i = 0; i < data.length; i += 4) {
            const hex = '#' + [data[i], data[i + 1], data[i + 2]].map((v) => Math.min(255, Math.round(v / 32) * 32).toString(16).padStart(2, '0')).join('');
            buckets.set(hex, (buckets.get(hex) || 0) + 1);
            lumSum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
          }
          const topColors = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([h]) => h);
          const bright = Math.round((lumSum / (48 * 48) / 255) * 100);
          resolve({
            text: `### Photo Analysis: ${att.name}\n- **Dimensions:** ${img.naturalWidth} × ${img.naturalHeight} px\n- **Size:** ${(att.size / 1024).toFixed(1)} KB · **Brightness:** ${bright}%\n- **Colors:** ${topColors.join(', ')}`,
            swatches: topColors,
          });
        };
        img.onerror = () => resolve({ text: `Image "${att.name}" attach hui.` });
        img.src = att.previewUrl;
      });
    }
    if (att.textContent) {
      const txt = att.textContent; const lines = txt.split('\n'); const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      const lower = att.name.toLowerCase();
      if (lower.endsWith('.json')) {
        try {
          const parsed = JSON.parse(txt);
          return { text: `### JSON Analysis: ${att.name}\n- **Valid:** Yes ✅\n- **Info:** ${Array.isArray(parsed) ? `Array (${parsed.length} items)` : `Keys: ${Object.keys(parsed).slice(0, 10).join(', ')}`}` };
        } catch (err) { return { text: `### JSON Error: ${att.name}\n${err.message}` }; }
      }
      if (lower.endsWith('.csv')) {
        const rows = lines.filter((l) => l.trim());
        const headers = rows[0] ? rows[0].split(',').map((h) => h.trim()) : [];
        return { text: `### CSV Analysis: ${att.name}\n- **Rows:** ${Math.max(0, rows.length - 1)} · **Columns (${headers.length}):** ${headers.slice(0, 10).join(', ')}` };
      }
      return { text: `### File Analysis: ${att.name}\n- **Lines:** ${lines.length} · **Words:** ${words} · **Size:** ${(att.size / 1024).toFixed(1)} KB\n\`\`\`\n${txt.slice(0, 480)}\n\`\`\`` };
    }
    return { text: `File **${att.name}** (${(att.size / 1024).toFixed(1)} KB) attach hui.` };
  }

  function extractKeywords(text) {
    const stop = new Set(['the','and','for','with','this','that','from','hai','hain','mein','aur','kar','ki','ka','ke','ko','se','par','ek','bhi','toh','nahi','kya']);
    const counts = new Map();
    for (const w of String(text).toLowerCase().match(/[a-zA-Z\u0900-\u097F]{3,}/g) || []) {
      if (!stop.has(w)) counts.set(w, (counts.get(w) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  }

  // Natural DOB parser (supports "15 August 1998", "15/08/1998", "1998-08-15")
  function parseDob(text) {
    let m = text.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    m = text.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
    if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    m = text.match(/(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})/);
    if (m && m[2].toLowerCase() in MONTHS) return new Date(Number(m[3]), MONTHS[m[2].toLowerCase()], Number(m[1]));
    return null;
  }

  function calcAgeText(dob) {
    if (!dob || Number.isNaN(dob.getTime())) return null;
    const now = new Date();
    let yrs = now.getFullYear() - dob.getFullYear();
    let mos = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();
    if (days < 0) { mos--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (mos < 0) { yrs--; mos += 12; }
    const nextBday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextBday < new Date(now.getFullYear(), now.getMonth(), now.getDate())) nextBday.setFullYear(now.getFullYear() + 1);
    const daysLeft = Math.round((nextBday - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    return { yrs, mos, days, daysLeft };
  }

  // Multiple Named Timers & Clock Alarms Manager
  function formatClock(totalSec) {
    const s = Math.max(0, Math.round(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return hrs > 0
      ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function addNamedTimer(label, minutes, type = 'timer', targetMs = null) {
    const id = 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
    const durSec = targetMs ? Math.max(1, Math.round((targetMs - Date.now()) / 1000)) : Math.max(1, Math.round(minutes * 60));
    const endAt = targetMs || (Date.now() + durSec * 1000);
    state.timers.unshift({ id, label: label || (type === 'alarm' ? 'Alarm' : 'Timer'), type, totalSec: durSec, remainSec: durSec, endAt, running: true, ringing: false });
    saveJson(STORAGE_KEYS.timers, state.timers);
    renderMultiTimers();
    ensureTicker();
    return state.timers[0];
  }

  function addClockAlarm(hh, mm, label = 'Alarm') {
    const target = new Date();
    target.setHours(hh, mm, 0, 0);
    if (target.getTime() <= Date.now()) target.setDate(target.getDate() + 1);
    return addNamedTimer(`${label} (${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')})`, 0, 'alarm', target.getTime());
  }

  function ensureTicker() {
    if (state.tickerId) return;
    state.tickerId = setInterval(() => {
      let changed = false;
      const now = Date.now();
      for (const tm of state.timers) {
        if (!tm.running || tm.ringing) continue;
        const left = Math.max(0, Math.round((tm.endAt - now) / 1000));
        if (left !== tm.remainSec) { tm.remainSec = left; changed = true; }
        if (left <= 0) {
          tm.running = false;
          tm.ringing = true;
          changed = true;
          playSound('alarm');
          showToast(`⏰ ${tm.label} poora ho gaya!`);
          sendBrowserNotification('Sahayak AI Reminder', `${tm.label} poora ho gaya hai!`);
          speakVaReply(`${tm.label} poora ho gaya hai!`);
        }
      }
      if (changed) {
        saveJson(STORAGE_KEYS.timers, state.timers);
        renderMultiTimers();
      }
      if (!state.timers.some((t) => t.running)) {
        clearInterval(state.tickerId);
        state.tickerId = null;
      }
    }, 1000);
  }

  function renderMultiTimersInto(container) {
    if (!container) return;
    container.replaceChildren();
    if (!state.timers.length) {
      const p = document.createElement('p');
      p.className = 'muted-note';
      p.textContent = 'Koi active timer ya alarm nahi hai. Voice se bolein: "Chai ke liye 5 minute ka timer lagao".';
      container.appendChild(p);
      return;
    }
    for (const tm of state.timers) {
      const row = document.createElement('div');
      row.className = 'timer-item' + (tm.ringing ? ' is-ringing' : '');
      const left = document.createElement('div'); left.className = 'timer-item-left';
      const name = document.createElement('span'); name.className = 'timer-item-name'; name.textContent = `${tm.type === 'alarm' ? '⏰' : '⏱️'} ${tm.label}`;
      const sub = document.createElement('span'); sub.className = 'timer-item-sub'; sub.textContent = tm.ringing ? 'Time up! Ringing…' : tm.running ? 'Running' : 'Paused';
      left.append(name, sub);

      const clock = document.createElement('span'); clock.className = 'timer-item-clock'; clock.textContent = tm.ringing ? '00:00' : formatClock(tm.remainSec);

      const acts = document.createElement('div'); acts.className = 'timer-item-actions';
      if (tm.ringing) {
        const stopBtn = document.createElement('button'); stopBtn.type = 'button'; stopBtn.className = 'btn-danger'; stopBtn.textContent = 'Dismiss';
        stopBtn.onclick = () => { state.timers = state.timers.filter((x) => x.id !== tm.id); saveJson(STORAGE_KEYS.timers, state.timers); renderMultiTimers(); };
        acts.appendChild(stopBtn);
      } else {
        const pp = document.createElement('button'); pp.type = 'button'; pp.className = 'btn-secondary'; pp.textContent = tm.running ? 'Pause' : 'Resume';
        pp.onclick = () => {
          if (tm.running) { tm.running = false; tm.remainSec = Math.max(0, Math.round((tm.endAt - Date.now()) / 1000)); }
          else { tm.running = true; tm.endAt = Date.now() + tm.remainSec * 1000; ensureTicker(); }
          saveJson(STORAGE_KEYS.timers, state.timers); renderMultiTimers();
        };
        acts.appendChild(pp);
      }
      const del = document.createElement('button'); del.type = 'button'; del.className = 'icon-btn'; del.textContent = '×';
      del.setAttribute('aria-label', `Delete ${tm.label}`);
      del.onclick = () => { state.timers = state.timers.filter((x) => x.id !== tm.id); saveJson(STORAGE_KEYS.timers, state.timers); renderMultiTimers(); };
      acts.appendChild(del);

      row.append(left, clock, acts);
      container.appendChild(row);
    }
  }

  function renderMultiTimers() {
    renderMultiTimersInto($('#timers-list-voice'));
    renderMultiTimersInto($('#timers-list-tools'));
  }

  function describeActiveTimers() {
    const active = state.timers.filter((t) => t.running || t.ringing);
    if (!active.length) return 'Abhi koi active timer ya alarm nahi chal raha hai.';
    return active.map((t) => t.ringing ? `${t.label} baj raha hai` : `${t.label}: ${formatClock(t.remainSec)} bache hain`).join('. ');
  }

  // Custom Voice Shortcuts / Macros Runner
  function getIstDate() {
    return new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function getIstTime() {
    return new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
  }
  function getPendingTasksSummary() {
    const open = state.items.filter((x) => x.type === 'task' && !x.done);
    if (!open.length) return 'Aaj koi pending task nahi hai.';
    return `Aapke ${open.length} pending tasks hain: ` + open.slice(0, 6).map((t, i) => `${i + 1}. ${t.text}`).join(', ');
  }

  // Phase-3: Browser Notifications, Expense/Budget Tracker, Habits, Flashcards & Language Copy
  function getTodayKey() {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  }
  function getMonthKey() {
    return getTodayKey().slice(0, 7);
  }
  function shiftIsoDay(iso, deltaDays) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
    return dt.toISOString().slice(0, 10);
  }

  function updateNotifBtn() {
    const btn = $('#notif-perm-btn');
    if (!btn) return;
    if (typeof Notification === 'undefined') {
      btn.textContent = 'Alerts N/A';
      btn.disabled = true;
      return;
    }
    state.notifEnabled = Notification.permission === 'granted';
    btn.disabled = false;
    btn.textContent = state.notifEnabled ? 'Alerts ON 🔔' : Notification.permission === 'denied' ? 'Alerts Blocked' : 'Enable Alerts';
  }
  function sendBrowserNotification(title, body) {
    try {
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        new Notification(title, { body });
      }
    } catch {}
  }

  function guessExpenseCategory(note, type = 'expense') {
    if (type === 'income') return 'Salary';
    const l = String(note || '').toLowerCase();
    if (/(chai|coffee|food|lunch|dinner|breakfast|khana|snack|pizza|burger|sabzi|milk|doodh|grocery|ration)/.test(l)) return 'Food';
    if (/(petrol|diesel|fuel|auto|cab|uber|ola|metro|bus|train|ticket|travel|toll)/.test(l)) return 'Travel';
    if (/(bill|rent|recharge|wifi|electric|bijli|gas|emi|mobile|internet|water)/.test(l)) return 'Bills';
    if (/(shop|clothes|kapde|amazon|flipkart|shoes|gift|buy|order)/.test(l)) return 'Shopping';
    if (/(doctor|medicine|dawai|gym|health|hospital|test)/.test(l)) return 'Health';
    if (/(book|course|exam|fee|class|study|padhai|pen|copy)/.test(l)) return 'Study';
    if (/(salary|freelance|bonus|income|aamdani|profit|payment)/.test(l)) return 'Salary';
    return 'Other';
  }

  function addTx(type, amount, category, note) {
    const amt = Math.round(Number(amount) * 100) / 100;
    if (!Number.isFinite(amt) || amt <= 0) return null;
    const cleanNote = String(note || category || (type === 'income' ? 'Income' : 'Expense')).trim().slice(0, 80);
    const tx = {
      id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      type: type === 'income' ? 'income' : 'expense',
      amount: amt,
      category: category || guessExpenseCategory(cleanNote, type),
      note: cleanNote,
      date: getTodayKey(),
    };
    state.txs.unshift(tx);
    saveJson(STORAGE_KEYS.txs, state.txs);
    renderExpenses();
    return tx;
  }

  function getMonthExpenseSummary() {
    const month = getMonthKey();
    const today = getTodayKey();
    let monthIncome = 0;
    let monthExpense = 0;
    let todayExpense = 0;
    const byCat = {};
    for (const tx of state.txs) {
      if (!String(tx.date || '').startsWith(month)) continue;
      if (tx.type === 'income') {
        monthIncome += Number(tx.amount) || 0;
      } else {
        const a = Number(tx.amount) || 0;
        monthExpense += a;
        if (tx.date === today) todayExpense += a;
        const c = tx.category || 'Other';
        byCat[c] = (byCat[c] || 0) + a;
      }
    }
    const budget = Math.max(100, Number(state.budget) || 15000);
    const pct = Math.round((monthExpense / budget) * 100);
    return { monthIncome, monthExpense, balance: monthIncome - monthExpense, todayExpense, byCat, budget, pct };
  }

  function getExpenseSummaryText() {
    const s = getMonthExpenseSummary();
    return `Aaj ka kharcha: **₹${formatINR(s.todayExpense)}** · Is mahine ka total: **₹${formatINR(s.monthExpense)}** / ₹${formatINR(s.budget)} (${s.pct}%) · Income: ₹${formatINR(s.monthIncome)}.`;
  }

  function renderExpenses() {
    if (!$('#kpi-income')) return;
    const s = getMonthExpenseSummary();
    $('#kpi-income').textContent = `₹${formatINR(s.monthIncome)}`;
    $('#kpi-expense').textContent = `₹${formatINR(s.monthExpense)}`;
    $('#kpi-balance').textContent = `${s.balance < 0 ? '-' : ''}₹${formatINR(Math.abs(s.balance))}`;
    $('#budget-label').textContent = `Monthly Budget: ₹${formatINR(s.budget)} (${s.pct}% used)`;
    if ($('#budget-input') && document.activeElement !== $('#budget-input')) $('#budget-input').value = String(s.budget);
    const fill = $('#budget-fill');
    if (fill) {
      fill.style.width = `${Math.min(100, Math.max(0, s.pct))}%`;
      fill.classList.toggle('is-warn', s.pct >= 80 && s.pct <= 100);
      fill.classList.toggle('is-over', s.pct > 100);
    }

    const catWrap = $('#cat-bars');
    if (catWrap) {
      catWrap.replaceChildren();
      const entries = Object.entries(s.byCat).sort((a, b) => b[1] - a[1]);
      if (entries.length) {
        const maxVal = entries[0][1] || 1;
        for (const [cat, amt] of entries) {
          const row = document.createElement('div'); row.className = 'cat-bar-row';
          const lbl = document.createElement('span'); lbl.textContent = cat;
          const track = document.createElement('div'); track.className = 'cat-bar-track';
          const bar = document.createElement('div'); bar.className = 'cat-bar-fill'; bar.style.width = `${Math.max(4, Math.round((amt / maxVal) * 100))}%`;
          track.appendChild(bar);
          const val = document.createElement('span'); val.style.textAlign = 'right'; val.style.fontVariantNumeric = 'tabular-nums'; val.textContent = `₹${formatINR(amt)}`;
          row.append(lbl, track, val);
          catWrap.appendChild(row);
        }
      }
    }

    const ul = $('#tx-list');
    if (ul) {
      ul.replaceChildren();
      const q = ($('#tx-search')?.value || '').trim().toLowerCase();
      const catFilter = $('#tx-cat-filter')?.value || 'all';
      const filtered = state.txs.filter((tx) => {
        if (catFilter !== 'all' && tx.category !== catFilter) return false;
        if (q && !`${tx.note} ${tx.category} ${tx.date} ${tx.amount}`.toLowerCase().includes(q)) return false;
        return true;
      });
      if (!filtered.length) {
        const li = document.createElement('li'); li.className = 'muted-note';
        li.textContent = state.txs.length ? 'Is filter ke liye koi transaction nahi mila.' : 'Abhi koi transaction nahi hai. Upar form se ya voice se add karein!';
        ul.appendChild(li);
      } else {
        for (const tx of filtered.slice(0, 50)) {
          const li = document.createElement('li'); li.className = 'tx-item';
          const left = document.createElement('div'); left.style.minWidth = '0';
          const title = document.createElement('div'); title.style.fontWeight = '600'; title.style.fontSize = '13.5px'; title.textContent = tx.note;
          const meta = document.createElement('div'); meta.className = 'card-desc'; meta.textContent = `${tx.category} · ${tx.date}`;
          left.append(title, meta);
          const right = document.createElement('div'); right.style.display = 'flex'; right.style.alignItems = 'center'; right.style.gap = '8px';
          const amt = document.createElement('span'); amt.className = `tx-amt ${tx.type === 'income' ? 'is-income' : 'is-expense'}`;
          amt.textContent = `${tx.type === 'income' ? '+' : '-'}₹${formatINR(tx.amount)}`;
          const del = document.createElement('button'); del.type = 'button'; del.className = 'icon-btn'; del.textContent = '×';
          del.setAttribute('aria-label', `Delete ${tx.note}`);
          del.onclick = () => {
            state.lastDeletedTx = tx;
            state.txs = state.txs.filter((x) => x.id !== tx.id);
            saveJson(STORAGE_KEYS.txs, state.txs);
            renderExpenses();
            showToast('Deleted! Wapas laane ke liye "undo delete" bolein.');
          };
          right.append(amt, del);
          li.append(left, right);
          ul.appendChild(li);
        }
      }
    }
    if (typeof renderInsights === 'function') renderInsights();
  }

  function exportExpensesCsv() {
    if (!state.txs.length) return showToast('Export karne ke liye koi transaction nahi hai.');
    const csvCell = (v) => {
      let s = String(v ?? '');
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
      return `"${s.replace(/"/g, '""')}"`;
    };
    const rows = ['Date,Type,Category,Amount,Note'].concat(
      state.txs.map((t) => [t.date, t.type, t.category, t.amount, t.note].map(csvCell).join(','))
    );
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = `sahayak-kharcha-${getMonthKey()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    showToast('CSV exported!');
  }

  function calcStreak(doneDates) {
    const set = new Set(Array.isArray(doneDates) ? doneDates : []);
    let cursor = getTodayKey();
    if (!set.has(cursor)) cursor = shiftIsoDay(cursor, -1);
    let streak = 0;
    while (set.has(cursor)) { streak++; cursor = shiftIsoDay(cursor, -1); }
    return streak;
  }

  function getHabitsSummary() {
    const today = getTodayKey();
    if (!state.habits.length) return 'Abhi koi daily habit add nahi hai.';
    const done = state.habits.filter((h) => (h.doneDates || []).includes(today));
    const lines = state.habits.map((h) => {
      const ok = (h.doneDates || []).includes(today);
      const st = calcStreak(h.doneDates);
      return `${ok ? '✅' : '⬜'} ${h.name} (${st}d streak)`;
    });
    return `Aaj ki Habits (**${done.length}/${state.habits.length}** done): ${lines.join(' · ')}`;
  }

  function toggleHabit(habit, done) {
    const today = getTodayKey();
    const set = new Set(Array.isArray(habit.doneDates) ? habit.doneDates : []);
    if (done) set.add(today); else set.delete(today);
    habit.doneDates = [...set].sort().slice(-120);
    saveJson(STORAGE_KEYS.habits, state.habits);
    renderHabits();
    if (typeof renderInsights === 'function') renderInsights();
  }

  function renderHabits() {
    const ul = $('#habit-list');
    if (!ul) return;
    const today = getTodayKey();
    const doneCount = state.habits.filter((h) => (h.doneDates || []).includes(today)).length;
    if ($('#habit-today-label')) $('#habit-today-label').textContent = `${today} · ${doneCount}/${state.habits.length} done`;
    ul.replaceChildren();
    if (!state.habits.length) {
      const li = document.createElement('li'); li.className = 'muted-note'; li.textContent = 'Koi habit nahi hai. Upar form se add karein!'; ul.appendChild(li); return;
    }
    for (const h of state.habits) {
      const isDone = (h.doneDates || []).includes(today);
      const streak = calcStreak(h.doneDates);
      const li = document.createElement('li'); li.className = 'habit-item';
      const left = document.createElement('div'); left.className = 'habit-left';
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = isDone;
      cb.setAttribute('aria-label', `Mark ${h.name} complete`);
      cb.onchange = () => { toggleHabit(h, cb.checked); if (cb.checked) playSound('ok'); };
      const lbl = document.createElement('span'); lbl.style.fontWeight = '600'; lbl.style.textDecoration = isDone ? 'line-through' : 'none'; lbl.textContent = h.name;
      left.append(cb, lbl);
      const right = document.createElement('div'); right.style.display = 'flex'; right.style.alignItems = 'center'; right.style.gap = '6px';
      const badge = document.createElement('span'); badge.className = 'habit-streak'; badge.textContent = `🔥 ${streak}d`;
      const del = document.createElement('button'); del.type = 'button'; del.className = 'icon-btn'; del.textContent = '×';
      del.setAttribute('aria-label', `Delete ${h.name}`);
      del.onclick = () => { state.habits = state.habits.filter((x) => x.id !== h.id); saveJson(STORAGE_KEYS.habits, state.habits); renderHabits(); if (typeof renderInsights === 'function') renderInsights(); };
      right.append(badge, del);
      li.append(left, right);
      ul.appendChild(li);
    }
  }

  function renderFlashcard() {
    if (!$('#fc-text')) return;
    if (!state.cards.length) {
      $('#fc-progress').textContent = '0 / 0';
      $('#fc-side').textContent = 'Empty';
      $('#fc-text').textContent = 'Naya flashcard neeche form se add karein!';
      return;
    }
    state.fcIndex = ((state.fcIndex % state.cards.length) + state.cards.length) % state.cards.length;
    const card = state.cards[state.fcIndex];
    $('#fc-progress').textContent = `${state.fcIndex + 1} / ${state.cards.length} · ✅ ${card.mastered || 0}`;
    $('#fc-side').textContent = state.fcFlipped ? 'Answer · Tap to show Question' : 'Question · Tap to Flip';
    $('#fc-text').textContent = state.fcFlipped ? card.a : card.q;
    if ($('#fc-flip-btn')) $('#fc-flip-btn').textContent = state.fcFlipped ? 'Show Question' : 'Show Answer';
  }
  function flipFlashcard() {
    if (!state.cards.length) return;
    state.fcFlipped = !state.fcFlipped;
    renderFlashcard();
  }
  function stepFlashcard(delta) {
    if (!state.cards.length) return;
    state.fcIndex = (state.fcIndex + delta + state.cards.length) % state.cards.length;
    state.fcFlipped = false;
    renderFlashcard();
  }

  function applyLanguageCopy(lang) {
    const copy = LANG_COPY[lang] || LANG_COPY.hinglish;
    const hero = $('.empty-heading');
    if (hero) hero.textContent = copy.hero;
    const inp = $('#chat-input');
    if (inp) inp.placeholder = copy.composer;
    const tr = $('#va-transcript');
    if (tr && !va.listening && !va.speaking && !va.lastReply) tr.textContent = copy.vaIdle;
  }

  // Phase-4: 7-Day Insights, Full JSON Backup/Restore & Stopwatch
  function getDayShortLabel(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' });
  }
  function getInsightsData() {
    const today = getTodayKey();
    const days = [];
    for (let i = 6; i >= 0; i--) days.push(shiftIsoDay(today, -i));
    const daySpend = days.map((iso) => {
      let sum = 0;
      for (const tx of state.txs) {
        if (tx.type !== 'income' && tx.date === iso) sum += Number(tx.amount) || 0;
      }
      return { iso, label: getDayShortLabel(iso), amount: Math.round(sum * 100) / 100 };
    });
    const weekSpendTotal = daySpend.reduce((acc, d) => acc + d.amount, 0);
    const totalHabitSlots = state.habits.length * 7;
    let doneHabitSlots = 0;
    let bestStreak = 0;
    for (const h of state.habits) {
      const set = new Set(Array.isArray(h.doneDates) ? h.doneDates : []);
      for (const iso of days) if (set.has(iso)) doneHabitSlots++;
      const st = calcStreak(h.doneDates);
      if (st > bestStreak) bestStreak = st;
    }
    const habitRate = totalHabitSlots ? Math.round((doneHabitSlots / totalHabitSlots) * 100) : 0;
    const tasks = state.items.filter((x) => x.type === 'task');
    const tasksDone = tasks.filter((x) => x.done).length;
    const cardsMastered = state.cards.reduce((acc, c) => acc + (Number(c.mastered) || 0), 0);
    return { daySpend, weekSpendTotal, habitRate, bestStreak, tasksDone, tasksTotal: tasks.length, cardsMastered };
  }
  function getInsightsSummaryText() {
    const d = getInsightsData();
    const s = getMonthExpenseSummary();
    return [
      `Sahayak AI Daily Report (${getTodayKey()})`,
      `- Aaj ka Kharcha: ₹${formatINR(s.todayExpense)} | 7-Day: ₹${formatINR(d.weekSpendTotal)}`,
      `- Monthly Budget: ₹${formatINR(s.monthExpense)} / ₹${formatINR(s.budget)} (${s.pct}%)`,
      `- 7-Day Habit Rate: ${d.habitRate}% | Best Streak: ${d.bestStreak}d`,
      `- Tasks Done: ${d.tasksDone}/${d.tasksTotal} | Flashcard Masteries: ${d.cardsMastered}`,
    ].join('\n');
  }
  function renderInsights() {
    if (!$('#ins-chart')) return;
    const d = getInsightsData();
    $('#ins-habit-pct').textContent = `${d.habitRate}%`;
    $('#ins-streak').textContent = `${d.bestStreak}d`;
    $('#ins-tasks').textContent = `${d.tasksDone}/${d.tasksTotal}`;
    $('#ins-cards').textContent = String(d.cardsMastered);
    const wrap = $('#ins-chart');
    wrap.replaceChildren();
    const maxAmt = Math.max(100, ...d.daySpend.map((x) => x.amount));
    for (const row of d.daySpend) {
      const col = document.createElement('div'); col.className = 'bar-col';
      const amt = document.createElement('span'); amt.className = 'bar-amt';
      amt.textContent = row.amount > 0 ? (row.amount >= 1000 ? `${(row.amount / 1000).toFixed(1)}k` : String(Math.round(row.amount))) : '0';
      const track = document.createElement('div'); track.className = 'bar-track'; track.title = `${row.iso}: ₹${formatINR(row.amount)}`;
      const fill = document.createElement('div'); fill.className = 'bar-fill';
      fill.style.height = row.amount > 0 ? `${Math.max(6, Math.round((row.amount / maxAmt) * 100))}%` : '0%';
      track.appendChild(fill);
      const day = document.createElement('span'); day.className = 'bar-day'; day.textContent = row.label;
      col.append(amt, track, day);
      wrap.appendChild(col);
    }
  }

  function validateBackupPayload(obj) {
    if (!obj || typeof obj !== 'object' || obj.app !== 'sahayak-ai') {
      throw new Error('Invalid Sahayak AI backup file.');
    }
    const safeArr = (x, cap = 500) => (Array.isArray(x) ? x.slice(0, cap) : null);
    return {
      chats: safeArr(obj.chats, 200),
      items: safeArr(obj.items ?? obj.notes, 500),
      txs: safeArr(obj.txs, 2000),
      habits: safeArr(obj.habits, 100),
      cards: safeArr(obj.cards, 500),
      macros: safeArr(obj.macros, 100),
      budget: Number.isFinite(Number(obj.budget)) && Number(obj.budget) >= 100 ? Math.round(Number(obj.budget)) : null,
      currencyRates: (obj.currencyRates && typeof obj.currencyRates === 'object') ? obj.currencyRates : (obj.rates && typeof obj.rates === 'object') ? obj.rates : null,
      prefs: obj.prefs && typeof obj.prefs === 'object' ? obj.prefs : null,
      lang: typeof obj.lang === 'string' && obj.lang in LANG_COPY ? obj.lang : null,
    };
  }
  function exportBackupJson() {
    const payload = {
      app: 'sahayak-ai',
      version: '4.0.0',
      exportedAt: new Date().toISOString(),
      chats: state.chats,
      items: state.items,
      prefs: state.prefs,
      currencyRates: state.currencyRates,
      macros: state.macros,
      txs: state.txs,
      budget: state.budget,
      habits: state.habits,
      cards: state.cards,
    };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }));
    a.download = `sahayak-backup-${getTodayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    playSound('ok');
    showToast('Full backup JSON downloaded!');
  }
  async function importBackupJson(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { playSound('error'); return showToast('Backup file 5 MB se chhoti honi chahiye.'); }
    const isoRe = /^\d{4}-\d{2}-\d{2}$/;
    try {
      const parsed = JSON.parse(await file.text());
      const v = validateBackupPayload(parsed);
      let restored = 0;
      if (v.chats) { state.chats = v.chats.filter((c) => c && typeof c.id === 'string' && Array.isArray(c.messages)); saveJson(STORAGE_KEYS.chats, state.chats); state.activeChatId = state.chats[0]?.id || null; restored++; }
      if (v.items) {
        state.items = v.items
          .filter((x) => x && typeof x.text === 'string')
          .map((x) => ({ id: String(x.id || ('i_' + Date.now() + Math.random().toString(36).slice(2, 5))), text: x.text.slice(0, 500), type: x.type === 'note' ? 'note' : 'task', priority: ['high', 'medium', 'low'].includes(x.priority || x.prio) ? (x.priority || x.prio) : 'medium', due: typeof x.due === 'string' ? x.due : '', done: Boolean(x.done) }));
        saveJson(STORAGE_KEYS.items, state.items); restored++;
      }
      if (v.txs) {
        state.txs = v.txs
          .filter((t) => t && Number.isFinite(Number(t.amount)) && Number(t.amount) > 0 && typeof t.date === 'string' && isoRe.test(t.date))
          .map((t) => ({ id: String(t.id || ('tx_' + Date.now() + Math.random().toString(36).slice(2, 5))), type: t.type === 'income' ? 'income' : 'expense', amount: Math.round(Number(t.amount) * 100) / 100, category: String(t.category || 'Other').slice(0, 30), note: String(t.note || 'Expense').slice(0, 80), date: t.date }));
        saveJson(STORAGE_KEYS.txs, state.txs); restored++;
      }
      if (v.habits) {
        state.habits = v.habits
          .filter((h) => h && typeof h.name === 'string')
          .map((h) => ({ id: String(h.id || ('hb_' + Date.now() + Math.random().toString(36).slice(2, 5))), name: h.name.slice(0, 60), doneDates: Array.isArray(h.doneDates) ? h.doneDates.filter((d) => typeof d === 'string' && isoRe.test(d)).slice(-120) : [] }));
        saveJson(STORAGE_KEYS.habits, state.habits); restored++;
      }
      if (v.cards) {
        state.cards = v.cards
          .filter((c) => c && typeof c.q === 'string' && typeof c.a === 'string')
          .map((c) => ({ id: String(c.id || ('fc_' + Date.now() + Math.random().toString(36).slice(2, 5))), q: c.q.slice(0, 500), a: c.a.slice(0, 500), mastered: Math.max(0, Number(c.mastered) || 0) }));
        saveJson(STORAGE_KEYS.cards, state.cards); restored++;
      }
      if (v.macros) { state.macros = v.macros.filter((m) => m && typeof m.trigger === 'string' && typeof m.actions === 'string'); saveJson(STORAGE_KEYS.macros, state.macros); restored++; }
      if (v.budget !== null) { state.budget = v.budget; saveJson(STORAGE_KEYS.budget, state.budget); restored++; }
      if (v.currencyRates) {
        for (const [k, val] of Object.entries(v.currencyRates)) {
          if (k in DEFAULT_INR_RATES && k !== 'INR' && Number.isFinite(Number(val)) && Number(val) > 0) state.currencyRates[k] = Number(val);
        }
        saveJson(STORAGE_KEYS.rates, state.currencyRates);
        restored++;
      }
      if (v.prefs || v.lang) {
        if (v.prefs) {
          state.prefs = Object.assign(state.prefs, {
            mode: typeof v.prefs.mode === 'string' ? v.prefs.mode : state.prefs.mode,
            language: v.prefs.language in LANG_COPY ? v.prefs.language : state.prefs.language,
            userName: typeof v.prefs.userName === 'string' ? v.prefs.userName.slice(0, 30) : state.prefs.userName,
            voiceLang: typeof v.prefs.voiceLang === 'string' ? v.prefs.voiceLang : state.prefs.voiceLang,
            autoSpeak: Boolean(v.prefs.autoSpeak),
            sfxEnabled: v.prefs.sfxEnabled !== false,
          });
        } else if (v.lang) {
          state.prefs.language = v.lang;
        }
        saveJson(STORAGE_KEYS.prefs, state.prefs);
        $('#lang-select').value = state.prefs.language;
        $('#mode-select').value = state.prefs.mode;
        $('#user-name-input').value = state.prefs.userName || '';
        $('#voice-lang-select').value = state.prefs.voiceLang;
        $('#va-lang-select').value = state.prefs.voiceLang;
        $('#autospeak-toggle').checked = Boolean(state.prefs.autoSpeak);
        $('#va-sfx-toggle').checked = state.prefs.sfxEnabled !== false;
        applyLanguageCopy(state.prefs.language);
        restored++;
      }
      renderChatList(); renderMessages(); renderVaLog(); renderSavedItems(); renderExpenses(); renderHabits(); renderFlashcard(); renderMacros(); renderInsights(); updateConverterOutput(); syncRateEditor();
      playSound('ok');
      showToast(`Backup restored (${restored} sections)!`);
    } catch (err) {
      playSound('error');
      showToast(`Restore failed: ${err.message}`);
    }
  }

  function formatSw(ms) {
    const totalTenths = Math.floor(Math.max(0, ms) / 100);
    const tenths = totalTenths % 10;
    const totalSec = Math.floor(totalTenths / 10);
    const secs = totalSec % 60;
    const mins = Math.floor(totalSec / 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
  }
  function renderSw() {
    const el = $('#sw-display');
    if (!el) return;
    const cur = state.sw.running ? state.sw.elapsedMs + (Date.now() - state.sw.startMs) : state.sw.elapsedMs;
    el.textContent = formatSw(cur);
    if ($('#sw-start-btn')) $('#sw-start-btn').textContent = state.sw.running ? 'Pause' : state.sw.elapsedMs > 0 ? 'Resume' : 'Start';
    if ($('#sw-lap-btn')) $('#sw-lap-btn').disabled = !state.sw.running;
    const ul = $('#sw-laps');
    if (ul) {
      ul.replaceChildren();
      state.sw.laps.forEach((lapMs, idx) => {
        const li = document.createElement('li');
        const l1 = document.createElement('span'); l1.textContent = `Lap ${state.sw.laps.length - idx}`;
        const l2 = document.createElement('span'); l2.textContent = formatSw(lapMs);
        li.append(l1, l2); ul.appendChild(li);
      });
    }
  }
  function toggleSw() {
    if (state.sw.running) {
      clearInterval(state.sw.id); state.sw.id = null;
      state.sw.elapsedMs += Date.now() - state.sw.startMs;
      state.sw.running = false;
    } else {
      state.sw.startMs = Date.now(); state.sw.running = true;
      state.sw.id = setInterval(renderSw, 100);
    }
    renderSw();
  }
  function lapSw() {
    if (!state.sw.running) return;
    state.sw.laps.unshift(state.sw.elapsedMs + (Date.now() - state.sw.startMs));
    playSound('start'); renderSw();
  }
  function resetSw() {
    clearInterval(state.sw.id); state.sw.id = null;
    state.sw = { running: false, elapsedMs: 0, startMs: 0, id: null, laps: [] };
    renderSw();
  }

  async function executeMacro(macro) {
    const steps = String(macro.actions || '').split(';').map((s) => s.trim()).filter(Boolean);
    const out = [];
    for (const step of steps) {
      const low = step.toLowerCase();
      if (low === 'date') out.push(`Aaj ki date: **${getIstDate()}**`);
      else if (low === 'time') out.push(`Abhi samay hai: **${getIstTime()}**`);
      else if (low === 'tasks') out.push(getPendingTasksSummary());
      else if (low === 'expense' || low === 'kharcha') out.push(getExpenseSummaryText());
      else if (low === 'habits' || low === 'habit') out.push(getHabitsSummary());
      else if (low === 'notes') {
        const ns = state.items.filter((x) => x.type === 'note');
        out.push(ns.length ? `Saved notes (${ns.length}): ` + ns.slice(0, 5).map((n) => n.text).join(', ') : 'Koi note saved nahi hai.');
      } else if (low === 'timers') out.push(describeActiveTimers());
      else if (low === 'joke') out.push(JOKES[Math.floor(Math.random() * JOKES.length)]);
      else if (low === 'shayari' || low === 'quote') out.push(SHAYARI[Math.floor(Math.random() * SHAYARI.length)]);
      else if (low.startsWith('timer:')) {
        const [, minsStr, nameStr] = step.split(':');
        const mins = Math.max(1, Math.min(180, Number(minsStr) || 25));
        addNamedTimer(nameStr || 'Macro Timer', mins);
        out.push(`${nameStr || 'Focus'} ke liye **${mins} minute** ka timer start ho gaya!`);
      } else if (low.startsWith('say:')) {
        out.push(step.slice(4).trim());
      } else {
        out.push(step);
      }
    }
    const prettyTitle = String(macro.trigger || '').replace(/\b\w/g, (c) => c.toUpperCase());
    return { text: `### ${prettyTitle}\n${out.join('\n\n')}`, source: 'Voice Macro' };
  }

  function renderMacros() {
    const ul = $('#macro-list');
    if (!ul) return;
    ul.replaceChildren();
    if (!state.macros.length) {
      const li = document.createElement('li'); li.className = 'muted-note'; li.textContent = 'Koi custom macro nahi hai.'; ul.appendChild(li); return;
    }
    for (const mac of state.macros) {
      const li = document.createElement('li'); li.className = 'macro-item';
      const info = document.createElement('div'); info.className = 'macro-info';
      const tr = document.createElement('div'); tr.className = 'macro-trigger'; tr.textContent = `"${mac.trigger}"`;
      const ad = document.createElement('div'); ad.className = 'macro-actions-desc'; ad.textContent = mac.actions;
      info.append(tr, ad);
      const btns = document.createElement('div'); btns.className = 'macro-btns';
      const run = document.createElement('button'); run.type = 'button'; run.className = 'btn-secondary'; run.textContent = 'Run';
      run.onclick = () => processVaCommand(mac.trigger);
      const del = document.createElement('button'); del.type = 'button'; del.className = 'icon-btn'; del.textContent = '×';
      del.onclick = () => { state.macros = state.macros.filter((m) => m.id !== mac.id); saveJson(STORAGE_KEYS.macros, state.macros); renderMacros(); };
      btns.append(run, del);
      li.append(info, btns);
      ul.appendChild(li);
    }
  }

  // Natural Currency & Unit Converter in chat/voice
  function tryNaturalConvert(text) {
    const low = text.toLowerCase();
    // "5 km mein kitne meter" / "100 dollar kitne rupaye hote hain"
    let m = low.match(/(-?\d+(?:\.\d+)?)\s*([a-z]+)\s+(?:mein|me|to|in|kitne)\s*(?:kitne\s*)?([a-z]+)/i);
    if (!m) return null;
    const val = Number(m[1]);
    const fromCode = UNIT_ALIASES[m[2].toLowerCase()];
    const toCode = UNIT_ALIASES[m[3].toLowerCase()];
    if (!fromCode || !toCode || fromCode === toCode) return null;
    for (const [cat, def] of Object.entries(UNIT_DEFS)) {
      if (fromCode in def.units && toCode in def.units) {
        const out = convertValue(cat, val, fromCode, toCode);
        const rounded = Math.round(out * (cat === 'currency' ? 100 : 10000)) / (cat === 'currency' ? 100 : 10000);
        return {
          val, fromCode, toCode, out: rounded, cat,
          text: `**${formatINR(val)} ${fromCode} = ${formatINR(rounded)} ${toCode}**${cat === 'currency' ? `\n*(Rate: 1 ${fromCode} ≈ ₹${formatINR(state.currencyRates[fromCode])} · editable)*` : ''}`,
        };
      }
    }
    return null;
  }

  function parseOrdinalIndex(low) {
    if (/\b(?:aakhiri|last)\b/.test(low)) return -1;
    if (/\b(?:pehla|pahla|first|1st|ek|1)\b/.test(low)) return 0;
    if (/\b(?:dusra|doosra|second|2nd|2)\b/.test(low)) return 1;
    if (/\b(?:teesra|tisra|third|3rd|3)\b/.test(low)) return 2;
    if (/\b(?:chautha|fourth|4th|4)\b/.test(low)) return 3;
    if (/\b(?:paanchva|panchva|fifth|5th|5)\b/.test(low)) return 4;
    return 0;
  }

  // Contextual Follow-up Resolver (Phase-2 Pro Feature #3!)
  function tryContextualFollowup(text) {
    const low = text.toLowerCase();
    const lastNum = state.context.lastNumber;

    if (/pichla\s+jawab|last\s+result|pichla\s+result/i.test(low)) {
      if (lastNum !== null) return { text: `Pichla result tha: **${formatINR(lastNum)}**${state.context.lastLabel ? ` (${state.context.lastLabel})` : ''}.`, num: lastNum, label: state.context.lastLabel };
      return { text: 'Abhi koi pichla calculation ya result context mein nahi hai.' };
    }
    if (lastNum === null) return null;

    // Require contextual pronoun/anchor OR unary prefix so "500 add 200" / "200 minus 50" aren't hijacked!
    let m = low.match(/(?:usme|isme)\s+(?:aur\s+)?(-?\d+(?:\.\d+)?)\s*(?:aur\s*)?(?:jod|add)\s*(?:do|karo)?/i)
      || low.match(/^\+\s*(-?\d+(?:\.\d+)?)$/)
      || low.match(/^(?:add|jod)\s+(-?\d+(?:\.\d+)?)(?:\s*(?:aur|more|karo|do))?$/i)
      || low.match(/^(-?\d+(?:\.\d+)?)\s+aur\s+(?:jod|add)\s*(?:do|karo)?$/i);
    if (m) {
      const n = Number(m[1]); const res = lastNum + n;
      return { text: `${formatINR(lastNum)} + ${formatINR(n)} = **${formatINR(res)}**`, num: res, label: `${formatINR(lastNum)} + ${n}` };
    }
    m = low.match(/(?:usme\s+se|isme\s+se)\s+(-?\d+(?:\.\d+)?)\s*(?:ghata|kam|minus|subtract)\s*(?:do|karo)?/i)
      || low.match(/^-\s*(\d+(?:\.\d+)?)$/)
      || low.match(/^(?:minus|subtract|ghata)\s+(\d+(?:\.\d+)?)(?:\s*(?:karo|do))?$/i)
      || low.match(/^(\d+(?:\.\d+)?)\s+kam\s+(?:karo|do)$/i);
    if (m) {
      const n = Number(m[1]); const res = lastNum - n;
      return { text: `${formatINR(lastNum)} − ${formatINR(n)} = **${formatINR(res)}**`, num: res, label: `${formatINR(lastNum)} - ${n}` };
    }
    if (/\b(?:uska|iska|that)\b.*\b(?:aadha|half)\b|^(?:aadha|half)$/i.test(low)) {
      const res = lastNum / 2;
      return { text: `${formatINR(lastNum)} ka aadha = **${formatINR(res)}**`, num: res, label: 'Half' };
    }
    if (/\b(?:uska|iska)\b.*\b(?:dugna|double)\b|^(?:dugna|double)$/i.test(low)) {
      const res = lastNum * 2;
      return { text: `${formatINR(lastNum)} ka dugna = **${formatINR(res)}**`, num: res, label: 'Double' };
    }
    if (/\b(?:triple|tiguna)\b/i.test(low)) {
      const res = lastNum * 3;
      return { text: `${formatINR(lastNum)} ka triple = **${formatINR(res)}**`, num: res, label: 'Triple' };
    }
    m = low.match(/(?:usko|isko)\s*(\d+(?:\.\d+)?)\s*(?:se\s*)?(?:divide|baant|share)\s*(?:karo|do)?|(?:divide\s+by)\s*(\d+(?:\.\d+)?)/i);
    if (m) {
      const d = Number(m[1] || m[2]);
      if (d > 0) { const res = lastNum / d; return { text: `${formatINR(lastNum)} ÷ ${d} = **${formatINR(res)}**`, num: res, label: `÷ ${d}` }; }
    }
    m = low.match(/(?:usko|isko)\s*(\d+(?:\.\d+)?)\s*(?:se\s*)?(?:multiply|guna)\s*(?:karo|do)?|(?:multiply\s+by)\s*(\d+(?:\.\d+)?)/i);
    if (m) {
      const f = Number(m[1] || m[2]); const res = lastNum * f;
      return { text: `${formatINR(lastNum)} × ${f} = **${formatINR(res)}**`, num: res, label: `× ${f}` };
    }
    m = low.match(/(?:us\s*par|is\s*par|usme|uska|iska)\s*(\d+(?:\.\d+)?)\s*(?:%|percent)\s*gst/i);
    if (m) {
      const rate = Number(m[1]); const res = lastNum * (1 + rate / 100);
      return { text: `${formatINR(lastNum)} + ${rate}% GST = **${formatINR(res)}**`, num: res, label: `+${rate}% GST` };
    }
    m = low.match(/(?:us\s*par|is\s*par|usme|uska|iska)\s*(\d+(?:\.\d+)?)\s*(?:%|percent)\s*discount/i);
    if (m) {
      const rate = Number(m[1]); const res = lastNum * (1 - rate / 100);
      return { text: `${formatINR(lastNum)} − ${rate}% discount = **${formatINR(res)}**`, num: res, label: `-${rate}% off` };
    }
    return null;
  }

  function askNextQuiz() {
    const q = QUIZ_BANK[Math.floor(Math.random() * QUIZ_BANK.length)];
    state.activeQuiz = q;
    return `### Quiz Time! (Score: ${state.quizScore})\n**${q.q}**\n${q.opts.map((o) => `- ${o}`).join('\n')}\n\nSirf **A, B, C, ya D** reply karein!`;
  }

  // Main 100% Free Offline Assistant Engine
  async function runSmartAssistant(rawPrompt, attachments, mode, language) {
    const text = String(rawPrompt || '').trim();
    const low = text.toLowerCase();

    if (attachments.length > 0) {
      const reports = []; let swatches = [];
      for (const att of attachments) {
        const rep = await analyzeAttachmentLocally(att);
        reports.push(rep.text);
        if (rep.swatches) swatches = swatches.concat(rep.swatches);
      }
      return { text: reports.join('\n\n'), swatches, source: 'File Analyzer' };
    }

    // Strip wake word if typed/spoken inline
    const cleanedText = text.replace(WAKE_WORD_RE, '').trim();
    const activeText = cleanedText || text;
    const activeLow = activeText.toLowerCase();

    // Stop / interrupt
    if (/^(ruko|stop|chup|band\s+karo|quiet)$/i.test(activeLow)) {
      va.speakGen++;
      va.speaking = false;
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      return { text: 'Theek hai, ruk gaya.', source: 'Voice Assistant', silent: true };
    }

    // Custom Voice Macros (highest priority!)
    const matchedMacro = state.macros.find((m) => activeLow === m.trigger.toLowerCase().trim() || activeLow.startsWith(m.trigger.toLowerCase().trim() + ' '));
    if (matchedMacro) {
      const res = await executeMacro(matchedMacro);
      updateContext(activeText, res.text);
      return res;
    }

    // Undo delete (notes/tasks or last deleted transaction)
    if (/^undo(\s+delete)?$/i.test(activeLow) && state.lastDeletedItems?.length) {
      state.items = state.lastDeletedItems.concat(state.items);
      const count = state.lastDeletedItems.length;
      state.lastDeletedItems = null;
      saveJson(STORAGE_KEYS.items, state.items);
      renderSavedItems();
      return { text: `Undo complete! **${count}** item(s) wapas aa gaye ✅`, source: 'Notes & Tasks' };
    }
    if (/^undo(\s+delete)?$/i.test(activeLow) && state.lastDeletedTx) {
      const tx = state.lastDeletedTx;
      state.lastDeletedTx = null;
      state.txs.unshift(tx);
      saveJson(STORAGE_KEYS.txs, state.txs);
      renderExpenses();
      return { text: `Undo complete! Transaction wapas aa gaya: **${tx.note}** (₹${formatINR(tx.amount)}) ✅`, source: 'Kharcha Tracker' };
    }

    // Active Quiz answer
    if (state.activeQuiz && /^[abcd]$/i.test(activeText)) {
      const pick = activeText.toUpperCase(); const q = state.activeQuiz; state.activeQuiz = null;
      const ok = pick === q.ans; if (ok) state.quizScore++;
      return { text: `${ok ? 'Sahi jawab! 🎉' : `Galat — sahi jawab **${q.ans}** hai.`}\n\n> ${q.exp}\n\n**Score:** ${state.quizScore}`, source: 'Quiz Master' };
    }

    // Contextual follow-ups ("usme 500 aur jod do", "uska aadha kitna hoga")
    const follow = tryContextualFollowup(activeText);
    if (follow) {
      updateContext(activeText, follow.text, follow.num ?? null, follow.label || '');
      return { text: follow.text, source: 'Smart Context' };
    }

    // Memory: user name (Roman + Devanagari)
    const nameMatch = activeText.match(/(?:mera\s+naam|my\s+name\s+is|मेरा\s+नाम)\s+([A-Za-z\u0900-\u097F]{2,25})(?:\s+(?:hai|है))?/i);
    if (nameMatch) {
      state.prefs.userName = nameMatch[1]; saveJson(STORAGE_KEYS.prefs, state.prefs);
      if ($('#user-name-input')) $('#user-name-input').value = state.prefs.userName;
      renderMessages(); renderVaLog();
      const msg = language === 'hindi' ? `याद रख लिया, **${state.prefs.userName}**! 😊` : language === 'english' ? `Got it! I'll remember your name, **${state.prefs.userName}**! 😊` : `Yaad rakh liya, **${state.prefs.userName}**! 😊`;
      return { text: msg, source: 'Memory' };
    }
    if (/mera\s+naam\s+kya|what\s+is\s+my\s+name|मेरा\s+नाम\s+क्या/i.test(activeLow)) {
      if (state.prefs.userName) return { text: language === 'hindi' ? `आपका नाम **${state.prefs.userName}** है! 😄` : `Aapka naam **${state.prefs.userName}** hai! 😄`, source: 'Memory' };
      return { text: language === 'hindi' ? 'मुझे अभी आपका नाम नहीं पता। लिखें: *"मेरा नाम राहुल है"*।' : 'Mujhe abhi aapka naam nahi pata. Bolo: *"Mera naam Rahul hai"*.', source: 'Memory' };
    }
    const greetName = state.prefs.userName ? `, ${state.prefs.userName}` : '';

    // Editable currency rate via voice: "dollar rate 87 set karo"
    const rateSet = activeLow.match(/([a-z]+)\s+rate\s+(-?\d+(?:\.\d+)?)/i);
    if (rateSet) {
      const code = UNIT_ALIASES[rateSet[1]];
      const newRate = Number(rateSet[2]);
      if (code && code !== 'INR' && code in state.currencyRates) {
        if (!Number.isFinite(newRate) || newRate <= 0) {
          return { text: `Rate 0 se zyada hona chahiye (e.g. "${rateSet[1]} rate 87 set karo").`, source: 'Currency Settings' };
        }
        state.currencyRates[code] = newRate;
        saveJson(STORAGE_KEYS.rates, state.currencyRates);
        updateConverterOutput();
        syncRateEditor();
        return { text: `1 **${code}** ka rate ab **₹${formatINR(newRate)}** save ho gaya hai!`, source: 'Currency Settings' };
      }
    }

    // Voice Task & Note CRUD
    if (/mere\s+tasks?\s*(?:padh|sunao|batao|dikhao)|pending\s+tasks?\s*(?:batao|sunao)|^\/tasks$/i.test(activeLow)) {
      const open = state.items.filter((x) => x.type === 'task' && !x.done);
      const reply = open.length
        ? `### Pending Tasks (${open.length})\n` + open.map((t, i) => `${i + 1}. **${t.text}** (${t.priority})`).join('\n')
        : 'Aapka koi pending task nahi hai! Sab complete hai 🎉';
      updateContext(activeText, reply);
      return { text: reply, source: 'Notes & Tasks' };
    }
    if (/mere\s+notes?\s*(?:padh|sunao|batao|dikhao)|^\/notes$/i.test(activeLow)) {
      const ns = state.items.filter((x) => x.type === 'note');
      const reply = ns.length
        ? `### Saved Notes (${ns.length})\n` + ns.map((n, i) => `${i + 1}. ${n.text}`).join('\n')
        : 'Abhi koi note save nahi hai.';
      return { text: reply, source: 'Notes & Tasks' };
    }
    if (/task.*(?:complete|done|khatam)|(?:complete|done)\s+task/i.test(activeLow)) {
      const open = state.items.filter((x) => x.type === 'task' && !x.done);
      if (!open.length) return { text: 'Koi pending task nahi mila complete karne ke liye.', source: 'Notes & Tasks' };
      const idxRaw = parseOrdinalIndex(activeLow);
      const target = idxRaw === -1 ? open[open.length - 1] : open[Math.min(idxRaw, open.length - 1)];
      target.done = true;
      saveJson(STORAGE_KEYS.items, state.items); renderSavedItems();
      return { text: `Done mark kar diya ✅ **${target.text}**`, source: 'Notes & Tasks' };
    }
    if (/saare?\s+notes?\s+delete|sabhi?\s+notes?\s+delete|delete\s+all\s+notes?/i.test(activeLow)) {
      const removed = state.items.filter((x) => x.type === 'note');
      if (!removed.length) return { text: 'Delete karne ke liye koi note nahi hai.', source: 'Notes & Tasks' };
      state.lastDeletedItems = removed;
      state.items = state.items.filter((x) => x.type !== 'note');
      saveJson(STORAGE_KEYS.items, state.items); renderSavedItems();
      return { text: `**${removed.length}** notes delete kar diye gaye. Wapas laane ke liye **"undo delete"** bolein.`, source: 'Notes & Tasks' };
    }
    if (/saare?\s+tasks?\s+delete|sabhi?\s+tasks?\s+delete|delete\s+all\s+tasks?/i.test(activeLow)) {
      const removed = state.items.filter((x) => x.type === 'task');
      if (!removed.length) return { text: 'Delete karne ke liye koi task nahi hai.', source: 'Notes & Tasks' };
      state.lastDeletedItems = removed;
      state.items = state.items.filter((x) => x.type !== 'task');
      saveJson(STORAGE_KEYS.items, state.items); renderSavedItems();
      return { text: `**${removed.length}** tasks delete kar diye gaye. Wapas laane ke liye **"undo delete"** bolein.`, source: 'Notes & Tasks' };
    }

    // Multiple Named Timers & Clock Alarms
    if (/saare?\s+timers?\s*(?:band|delete|cancel)|stop\s+all\s+timers/i.test(activeLow)) {
      state.timers = []; saveJson(STORAGE_KEYS.timers, state.timers); renderMultiTimers();
      return { text: 'Saare timers aur alarms band kar diye gaye.', source: 'Timers' };
    }
    if (/saare?\s+timers?\s*(?:dikhao|batao|sunao)|timers?\s+status/i.test(activeLow)) {
      return { text: describeActiveTimers(), source: 'Timers' };
    }
    const alarmMatch = activeLow.match(/(?:alarm\s*(?:lagao|set)?\s*(?:for)?\s*|subah\s+|shaam\s+|raat\s+)?(\d{1,2}):(\d{2})(?:\s*(am|pm))?/i);
    if (alarmMatch && /\b(?:alarm|baje|subah|shaam|raat)\b/i.test(activeLow)) {
      let hh = Number(alarmMatch[1]); const mm = Number(alarmMatch[2]);
      const mer = (alarmMatch[3] || '').toLowerCase();
      if (mm < 0 || mm > 59 || (mer ? (hh < 1 || hh > 12) : (hh < 0 || hh > 23))) {
        return { text: 'Sahi alarm time dein (00:00 se 23:59 ya 12-hour AM/PM).', source: 'Alarms' };
      }
      if (mer === 'pm' && hh < 12) hh += 12;
      if (mer === 'am' && hh === 12) hh = 0;
      if (/shaam|raat/i.test(activeLow) && hh < 12 && !mer) hh += 12;
      const tm = addClockAlarm(hh, mm, 'Alarm');
      return { text: `⏰ **${tm.label}** set kar diya gaya hai!`, source: 'Alarms' };
    }
    // Named timer: "Chai ke liye 5 minute ka timer lagao"
    const namedTimer = activeText.match(/^([A-Za-z\u0900-\u097F0-9 ]{2,25}?)\s+ke\s+liye\s+(\d+)\s*(?:minute|min|m)\s*(?:ka\s*)?timer/i)
      || activeText.match(/^\/timer\s+([A-Za-z]+)\s+(\d+)$/i);
    if (namedTimer) {
      const label = namedTimer[1].trim(); const mins = Math.max(1, Math.min(180, Number(namedTimer[2]) || 5));
      addNamedTimer(label, mins);
      return { text: `**${label}** ke liye **${mins} minute** ka timer start kar diya gaya! ⏱️`, source: 'Timers' };
    }
    const genericTimer = activeLow.match(/(\d+)\s*(?:minute|min|m)\s*(?:ka\s*)?timer|timer\s*(?:lagao|set|for)?\s*(\d+)/i);
    if (genericTimer || activeLow.startsWith('/timer')) {
      const mins = Math.max(1, Math.min(180, Number(genericTimer?.[1] || genericTimer?.[2] || activeText.slice(6).trim()) || 25));
      addNamedTimer(`Timer (${mins}m)`, mins);
      return { text: `**${mins} minute** ka timer start ho gaya hai! ⏱️`, source: 'Timers' };
    }
    const cancelNamed = activeText.match(/^([A-Za-z0-9 ]+?)\s+ka\s+timer\s+(?:band|cancel|delete)\s+karo/i);
    if (cancelNamed) {
      const q = cancelNamed[1].trim().toLowerCase();
      const before = state.timers.length;
      state.timers = state.timers.filter((t) => !t.label.toLowerCase().includes(q));
      saveJson(STORAGE_KEYS.timers, state.timers); renderMultiTimers();
      return { text: before !== state.timers.length ? `**${cancelNamed[1]}** ka timer band kar diya gaya.` : `"${cancelNamed[1]}" naam ka timer nahi mila.`, source: 'Timers' };
    }

    // Add Task / Note by voice or slash
    const addTaskMatch = activeText.match(/^(?:\/todo|\/task|task\s+add\s+karo|add\s+task|yaad\s+dilana|remind\s+me\s+to)\s+(.+)$/i);
    if (addTaskMatch) {
      const body = addTaskMatch[1].trim();
      addSavedItem({ text: body, type: 'task', priority: 'medium', due: '' });
      return { text: `Task save ho gaya ✅ **${body}**`, source: 'Notes & Tasks' };
    }
    const addNoteMatch = activeText.match(/^(?:\/note|note\s+likho|save\s+note|note\s+add\s+karo)\s+(.+)$/i);
    if (addNoteMatch) {
      const body = addNoteMatch[1].trim();
      addSavedItem({ text: body, type: 'note', priority: 'medium', due: '' });
      return { text: `Note save ho gaya 📝 **${body}**`, source: 'Notes & Tasks' };
    }

    // Date & Time (IST)
    if (/time\s+kya|what\s+time|kitne\s+baje|samay/i.test(activeLow)) {
      return { text: `Abhi India (IST) mein samay hai: **${getIstTime()}**\n📅 ${getIstDate()}`, source: 'Clock' };
    }
    if (/aaj\s+kaunsi\s+date|today'?s?\s+date|tarikh|kaunsa\s+din/i.test(activeLow)) {
      return { text: `Aaj ki date: **${getIstDate()}**`, source: 'Calendar' };
    }

    // Age / DOB (natural Hindi/English!)
    if (/date\s+of\s+birth|dob|umar|age/i.test(activeLow)) {
      const dob = parseDob(activeText);
      if (dob) {
        const age = calcAgeText(dob);
        return {
          text: `### Age Calculator\nAapki umar hai: **${age.yrs} saal, ${age.mos} mahine, ${age.days} din**.\n🎂 Agle birthday mein **${age.daysLeft} din** bache hain!`,
          source: 'Calendar',
        };
      }
    }

    // Natural Unit & Currency Conversion ("5 km mein kitne meter", "100 dollar kitne rupaye")
    if (activeLow.startsWith('/convert ') || /\b(?:kitne|to|in|rupaye|rupees|meter|metre|gram|bigha|gaj|tola|dollar|euro)\b/i.test(activeLow)) {
      const conv = tryNaturalConvert(activeText.replace(/^\/convert\s+/i, ''));
      if (conv) {
        updateContext(activeText, conv.text, conv.out, `${conv.toCode}`);
        return { text: conv.text, source: 'Converter' };
      }
    }

    // Phase-3 Life OS: Expense, Income, Budget, Habits & Flashcards
    const expAdd = activeText.match(/^(?:\/expense|kharcha\s+(?:add\s+karo|likho|hua)?|spent|expense)\s+(?:₹|rs\.?\s*|inr\s*)?(\d+(?:\.\d+)?)\s*(?:rupaye|rs\.?|inr|₹)?\s*(.*)$/i);
    if (expAdd && Number(expAdd[1]) > 0) {
      const amt = Number(expAdd[1]);
      const note = (expAdd[2] || '').trim() || 'Expense';
      const cat = guessExpenseCategory(note, 'expense');
      addTx('expense', amt, cat, note);
      updateContext(activeText, '', amt, `${cat} expense`);
      return { text: `Kharcha save ho gaya! **-₹${formatINR(amt)}** (${cat} · ${note})\n${getExpenseSummaryText()}`, source: 'Kharcha Tracker' };
    }
    const incAdd = activeText.match(/^(?:\/income|income\s+(?:add\s+karo|likho)?|aamdani\s*(?:add\s+karo)?|earned)\s+(?:₹|rs\.?\s*|inr\s*)?(\d+(?:\.\d+)?)\s*(?:rupaye|rs\.?|inr|₹)?\s*(.*)$/i);
    if (incAdd && Number(incAdd[1]) > 0) {
      const amt = Number(incAdd[1]);
      const note = (incAdd[2] || '').trim() || 'Income';
      addTx('income', amt, 'Salary', note);
      updateContext(activeText, '', amt, 'Income');
      return { text: `Income save ho gayi! **+₹${formatINR(amt)}** (${note})\n${getExpenseSummaryText()}`, source: 'Kharcha Tracker' };
    }
    const budSet = activeLow.match(/^(?:\/budget|(?:mera\s+)?budget(?:\s+set\s+karo)?)\s+(?:₹|rs\.?\s*)?(\d+(?:\.\d+)?)(?:\s*(?:set\s+karo|kar\s+do|rupaye))?$/i);
    if (budSet && Number(budSet[1]) >= 100) {
      state.budget = Math.round(Number(budSet[1]));
      saveJson(STORAGE_KEYS.budget, state.budget);
      renderExpenses();
      return { text: `Monthly budget ab **₹${formatINR(state.budget)}** set ho gaya hai!`, source: 'Kharcha Tracker' };
    }
    if (/aaj\s+ka\s+kharcha|monthly\s+budget|budget\s+summary|kitna\s+kharcha|expense\s+summary|^\/expense$/i.test(activeLow)) {
      return { text: `### Kharcha & Budget Summary\n${getExpenseSummaryText()}`, source: 'Kharcha Tracker' };
    }
    if (/habit\s+status|meri\s+habits?|^\/habits$/i.test(activeLow)) {
      return { text: getHabitsSummary(), source: 'Habit Tracker' };
    }
    const habitDoneMatch = activeLow.match(/(?:habit\s+(?:complete|done)\s+(?:karo\s+)?(.+)|(.+?)\s+habit\s+(?:complete|done)(?:\s+karo)?)/i);
    if (habitDoneMatch) {
      const q = (habitDoneMatch[1] || habitDoneMatch[2] || '').trim().toLowerCase();
      const target = state.habits.find((h) => h.name.toLowerCase().includes(q) || (q === 'water' && /paani/i.test(h.name)));
      if (!target) return { text: `"${q}" naam ki koi habit nahi mili. Available: ${state.habits.map((h) => h.name).join(', ')}`, source: 'Habit Tracker' };
      toggleHabit(target, true);
      return { text: `Shabaash! **${target.name}** complete mark ho gayi ✅ (Streak: **${calcStreak(target.doneDates)}d** 🔥)`, source: 'Habit Tracker' };
    }
    if (/flashcard\s+pucho|next\s+card|^\/card$/i.test(activeLow)) {
      if (!state.cards.length) return { text: 'Koi flashcard saved nahi hai.', source: 'Flashcards' };
      stepFlashcard(1);
      const card = state.cards[state.fcIndex];
      return { text: `### Flashcard (${state.fcIndex + 1}/${state.cards.length})\n**Q:** ${card.q}\n\n*(Answer dekhne ke liye "Kharcha & Habits → Study Flashcards" tab kholein: **${card.a}**)*`, source: 'Flashcards' };
    }

    // Phase-4: Daily Insights, Last Expense Delete, SI/CI, Electricity Bill & Backup
    if (/meri\s+report|weekly\s+summary|daily\s+insights?|^\/insights$/i.test(activeLow)) {
      return { text: `### ${getInsightsSummaryText()}`, source: 'Insights' };
    }
    if (/last\s+(?:kharcha|expense|transaction)\s+delete|delete\s+last\s+expense/i.test(activeLow)) {
      const idx = state.txs.findIndex((t) => t.type !== 'income');
      if (idx === -1) return { text: 'Delete karne ke liye koi kharcha nahi mila.', source: 'Kharcha Tracker' };
      const [removed] = state.txs.splice(idx, 1);
      state.lastDeletedTx = removed;
      saveJson(STORAGE_KEYS.txs, state.txs); renderExpenses();
      return { text: `Last kharcha delete kar diya: **${removed.note}** (₹${formatINR(removed.amount)}). Wapas laane ke liye **"undo delete"** bolein.`, source: 'Kharcha Tracker' };
    }
    if (activeLow === '/backup') {
      exportBackupJson();
      return { text: 'Full local JSON backup download ho gaya hai! Restore karne ke liye Settings ya **Kharcha & Habits → Insights & Backup** use karein.', source: 'Backup' };
    }
    if (activeLow.startsWith('/si ') || /^si\s+\d/i.test(activeLow)) {
      const ns = activeText.replace(/^\/?si\s+/i, '').match(/\d+(?:\.\d+)?/g);
      if (ns?.length >= 3) {
        const P = Number(ns[0]), R = Number(ns[1]), T = Number(ns[2]);
        if (P <= 0 || R < 0 || T < 0) return { text: 'SI ke liye Amount > 0 aur Rate/Years >= 0 hone chahiye.', source: 'Finance' };
        const si = (P * R * T) / 100;
        updateContext(activeText, '', P + si, 'SI Total');
        return { text: `### Simple Interest\n- **Interest:** **₹${formatINR(si)}**\n- **Total Amount:** **₹${formatINR(P + si)}** (${R}% × ${T} yr)`, source: 'Finance' };
      }
    }
    if (activeLow.startsWith('/ci ') || /^ci\s+\d/i.test(activeLow)) {
      const ns = activeText.replace(/^\/?ci\s+/i, '').match(/\d+(?:\.\d+)?/g);
      if (ns?.length >= 3) {
        const P = Number(ns[0]), R = Number(ns[1]), T = Number(ns[2]);
        if (P <= 0 || R < 0 || T < 0) return { text: 'CI ke liye Amount > 0 aur Rate/Years >= 0 hone chahiye.', source: 'Finance' };
        const total = P * ((1 + R / 100) ** T);
        const ci = total - P;
        updateContext(activeText, '', Math.round(total), 'CI Total');
        return { text: `### Compound Interest\n- **Interest:** **₹${formatINR(Math.round(ci))}**\n- **Total Amount:** **₹${formatINR(Math.round(total))}** (${R}% × ${T} yr)`, source: 'Finance' };
      }
    }
    const billMatch = activeLow.match(/^(?:\/bill|bill\s*(?:calc)?)\s+(\d+(?:\.\d+)?)(?:\s*(?:units?|u))?(?:\s+(?:at\s+)?(?:₹|rs\.?\s*)?(\d+(?:\.\d+)?))?/i);
    if (billMatch) {
      const units = Number(billMatch[1]);
      const rate = Number(billMatch[2] || 8);
      const est = units * rate;
      updateContext(activeText, '', est, 'Electricity Bill');
      return { text: `### Electricity Bill Estimate\n- **${formatINR(units)} units × ₹${formatINR(rate)}** = **₹${formatINR(est)}**`, source: 'Bill Calc' };
    }

    // Help
    if (activeLow === '/help' || activeLow === 'help') {
      return {
        text: `### Sahayak AI v4.0 Commands (Zero API)\n${SLASH_COMMANDS.map((c) => `- \`${c.cmd.trim()}\` — ${c.desc}`).join('\n')}\n\n**v4.0 Tips:** *"meri report batao"*, *"last kharcha delete karo"*, *"/si 10000 8 2"*, *"/ci 10000 8 2"*, *"/bill 250 8"*, *"/backup"*, *"kharcha add karo 250 chai"*, *"paani habit done"*, *"flashcard pucho"*, *"Good morning"*!`,
        source: 'Help',
      };
    }

    // Math, GST, EMI, SIP, BMI, Split (updates Context lastNumber!)
    const gstSpoken = activeLow.match(/(-?\d+(?:\.\d+)?)\s*(?:mein|me|\+|par)\s*(\d+(?:\.\d+)?)\s*(?:%|percent)\s*gst/i);
    if (gstSpoken) {
      const base = Number(gstSpoken[1]); const rate = Number(gstSpoken[2]);
      const gst = base * (rate / 100); const total = base + gst;
      const out = `₹${formatINR(base)} + ${rate}% GST (₹${formatINR(gst)}) = **₹${formatINR(total)}**`;
      updateContext(activeText, out, total, `+${rate}% GST`);
      return { text: out, source: 'GST Calc' };
    }
    if (/\b(?:plus|minus|times|into|multiplied\s+by|divided\s+by)\b/i.test(activeLow)) {
      const expr = activeLow
        .replace(/kitna\s+hota\s+hai|kitna\s+hai|calculate|what\s+is/gi, '')
        .replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-')
        .replace(/\b(?:times|into|multiplied\s+by)\b/g, '*').replace(/\bdivided\s+by\b/g, '/')
        .replace(/[^\d+\-*/().%\s]/g, '').trim();
      if (expr && /\d/.test(expr) && /[+\-*/]/.test(expr)) {
        try {
          const val = evalMathExpression(expr);
          const out = `Iska jawab hai **${formatINR(val)}** (\`${expr}\`).`;
          updateContext(activeText, out, val, expr);
          return { text: out, source: 'Voice Calc' };
        } catch {}
      }
    }
    if (activeLow.startsWith('/calc ')) {
      try {
        const val = evalMathExpression(activeText.slice(6));
        const out = `**Calculation:** \`${activeText.slice(6)}\`\n\n# ${formatINR(val)}`;
        updateContext(activeText, out, val, activeText.slice(6));
        return { text: out, source: 'Calculator' };
      } catch (err) { return { text: `Parse nahi hua: ${err.message}`, source: 'Calculator' }; }
    }
    if (activeLow.startsWith('/emi ') || /^emi\s+\d/i.test(activeLow)) {
      const nums = activeText.replace(/^\/?emi\s+/i, '').match(/\d+(?:\.\d+)?/g);
      if (nums?.length >= 3) {
        const P = Number(nums[0]), r = Number(nums[1]) / 1200, n = Number(nums[2]);
        if (P <= 0 || n <= 0) return { text: 'EMI ke liye Amount aur Months 0 se bade hone chahiye.', source: 'Finance' };
        const emi = r === 0 ? P / n : (P * r * (1 + r) ** n) / ((1 + r) ** n - 1);
        const total = emi * n;
        const out = `### EMI Breakdown\n- **Monthly EMI:** **₹${formatINR(Math.round(emi))}**\n- **Total Interest:** ₹${formatINR(Math.round(total - P))}\n- **Total Payable:** ₹${formatINR(Math.round(total))}`;
        updateContext(activeText, out, Math.round(emi), 'Monthly EMI');
        return { text: out, source: 'Finance' };
      }
    }
    if (activeLow.startsWith('/sip ') || /^sip\s+\d/i.test(activeLow)) {
      const nums = activeText.replace(/^\/?sip\s+/i, '').match(/\d+(?:\.\d+)?/g);
      if (nums?.length >= 3) {
        const P = Number(nums[0]), r = Number(nums[1]) / 1200, yrs = Number(nums[2]), n = yrs * 12;
        if (P <= 0 || n <= 0) return { text: 'SIP ke liye Amount aur Years 0 se bade hone chahiye.', source: 'Finance' };
        const fv = r === 0 ? P * n : P * (((1 + r) ** n - 1) / r) * (1 + r);
        const out = `### SIP Estimate\n- **Invested:** ₹${formatINR(Math.round(P * n))}\n- **Maturity Value:** **₹${formatINR(Math.round(fv))}**`;
        updateContext(activeText, out, Math.round(fv), 'SIP Maturity');
        return { text: out, source: 'Finance' };
      }
    }
    if (activeLow.startsWith('/bmi ') || /^bmi\s+\d/i.test(activeLow)) {
      const nums = activeText.replace(/^\/?bmi\s+/i, '').match(/\d+(?:\.\d+)?/g);
      if (nums?.length >= 2) {
        const w = Number(nums[0]), h = Number(nums[1]);
        if (w <= 0 || h <= 0) return { text: 'BMI ke liye weight (kg) aur height (cm) 0 se bade hone chahiye.', source: 'Health' };
        const bmi = w / ((h / 100) ** 2);
        const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal ✅' : bmi < 30 ? 'Overweight' : 'Obese';
        return { text: `**BMI:** **${bmi.toFixed(1)}** (${cat})`, source: 'Health' };
      }
    }
    if (activeLow.startsWith('/split ') || /^split\s+\d/i.test(activeLow)) {
      const nums = activeText.replace(/^\/?split\s+/i, '').match(/\d+(?:\.\d+)?/g);
      if (nums?.length >= 2 && Number(nums[1]) > 0) {
        const each = Number(nums[0]) / Number(nums[1]);
        updateContext(activeText, '', each, 'Per person');
        return { text: `₹${formatINR(Number(nums[0]))} ÷ ${nums[1]} = **₹${formatINR(each)} per person**`, source: 'Finance' };
      }
    }

    // Text/Security/Code utilities
    if (activeLow.startsWith('/pass')) {
      const len = Math.max(8, Math.min(40, Number.parseInt(activeText.slice(5), 10) || 16));
      return { text: `Strong ${len}-char password:\n\`\`\`text\n${generatePassword(len, true, true, true)}\n\`\`\``, source: 'Security' };
    }
    if (activeLow.startsWith('/json ')) {
      try { return { text: `Valid JSON ✅\n\`\`\`json\n${JSON.stringify(JSON.parse(activeText.slice(6)), null, 2)}\n\`\`\``, source: 'JSON Tool' }; }
      catch (e) { return { text: `Invalid JSON: ${e.message}`, source: 'JSON Tool' }; }
    }
    if (activeLow.startsWith('/summary ')) {
      const body = activeText.slice(9).trim();
      const sents = body.split(/(?<=[.!?।])\s+/).filter(Boolean).slice(0, 4).map((s) => `- ${s}`);
      const kw = extractKeywords(body).slice(0, 5).map(([w]) => `\`${w}\``).join(', ');
      return { text: `### Summary\n${sents.join('\n')}${kw ? `\n\n**Keywords:** ${kw}` : ''}`, source: 'Text Tool' };
    }
    if (activeLow.startsWith('/keywords ')) {
      return { text: extractKeywords(activeText.slice(10)).map(([w, c]) => `- **${w}** (${c}x)`).join('\n') || 'No keywords.', source: 'Text Tool' };
    }
    if (activeLow.startsWith('/clean ')) {
      const lines = [...new Set(activeText.slice(7).split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean))];
      return { text: `\`\`\`text\n${lines.join('\n')}\n\`\`\``, source: 'Text Tool' };
    }
    if (activeLow.startsWith('/base64enc ')) {
      const bytes = new TextEncoder().encode(activeText.slice(11));
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return { text: `\`\`\`text\n${btoa(bin)}\n\`\`\``, source: 'Utility' };
    }
    if (activeLow.startsWith('/base64dec ')) {
      try {
        const bin = atob(activeText.slice(11).trim());
        return { text: `\`\`\`text\n${new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))}\n\`\`\``, source: 'Utility' };
      } catch { return { text: 'Invalid Base64.', source: 'Utility' }; }
    }
    if (activeLow.startsWith('/regex ')) {
      const parts = activeText.slice(7).split('|');
      if (parts.length < 2) return { text: 'Format: `/regex \\d+ | Order 42 and 99`', source: 'Regex Tool' };
      try {
        const matches = parts.slice(1).join('|').match(new RegExp(parts[0].trim(), 'g')) || [];
        return { text: `Matches (${matches.length}): ${matches.length ? matches.map((x) => `\`${x}\``).join(', ') : 'None'}`, source: 'Regex Tool' };
      } catch (e) { return { text: `Regex error: ${e.message}`, source: 'Regex Tool' }; }
    }

    // Helper: free no-API-key Weather, Wikipedia & Dictionary (works in BOTH web server & Android APK file://!)
    const isHttpOrigin = () => location.protocol === 'http:' || location.protocol === 'https:';
    const hasDevanagari = (s) => /[\u0900-\u097F]/.test(String(s || ''));
    const replyLang = hasDevanagari(activeText) || language === 'hindi' ? 'hindi' : language === 'english' ? 'english' : 'hinglish';

    async function fetchFreeWeather(rawCity) {
      const city = String(rawCity || '').trim().slice(0, 80);
      if (!city) return { text: 'City ka naam dein (e.g. `Delhi ka mausam` ya `/weather Mumbai`).', source: 'Weather' };
      try {
        if (isHttpOrigin()) {
          const r = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
          if (r.ok) {
            const d = await r.json();
            const cond = WMO_CODES[d.current?.weather_code] || '';
            return { text: `### Weather — ${d.location}\n- Temp: **${d.current.temperature_2m}${d.units.temperature_2m}**${cond ? ` · ${cond}` : ''}\n- Humidity: **${d.current.relative_humidity_2m}%** · Wind: **${d.current.wind_speed_10m ?? '—'} km/h**`, source: 'Weather' };
          }
        }
      } catch {}
      try {
        const gUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
        const gRes = await fetch(gUrl, { signal: AbortSignal.timeout(7000) });
        const gData = await gRes.json();
        const place = gData?.results?.[0];
        if (!place) return { text: `"${city}" city nahi mili. Dusra naam try karein.`, source: 'Weather' };
        const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`;
        const wRes = await fetch(wUrl, { signal: AbortSignal.timeout(7000) });
        const wData = await wRes.json();
        const cur = wData?.current;
        if (!cur) throw new Error('No forecast');
        const loc = [place.name, place.admin1, place.country].filter(Boolean).join(', ');
        const cond = WMO_CODES[cur.weather_code] || '';
        return { text: `### Weather — ${loc}\n- Temp: **${cur.temperature_2m}${wData.current_units?.temperature_2m || '°C'}** (Feels like ${cur.apparent_temperature}°C)${cond ? `\n- Condition: **${cond}**` : ''}\n- Humidity: **${cur.relative_humidity_2m}%** · Wind: **${cur.wind_speed_10m} km/h**`, source: 'Weather' };
      } catch { return { text: 'Live weather abhi unreachable hai. Internet connection check karein.', source: 'Weather' }; }
    }

    async function fetchFreeWiki(rawTopic) {
      const q = String(rawTopic || '').trim().slice(0, 100);
      if (!q) return null;
      const wikiHost = hasDevanagari(q) || language === 'hindi' ? 'hi.wikipedia.org' : 'en.wikipedia.org';
      const tryDirectSummary = async (host, title) => {
        const res = await fetch(`https://${host}/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/\s+/g, '_'))}`, { signal: AbortSignal.timeout(7000) });
        if (!res.ok) return null;
        const d = await res.json();
        if (!d?.extract || d.type === 'disambiguation') return null;
        const rawUrl = d.content_urls?.desktop?.page || '';
        const safeUrl = /^https:\/\//i.test(rawUrl) ? rawUrl : '';
        return { title: d.title, extract: d.extract, url: safeUrl };
      };
      try {
        if (isHttpOrigin() && wikiHost === 'en.wikipedia.org') {
          const r = await fetch(`/api/wiki?q=${encodeURIComponent(q)}`);
          if (r.ok) {
            const d = await r.json();
            if (d?.extract) return { text: `### ${d.title}\n${d.extract}${d.url ? `\n\n[Read more](${d.url})` : ''}`, source: 'Wikipedia' };
          }
        }
      } catch {}
      try {
        let hit = await tryDirectSummary(wikiHost, q);
        if (!hit && wikiHost === 'hi.wikipedia.org') hit = await tryDirectSummary('en.wikipedia.org', q);
        if (!hit) {
          const sRes = await fetch(`https://${wikiHost}/w/api.php?action=opensearch&origin=*&limit=1&search=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(7000) });
          const sData = await sRes.json();
          const bestTitle = sData?.[1]?.[0];
          if (bestTitle) hit = await tryDirectSummary(wikiHost, bestTitle);
        }
        if (hit) return { text: `### ${hit.title}\n${hit.extract}${hit.url ? `\n\n[Read more](${hit.url})` : ''}`, source: wikiHost.startsWith('hi.') ? 'Hindi Wiki' : 'Wikipedia' };
      } catch {}
      return null;
    }

    async function fetchFreeDict(rawWord) {
      const word = String(rawWord || '').trim().replace(/[^a-zA-Z-]/g, '');
      if (!word) return { text: 'Valid English word dein (e.g. `/define resilience`).', source: 'Dictionary' };
      try {
        if (isHttpOrigin()) {
          const r = await fetch(`/api/dict?word=${encodeURIComponent(word)}`);
          if (r.ok) {
            const d = await r.json();
            return { text: `### ${d.word}${d.phonetic ? ` (${d.phonetic})` : ''}\n` + d.meanings.map((m) => `- **${m.partOfSpeech}:** ${m.definitions[0]?.definition || ''}`).join('\n'), source: 'Dictionary' };
          }
        }
      } catch {}
      try {
        const resp = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, { signal: AbortSignal.timeout(7000) });
        if (!resp.ok) return { text: `"${word}" dictionary mein nahi mila.`, source: 'Dictionary' };
        const data = await resp.json();
        const entry = data?.[0];
        if (!entry) return null;
        const lines = (entry.meanings || []).slice(0, 3).map((m) => `- **${m.partOfSpeech}:** ${m.definitions?.[0]?.definition || ''}${m.definitions?.[0]?.example ? ` (*"${m.definitions[0].example}"*)` : ''}`);
        return { text: `### ${entry.word}${entry.phonetic ? ` (${entry.phonetic})` : ''}\n${lines.join('\n')}`, source: 'Dictionary' };
      } catch { return { text: 'Dictionary abhi unreachable hai. Internet check karein.', source: 'Dictionary' }; }
    }

    // Explicit free online slash commands (now APK-compatible!)
    if (activeLow.startsWith('/weather ')) return await fetchFreeWeather(activeText.slice(9));
    if (activeLow.startsWith('/wiki ')) {
      const w = await fetchFreeWiki(activeText.slice(6));
      return w || { text: `"${activeText.slice(6).trim()}" par summary nahi mili (ya internet offline hai).`, source: 'Wikipedia' };
    }
    if (activeLow.startsWith('/define ')) return await fetchFreeDict(activeText.slice(8));

    // Devanagari Date/Time quick support
    if (/समय\s*(?:क्या|बताओ)|टाइम\s*(?:क्या|बताओ)|कितने\s*बजे/.test(activeText)) {
      return { text: `अभी इंडिया (IST) में समय है: **${getIstTime()}**\n📅 ${getIstDate()}`, source: 'Clock' };
    }
    if (/आज\s*की\s*तारीख|तारीख\s*बताओ|कौन\s*सा\s*दिन/.test(activeText)) {
      return { text: `आज की तारीख: **${getIstDate()}**`, source: 'Calendar' };
    }
    if (/मदद|सहायता|क्या\s*कर\s*सकते\s*हो/.test(activeText)) {
      return { text: `### मैं आपकी क्या मदद कर सकता हूँ?\n- **बातचीत और ज्ञान:** *"दिल्ली का मौसम"*, *"Taj Mahal kya hai"*, *"resilience meaning"*\n- **हिसाब व फाइनेंस:** \`1000 mein 18% GST\`, \`/emi\`, \`/sip\`, \`12 ka pahada\`\n- **लाइफ OS:** \`kharcha add karo 250 chai\`, \`habit status\`, \`Chai 5m timer\`, \`meri report batao\`\n- **कोडिंग व लेखन:** Top bar se **Coding / Writing / Study / Translator** mode chunein ya \`/help\` likhein!`, source: 'Sahayak Guide' };
    }

    // Fun, Quiz, Riddles & Direct Math
    if (activeLow === '/quiz' || /quiz|क्विज/i.test(activeLow)) return { text: askNextQuiz(), source: 'Quiz Master' };
    if (/paheli|riddle|पहेली/i.test(activeLow)) return { text: RIDDLES[Math.floor(Math.random() * RIDDLES.length)], source: 'Fun Mode' };
    if (/joke|hasao|chutkula|जोक|चुटकुला|हंसाओ|मजाक/i.test(activeLow)) return { text: JOKES[Math.floor(Math.random() * JOKES.length)], source: 'Fun Mode' };
    if (/shayari|quote|motivat|शायरी|मोटिवेट/i.test(activeLow)) return { text: SHAYARI[Math.floor(Math.random() * SHAYARI.length)], source: 'Shayari' };
    if (/toss|coin\s*flip|सिक्का/i.test(activeLow)) return { text: `🪙 Coin Toss: **${Math.random() < 0.5 ? 'Heads (Chit)' : 'Tails (Pat)'}**!`, source: 'Fun Mode' };
    if (/dice|ludo|पासा/i.test(activeLow)) return { text: `🎲 Dice Rolled: **${Math.floor(Math.random() * 6) + 1}**`, source: 'Fun Mode' };
    if (activeLow.startsWith('pick ')) {
      const opts = activeText.slice(5).split(/[,|]/).map((s) => s.trim()).filter(Boolean);
      if (opts.length >= 2) return { text: `Meri choice hai: **${opts[Math.floor(Math.random() * opts.length)]}** 🎯`, source: 'Picker' };
    }
    if (/^[\d\s+\-*/%^().]+$/.test(activeText) && /[+\-*/^%]/.test(activeText)) {
      try {
        const val = evalMathExpression(activeText);
        updateContext(activeText, '', val, activeText);
        return { text: `\`${activeText}\` = **${formatINR(val)}**`, source: 'Calculator' };
      } catch {}
    }

    // Multiplication table: "12 ka pahada", "table of 7", "8 का पहाड़ा"
    const tblMatch = activeText.match(/(?:table\s+(?:of\s+)?(\d{1,3})|(\d{1,3})\s+(?:ka|का)\s+(?:pahada|पहाड़ा|table))/i);
    if (tblMatch) {
      const n = Number(tblMatch[1] || tblMatch[2]);
      if (Number.isFinite(n) && n > 0 && n <= 999) {
        const rows = Array.from({ length: 10 }, (_, i) => `- ${n} × ${i + 1} = **${formatINR(n * (i + 1))}**`).join('\n');
        return { text: `### Table of ${n}\n${rows}`, source: 'Study Helper' };
      }
    }

    // Full forms lookup ("HTML full form", "API ka full form kya hai")
    const ffMatch = activeLow.match(/(?:full\s*form\s+(?:of\s+)?([a-z]{2,8})|([a-z]{2,8})\s+(?:ka\s+)?full\s*form)/i);
    if (ffMatch) {
      const key = (ffMatch[1] || ffMatch[2]).toLowerCase();
      if (FULL_FORMS[key]) return { text: `### ${key.toUpperCase()} Full Form\n**${FULL_FORMS[key]}**`, source: 'Study Helper' };
    }

    // Greetings & Natural Small Talk (Roman + Hindi Devanagari!)
    const greetDeva = /^(?:हेलो|हैलो|हाय|हाई|नमस्ते|नमस्कार|सलाम|राम\s*राम|प्रणाम|सुप्रभात|गुड\s*(?:मॉर्निंग|आफ्टरनून|ईवनिंग|इवनिंग|नाइट))[\s!.,।?]*$/u;
    const greetLatin = /^(?:hi+|he+l+o+|hey+|hlo+|hii+|namaste|namaskar|salam|salaam|ram\s*ram|pranam|sup|yo|gm|gn|good\s*(?:morning|afternoon|evening|night))[\s!.,?]*$/i;
    if (greetDeva.test(activeText) || greetLatin.test(activeText)) {
      const modeTip = mode === 'coding'
        ? (replyLang === 'hindi' ? 'आप **Coding mode** में हैं — JS, Python, SQL, HTML/CSS, Regex ya Git snippets pooch sakte hain!' : 'Aap **Coding mode** mein hain — JS, Python, SQL, HTML/CSS, Regex ya Git code pooch sakte hain!')
        : mode === 'writer'
          ? 'Aap **Writing mode** mein hain — leave application, email, birthday wish, ya Instagram caption likhwa sakte hain!'
          : mode === 'translator'
            ? 'Aap **Translator mode** mein hain — koi bhi Hindi/Hinglish/English sentence ya word likhein translate karne ke liye!'
            : mode === 'study'
              ? 'Aap **Study mode** mein hain — `12 ka pahada`, `HTML full form`, `quiz`, ya `flashcard` try karein!'
              : (replyLang === 'hindi' ? 'आज मैं आपकी क्या मदद करूँ? आप सवाल, मौसम, हिसाब, नोट्स, या कोडिंग पूछ सकते हैं!' : 'Aaj kya kaam hai? Aap sawal, mausam, hisab, notes, timers, ya coding kuch bhi pooch sakte hain!');
      const hello = replyLang === 'hindi' ? `नमस्ते${greetName}! 👋 मैं **Sahayak AI** हूँ।` : replyLang === 'english' ? `Hello${greetName}! 👋 I'm **Sahayak AI**.` : `Namaste${greetName}! 👋 Main **Sahayak AI** hoon.`;
      return { text: `${hello}\n\n${modeTip}`, source: 'Sahayak Chat' };
    }
    if (/kaise\s+ho|kaisi\s+ho|kya\s+haal|how\s+are\s+you|sab\s+theek|कैसे\s*हो|कैसी\s*हो|क्या\s*हाल/i.test(activeText)) {
      return {
        text: replyLang === 'hindi'
          ? `मैं बिल्कुल बढ़िया हूँ${greetName}! 😊 आप बताइए, आज क्या मदद करूँ?`
          : replyLang === 'english'
            ? `I'm doing great${greetName}! 😊 How can I help you today?`
            : `Main bilkul badhiya hoon${greetName}! 😊 Aap batao, aaj kya kaam karein?`,
        source: 'Sahayak Chat',
      };
    }
    if (/tum\s+kaun\s+ho|aap\s+kaun\s+ho|who\s+are\s+you|tera\s+naam|aapka\s+naam|तुम\s*कौन\s*हो|आप\s*कौन\s*हो|तुम्हारा\s*नाम/i.test(activeText)) {
      return {
        text: replyLang === 'hindi'
          ? `मैं **Sahayak AI** हूँ — आपका फ्री, बिना API वाला स्मार्ट वॉइस असिस्टेंट, लाइफ OS और कोडिंग हेल्पर! 🚀`
          : `Main **Sahayak AI** hoon — aapka free, bina API wala Voice Assistant, Daily Life OS, aur smart chat helper! 🚀`,
        source: 'Sahayak Chat',
      };
    }
    if (/kya\s+kar\s+sakte|what\s+can\s+you\s+do|features?\s+batao/i.test(activeLow)) {
      return {
        text: `### Sahayak AI v4.1 Capabilities\n- **Smart Chat & Knowledge:** Hindi/Hinglish/English greetings, live weather (*"Delhi ka mausam"*), Wikipedia (*"what is ISRO"*), dictionary (*"meaning of brave"*)\n- **Coding Helper:** JS, Python, SQL, HTML/CSS, Regex, Git snippets & JSON/Base64 tools\n- **Writing Studio:** Leave/Job application, email, wishes, captions\n- **Life OS & Math:** Kharcha/Budget tracker, habits, flashcards, timers, alarms, GST/EMI/SIP/BMI/unit converter\n- **Tip:** Saare commands ke liye \`/help\` type karein!`,
        source: 'Sahayak Chat',
      };
    }
    if (/^(?:thanks?|thank\s+you|thnx|ty|shukriya|dhanyawad|bahut\s+accha|shabaash|धन्यवाद|शुक्रिया|थैंक्स)[\s!.,।]*$/iu.test(activeText)) {
      return { text: replyLang === 'hindi' ? `आपका स्वागत है${greetName}! 😊 कोई और मदद चाहिए तो बताएं।` : `Welcome${greetName}! 😊 Aur koi madad chahiye to zaroor batayein.`, source: 'Sahayak Chat' };
    }
    if (/^(?:bye|good\s*bye|alvida|tata|see\s+you|बाय|अलविदा|टाटा)[\s!.,।]*$/iu.test(activeText)) {
      return { text: replyLang === 'hindi' ? `बाय${greetName}! 👋 आपका दिन शुभ हो।` : `Bye${greetName}! 👋 Apna khayal rakhna, phir milte hain!`, source: 'Sahayak Chat' };
    }
    if (/^(?:ok+|okay|theek\s+hai|thik\s+hai|accha|achha|nice|cool|great|awesome|mast|badhiya|sahi|ओके|ठीक\s*है|अच्छा|मस्त|बढ़िया)[\s!.,।👍👌]*$/iu.test(activeText)) {
      return { text: replyLang === 'hindi' ? 'ठीक है! 👍 जब भी ज़रूरत हो पूछें।' : 'Badhiya! 👍 Jab bhi kisi cheez ki zaroorat ho, seedha poochein.', source: 'Sahayak Chat' };
    }
    if (/bore\s+ho|sad\s+hoon|udas|tension|stress|stressed|थक|उदास|बोर\s*हो/i.test(activeText)) {
      return {
        text: `Chinta mat karo${greetName}! Ek gehri saans lo 💙 — agar mood fresh karna hai to:\n- \`joke\` — ek mast chutkula suno\n- \`shayari\` — motivation ke liye\n- \`quiz\` — dimaag refresh karne ke liye\n- \`Chai ke liye 5 minute ka timer lagao\` — chhota break le lo!`,
        source: 'Sahayak Care',
      };
    }

    // Dynamic Writing Studio
    if (/birthday\s*wish|जन्मदिन/i.test(activeText)) {
      const who = (activeText.match(/(?:for|dost|friend|liye|लिए)\s+([A-Za-z\u0900-\u097F]+)/i) || [])[1] || 'mere pyaare dost';
      return { text: `### Birthday Wish\nJanamdin mubarak ho, **${who}**! 🎂🎉 Khush raho, swasth raho aur har sapna poora ho! ✨`, source: 'Writing Studio' };
    }
    if (/leave\s+application|chhutti|छुट्टी|leave\s+letter/i.test(activeText)) {
      const reason = (activeText.match(/(?:reason|liye|because)\s+(.+)$/i) || [])[1] || 'personal work';
      return { text: `### Leave Application\n**Subject:** Request for Leave — [Date]\n\nDear [Manager / Principal Name],\nI kindly request leave on **[Date]** due to **${reason}**. I will ensure my urgent work is handled before I step away.\n\nRegards,\n${state.prefs.userName || '[Your Name]'}`, source: 'Writing Studio' };
    }
    if (/job\s*application|cover\s*letter/i.test(activeLow)) {
      const role = (activeText.match(/(?:for|role|liye)\s+([A-Za-z0-9 \-]+)$/i) || [])[1] || 'this role';
      return { text: `### Job Application\n**Subject:** Application for ${role} — ${state.prefs.userName || '[Your Name]'}\n\nDear Hiring Manager,\nI am excited to apply for the **${role}** role. My resume is attached for your review. Looking forward to connecting.\n\nBest regards,\n${state.prefs.userName || '[Your Name]'}`, source: 'Writing Studio' };
    }
    if (/apology\s*(?:email|mail|msg|message)|sorry\s+(?:email|message)/i.test(activeLow)) {
      return { text: `### Apology Message\n**Subject:** Sincere Apologies\n\nHi [Name],\nI sincerely apologize for the delay/inconvenience caused. I am fixing this right away and will update you shortly.\n\nThank you for your patience,\n${state.prefs.userName || '[Your Name]'}`, source: 'Writing Studio' };
    }
    if (/(?:instagram|insta|reel|photo)\s*caption|caption\s*(?:likho|do|chahiye)/i.test(activeLow)) {
      return { text: `### Instagram Captions\n- "Sapne bade rakho, mehnat chupchap karo. ✨🔥"\n- "Simple living, high focus, good vibes only. 🌿"\n- "Aaj ka version kal se behtar. 🚀"\n- "Silence + Consistency = Success. 💯"`, source: 'Writing Studio' };
    }
    if (/(?:thank\s*you|dhanyawad)\s*(?:email|mail|message|letter)/i.test(activeLow)) {
      return { text: `### Thank-You Message\n**Subject:** Thank You!\n\nHi [Name],\nThank you so much for your time and support. I truly appreciate it!\n\nWarm regards,\n${state.prefs.userName || '[Your Name]'}`, source: 'Writing Studio' };
    }

    // Expanded Offline Coding Helper (works in ANY mode, prioritized in Coding mode!)
    if (/phone.*regex|indian.*mobile|password.*validat/i.test(activeLow)) {
      return { text: `### Indian Mobile Regex + Password Validator (JS)\n\`\`\`js\nconst indianPhoneRegex = /^(?:\\+91|91|0)?[6-9]\\d{9}$/;\nconst isStrongPw = (pw) => pw.length >= 8 && /[A-Z]/.test(pw) && /\\d/.test(pw) && /[^A-Za-z0-9]/.test(pw);\n\`\`\``, source: 'Coding Helper' };
    }
    if (/email.*regex|validate.*email/i.test(activeLow)) {
      return { text: `### Email Validator Regex (JS)\n\`\`\`js\nconst emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;\nconsole.log(emailRegex.test("user@example.com")); // true\n\`\`\``, source: 'Coding Helper' };
    }
    if (/fibonacci|prime/i.test(activeLow)) {
      return { text: `### Fibonacci & Prime Check (Python)\n\`\`\`python\ndef fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a; a, b = b, a + b\ndef is_prime(x):\n    return x > 1 and all(x % i for i in range(2, int(x**0.5) + 1))\n\`\`\``, source: 'Coding Helper' };
    }
    if (/debounce|throttle/i.test(activeLow)) {
      return { text: `### Debounce Helper (JavaScript)\n\`\`\`js\nfunction debounce(fn, delay = 300) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\n\`\`\``, source: 'Coding Helper' };
    }
    if (/palindrome|reverse\s+(?:a\s+)?string|factorial/i.test(activeLow)) {
      return { text: `### String & Math Basics (JS)\n\`\`\`js\nconst reverseStr = (s) => [...s].reverse().join('');\nconst isPalindrome = (s) => { const c = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return c === reverseStr(c); };\nconst factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));\n\`\`\``, source: 'Coding Helper' };
    }
    if (/(?:fetch|api\s*call|async\s*await).*code|\bfetch\s*api\b/i.test(activeLow)) {
      return { text: `### Async Fetch Pattern (JavaScript)\n\`\`\`js\nasync function getData(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return res.json();\n}\n\`\`\``, source: 'Coding Helper' };
    }
    if (/flexbox|css\s*grid|center\s*div|responsive\s*card/i.test(activeLow)) {
      return { text: `### Responsive Grid & Centering (CSS)\n\`\`\`css\n.center { display: grid; place-items: center; min-height: 100svh; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }\n\`\`\``, source: 'Coding Helper' };
    }
    if (/\bsql\b|select\s+from|join\s+query|create\s+table/i.test(activeLow)) {
      return { text: `### SQL Starter Queries\n\`\`\`sql\nCREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE);\nSELECT u.name, COUNT(o.id) AS orders\nFROM users u LEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id;\n\`\`\``, source: 'Coding Helper' };
    }
    if (/\bgit\b\s+(?:commands?|help|undo|branch|push|code)/i.test(activeLow) || (mode === 'coding' && /^git$/i.test(activeLow))) {
      return { text: `### Essential Git Commands\n\`\`\`bash\ngit status && git add -A\ngit commit -m "fix: update chat"\ngit checkout -b feature/my-branch\ngit push -u origin feature/my-branch\ngit restore --staged <file>   # unstage\n\`\`\``, source: 'Coding Helper' };
    }
    if (/localstorage\s*(?:code|crud|example)/i.test(activeLow)) {
      return { text: `### localStorage Safe Helper (JS)\n\`\`\`js\nconst save = (k, v) => localStorage.setItem(k, JSON.stringify(v));\nconst load = (k, d = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };\n\`\`\``, source: 'Coding Helper' };
    }

    // Translator mode (offline phrase dict + online dictionary fallback for single words)
    if (activeLow.startsWith('translate') || mode === 'translator') {
      const cleaned = activeText.replace(/^(translate(?:\s+to\s+\w+)?\s*:?)/i, '').trim();
      let out = cleaned;
      let changed = false;
      for (const [src, dst] of PHRASE_DICT) {
        const rx = hasDevanagari(src) ? new RegExp(src, 'g') : new RegExp(`\\b${src}\\b`, 'ig');
        if (rx.test(out)) { out = out.replace(rx, dst); changed = true; }
      }
      if (!changed && /^[a-zA-Z-]{2,30}$/.test(cleaned)) {
        const dictHit = await fetchFreeDict(cleaned);
        if (dictHit && dictHit.text.startsWith('### ')) return dictHit;
      }
      return { text: `### Translation Helper\n- **Input:** ${cleaned}\n- **Output:** ${out}${changed ? '' : '\n*(Offline phrase dict mein exact match nahi mila — `/define <word>` try karein)*'}`, source: 'Translator' };
    }

    // Auto Weather intent ("Delhi ka mausam", "weather in Mumbai", "lucknow weather")
    const wxMatch = activeText.match(/(?:weather\s+(?:in|of|at|for)\s+([A-Za-z\s]{2,35})|([A-Za-z\s]{2,35})\s+(?:ka|ki)\s+(?:mausam|weather)|([A-Za-z\s]{2,35})\s+weather|mausam\s+([A-Za-z\s]{2,35}))/i);
    if (wxMatch) {
      const city = (wxMatch[1] || wxMatch[2] || wxMatch[3] || wxMatch[4] || '').trim();
      if (city && !/^(aaj|kal|kaisa)$/i.test(city)) return await fetchFreeWeather(city);
    }

    // Auto Dictionary intent ("meaning of brave", "brave ka matlab")
    const dictMatch = activeText.match(/(?:meaning\s+of\s+([a-zA-Z-]{2,30})|([a-zA-Z-]{2,30})\s+(?:ka\s+)?(?:meaning|matlab))/i);
    if (dictMatch) return await fetchFreeDict(dictMatch[1] || dictMatch[2]);

    // Auto Wikipedia factual Q&A ("what is X", "who is X", "X kya hai", "X kaun hai", "X के बारे में")
    const wikiQ = activeText.match(/^(?:what\s+is|who\s+is|tell\s+me\s+about|explain)\s+(?:a\s+|an\s+|the\s+)?(.{2,60}?)\??$/i)
      || activeText.match(/^(.{2,50}?)\s+(?:kya\s+hai|kya\s+hota\s+hai|kaun\s+hai|ke\s+baare\s+mein|के\s*बारे\s*में|क्या\s*है|कौन\s*है)\??$/i);
    if (wikiQ) {
      const topic = wikiQ[1].trim();
      const wikiHit = await fetchFreeWiki(topic);
      if (wikiHit) return wikiHit;
    }

    // Mode-aware friendly fallback (never dumps GST spam for normal messages!)
    if (mode === 'coding') {
      return {
        text: replyLang === 'hindi'
          ? `**Coding Mode:** *"${activeText}"* ke liye exact offline snippet abhi nahi mila.\n\nTry karein: \`phone regex\`, \`email regex\`, \`debounce\`, \`fetch api\`, \`palindrome\`, \`fibonacci\`, \`sql join\`, \`flexbox\`, \`git commands\`, \`/json\`, ya \`/regex\`.`
          : `**Coding Mode:** *"${activeText}"* ka exact offline snippet abhi database mein nahi hai.\n\nTry karein: \`phone regex\`, \`email regex\`, \`debounce\`, \`fetch api\`, \`palindrome\`, \`fibonacci\`, \`sql join\`, \`flexbox\`, \`git commands\`, \`/json\`, ya \`/regex\`.`,
        source: 'Coding Helper',
      };
    }
    if (mode === 'writer') {
      return {
        text: `**Writing Mode:** *"${activeText}"* ke liye draft chahiye? Seedha likhein:\n- \`leave application reason fever\`\n- \`job application for Developer\`\n- \`birthday wish for Rahul\`\n- \`apology email\` ya \`instagram caption\``,
        source: 'Writing Studio',
      };
    }
    if (mode === 'study') {
      return {
        text: `**Study Mode:** Is topic par instant help:\n- \`12 ka pahada\` (koi bhi table)\n- \`HTML full form\` / \`what is photosynthesis\`\n- \`quiz\` ya \`flashcard pucho\``,
        source: 'Study Helper',
      };
    }
    return {
      text: replyLang === 'hindi'
        ? `मैं **${activeText}** का सटीक जवाब अभी नहीं ढूंढ पाया${greetName} (ऑफलाइन / नो-API मोड)।\n\nआप ये पूछ सकते हैं:\n- **लाइव जानकारी:** \`Delhi ka mausam\` · \`/wiki Taj Mahal\` · \`/define brave\`\n- **रोज़मर्रा के काम:** \`kharcha add karo 250 chai\` · \`Chai 5m timer\` · \`12 ka pahada\`\n- **सभी कमांड्स:** \`/help\``
        : replyLang === 'english'
          ? `I couldn't find an exact offline answer for **"${activeText}"**${greetName} (zero-API mode).\n\nTry asking:\n- **Live lookup:** \`weather in Delhi\` · \`what is ISRO\` · \`meaning of resilient\`\n- **Daily helpers:** \`/calc 18% of 4500\` · \`/bill 250 8\` · \`/todo Buy milk\`\n- **All commands:** \`/help\``
          : `**"${activeText}"** ka exact offline jawab abhi nahi mila${greetName} (bina API mode).\n\nTry karein:\n- **Live info:** \`Delhi ka mausam\` · \`what is Taj Mahal\` · \`meaning of brave\`\n- **Daily helpers:** \`kharcha add karo 250 chai\` · \`Chai 5m timer\` · \`12 ka pahada\`\n- **All commands:** \`/help\``,
      source: 'Sahayak Chat',
    };
  }

  // Chat UI Helpers
  function getActiveChat() {
    let chat = state.chats.find((c) => c.id === state.activeChatId);
    if (!chat) chat = createNewChat(false);
    return chat;
  }
  function createNewChat(switchView = true) {
    const chat = { id: 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), title: 'New Chat', messages: [], updatedAt: Date.now() };
    state.chats.unshift(chat); state.activeChatId = chat.id;
    saveJson(STORAGE_KEYS.chats, state.chats);
    renderChatList(); renderMessages(); renderVaLog();
    if (switchView) activateView('chat');
    return chat;
  }
  function deleteChat(id) {
    state.chats = state.chats.filter((c) => c.id !== id);
    if (state.activeChatId === id) state.activeChatId = state.chats[0]?.id || null;
    saveJson(STORAGE_KEYS.chats, state.chats); renderChatList(); renderMessages(); renderVaLog();
  }
  function renderChatList() {
    const list = $('#chat-list'); const q = $('#history-search').value.trim().toLowerCase();
    list.replaceChildren();
    const filtered = state.chats.filter((c) => !q || c.title.toLowerCase().includes(q));
    if (!filtered.length) { const li = document.createElement('li'); li.className = 'muted-note'; li.style.padding = '8px'; li.textContent = q ? 'No matching chats' : 'No saved chats yet'; list.appendChild(li); return; }
    for (const chat of filtered) {
      const li = document.createElement('li'); li.className = 'chat-item' + (chat.id === state.activeChatId ? ' is-active' : '');
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'chat-item-btn'; btn.textContent = chat.title;
      btn.onclick = () => { state.activeChatId = chat.id; renderChatList(); renderMessages(); renderVaLog(); activateView('chat'); closeSidebar(); };
      const del = document.createElement('button'); del.type = 'button'; del.className = 'chat-del-btn'; del.textContent = '×';
      del.onclick = (e) => { e.stopPropagation(); deleteChat(chat.id); };
      li.append(btn, del); list.appendChild(li);
    }
  }
  function renderMessages() {
    const chat = state.chats.find((c) => c.id === state.activeChatId);
    const list = $('#messages-list'); const empty = $('#empty-state');
    const scroller = $('#messages-scroll');
    list.replaceChildren();
    if (!chat || !chat.messages.length) { empty.hidden = false; return; }
    empty.hidden = true;
    for (const msg of chat.messages) list.appendChild(buildMessageEl(msg));
    const scrollEnd = () => { if (scroller) scroller.scrollTop = scroller.scrollHeight; };
    scrollEnd();
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(scrollEnd);
  }
  function buildMessageEl(msg) {
    const row = document.createElement('div'); row.className = `msg-row ${msg.role}`;
    if (msg.role === 'assistant') { const av = document.createElement('div'); av.className = 'msg-avatar'; av.textContent = '✦'; row.appendChild(av); }
    const bubble = document.createElement('div'); bubble.className = 'msg-bubble';
    const meta = document.createElement('div'); meta.className = 'msg-meta';
    const who = document.createElement('span'); who.textContent = msg.role === 'user' ? (state.prefs.userName || 'You') : `Sahayak · ${msg.source || 'Offline'}`;
    const tm = document.createElement('span'); tm.textContent = new Date(msg.ts || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    meta.append(who, tm); bubble.appendChild(meta);
    if (msg.attachments?.length) {
      const aw = document.createElement('div'); aw.className = 'msg-attachments';
      for (const a of msg.attachments) {
        const ch = document.createElement('div'); ch.className = 'att-preview';
        if (a.previewUrl && a.isImage) { const im = document.createElement('img'); im.src = a.previewUrl; im.alt = a.name; ch.appendChild(im); }
        const lb = document.createElement('span'); lb.textContent = a.name; ch.appendChild(lb); aw.appendChild(ch);
      }
      bubble.appendChild(aw);
    }
    const content = document.createElement('div'); content.className = 'msg-content'; renderMarkdown(content, msg.content); bubble.appendChild(content);
    if (msg.swatches?.length) {
      const sr = document.createElement('div'); sr.className = 'swatch-row';
      for (const hex of msg.swatches) {
        const chip = document.createElement('button'); chip.type = 'button'; chip.className = 'swatch-chip'; chip.style.cursor = 'pointer'; chip.style.background = 'transparent';
        chip.onclick = () => navigator.clipboard?.writeText(hex).then(() => showToast(`${hex} copied!`));
        const dot = document.createElement('span'); dot.className = 'swatch-dot'; dot.style.background = hex;
        chip.append(dot, document.createTextNode(hex)); sr.appendChild(chip);
      }
      bubble.appendChild(sr);
    }
    if (msg.role === 'assistant' && !msg.pending) {
      const acts = document.createElement('div'); acts.className = 'msg-actions';
      const cp = document.createElement('button'); cp.type = 'button'; cp.className = 'msg-action-btn'; cp.textContent = 'Copy';
      cp.onclick = () => navigator.clipboard?.writeText(msg.content).then(() => showToast('Copied!'));
      const sp = document.createElement('button'); sp.type = 'button'; sp.className = 'msg-action-btn'; sp.textContent = 'Read aloud';
      sp.onclick = () => speakVaReply(msg.content);
      acts.append(cp, sp); bubble.appendChild(acts);
    }
    row.appendChild(bubble); return row;
  }

  async function handleSendMessage(rawText) {
    const text = (rawText ?? $('#chat-input').value).trim();
    const attachments = state.pendingAttachments.slice();
    if (!text && !attachments.length) return;
    const chat = getActiveChat();
    if (!chat.messages.length) chat.title = (text || attachments[0]?.name || 'New Chat').slice(0, 40);
    chat.messages.push({ id: 'm_' + Date.now(), role: 'user', content: text, attachments: attachments.map((a) => ({ name: a.name, isImage: a.isImage, size: a.size })), ts: Date.now() });
    const pendingId = 'p_' + Date.now();
    chat.messages.push({ id: pendingId, role: 'assistant', content: 'Soch raha hoon…', source: 'Sahayak', pending: true, ts: Date.now() });
    $('#chat-input').value = '';
    const grow = $('.growable-textarea'); if (grow) grow.dataset.replicatedValue = '';
    state.pendingAttachments = []; renderAttachmentStrip(); hideSlashMenu();
    renderChatList(); renderMessages();

    let res;
    try {
      res = await runSmartAssistant(text, attachments, state.prefs.mode, state.prefs.language);
    } catch {
      res = { text: 'Kuch technical error aaya — dubara try karein.', source: 'Sahayak Chat' };
    }
    chat.messages = chat.messages.filter((m) => m.id !== pendingId);
    chat.messages.push({ id: 'a_' + (Date.now() + 1), role: 'assistant', content: res.text, source: res.source, swatches: res.swatches || [], ts: Date.now() });
    chat.updatedAt = Date.now();
    saveJson(STORAGE_KEYS.chats, state.chats);
    renderChatList(); renderMessages(); renderVaLog();
    if (state.prefs.autoSpeak && !res.silent) speakVaReply(res.text);
  }

  // Voice Assistant Pro Controller (Wake Word + Barge-In + Walkie-Talkie!)
  const va = { rec: null, wakeRec: null, listening: false, wakeRunning: false, speaking: false, speakGen: 0, wakeFailCount: 0, pttActive: false, lastReply: '', lastSpokenClean: '', voices: [] };

  function cleanForSpeech(text) {
    return String(text || '').replace(/```[\s\S]*?```/g, ' Code snippet screen par hai. ').replace(/https?:\/\/\S+/g, '').replace(/[#*`_>|[\]]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 900);
  }

  function populateVaVoices() {
    const sel = $('#va-voice-select'); if (!sel || !('speechSynthesis' in window)) return;
    const sorted = (speechSynthesis.getVoices() || []).slice().sort((a, b) => {
      const s = (v) => (v.lang.startsWith('hi') ? 3 : v.lang === 'en-IN' ? 2 : v.lang.startsWith('en') ? 1 : 0);
      return s(b) - s(a);
    });
    va.voices = sorted; sel.replaceChildren();
    if (!sorted.length) { sel.add(new Option('Browser Default Voice', '')); return; }
    sorted.forEach((v, i) => sel.add(new Option(`${v.name} (${v.lang})`, String(i))));
  }

  function setVaState(mode, label) {
    const pill = $('#va-state-pill'), wrap = $('.va-orb-wrap'), wave = $('#va-waveform'), orb = $('#va-orb-btn');
    if (!pill || !wrap || !wave || !orb) return;
    pill.textContent = label;
    pill.className = 'va-state-pill' + (mode === 'listening' ? ' is-listening' : mode === 'speaking' ? ' is-speaking' : mode === 'wake' ? ' is-wake' : '');
    wrap.className = 'va-orb-wrap' + (mode === 'listening' ? ' is-listening' : mode === 'speaking' ? ' is-speaking' : mode === 'wake' ? ' is-wake' : '');
    wave.className = 'va-waveform' + (mode === 'listening' ? ' is-listening' : mode === 'speaking' ? ' is-speaking' : '');
    orb.setAttribute('aria-pressed', String(mode === 'listening'));
  }

  function renderVaLog() {
    const ul = $('#va-log'); if (!ul) return;
    ul.replaceChildren();
    const chat = state.chats.find((c) => c.id === state.activeChatId);
    const msgs = chat?.messages?.slice(-8).reverse() || [];
    if (!msgs.length) { const li = document.createElement('li'); li.className = 'muted-note'; li.textContent = 'Abhi koi voice conversation nahi hai.'; ul.appendChild(li); return; }
    for (const m of msgs) {
      const li = document.createElement('li'); li.className = 'va-log-item';
      const role = document.createElement('div'); role.className = 'va-log-role'; role.textContent = m.role === 'user' ? (state.prefs.userName || 'You') : `Sahayak · ${m.source || 'Voice'}`;
      const body = document.createElement('div'); body.textContent = cleanForSpeech(m.content).slice(0, 260);
      li.append(role, body); ul.appendChild(li);
    }
  }

  function stopWakeListener() {
    if (va.wakeRec) {
      try { va.wakeRec.onend = null; va.wakeRec.stop(); } catch {}
      va.wakeRec = null;
    }
    va.wakeRunning = false;
  }

  function startWakeListener() {
    if (!state.prefs.wakeWord || va.listening || va.wakeRunning) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      state.prefs.wakeWord = false; if ($('#va-wake-toggle')) $('#va-wake-toggle').checked = false; saveJson(STORAGE_KEYS.prefs, state.prefs);
      showToast('Wake Word ke liye live mic browser chahiye.');
      return;
    }
    const rec = new SR();
    rec.lang = $('#va-lang-select')?.value || state.prefs.voiceLang || 'hi-IN';
    rec.continuous = true;
    rec.interimResults = true;

    rec.onstart = () => {
      va.wakeRunning = true;
      va.wakeFailCount = 0;
      if (!va.speaking && !va.listening) setVaState('wake', 'Wake Word ON · "Hey Sahayak" bolein…');
    };
    rec.onresult = (e) => {
      let chunk = '';
      for (let i = e.resultIndex; i < e.results.length; i++) chunk += e.results[i][0].transcript + ' ';
      const heard = chunk.trim();
      if (!heard) return;

      // Barge-In while speaking: wake word OR clearly different speech interrupts TTS!
      const isEcho = va.speaking && va.lastSpokenClean && va.lastSpokenClean.toLowerCase().includes(heard.toLowerCase());
      if (WAKE_WORD_RE.test(heard)) {
        playSound('wake');
        va.speakGen++;
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        va.speaking = false;
        const trailing = heard.replace(WAKE_WORD_RE, '').trim();
        stopWakeListener();
        if (trailing.length >= 3) processVaCommand(trailing);
        else startVaListening();
      } else if (va.speaking && !isEcho && heard.length >= 6) {
        va.speakGen++;
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        va.speaking = false;
        stopWakeListener();
        startVaListening();
      }
    };
    rec.onerror = (e) => {
      va.wakeRunning = false;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') {
        state.prefs.wakeWord = false;
        if ($('#va-wake-toggle')) $('#va-wake-toggle').checked = false;
        saveJson(STORAGE_KEYS.prefs, state.prefs);
        playSound('error');
        setVaState('idle', e.error === 'audio-capture' ? 'Microphone nahi mila' : 'Mic permission denied');
        return;
      }
      va.wakeFailCount++;
      if (va.wakeFailCount >= 5) {
        state.prefs.wakeWord = false;
        if ($('#va-wake-toggle')) $('#va-wake-toggle').checked = false;
        saveJson(STORAGE_KEYS.prefs, state.prefs);
        setVaState('idle', 'Wake Word pause hua — mic/network check karein');
      }
    };
    rec.onend = () => {
      va.wakeRunning = false;
      if (state.prefs.wakeWord && !va.listening && va.wakeFailCount < 5) {
        setTimeout(() => startWakeListener(), va.wakeFailCount > 0 ? 1500 : 280);
      }
    };
    va.wakeRec = rec;
    try { rec.start(); } catch { va.wakeRunning = false; }
  }

  function speakVaReply(text, afterSpeak) {
    if (!('speechSynthesis' in window)) { setVaState('idle', 'Ready · Speech output unavailable'); return; }
    const gen = ++va.speakGen;
    speechSynthesis.cancel();
    const spoken = cleanForSpeech(text); if (!spoken) return;
    va.lastSpokenClean = spoken;
    const utt = new SpeechSynthesisUtterance(spoken);
    const vIdx = $('#va-voice-select')?.value;
    if (vIdx !== '' && va.voices[Number(vIdx)]) { utt.voice = va.voices[Number(vIdx)]; utt.lang = utt.voice.lang; }
    else utt.lang = $('#va-lang-select')?.value || state.prefs.voiceLang || 'hi-IN';
    utt.rate = Number($('#va-rate-range')?.value || 1);
    utt.pitch = Number($('#va-pitch-range')?.value || 1);
    va.speaking = true;
    setVaState('speaking', 'Speaking… (mic tap = interrupt)');
    // Restart wake listener for hands-free barge-in when enabled
    if (state.prefs.wakeWord) setTimeout(() => { if (gen === va.speakGen && !va.listening) startWakeListener(); }, 200);
    utt.onend = () => {
      if (gen !== va.speakGen) return;
      va.speaking = false;
      if (typeof afterSpeak === 'function') afterSpeak();
      else if (state.prefs.wakeWord && !va.listening) startWakeListener();
      else if (!va.listening) setVaState('idle', 'Ready · Tap mic to talk');
    };
    utt.onerror = () => {
      if (gen !== va.speakGen) return;
      va.speaking = false;
      if (!va.listening) setVaState('idle', 'Ready · Tap mic to talk');
    };
    speechSynthesis.speak(utt);
  }

  async function processVaCommand(spokenText) {
    const clean = String(spokenText || '').trim(); if (!clean) return;
    $('#va-transcript').textContent = `"${clean}"`;
    setVaState('idle', 'Thinking…');

    const chat = getActiveChat();
    if (!chat.messages.length) chat.title = clean.slice(0, 40);
    chat.messages.push({ id: 'm_' + Date.now(), role: 'user', content: clean, ts: Date.now() });

    const res = await runSmartAssistant(clean, [], state.prefs.mode, state.prefs.language);
    chat.messages.push({ id: 'a_' + (Date.now() + 1), role: 'assistant', content: res.text, source: res.source, ts: Date.now() });
    chat.updatedAt = Date.now();
    saveJson(STORAGE_KEYS.chats, state.chats);
    renderChatList(); renderMessages(); renderVaLog();

    va.lastReply = res.text;
    const replyEl = $('#va-reply'); replyEl.hidden = false; replyEl.textContent = cleanForSpeech(res.text);
    playSound('ok');

    if (!res.silent) {
      speakVaReply(res.text, () => {
        if ($('#va-handsfree-toggle')?.checked && !$('#view-voice').hidden) startVaListening();
        else if (state.prefs.wakeWord) startWakeListener();
        else setVaState('idle', 'Ready · Tap mic to talk');
      });
    } else {
      setVaState('idle', 'Stopped · Tap mic to talk');
    }
  }

  function startVaListening() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { playSound('error'); setVaState('idle', 'Mic API unavailable — sample chips use karein'); return showToast('Live voice recognition supported nahi hai.'); }

    // Barge-In: immediately stop speaking if orb tapped!
    if (va.speaking || ('speechSynthesis' in window && speechSynthesis.speaking)) {
      va.speakGen++;
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      va.speaking = false;
    }
    stopWakeListener();

    if (va.listening && va.rec) { va.rec.stop(); return; }
    const rec = new SR();
    rec.lang = $('#va-lang-select')?.value || state.prefs.voiceLang || 'hi-IN';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    let finalText = '';

    rec.onstart = () => { va.listening = true; setVaState('listening', 'Listening… boliye!'); $('#va-transcript').textContent = 'Sun raha hoon…'; playSound('start'); };
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const c = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalText += c; else interim += c;
      }
      $('#va-transcript').textContent = (finalText || interim).trim() || 'Sun raha hoon…';
    };
    rec.onerror = (e) => {
      va.listening = false;
      playSound('error');
      setVaState('idle', e.error === 'not-allowed' ? 'Mic permission denied' : 'Voice input ruk gaya — phir try karein');
    };
    rec.onend = () => {
      va.listening = false;
      const captured = finalText.trim();
      if (captured) processVaCommand(captured);
      else if (state.prefs.wakeWord) startWakeListener();
      else setVaState('idle', 'Ready · Koi aawaz nahi aayi');
    };
    va.rec = rec;
    try { rec.start(); } catch { playSound('error'); setVaState('idle', 'Mic start nahi hua.'); }
  }

  function toggleVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { playSound('error'); return showToast('Voice typing is browser mein available nahi hai.'); }
    if (state.isRecording && state.recognition) { state.recognition.stop(); return; }
    const rec = new SR(); rec.lang = state.prefs.voiceLang || 'hi-IN';
    rec.onstart = () => { state.isRecording = true; $('#voice-btn').setAttribute('aria-pressed', 'true'); playSound('start'); showToast('Sun raha hoon…'); };
    rec.onresult = (e) => { const sp = e.results?.[0]?.[0]?.transcript || ''; if (sp) { $('#chat-input').value = ($('#chat-input').value ? $('#chat-input').value + ' ' : '') + sp; $('#chat-input').focus(); } };
    rec.onerror = () => { state.isRecording = false; $('#voice-btn').setAttribute('aria-pressed', 'false'); playSound('error'); showToast('Mic permission check karein.'); };
    rec.onend = () => { state.isRecording = false; $('#voice-btn').setAttribute('aria-pressed', 'false'); };
    state.recognition = rec;
    try { rec.start(); } catch { state.isRecording = false; $('#voice-btn').setAttribute('aria-pressed', 'false'); playSound('error'); showToast('Mic start nahi hua.'); }
  }

  // Attachments, Slash, Notes, Templates, Legacy Single Timer, Converter, Theme
  function renderAttachmentStrip() {
    const strip = $('#attachment-strip'); strip.replaceChildren();
    if (!state.pendingAttachments.length) { strip.hidden = true; return; }
    strip.hidden = false;
    state.pendingAttachments.forEach((att, idx) => {
      const chip = document.createElement('div'); chip.className = 'pending-att';
      if (att.isImage && att.previewUrl) { const im = document.createElement('img'); im.src = att.previewUrl; im.alt = att.name; chip.appendChild(im); }
      const n = document.createElement('span'); n.textContent = att.name.slice(0, 22);
      const rm = document.createElement('button'); rm.type = 'button'; rm.textContent = '×';
      rm.onclick = () => { state.pendingAttachments.splice(idx, 1); renderAttachmentStrip(); };
      chip.append(n, rm); strip.appendChild(chip);
    });
  }
  async function handleFiles(fileList) {
    for (const file of Array.from(fileList || []).slice(0, 6)) {
      if (file.size > 10 * 1024 * 1024) { showToast(`${file.name} 10 MB se badi hai.`); continue; }
      const isImage = file.type.startsWith('image/');
      const entry = { name: file.name, mimeType: file.type || 'text/plain', size: file.size, isImage, previewUrl: '', textContent: '' };
      try {
        if (isImage) {
          entry.previewUrl = await new Promise((resolve, reject) => {
            const fr = new FileReader();
            fr.onload = () => resolve(String(fr.result || ''));
            fr.onerror = () => reject(new Error('Image read failed'));
            fr.readAsDataURL(file);
          });
        } else {
          entry.textContent = await file.text();
        }
        state.pendingAttachments.push(entry);
      } catch {
        showToast(`${file.name} read nahi ho saki.`);
      }
    }
    renderAttachmentStrip();
  }

  function updateSlashMenu() {
    const val = $('#chat-input').value; const menu = $('#slash-menu');
    if (!val.startsWith('/') || val.includes('\n')) { hideSlashMenu(); return; }
    const matches = SLASH_COMMANDS.filter((c) => c.cmd.trim().toLowerCase().startsWith(val.toLowerCase()));
    if (!matches.length) { hideSlashMenu(); return; }
    menu.replaceChildren();
    matches.slice(0, 10).forEach((m) => {
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'slash-item';
      const cs = document.createElement('span'); cs.className = 'slash-cmd'; cs.textContent = m.cmd.trim();
      const ds = document.createElement('span'); ds.className = 'slash-desc'; ds.textContent = m.desc;
      btn.append(cs, ds); btn.onclick = () => { $('#chat-input').value = m.cmd; hideSlashMenu(); $('#chat-input').focus(); };
      menu.appendChild(btn);
    });
    menu.hidden = false;
  }
  function hideSlashMenu() { $('#slash-menu').hidden = true; }

  function addSavedItem(item) {
    state.items.unshift({ id: 'i_' + Date.now() + Math.random().toString(36).slice(2, 5), text: item.text, type: item.type || 'task', priority: item.priority || 'medium', due: item.due || '', done: false });
    saveJson(STORAGE_KEYS.items, state.items); renderSavedItems();
  }
  function renderSavedItems() {
    const openTasks = state.items.filter((x) => x.type === 'task' && !x.done).length;
    $('#tasks-badge').textContent = String(openTasks); $('#tasks-badge').hidden = openTasks === 0;
    const list = $('#items-list'); const q = $('#item-search').value.trim().toLowerCase();
    const filtered = state.items.filter((it) => {
      if (state.itemFilter === 'task' && it.type !== 'task') return false;
      if (state.itemFilter === 'note' && it.type !== 'note') return false;
      if (state.itemFilter === 'open' && (it.type !== 'task' || it.done)) return false;
      return !q || it.text.toLowerCase().includes(q);
    });
    list.replaceChildren();
    if (!filtered.length) { const li = document.createElement('li'); li.className = 'muted-note'; li.style.padding = '12px'; li.textContent = 'Koi item nahi hai.'; list.appendChild(li); return; }
    for (const it of filtered) {
      const li = document.createElement('li'); li.className = 'saved-item' + (it.done ? ' is-done' : '');
      if (it.type === 'task') {
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = it.done;
        cb.onchange = () => { it.done = cb.checked; saveJson(STORAGE_KEYS.items, state.items); renderSavedItems(); };
        li.appendChild(cb);
      }
      const b = document.createElement('div'); b.className = 'saved-item-body';
      const t = document.createElement('div'); t.className = 'saved-item-text'; t.textContent = it.text;
      const meta = document.createElement('div'); meta.className = 'saved-item-meta';
      const tTag = document.createElement('span'); tTag.className = 'tag'; tTag.textContent = it.type;
      const pTag = document.createElement('span'); pTag.className = `tag prio-${it.priority}`; pTag.textContent = it.priority;
      meta.append(tTag, pTag); if (it.due) { const d = document.createElement('span'); d.textContent = `Due: ${it.due}`; meta.appendChild(d); }
      b.append(t, meta);
      const del = document.createElement('button'); del.type = 'button'; del.className = 'icon-btn'; del.textContent = '×';
      del.onclick = () => {
        state.lastDeletedItems = [it];
        state.items = state.items.filter((x) => x.id !== it.id);
        saveJson(STORAGE_KEYS.items, state.items);
        renderSavedItems();
        showToast('Deleted! Wapas laane ke liye "undo delete" bolein.');
      };
      li.append(b, del); list.appendChild(li);
    }
    if (typeof renderInsights === 'function') renderInsights();
  }

  function renderTemplates() {
    const grid = $('#templates-grid'); grid.replaceChildren();
    for (const t of TEMPLATES) {
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'template-card';
      const c = document.createElement('span'); c.className = 'template-cat'; c.textContent = t.cat;
      const h = document.createElement('span'); h.className = 'template-title'; h.textContent = t.title;
      const d = document.createElement('span'); d.className = 'template-desc'; d.textContent = t.desc;
      btn.append(c, h, d);
      btn.onclick = () => { activateView('chat'); $('#chat-input').value = t.prompt; $('#chat-input').focus(); showToast('Template loaded!'); };
      grid.appendChild(btn);
    }
  }

  function renderTimer() {
    $('#timer-display').textContent = formatClock(state.timer.remainSec);
  }
  function startTimer(minutes, label) {
    clearInterval(state.timer.id);
    if (minutes) { state.timer.totalSec = minutes * 60; state.timer.remainSec = minutes * 60; }
    if (label) $('#timer-label').value = label;
    state.timer.running = true; $('#timer-start-btn').disabled = true; $('#timer-pause-btn').disabled = false;
    $('#timer-status').textContent = 'Running...'; renderTimer();
    state.timer.id = setInterval(() => {
      state.timer.remainSec--;
      if (state.timer.remainSec <= 0) {
        clearInterval(state.timer.id); state.timer.remainSec = 0; state.timer.running = false;
        $('#timer-start-btn').disabled = false; $('#timer-pause-btn').disabled = true;
        $('#timer-status').textContent = 'Session complete! Good job 🎉'; playSound('alarm'); showToast('Timer complete!');
        sendBrowserNotification('Sahayak AI Timer', 'Focus timer complete ho gaya! Good job.');
      }
      renderTimer();
    }, 1000);
  }

  function activateView(view) {
    const titles = { chat: 'All-in-One Chat', voice: 'Voice Assistant', life: 'Kharcha & Habits', tools: 'Smart Tools', notes: 'Notes & Tasks', templates: 'Templates' };
    $('#view-title').textContent = titles[view] || 'Sahayak AI';
    $$('.nav-tab').forEach((b) => b.classList.toggle('is-active', b.dataset.view === view));
    $$('.view-panel').forEach((p) => { const m = p.id === `view-${view}`; p.hidden = !m; p.classList.toggle('is-active', m); });
    if (view === 'voice') { renderVaLog(); renderMultiTimers(); renderContextChip(); }
    if (view === 'life') { renderExpenses(); renderHabits(); renderFlashcard(); renderInsights(); updateNotifBtn(); }
    closeSidebar();
  }
  const openSidebar = () => { $('#sidebar').classList.add('is-open'); $('#sidebar-backdrop').hidden = false; };
  const closeSidebar = () => { $('#sidebar').classList.remove('is-open'); $('#sidebar-backdrop').hidden = true; };

  function syncRateEditor() {
    const sel = $('#rate-code-select'); const inp = $('#rate-inr-input');
    if (sel && inp) inp.value = String(state.currencyRates[sel.value] || 1);
  }
  function populateConverterUnits() {
    const keys = Object.keys(UNIT_DEFS[$('#conv-category').value].units);
    $('#conv-from').replaceChildren(); $('#conv-to').replaceChildren();
    for (const k of keys) { $('#conv-from').add(new Option(k, k)); $('#conv-to').add(new Option(k, k)); }
    if (keys.length > 1) $('#conv-to').selectedIndex = 1;
    updateConverterOutput(); syncRateEditor();
  }
  function updateConverterOutput() {
    const c = $('#conv-category').value, v = Number($('#conv-val').value), f = $('#conv-from').value, t = $('#conv-to').value;
    const out = convertValue(c, v, f, t);
    $('#conv-output').textContent = Number.isFinite(out) ? `${v} ${f} = ${out.toFixed(c === 'currency' ? 2 : 4)} ${t}` : '—';
  }

  function getSavedTheme() {
    try { const t = localStorage.getItem(STORAGE_KEYS.theme); return t === 'light' || t === 'dark' ? t : 'system'; } catch { return 'system'; }
  }
  function applyTheme(choice) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (choice === 'light' || choice === 'dark') { meta.content = choice; try { localStorage.setItem(STORAGE_KEYS.theme, choice); } catch {} }
    else { meta.content = 'light dark'; try { localStorage.removeItem(STORAGE_KEYS.theme); } catch {} }
    updateSystemThemeLabel();
  }
  function updateSystemThemeLabel() {
    const isDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    $('#theme-system-label').textContent = `System (${isDark ? 'Dark' : 'Light'})`;
  }

  function downloadFile(filename, content) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
    a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  function bindEvents() {
    $('#new-chat-btn').onclick = () => createNewChat(true);
    $('#sidebar-open-btn').onclick = openSidebar;
    $('#sidebar-close-btn').onclick = closeSidebar;
    $('#sidebar-backdrop').onclick = closeSidebar;
    $('#history-search').oninput = renderChatList;
    $$('.nav-tab').forEach((b) => b.onclick = () => activateView(b.dataset.view));
    $('#mode-select').onchange = (e) => { state.prefs.mode = e.target.value; saveJson(STORAGE_KEYS.prefs, state.prefs); };
    $('#lang-select').onchange = (e) => { state.prefs.language = e.target.value; saveJson(STORAGE_KEYS.prefs, state.prefs); applyLanguageCopy(state.prefs.language); };
    $('#export-chat-btn').onclick = () => {
      const chat = state.chats.find((c) => c.id === state.activeChatId);
      if (!chat?.messages.length) return showToast('Export karne ke liye koi chat nahi hai.');
      downloadFile('sahayak-chat.md', `# ${chat.title}\n\n` + chat.messages.map((m) => `### ${m.role === 'user' ? 'User' : 'Sahayak AI'}\n${m.content}`).join('\n\n'));
    };
    $$('.quick-card').forEach((card) => { card.onclick = () => card.dataset.action === 'attach' ? $('#file-input').click() : handleSendMessage(card.dataset.prompt); });

    const chatInput = $('#chat-input'); const chatForm = $('#chat-form');
    chatForm.onsubmit = (e) => { e.preventDefault(); handleSendMessage(); };
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (e.isComposing || e.keyCode === 229) return; chatForm.requestSubmit(); }
      else if (e.key === 'Escape') hideSlashMenu();
    });
    chatInput.oninput = () => { if (!CSS.supports('field-sizing', 'content')) $('.growable-textarea').dataset.replicatedValue = chatInput.value; updateSlashMenu(); };
    $('#attach-btn').onclick = () => $('#file-input').click();
    $('#file-input').onchange = (e) => { handleFiles(e.target.files); e.target.value = ''; };
    $('#voice-btn').onclick = toggleVoice;
    $('#view-chat').addEventListener('dragover', (e) => e.preventDefault());
    $('#view-chat').addEventListener('drop', (e) => { e.preventDefault(); if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files); });

    $$('.subtab').forEach((tab) => {
      tab.onclick = () => {
        $$('.subtab').forEach((t) => { const a = t === tab; t.classList.toggle('is-active', a); t.setAttribute('aria-selected', String(a)); });
        $$('.tool-pane').forEach((p) => { p.hidden = p.id !== `tool-${tab.dataset.tool}`; });
      };
    });

    $$('[data-calc]').forEach((b) => { b.onclick = () => { const i = $('#calc-expr'); i.value = b.dataset.calc === 'CLEAR' ? '' : i.value + b.dataset.calc; i.focus(); }; });
    $('#calc-eval-btn').onclick = () => {
      try { const v = evalMathExpression($('#calc-expr').value); $('#calc-output').textContent = `= ${formatINR(v)}`; updateContext($('#calc-expr').value, '', v, 'Calc'); }
      catch (e) { $('#calc-output').textContent = `Error: ${e.message}`; }
    };
    $('#calc-send-chat').onclick = () => { const ex = $('#calc-expr').value.trim(); if (ex) { activateView('chat'); handleSendMessage(`/calc ${ex}`); } };
    $('#emi-calc-btn').onclick = () => {
      const P = Number($('#emi-amount').value), r = Number($('#emi-rate').value) / 1200, n = Number($('#emi-months').value); if (P <= 0 || n <= 0) return;
      const emi = r === 0 ? P / n : (P * r * (1 + r) ** n) / ((1 + r) ** n - 1);
      $('#emi-output').textContent = `Monthly EMI: ₹${formatINR(Math.round(emi))}\nTotal Interest: ₹${formatINR(Math.round(emi * n - P))}\nTotal Payable: ₹${formatINR(Math.round(emi * n))}`;
    };
    $('#sip-calc-btn').onclick = () => {
      const P = Number($('#emi-amount').value), r = Number($('#emi-rate').value) / 1200, n = Number($('#emi-months').value); if (P <= 0 || n <= 0) return;
      const fv = r === 0 ? P * n : P * (((1 + r) ** n - 1) / r) * (1 + r);
      $('#emi-output').textContent = `Monthly SIP: ₹${formatINR(P)} (${n} months)\nInvested: ₹${formatINR(Math.round(P * n))}\nMaturity Value: ₹${formatINR(Math.round(fv))}`;
    };
    $('#gst-calc-btn').onclick = () => {
      const amt = Number($('#emi-amount').value), rate = Number($('#gst-rate').value);
      const gst = amt * (rate / 100), base = amt / (1 + rate / 100);
      $('#emi-output').textContent = `Add ${rate}% GST: GST = ₹${formatINR(gst)} | Total = ₹${formatINR(amt + gst)}\nRemove ${rate}% GST: Base = ₹${formatINR(base)} | GST = ₹${formatINR(amt - base)}`;
    };

    // Converter + Editable INR rates
    $('#conv-category').onchange = populateConverterUnits;
    $('#conv-val').oninput = updateConverterOutput;
    $('#conv-from').onchange = updateConverterOutput;
    $('#conv-to').onchange = updateConverterOutput;
    $('#conv-swap-btn').onclick = () => { const f = $('#conv-from'), t = $('#conv-to'); [f.value, t.value] = [t.value, f.value]; updateConverterOutput(); };
    $('#conv-send-chat').onclick = () => { const tx = $('#conv-output').textContent; if (tx && tx !== '—') { activateView('chat'); handleSendMessage(`/note Conversion: ${tx}`); } };
    $('#rate-code-select').onchange = syncRateEditor;
    $('#rate-save-btn').onclick = () => {
      const code = $('#rate-code-select').value, val = Number($('#rate-inr-input').value);
      if (!Number.isFinite(val) || val <= 0) { playSound('error'); return showToast('Valid rate daalein.'); }
      state.currencyRates[code] = val; saveJson(STORAGE_KEYS.rates, state.currencyRates); updateConverterOutput(); playSound('ok'); showToast(`1 ${code} = ₹${val} saved!`);
    };
    $('#rate-reset-btn').onclick = () => {
      Object.assign(state.currencyRates, DEFAULT_INR_RATES); saveJson(STORAGE_KEYS.rates, state.currencyRates); syncRateEditor(); updateConverterOutput(); showToast('Default rates restored.');
    };

    // Single Pomodoro + Multi Timers & Alarms
    $$('[data-timer-min]').forEach((b) => { b.onclick = () => startTimer(Number(b.dataset.timerMin)); });
    $('#timer-start-btn').onclick = () => startTimer(state.timer.remainSec > 0 ? null : 25);
    $('#timer-pause-btn').onclick = () => { clearInterval(state.timer.id); state.timer.id = null; state.timer.running = false; $('#timer-start-btn').disabled = false; $('#timer-pause-btn').disabled = true; $('#timer-status').textContent = 'Paused'; };
    $('#timer-reset-btn').onclick = () => { clearInterval(state.timer.id); state.timer.id = null; state.timer.running = false; state.timer.remainSec = state.timer.totalSec; renderTimer(); $('#timer-start-btn').disabled = false; $('#timer-pause-btn').disabled = true; $('#timer-status').textContent = 'Reset ready.'; };
    $('#mt-add-btn').onclick = () => {
      const label = $('#mt-label').value.trim() || 'Timer';
      const mins = Math.max(1, Math.min(180, Number($('#mt-mins').value) || 5));
      addNamedTimer(label, mins); $('#mt-label').value = ''; playSound('ok'); showToast(`${label} (${mins}m) started!`);
    };
    $('#alarm-add-btn').onclick = () => {
      const tv = $('#alarm-time-input').value; if (!tv) return showToast('Alarm time select karein.');
      const [hh, mm] = tv.split(':').map(Number); addClockAlarm(hh, mm, 'Alarm'); playSound('ok'); showToast(`Alarm set for ${tv}`);
    };
    $('#va-add-quick-timer').onclick = () => { addNamedTimer('Chai', 5); playSound('ok'); showToast('Chai 5m timer started!'); };

    // Password & Text utils
    $('#pw-len').oninput = (e) => { $('#pw-len-val').textContent = e.target.value; };
    $('#pw-gen-btn').onclick = () => { $('#pw-output').textContent = generatePassword(Number($('#pw-len').value), $('#pw-upper').checked, $('#pw-num').checked, $('#pw-sym').checked); };
    $('#pw-copy-btn').onclick = () => navigator.clipboard?.writeText($('#pw-output').textContent).then(() => showToast('Password copied!'));
    $('#util-upper').onclick = () => { $('#util-output').textContent = $('#text-util-input').value.toUpperCase(); };
    $('#util-lower').onclick = () => { $('#util-output').textContent = $('#text-util-input').value.toLowerCase(); };
    $('#util-title').onclick = () => { $('#util-output').textContent = $('#text-util-input').value.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()); };
    $('#util-json').onclick = () => { try { $('#util-output').textContent = JSON.stringify(JSON.parse($('#text-util-input').value), null, 2); } catch (e) { $('#util-output').textContent = `Invalid JSON: ${e.message}`; } };
    $('#util-dedupe').onclick = () => { $('#util-output').textContent = [...new Set($('#text-util-input').value.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean))].join('\n'); };
    $('#util-stats').onclick = () => { const t = $('#text-util-input').value; const w = t.trim() ? t.trim().split(/\s+/).length : 0; $('#util-output').textContent = `Chars: ${t.length} | Words: ${w} | Lines: ${t ? t.split('\n').length : 0}`; };

    // Notes & Tasks
    $('#item-form').onsubmit = (e) => {
      e.preventDefault(); const val = $('#item-text').value.trim(); if (!val) return;
      addSavedItem({ text: val, type: $('#item-type').value, priority: $('#item-priority').value, due: $('#item-due').value });
      $('#item-text').value = ''; playSound('ok'); showToast('Saved!');
    };
    $('#item-search').oninput = renderSavedItems;
    $$('[data-filter]').forEach((chip) => { chip.onclick = () => { state.itemFilter = chip.dataset.filter; $$('[data-filter]').forEach((c) => c.classList.toggle('is-active', c === chip)); renderSavedItems(); }; });
    $('#export-notes-btn').onclick = () => downloadFile('sahayak-notes-tasks.md', '# Sahayak AI Notes & Tasks\n\n' + state.items.map((it) => `- ${it.type === 'task' ? (it.done ? '[x]' : '[ ]') : '📝'} (${it.priority}) ${it.text}`).join('\n'));

    // Voice Assistant Pro Controls
    $('#va-orb-btn').onclick = startVaListening;
    $('#va-stop-btn').onclick = () => { va.speakGen++; if (va.rec && va.listening) { try { va.rec.stop(); } catch {} } if ('speechSynthesis' in window) speechSynthesis.cancel(); va.speaking = false; setVaState('idle', 'Stopped · Tap mic to talk'); };
    $('#va-lang-select').onchange = (e) => {
      state.prefs.voiceLang = e.target.value;
      if ($('#voice-lang-select')) $('#voice-lang-select').value = state.prefs.voiceLang;
      saveJson(STORAGE_KEYS.prefs, state.prefs);
      if (state.prefs.wakeWord) { stopWakeListener(); startWakeListener(); }
    };
    $('#va-repeat-btn').onclick = () => va.lastReply ? speakVaReply(va.lastReply) : showToast('Abhi koi reply nahi hai.');
    $('#va-open-chat-btn').onclick = () => activateView('chat');
    $('#va-rate-range').oninput = (e) => { $('#va-rate-val').textContent = `${Number(e.target.value).toFixed(1)}x`; };
    $('#va-pitch-range').oninput = (e) => { $('#va-pitch-val').textContent = Number(e.target.value).toFixed(1); };
    $('#va-wake-toggle').onchange = (e) => {
      state.prefs.wakeWord = e.target.checked; saveJson(STORAGE_KEYS.prefs, state.prefs);
      if (state.prefs.wakeWord) { playSound('wake'); startWakeListener(); }
      else { stopWakeListener(); setVaState('idle', 'Ready · Tap mic to talk'); }
    };
    $('#va-sfx-toggle').onchange = (e) => { state.prefs.sfxEnabled = e.target.checked; saveJson(STORAGE_KEYS.prefs, state.prefs); if (e.target.checked) playSound('ok'); };
    $('#va-context-chip').onclick = () => {
      state.context = { lastNumber: null, lastLabel: '', history: [] };
      saveJson(STORAGE_KEYS.context, state.context); renderContextChip(); showToast('Context memory cleared.');
    };
    $$('[data-voice-cmd]').forEach((chip) => { chip.onclick = () => processVaCommand(chip.dataset.voiceCmd); });

    // Macros form
    $('#macro-form').onsubmit = (e) => {
      e.preventDefault();
      const trigger = $('#macro-trigger').value.trim(); const actions = $('#macro-actions').value.trim();
      if (!trigger || !actions) return;
      state.macros.unshift({ id: 'mac_' + Date.now(), trigger, actions });
      saveJson(STORAGE_KEYS.macros, state.macros);
      $('#macro-trigger').value = ''; $('#macro-actions').value = '';
      renderMacros(); playSound('ok'); showToast(`Macro "${trigger}" saved!`);
    };

    // Phase-3 & Phase-4: Life OS subtabs, Notifications, Expenses, Habits, Flashcards, Insights, Backup & Stopwatch
    $$('.life-subtab').forEach((tab) => {
      tab.onclick = () => {
        $$('.life-subtab').forEach((t) => { const a = t === tab; t.classList.toggle('is-active', a); t.setAttribute('aria-selected', String(a)); });
        $$('.life-pane').forEach((p) => { p.hidden = p.id !== `life-${tab.dataset.life}`; });
        if (tab.dataset.life === 'insights') renderInsights();
      };
    });
    $('#notif-perm-btn').onclick = async () => {
      if (typeof Notification === 'undefined') return showToast('Browser notifications supported nahi hain.');
      try {
        const perm = await Notification.requestPermission();
        updateNotifBtn();
        if (perm === 'granted') { playSound('ok'); showToast('Reminder alerts enabled!'); sendBrowserNotification('Sahayak AI', 'Timer aur alarm alerts ab ON hain!'); }
        else showToast('Browser notification permission blocked.');
      } catch { showToast('Permission request failed.'); }
    };
    $('#exp-form').onsubmit = (e) => {
      e.preventDefault();
      const type = $('#exp-type').value;
      const amt = Number($('#exp-amount').value);
      const cat = $('#exp-cat').value;
      const note = $('#exp-note').value.trim();
      if (!addTx(type, amt, cat, note)) return showToast('Valid amount daalein.');
      $('#exp-amount').value = ''; $('#exp-note').value = '';
      playSound('ok'); showToast(`${type === 'income' ? 'Income' : 'Kharcha'} ₹${formatINR(amt)} saved!`);
    };
    $('#budget-save-btn').onclick = () => {
      const val = Math.round(Number($('#budget-input').value));
      if (!Number.isFinite(val) || val < 100) { playSound('error'); return showToast('Budget kam se kam ₹100 rakhein.'); }
      state.budget = val; saveJson(STORAGE_KEYS.budget, state.budget); renderExpenses(); playSound('ok'); showToast(`Monthly budget ₹${formatINR(val)} saved!`);
    };
    $('#exp-export-btn').onclick = exportExpensesCsv;
    $('#tx-search').oninput = renderExpenses;
    $('#tx-cat-filter').onchange = renderExpenses;
    $('#habit-form').onsubmit = (e) => {
      e.preventDefault();
      const name = $('#habit-input').value.trim();
      if (!name) return;
      state.habits.push({ id: 'hb_' + Date.now(), name: name.slice(0, 60), doneDates: [] });
      saveJson(STORAGE_KEYS.habits, state.habits); $('#habit-input').value = '';
      renderHabits(); renderInsights(); playSound('ok'); showToast(`Habit "${name}" added!`);
    };
    const fcStage = $('#fc-stage');
    fcStage.onclick = flipFlashcard;
    fcStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipFlashcard(); }
    });
    $('#fc-flip-btn').onclick = flipFlashcard;
    $('#fc-prev-btn').onclick = () => stepFlashcard(-1);
    $('#fc-next-btn').onclick = () => stepFlashcard(1);
    $('#fc-know-btn').onclick = () => {
      if (!state.cards.length) return;
      const card = state.cards[state.fcIndex];
      card.mastered = (card.mastered || 0) + 1;
      saveJson(STORAGE_KEYS.cards, state.cards);
      renderInsights(); playSound('ok'); stepFlashcard(1); showToast('Mastered count updated!');
    };
    $('#fc-shuffle-btn').onclick = () => {
      if (state.cards.length < 2) return;
      for (let i = state.cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.cards[i], state.cards[j]] = [state.cards[j], state.cards[i]];
      }
      state.fcIndex = 0; state.fcFlipped = false; saveJson(STORAGE_KEYS.cards, state.cards); renderFlashcard(); playSound('ok'); showToast('Cards shuffled!');
    };
    $('#fc-weak-btn').onclick = () => {
      if (state.cards.length < 2) return;
      state.cards.sort((a, b) => (Number(a.mastered) || 0) - (Number(b.mastered) || 0));
      state.fcIndex = 0; state.fcFlipped = false; saveJson(STORAGE_KEYS.cards, state.cards); renderFlashcard(); showToast('Weakest cards sorted first!');
    };
    $('#fc-del-btn').onclick = () => {
      if (!state.cards.length) return;
      state.cards.splice(state.fcIndex, 1);
      state.fcIndex = 0; state.fcFlipped = false; saveJson(STORAGE_KEYS.cards, state.cards); renderFlashcard(); renderInsights(); showToast('Card deleted.');
    };
    $('#fc-form').onsubmit = (e) => {
      e.preventDefault();
      const q = $('#fc-q-input').value.trim(); const a = $('#fc-a-input').value.trim();
      if (!q || !a) return;
      state.cards.push({ id: 'fc_' + Date.now(), q, a, mastered: 0 });
      saveJson(STORAGE_KEYS.cards, state.cards);
      $('#fc-q-input').value = ''; $('#fc-a-input').value = '';
      state.fcIndex = state.cards.length - 1; state.fcFlipped = false;
      renderFlashcard(); renderInsights(); playSound('ok'); showToast('Flashcard added!');
    };

    // Insights, Backup JSON & Stopwatch
    $('#ins-copy-btn').onclick = () => navigator.clipboard?.writeText(getInsightsSummaryText()).then(() => showToast('Daily report copied!'));
    $('#ins-backup-btn').onclick = exportBackupJson;
    $('#ins-restore-btn').onclick = () => $('#backup-file-input').click();
    $('#backup-export-btn').onclick = exportBackupJson;
    $('#backup-import-btn').onclick = () => $('#backup-file-input').click();
    $('#backup-file-input').onchange = (e) => { importBackupJson(e.target.files?.[0]); e.target.value = ''; };
    $('#sw-start-btn').onclick = toggleSw;
    $('#sw-lap-btn').onclick = lapSw;
    $('#sw-reset-btn').onclick = resetSw;

    // Walkie-Talkie Spacebar Hold Shortcut!
    const isTypingTarget = (el) => el && (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(el.tagName) || el.isContentEditable || el.getAttribute?.('role') === 'button');
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !e.repeat && !isTypingTarget(document.activeElement) && !$('dialog[open]')) {
        e.preventDefault();
        va.pttActive = true;
        if (!va.listening) startVaListening();
      }
    });
    document.addEventListener('keyup', (e) => {
      if (e.code === 'Space' && va.pttActive) {
        va.pttActive = false;
        if (va.rec && va.listening) { try { va.rec.stop(); } catch {} }
      }
    });

    // Settings & Confirm dialogs
    const settingsDlg = $('#settings-dialog');
    settingsDlg.addEventListener('close', () => {
      const ret = settingsDlg.returnValue; settingsDlg.returnValue = '';
      if (ret === 'save') {
        const theme = settingsDlg.querySelector('input[name="theme"]:checked')?.value || 'system';
        applyTheme(theme);
        state.prefs.userName = $('#user-name-input').value.trim().slice(0, 30);
        const prevLang = state.prefs.voiceLang;
        state.prefs.voiceLang = $('#voice-lang-select').value;
        if ($('#va-lang-select')) $('#va-lang-select').value = state.prefs.voiceLang;
        state.prefs.autoSpeak = $('#autospeak-toggle').checked;
        saveJson(STORAGE_KEYS.prefs, state.prefs);
        if (state.prefs.wakeWord && prevLang !== state.prefs.voiceLang) { stopWakeListener(); startWakeListener(); }
        renderMessages(); renderVaLog(); showToast('Settings saved!');
      }
    });
    const confirmDlg = $('#confirm-dialog');
    $('#clear-data-btn').onclick = () => { settingsDlg.close('cancel'); confirmDlg.showModal(); };
    confirmDlg.addEventListener('close', () => {
      const ret = confirmDlg.returnValue; confirmDlg.returnValue = '';
      if (ret === 'confirm') { state.chats = []; state.activeChatId = null; saveJson(STORAGE_KEYS.chats, state.chats); renderChatList(); renderMessages(); renderVaLog(); showToast('All local chats deleted.'); }
    });
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.theme) document.querySelector('meta[name="color-scheme"]').content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
    });
  }

  function init() {
    $('#mode-select').value = state.prefs.mode;
    $('#lang-select').value = state.prefs.language;
    $('#user-name-input').value = state.prefs.userName || '';
    $('#voice-lang-select').value = state.prefs.voiceLang;
    $('#va-lang-select').value = state.prefs.voiceLang;
    $('#autospeak-toggle').checked = Boolean(state.prefs.autoSpeak);
    $('#va-wake-toggle').checked = Boolean(state.prefs.wakeWord);
    $('#va-sfx-toggle').checked = state.prefs.sfxEnabled !== false;
    const radio = document.querySelector(`input[name="theme"][value="${getSavedTheme()}"]`);
    if (radio) radio.checked = true;
    updateSystemThemeLabel();
    if (state.chats.length && !state.activeChatId) state.activeChatId = state.chats[0].id;
    // Re-sync persisted timers against current wall clock
    const now = Date.now();
    for (const tm of state.timers) {
      if (tm.running) tm.remainSec = Math.max(0, Math.round((tm.endAt - now) / 1000));
    }
    populateConverterUnits(); renderTemplates(); renderSavedItems(); renderChatList(); renderMessages(); renderTimer(); renderMultiTimers(); renderMacros(); renderContextChip(); renderVaLog();
    renderExpenses(); renderHabits(); renderFlashcard(); renderInsights(); renderSw(); updateNotifBtn(); applyLanguageCopy(state.prefs.language);
    if (state.timers.some((t) => t.running)) ensureTicker();
    populateVaVoices();
    if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = populateVaVoices;
    $('#pw-output').textContent = generatePassword(16, true, true, true);
    bindEvents();
    if (state.prefs.wakeWord) startWakeListener();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }

  init();
})();
