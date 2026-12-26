'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Copy, Check, MessageSquareHeart } from 'lucide-react';

interface DecoderResult {
  interestScore: number;
  vibe: string;
  subtext: string;
  replies: { style: string; text: string }[];
}

export default function TextDecoderPage() {
  const [herText, setHerText] = useState('');
  const [context, setContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DecoderResult | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleDecode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!herText.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch('/api/decoder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ herText, context }),
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  const copyReply = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#1B1E32]">
      <header className="border-b border-[#E8DFD9] bg-white px-4 py-3.5">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52566A] hover:text-[#1B1E32]"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <span className="font-serif text-base font-bold text-[#1B1E32]">
            Maya&apos;s Text Decoder
          </span>
          <Link
            href="/chat?persona=maya"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5E6EA] px-3 py-1 text-xs font-semibold text-[#B03A5B] hover:bg-[#EDD4DC]"
          >
            <MessageSquareHeart className="h-3.5 w-3.5" /> Chat
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10">
        <div className="mb-8 text-center">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#1B1E32] sm:text-4xl">
            Decode What She{' '}
            <span className="italic text-[#B03A5B]">Really Means</span>
          </h1>
          <p className="mt-2 text-sm text-[#52566A]">
            Paste her last text below. Maya analyzes her attraction signals and writes 3 high-value replies.
          </p>
        </div>

        <form
          onSubmit={handleDecode}
          className="rounded-3xl border border-[#E8DFD9] bg-white p-5 shadow-xs sm:p-6"
        >
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#52566A]">
            Her Message
          </label>
          <textarea
            rows={3}
            value={herText}
            onChange={(e) => setHerText(e.target.value)}
            placeholder='e.g. "Heyy sorry just saw this, been super busy lately 😅"'
            className="w-full rounded-2xl border border-[#E8DFD9] bg-[#FAF7F5] p-3.5 text-sm text-[#1B1E32] placeholder-[#52566A]/60 focus:border-[#B03A5B] focus:outline-none"
          />

          <label className="mt-4 mb-2 block text-xs font-semibold uppercase tracking-wider text-[#52566A]">
            Optional Context
          </label>
          <input
            type="text"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="e.g. Matched on Hinge 2 days ago, haven't met yet"
            className="w-full rounded-2xl border border-[#E8DFD9] bg-[#FAF7F5] px-3.5 py-2.5 text-sm text-[#1B1E32] placeholder-[#52566A]/60 focus:border-[#B03A5B] focus:outline-none"
          />

          <button
            type="submit"
            disabled={!herText.trim() || loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#B03A5B] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#962D4B] disabled:opacity-40"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? 'Maya is decoding...' : 'Decode Her Text'}
          </button>
        </form>

        {result && (
          <div className="mt-8 space-y-5">
            <div className="rounded-3xl border border-white/10 bg-zinc-900/80 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Attraction Signal
                </span>
                <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-300">
                  {result.vibe}
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-white">
                  {result.interestScore}%
                </span>
                <span className="text-xs text-zinc-400">Interest Score</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{result.subtext}</p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                3 Replies Maya Recommends
              </h2>
              {result.replies.map((reply, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-rose-400">{reply.style}</p>
                    <p className="mt-1 text-sm text-white">{reply.text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyReply(reply.text, idx)}
                    className="shrink-0 rounded-xl border border-white/10 bg-white/5 p-2.5 text-zinc-300 hover:bg-white/10 hover:text-white"
                    aria-label="Copy reply"
                  >
                    {copiedIdx === idx ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
