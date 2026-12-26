'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Send,
  Sparkles,
  SlidersHorizontal,
  X,
  Volume2,
  Coins,
  Mic,
  MicOff,
  Phone,
  Video,
} from 'lucide-react';
import {
  COMPANIONS,
  CompanionPersona,
  getCompanionById,
  OUTFIT_OPTIONS,
  HAIRSTYLE_OPTIONS,
  PARTNER_LINKS,
} from '@/lib/companions';
import UpgradeModal from '@/components/UpgradeModal';
import CallModal from '@/components/CallModal';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

function ChatAppContent() {
  const searchParams = useSearchParams();
  const initialPersona = getCompanionById(searchParams.get('persona'));

  const [selectedPersona, setSelectedPersona] = useState<CompanionPersona>(initialPersona);
  const [customName, setCustomName] = useState<string>(initialPersona.name);
  const [customVibe, setCustomVibe] = useState<string>(initialPersona.vibe);
  const [outfit, setOutfit] = useState<string>(OUTFIT_OPTIONS[0]);
  const [hairstyle, setHairstyle] = useState<string>(HAIRSTYLE_OPTIONS[0]);
  const [showCustomize, setShowCustomize] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greeting',
      role: 'assistant',
      content: initialPersona.greeting,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [autoVoice, setAutoVoice] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [credits, setCredits] = useState(10);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [callMode, setCallMode] = useState<'voice' | 'video' | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const playVoice = async (text: string, msgId: string) => {
    if (speakingId === msgId) return;
    setSpeakingId(msgId);
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('audio/')) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.onended = () => {
          setSpeakingId(null);
          URL.revokeObjectURL(url);
        };
        await audio.play();
        return;
      }
      // Browser speechSynthesis fallback when ELEVENLABS_API_KEY is not set
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95;
        utterance.pitch = 1.05;
        utterance.onend = () => setSpeakingId(null);
        window.speechSynthesis.speak(utterance);
        return;
      }
    } catch {
      // Ignore playback errors
    }
    setSpeakingId(null);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSelectPersona = (persona: CompanionPersona) => {
    setSelectedPersona(persona);
    setCustomName(persona.name);
    setCustomVibe(persona.vibe);
    setMessages([
      {
        id: `greeting-${persona.id}`,
        role: 'assistant',
        content: persona.greeting,
      },
    ]);
    setShowCustomize(false);
  };

  const toggleVoiceInput = () => {
    if (typeof window === 'undefined') return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown })
        .webkitSpeechRecognition;
    if (!SpeechRec) return;

    if (isListening) {
      setIsListening(false);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRec as any)();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        sendMessage(transcript);
      }
    };
    recognition.start();
  };

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isLoading) return;
    if (credits <= 0) {
      setShowUpgrade(true);
      return;
    }
    setCredits((c) => c - 1);

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personaId: selectedPersona.id,
          customName,
          customVibe,
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      const replyId = `${Date.now()}-reply`;
      const replyText = data.reply || "Hey, I'm here! Tell me more.";
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          role: 'assistant',
          content: replyText,
        },
      ]);
      if (autoVoice) {
        playVoice(replyText, replyId);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: 'assistant',
          content: "Oops, my connection glitched for a sec. Say that again? 💕",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-dvh bg-[#FAF7F5] text-[#1B1E32]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 flex-col border-r border-[#E8DFD9] bg-white p-4 md:flex">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#52566A] transition hover:text-[#1B1E32]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <h2 className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-[#52566A]">
          Your Companions
        </h2>
        <div className="flex flex-col gap-1.5 overflow-y-auto">
          {COMPANIONS.map((c) => {
            const active = c.id === selectedPersona.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectPersona(c)}
                className={`flex items-center gap-3 rounded-2xl p-2.5 text-left transition ${
                  active
                    ? 'border border-[#B03A5B]/30 bg-[#F5E6EA]/60'
                    : 'border border-transparent hover:bg-[#FAF7F5]'
                }`}
              >
                {c.avatarUrl ? (
                  <img
                    src={c.avatarUrl}
                    alt={c.name}
                    className="h-10 w-10 shrink-0 rounded-xl object-cover object-top"
                  />
                ) : (
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${c.gradient} text-xs font-bold text-white`}
                  >
                    {c.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#1B1E32]">{c.name}</p>
                  <p className="truncate text-xs text-[#52566A]">{c.vibe}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-4 border-t border-[#E8DFD9]">
          <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#52566A]">
            Curated Partners
          </p>
          <div className="space-y-1.5">
            {PARTNER_LINKS.map((p) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs text-[#52566A] transition hover:bg-[#FAF7F5] hover:text-[#1B1E32]"
              >
                <span>{p.name}</span>
                <span className="text-[10px] font-semibold text-[#B03A5B]">{p.tag}</span>
              </a>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col">
        {/* Chat Header */}
        <header className="flex items-center justify-between border-b border-[#E8DFD9] bg-white px-4 py-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white md:hidden"
              aria-label="Back to home"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div
              className={`relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${selectedPersona.gradient} text-sm font-bold text-white`}
            >
              {selectedPersona.initials}
              <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-zinc-950 bg-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-white">{customName}</h1>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                  {customVibe}
                </span>
              </div>
              <p className="text-xs text-emerald-400">Online now</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCallMode('voice')}
              className="rounded-xl border border-[#E8DFD9] bg-[#FAF7F5] p-2 text-[#1B1E32] hover:border-[#B03A5B] hover:text-[#B03A5B]"
              title="Voice Call"
              aria-label="Voice Call"
            >
              <Phone className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCallMode('video')}
              className="rounded-xl border border-[#E8DFD9] bg-[#FAF7F5] p-2 text-[#1B1E32] hover:border-[#B03A5B] hover:text-[#B03A5B]"
              title="Video Call"
              aria-label="Video Call"
            >
              <Video className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setAutoVoice((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                autoVoice
                  ? 'border-rose-500/40 bg-rose-500/20 text-rose-300'
                  : 'border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" />
              {autoVoice ? 'Voice On' : 'Auto-Voice'}
            </button>
            <button
              type="button"
              onClick={() => setShowUpgrade(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
            >
              <Coins className="h-3.5 w-3.5" />
              {credits} left
            </button>
            <button
              type="button"
              onClick={() => setShowCustomize(!showCustomize)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Customize
            </button>
          </div>
        </header>

        {/* Customize Drawer */}
        {showCustomize && (
          <div className="border-b border-white/10 bg-zinc-900/95 p-4">
            <div className="mx-auto flex max-w-2xl flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Customize Companion
                </span>
                <button
                  type="button"
                  onClick={() => setShowCustomize(false)}
                  className="text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">Name</label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-rose-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">Personality Vibe</label>
                  <input
                    type="text"
                    value={customVibe}
                    onChange={(e) => setCustomVibe(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-rose-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">Outfit</label>
                  <select
                    value={outfit}
                    onChange={(e) => setOutfit(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-rose-500 focus:outline-none"
                  >
                    {OUTFIT_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">Hairstyle</label>
                  <select
                    value={hairstyle}
                    onChange={(e) => setHairstyle(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-rose-500 focus:outline-none"
                  >
                    {HAIRSTYLE_OPTIONS.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1 md:hidden">
                {COMPANIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectPersona(c)}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      c.id === selectedPersona.id
                        ? 'bg-rose-500 text-white'
                        : 'bg-white/10 text-zinc-300'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="mx-auto flex max-w-2xl flex-col gap-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white'
                      : 'rounded-bl-sm border border-white/10 bg-zinc-900 text-zinc-100'
                  }`}
                >
                  {msg.content}
                  {msg.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => playVoice(msg.content, msg.id)}
                      className={`mt-2 flex items-center gap-1 text-[11px] transition ${
                        speakingId === msg.id
                          ? 'text-rose-400'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      {speakingId === msg.id ? 'Playing...' : 'Play Voice'}
                    </button>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-zinc-900 px-4 py-3 text-xs text-zinc-400">
                  {customName} is typing...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Quick Prompts + Input */}
        <div className="border-t border-white/10 bg-zinc-950/80 p-3 sm:p-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-2.5 flex gap-2 overflow-x-auto pb-1">
              {selectedPersona.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-rose-500/50 hover:bg-rose-500/10"
                >
                  <Sparkles className="mr-1 inline h-3 w-3 text-rose-400" />
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Message ${customName}...`}
                className="flex-1 rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-rose-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition ${
                  isListening
                    ? 'border-rose-500 bg-rose-500/20 text-rose-400 animate-pulse'
                    : 'border-white/10 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
                aria-label="Voice input"
                title="Speak your reply"
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white transition hover:brightness-110 disabled:opacity-40"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Live Video Expression Panel (Desktop) */}
      {selectedPersona.videoUrl && (
        <aside className="hidden w-72 flex-col border-l border-white/10 bg-zinc-950/80 p-4 lg:flex">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Live Expression
          </p>
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 shadow-2xl">
            <video
              key={selectedPersona.videoUrl}
              src={selectedPersona.videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4">
              <p className="text-xs font-semibold text-rose-400">
                {isLoading || speakingId ? 'Speaking...' : 'Listening'}
              </p>
              <p className="text-sm font-bold text-white">{customName}</p>
            </div>
          </div>
        </aside>
      )}

      <UpgradeModal
        open={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        onGrantCredits={(amount) => setCredits((c) => c + amount)}
      />

      <CallModal
        open={callMode !== null}
        mode={callMode ?? 'voice'}
        companion={selectedPersona}
        onClose={() => setCallMode(null)}
      />
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh items-center justify-center bg-[#09090B] text-sm text-zinc-400">
          Loading companion...
        </div>
      }
    >
      <ChatAppContent />
    </Suspense>
  );
}
