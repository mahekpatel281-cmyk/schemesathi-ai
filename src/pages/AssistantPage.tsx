import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  Mic,
  MicOff,
  Trash2,
  Bot,
  User,
  Loader2,
  ExternalLink,
  Info,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { AssistantMessage, Lang } from '../types/apiTypes';
import { isVoiceRecognitionSupported, startVoiceRecognition } from '../lib/voice';

const SUGGESTED_QUESTIONS: Record<Lang, string[]> = {
  en: [
    'Which government schemes can I apply for?',
    'Are there any schemes for women?',
    'What documents are required for PM-KISAN?',
    'How can I apply for a scholarship?',
    'Am I eligible based on my income?',
  ],
  hi: [
    'मैं किन सरकारी योजनाओं के लिए आवेदन कर सकता हूँ?',
    'क्या महिलाओं के लिए कोई योजनाएं हैं?',
    'PM-KISAN के लिए कौन से दस्तावेज़ चाहिए?',
    'छात्रवृत्ति के लिए आवेदन कैसे करें?',
    'क्या मैं अपनी आय के आधार पर पात्र हूँ?',
  ],
  mr: [
    'मी कोणत्या सरकारी योजनांसाठी अर्ज करू शकतो?',
    'महिलांसाठी कोणत्या योजना आहेत?',
    'PM-KISAN साठी कोणती कागदपत्रे लागतात?',
    'शिष्यवृत्तीसाठी अर्ज कसा करावा?',
    'माझ्या उत्पन्नानुसार मी पात्र आहे का?',
  ],
};

export const AssistantPage: React.FC = () => {
  const { language, setLanguage } = useApp();
  const { user } = useAuth();

  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [providerMode, setProviderMode] = useState<string>('rule_based');
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
  const [error, setError] = useState('');
  const stopVoiceRef = useRef<(() => void) | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    api
      .assistantStatus()
      .then((res) => setProviderMode(res.providerMode))
      .catch(() => {});

    if (user) {
      api
        .assistantHistory()
        .then((res) => {
          setProviderMode(res.providerMode);
          setMessages(res.messages || []);
        })
        .catch(() => {});
    }
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  useEffect(() => () => stopVoiceRef.current?.(), []);

  const sendMessage = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || sending) return;
    setError('');
    setInput('');

    const optimisticUser: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      language,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticUser]);
    setSending(true);

    try {
      const res = await api.assistantChat({ message: clean, language });
      setProviderMode(res.providerMode);
      setMessages((prev) => [...prev, res.reply]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Assistant could not respond.');
    } finally {
      setSending(false);
    }
  };

  const handleClear = async () => {
    if (user) {
      try {
        await api.clearAssistantHistory();
      } catch {
        // ignore
      }
    }
    setMessages([]);
  };

  const handleVoice = () => {
    if (listening) {
      stopVoiceRef.current?.();
      setListening(false);
      return;
    }
    setVoiceNote('');
    if (!isVoiceRecognitionSupported()) {
      setVoiceNote(
        language === 'hi'
          ? 'आपके ब्राउज़र में वॉइस इनपुट समर्थित नहीं है। कृपया टाइप करें।'
          : language === 'mr'
            ? 'तुमच्या ब्राउझरमध्ये व्हॉइस इनपुट समर्थित नाही. कृपया टाइप करा.'
            : 'Voice input is not supported in this browser. Please type your question.'
      );
      return;
    }
    setListening(true);
    stopVoiceRef.current = startVoiceRecognition(language, {
      onInterim: (t) => setInput(t),
      onFinal: (t) => {
        setInput(t);
        setVoiceNote(`Heard: "${t}"`);
      },
      onError: (msg) => {
        setVoiceNote(msg);
        setListening(false);
      },
      onEnd: () => setListening(false),
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
            Multilingual Assistant
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Ask SchemeSathi AI
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Ask about eligibility, documents, scholarships, or how to apply in English, Hindi, or Marathi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            {(['en', 'hi', 'mr'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                  language === code
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {code === 'en' ? 'EN' : code === 'hi' ? 'हिंदी' : 'मराठी'}
              </button>
            ))}
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Honest Provider Status Banner */}
      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-cyan-200 bg-sky-50 px-4 py-2.5 text-xs font-medium text-cyan-950">
        <Info className="h-4 w-4 shrink-0 text-cyan-700" />
        <span>
          {providerMode === 'rule_based' ? (
            <>
              <strong>Mode: Rule-Based Database Assistant.</strong> No external AI API key is configured on the server. Responses are generated directly from the live SchemeSathi AI scheme database and your saved profile.
            </>
          ) : (
            <>
              <strong>Mode: External AI Provider ({providerMode.toUpperCase()})</strong> connected securely on the backend, grounded in the SchemeSathi AI scheme database.
            </>
          )}
        </span>
      </div>

      {/* Chat Container */}
      <div className="hc-surface mt-5 flex h-[540px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-purple-700 text-white shadow-sm">
                <Sparkles className="h-7 w-7 text-cyan-300" />
              </div>
              <h2 className="mt-4 font-display text-lg font-extrabold text-navy-900">
                How can I help you today?
              </h2>
              <p className="mt-1 max-w-md text-xs text-slate-500">
                {user
                  ? 'Your conversation history is automatically saved to your account.'
                  : 'Sign in to save your chat history across sessions.'}
              </p>

              <div className="mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
                {SUGGESTED_QUESTIONS[language].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-navy-900 transition hover:border-purple-300 hover:bg-purple-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-cyan-300">
                    <Bot className="h-5 w-5" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] space-y-2 rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-navy-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-800'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>

                  {msg.role === 'assistant' &&
                    msg.suggestedSchemes &&
                    msg.suggestedSchemes.length > 0 && (
                      <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-2">
                        {msg.suggestedSchemes.slice(0, 3).map((sc) => (
                          <Link
                            key={sc.id}
                            to={`/schemes/${sc.slug}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-royal-700 ring-1 ring-slate-200 hover:border-cyan-300"
                          >
                            <span>{sc.code}</span>
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                </div>

                {msg.role === 'user' && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <User className="h-5 w-5" />
                  </div>
                )}
              </div>
            ))
          )}

          {sending && (
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-purple-700" />
              <span>Searching scheme database...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input bar */}
        <div className="border-t border-slate-200 bg-slate-50 p-3 sm:p-4">
          {error && <p className="mb-2 text-xs font-semibold text-red-600">{error}</p>}
          {voiceNote && <p className="mb-2 text-xs font-semibold text-cyan-800">{voiceNote}</p>}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleVoice}
              aria-label={listening ? 'Stop voice input' : 'Start voice input'}
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
                listening
                  ? 'border-red-500 bg-red-600 text-white'
                  : 'border-cyan-300 bg-cyan-50 text-cyan-800 hover:bg-cyan-100'
              }`}
            >
              {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'अपना प्रश्न लिखें या बोलें...'
                  : language === 'mr'
                    ? 'तुमचा प्रश्न लिहा किंवा बोला...'
                    : 'Type your question about government schemes...'
              }
              className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm text-navy-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
            />

            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-navy-900 px-5 text-sm font-bold text-white transition hover:bg-purple-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
