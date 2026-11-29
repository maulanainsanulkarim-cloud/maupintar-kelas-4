let audioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let activeSpeechToken = 0;

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
  loadVoices();
  window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  durationMs: number,
  type: OscillatorType = 'square',
  gainValue = 0.055,
  delaySec = 0
) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delaySec);
    gain.gain.setValueAtTime(gainValue, ctx.currentTime + delaySec);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delaySec + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delaySec);
    osc.stop(ctx.currentTime + delaySec + durationMs / 1000);
  } catch {
    // Ignore blocked audio context
  }
}

export function playBlockClick() {
  playTone(440, 50, 'square', 0.04);
}

export function playOptionSelect() {
  playTone(523.25, 60, 'triangle', 0.06, 0);
  playTone(659.25, 75, 'triangle', 0.05, 0.045);
}

export function playStartExamSound() {
  playTone(392, 85, 'square', 0.045, 0);
  playTone(523.25, 85, 'square', 0.045, 0.085);
  playTone(659.25, 130, 'square', 0.045, 0.17);
}

export function playWarningSound() {
  playTone(220, 140, 'sawtooth', 0.06, 0);
  playTone(185, 180, 'sawtooth', 0.06, 0.14);
}

export function playFinishFanfare() {
  playTone(523.25, 100, 'triangle', 0.07, 0);
  playTone(659.25, 100, 'triangle', 0.07, 0.1);
  playTone(783.99, 100, 'triangle', 0.07, 0.2);
  playTone(1046.5, 250, 'triangle', 0.08, 0.3);
}

/**
 * Unlock SpeechSynthesis on explicit user interaction so auto-dubbing works reliably.
 */
export function unlockSpeechSynthesis() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const warmup = new SpeechSynthesisUtterance(' ');
    warmup.volume = 0;
    window.speechSynthesis.speak(warmup);
  } catch {
    // Ignore
  }
}

export function stopSpeech() {
  activeSpeechToken++;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function splitIntoSpeechChunks(text: string): string[] {
  const cleaned = text
    .replace(/\.{3,}/g, ' titik-titik ')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return [];

  const rawSentences = cleaned.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let buffer = '';
  for (const s of rawSentences) {
    if ((buffer + ' ' + s).trim().length <= 165) {
      buffer = (buffer + ' ' + s).trim();
    } else {
      if (buffer) chunks.push(buffer);
      buffer = s;
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks.length > 0 ? chunks : [cleaned];
}

export function speakQuestionText(
  text: string,
  lang: 'id-ID' | 'en-US',
  onStart?: () => void,
  onEnd?: () => void,
  rateOverride?: number
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  try {
    activeSpeechToken++;
    const myToken = activeSpeechToken;
    window.speechSynthesis.cancel();

    const chunks = splitIntoSpeechChunks(text);
    if (chunks.length === 0) {
      onEnd?.();
      return;
    }

    const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
    const langPrefix = lang.split('-')[0].toLowerCase();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));

    let index = 0;
    onStart?.();

    const speakNext = () => {
      if (myToken !== activeSpeechToken) return;
      if (index >= chunks.length) {
        onEnd?.();
        return;
      }
      const utter = new SpeechSynthesisUtterance(chunks[index]);
      utter.lang = lang;
      utter.rate = rateOverride ?? (lang === 'en-US' ? 0.92 : 0.98);
      utter.pitch = 1.04;
      if (matchedVoice) {
        utter.voice = matchedVoice;
      }
      utter.onend = () => {
        index++;
        speakNext();
      };
      utter.onerror = () => {
        onEnd?.();
      };
      window.speechSynthesis.speak(utter);
    };

    // Tiny delay after cancel() prevents Chrome from dropping the first utterance
    window.setTimeout(speakNext, 45);
  } catch {
    onEnd?.();
  }
}
