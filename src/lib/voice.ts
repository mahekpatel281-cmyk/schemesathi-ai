import type { Lang } from '../types/apiTypes';

const LOCALE_MAP: Record<Lang, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
};

interface SpeechRecInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecCtor = new () => SpeechRecInstance;

export function getSpeechRecognitionCtor(): SpeechRecCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecCtor;
    webkitSpeechRecognition?: SpeechRecCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isVoiceRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function startVoiceRecognition(
  lang: Lang,
  handlers: {
    onInterim?: (text: string) => void;
    onFinal: (text: string) => void;
    onError: (message: string) => void;
    onEnd?: () => void;
  }
): (() => void) | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    handlers.onError(
      lang === 'hi'
        ? 'आपके ब्राउज़र में वॉइस इनपुट समर्थित नहीं है। कृपया टाइप करके खोजें।'
        : lang === 'mr'
          ? 'तुमच्या ब्राउझरमध्ये व्हॉइस इनपुट समर्थित नाही. कृपया टाइप करून शोधा.'
          : 'Voice input is not supported in this browser. Please type your query manually.'
    );
    return null;
  }

  try {
    const rec = new Ctor();
    rec.lang = LOCALE_MAP[lang];
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    let finalText = '';

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        if (!res) continue;
        const t = res[0]?.transcript || '';
        if (res.isFinal) finalText += t;
        else interim += t;
      }
      if (interim && handlers.onInterim) handlers.onInterim(interim);
      if (finalText.trim()) handlers.onFinal(finalText.trim());
    };

    rec.onerror = (event) => {
      const code = event?.error || 'error';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        handlers.onError(
          lang === 'hi'
            ? 'माइक्रोफ़ोन की अनुमति अस्वीकार की गई। कृपया ब्राउज़र सेटिंग्स में अनुमति दें या टाइप करें।'
            : lang === 'mr'
              ? 'मायक्रोफोन परवानगी नाकारली आहे. कृपया परवानगी द्या किंवा टाइप करा.'
              : 'Microphone permission denied. Please allow microphone access or type manually.'
        );
      } else if (code !== 'aborted') {
        handlers.onError(
          lang === 'hi'
            ? 'आवाज़ पहचान में समस्या आई। कृपया पुनः प्रयास करें या टाइप करें।'
            : lang === 'mr'
              ? 'आवाज ओळखताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा किंवा टाइप करा.'
              : 'Could not recognize speech. Please try again or type manually.'
        );
      }
    };

    rec.onend = () => {
      handlers.onEnd?.();
    };

    rec.start();
    return () => {
      try {
        rec.stop();
      } catch {
        // ignore stop error
      }
    };
  } catch {
    handlers.onError('Unable to start voice recognition. Please type manually.');
    return null;
  }
}
