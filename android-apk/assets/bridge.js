(() => {
  if (!window.AndroidBridge || !window.AndroidBridge.isAvailable?.()) return;

  let activeTtsUtt = null;
  let activeTtsId = '';
  let activeSr = null;

  window.__sahayakNative = {
    onTtsEvent(type, id) {
      if (!activeTtsUtt || (activeTtsId && id && id !== activeTtsId)) return;
      const utt = activeTtsUtt;
      if (type === 'start') {
        try { utt.onstart?.({}); } catch {}
      } else if (type === 'done') {
        activeTtsUtt = null;
        activeTtsId = '';
        nativeSynth.speaking = false;
        try { utt.onend?.({}); } catch {}
      } else if (type === 'error') {
        activeTtsUtt = null;
        activeTtsId = '';
        nativeSynth.speaking = false;
        try { utt.onerror?.({ error: 'tts-error' }); } catch {}
      }
    },
    onSrEvent(type, text, isFinal, error) {
      const rec = activeSr;
      if (!rec) return;
      if (type === 'start') {
        try { rec.onstart?.({}); } catch {}
      } else if (type === 'result') {
        const res = [{ transcript: String(text || ''), confidence: 0.9 }];
        res.isFinal = Boolean(isFinal);
        const ev = { resultIndex: 0, results: [res] };
        try { rec.onresult?.(ev); } catch {}
      } else if (type === 'error') {
        try { rec.onerror?.({ error: String(error || 'network') }); } catch {}
      } else if (type === 'end') {
        activeSr = null;
        try { rec.onend?.({}); } catch {}
      }
    },
  };

  // Native TextToSpeech adapter (always reliable inside Android WebView)
  function NativeUtterance(text) {
    this.text = String(text || '');
    this.lang = 'hi-IN';
    this.rate = 1;
    this.pitch = 1;
    this.voice = null;
    this.onstart = null;
    this.onend = null;
    this.onerror = null;
  }
  const nativeSynth = {
    speaking: false,
    pending: false,
    paused: false,
    onvoiceschanged: null,
    getVoices() {
      return [
        { name: 'Sahayak Hindi (Android)', lang: 'hi-IN', default: true, localService: true },
        { name: 'Sahayak English India (Android)', lang: 'en-IN', default: false, localService: true },
        { name: 'Sahayak English US (Android)', lang: 'en-US', default: false, localService: true },
      ];
    },
    cancel() {
      activeTtsUtt = null;
      activeTtsId = '';
      this.speaking = false;
      try { window.AndroidBridge.stopSpeaking(); } catch {}
    },
    speak(utt) {
      this.cancel();
      activeTtsUtt = utt;
      this.speaking = true;
      try {
        activeTtsId = String(window.AndroidBridge.speak(utt.text, utt.lang || 'hi-IN', Number(utt.rate) || 1, Number(utt.pitch) || 1) || '');
      } catch {
        this.speaking = false;
        activeTtsUtt = null;
        try { utt.onerror?.({ error: 'tts-error' }); } catch {}
      }
    },
  };

  try {
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: NativeUtterance, configurable: true });
    Object.defineProperty(window, 'speechSynthesis', { value: nativeSynth, configurable: true });
  } catch {
    window.SpeechSynthesisUtterance = NativeUtterance;
    window.speechSynthesis = nativeSynth;
  }

  // Native SpeechRecognizer adapter for Android WebView
  class NativeSpeechRecognition {
    constructor() {
      this.lang = 'hi-IN';
      this.continuous = false;
      this.interimResults = true;
      this.onstart = null;
      this.onresult = null;
      this.onerror = null;
      this.onend = null;
    }
    start() {
      if (activeSr && activeSr !== this) {
        try { activeSr.stop(); } catch {}
      }
      activeSr = this;
      try { window.AndroidBridge.startListening(this.lang || 'hi-IN'); }
      catch {
        activeSr = null;
        try { this.onerror?.({ error: 'audio-capture' }); } catch {}
        try { this.onend?.({}); } catch {}
      }
    }
    stop() {
      try { window.AndroidBridge.stopListening(); } catch {}
    }
    abort() {
      this.stop();
    }
  }

  try {
    Object.defineProperty(window, 'SpeechRecognition', { value: NativeSpeechRecognition, configurable: true });
    Object.defineProperty(window, 'webkitSpeechRecognition', { value: NativeSpeechRecognition, configurable: true });
  } catch {
    window.SpeechRecognition = NativeSpeechRecognition;
    window.webkitSpeechRecognition = NativeSpeechRecognition;
  }

  // Intercept blob: download links so CSV / Backup JSON / Notes MD save cleanly in Android Downloads
  const origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    const dl = this.getAttribute('download') || this.download;
    const href = String(this.href || '');
    if (dl && href.startsWith('blob:')) {
      fetch(href)
        .then((res) => res.blob())
        .then((blob) => blob.text().then((txt) => window.AndroidBridge.saveExportFile(dl, blob.type || 'text/plain', txt)))
        .catch(() => { origClick.call(this); });
      return;
    }
    return origClick.call(this);
  };
})();
