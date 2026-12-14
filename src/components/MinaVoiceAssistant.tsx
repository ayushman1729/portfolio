import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2, Square, Send } from 'lucide-react';

type TalkState = 'listen' | 'speak' | 'pulse' | 'stop';

function emitMina(state: TalkState) {
  window.dispatchEvent(new CustomEvent('mina:talk', { detail: { state } }));
}

function getPortfolioReply(raw: string): string {
  const q = raw.toLowerCase();

  if (/(hello|hi|hey|namaste|who are you|mina)/.test(q)) {
    return "Hi! I'm Mina, Ayushman's interactive 3D companion. Ayushman Singh is a Full-Stack Developer and AI Software Engineer. Ask me about his projects, tech stack, or how to contact him!";
  }
  if (/(project|work|build|portfolio|blendy|cloth|nike|ticket|swift|echo|audit|rent)/.test(q)) {
    return 'Ayushman has built Blendy Smoothies, ClothShop Nike Runway, AI Tools Hub, SwiftCart AI, TicketRush with PostgreSQL row-level locking, React E-Commerce Dashboard, EchoPulse, and an RTSP CCTV Packing Audit system.';
  }
  if (/(skill|stack|tech|react|next|ai|llm|python|node|database)/.test(q)) {
    return 'His core stack includes Next.js 15, React, TypeScript, Tailwind CSS, Node.js, FastAPI, PostgreSQL with Prisma, MongoDB, Gemini LLM function calling, and RTSP FFmpeg video streaming.';
  }
  if (/(experience|job|company|work|gvd|genius|education|college|degree)/.test(q)) {
    return 'Ayushman works as a Software Developer at Genius Vision Digital in Gurugram, building enterprise RTSP to HLS video streaming and Next.js platforms, and holds a B.Tech in Computer Science.';
  }
  if (/(contact|email|phone|hire|reach|call|number)/.test(q)) {
    return 'You can reach Ayushman by email at ayushman7310@gmail.com, by phone at +91 6393663934, or connect via GitHub and LinkedIn on the Contact page.';
  }

  return "Ayushman Singh is a Full-Stack and AI Engineer specializing in Next.js, React, PostgreSQL, and Gemini AI agents. You can explore his 11 projects below or click Contact Me to get in touch!";
}

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export const MinaVoiceAssistant: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'listening' | 'speaking'>('idle');
  const [caption, setCaption] = useState<string>('');
  const [showInput, setShowInput] = useState(false);
  const [textQuery, setTextQuery] = useState('');
  const pulseTimer = useRef<number | null>(null);
  const recRef = useRef<SpeechRecLike | null>(null);

  const stopAll = () => {
    if (pulseTimer.current) {
      window.clearInterval(pulseTimer.current);
      pulseTimer.current = null;
    }
    try {
      recRef.current?.stop();
    } catch {}
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    emitMina('stop');
    setStatus('idle');
  };

  useEffect(() => {
    return () => stopAll();
  }, []);

  const speak = (text: string) => {
    setCaption(text);
    if (!('speechSynthesis' in window)) {
      emitMina('speak');
      setStatus('speaking');
      pulseTimer.current = window.setInterval(() => emitMina('pulse'), 160);
      window.setTimeout(() => {
        stopAll();
        setCaption('');
      }, 4000);
      return;
    }

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find(v => /female|zira|samantha|victoria|karen|google uk english female|aria|jenny/i.test(v.name)) ||
      voices.find(v => v.lang.startsWith('en'));
    if (preferred) utter.voice = preferred;
    utter.rate = 1.03;
    utter.pitch = 1.12;

    utter.onstart = () => {
      setStatus('speaking');
      emitMina('speak');
      if (pulseTimer.current) window.clearInterval(pulseTimer.current);
      pulseTimer.current = window.setInterval(() => emitMina('pulse'), 155);
    };
    utter.onboundary = () => {
      emitMina('pulse');
    };
    utter.onend = () => {
      if (pulseTimer.current) {
        window.clearInterval(pulseTimer.current);
        pulseTimer.current = null;
      }
      emitMina('stop');
      setStatus('idle');
      window.setTimeout(() => setCaption(''), 2500);
    };
    utter.onerror = () => {
      stopAll();
    };

    window.speechSynthesis.speak(utter);
  };

  const handleMicClick = () => {
    if (status === 'speaking' || status === 'listening') {
      stopAll();
      setCaption('');
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SR) {
      setShowInput(true);
      speak("Hi! I'm Mina. Type your question below and I will tell you about Ayushman's work.");
      return;
    }

    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recRef.current = rec;

    setStatus('listening');
    setCaption('Listening... ask about Ayushman, projects, or skills');
    emitMina('listen');

    rec.onresult = e => {
      const transcript = e.results?.[0]?.[0]?.transcript || '';
      if (transcript.trim()) {
        speak(getPortfolioReply(transcript));
      } else {
        stopAll();
      }
    };
    rec.onerror = () => {
      setShowInput(true);
      speak("I couldn't hear the mic, so you can type your question or ask about Ayushman's projects!");
    };
    rec.onend = () => {
      if (status === 'listening') {
        emitMina('stop');
      }
    };

    try {
      rec.start();
    } catch {
      setShowInput(true);
      speak("Hi! I'm Mina. Ask me anything about Ayushman Singh's projects or skills.");
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textQuery.trim()) return;
    const q = textQuery.trim();
    setTextQuery('');
    speak(getPortfolioReply(q));
  };

  return (
    <div className="flex flex-col items-center gap-2 z-30">
      {caption && (
        <div className="max-w-xs sm:max-w-md rounded-2xl border border-[#D7E2EA]/25 bg-[#0C0C0C]/90 px-4 py-2 text-center text-xs sm:text-sm text-[#D7E2EA] backdrop-blur-md shadow-xl">
          {caption}
        </div>
      )}

      {showInput && (
        <form onSubmit={handleTextSubmit} className="flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#121214] px-3 py-1">
          <input
            type="text"
            value={textQuery}
            onChange={e => setTextQuery(e.target.value)}
            placeholder="Ask Mina..."
            className="bg-transparent text-xs text-[#D7E2EA] placeholder-[#D7E2EA]/40 outline-none w-36 sm:w-48"
          />
          <button type="submit" aria-label="Send to Mina" className="text-[#D7E2EA] hover:opacity-75 cursor-pointer p-1">
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleMicClick}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer ${
            status === 'listening'
              ? 'border-[#B600A8] bg-[#B600A8]/25 text-white animate-pulse'
              : status === 'speaking'
                ? 'border-[#BBCCD7] bg-[#D7E2EA]/15 text-white'
                : 'border-[#D7E2EA]/40 bg-[#0C0C0C]/80 text-[#D7E2EA] hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10'
          }`}
        >
          {status === 'listening' ? (
            <>
              <MicOff className="w-3.5 h-3.5" />
              Listening...
            </>
          ) : status === 'speaking' ? (
            <>
              <Square className="w-3 h-3 fill-current" />
              Stop Mina
            </>
          ) : (
            <>
              <Mic className="w-3.5 h-3.5" />
              Talk to Mina
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowInput(v => !v)}
          aria-label="Toggle text chat with Mina"
          title="Type to Mina"
          className="inline-flex items-center justify-center rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/80 p-2 text-[#D7E2EA]/80 hover:border-[#D7E2EA] hover:text-white cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
