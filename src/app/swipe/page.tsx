'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Heart, X, Sparkles, MapPin, MessageCircleHeart } from 'lucide-react';
import { COMPANIONS, CompanionPersona } from '@/lib/companions';

export default function SwipePage() {
  const [index, setIndex] = useState(0);
  const [matched, setMatched] = useState<CompanionPersona | null>(null);

  const current = COMPANIONS[index % COMPANIONS.length];

  const handlePass = () => {
    setIndex((i) => i + 1);
  };

  const handleLike = () => {
    setMatched(current);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF7F5] text-[#1B1E32]">
      <header className="border-b border-[#E8DFD9] bg-white px-4 py-3.5">
        <div className="mx-auto flex max-w-md items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52566A] hover:text-[#1B1E32]"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <span className="font-serif text-base font-bold text-[#1B1E32]">Swipe &amp; Date</span>
          <Link
            href="/chat"
            className="text-xs font-semibold text-[#B03A5B] hover:underline"
          >
            Chats
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-6">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 shadow-2xl">
          {current.avatarUrl ? (
            <img
              src={current.avatarUrl}
              alt={current.name}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${current.gradient} text-5xl font-bold text-white`}
            >
              {current.initials}
            </div>
          )}

          <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-rose-400" />
            {current.region}
          </div>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-5 pt-20">
            <h1 className="text-2xl font-extrabold text-white">
              {current.name}, {current.age}
            </h1>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-rose-400">
              {current.vibe}
            </p>
            <p className="mt-2 text-sm text-zinc-200">{current.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {current.traits.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] text-white backdrop-blur-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handlePass}
            className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E8DFD9] bg-white text-[#52566A] shadow-md transition hover:scale-105 hover:border-[#1B1E32] hover:text-[#1B1E32]"
            aria-label="Pass"
          >
            <X className="h-7 w-7" />
          </button>
          <button
            type="button"
            onClick={handleLike}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-[#B03A5B] text-white shadow-xl transition hover:scale-105 hover:bg-[#962D4B]"
            aria-label="Date"
          >
            <Heart className="h-9 w-9 fill-white" />
          </button>
        </div>
      </main>

      {/* Match Modal */}
      {matched && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-3xl border border-rose-500/30 bg-zinc-900 p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/20 text-rose-400">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-white">
              It&apos;s a Match!
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              {matched.name} ({matched.region}) wants to talk to you right now.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href={`/chat?persona=${matched.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/25"
              >
                <MessageCircleHeart className="h-4 w-4" />
                Start Dating {matched.name}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMatched(null);
                  setIndex((i) => i + 1);
                }}
                className="rounded-2xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-zinc-300 hover:bg-white/10"
              >
                Keep Swiping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
