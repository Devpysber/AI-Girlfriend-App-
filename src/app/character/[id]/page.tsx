import Link from 'next/link';
import { ArrowLeft, MessageCircleHeart, Sparkles } from 'lucide-react';
import { COMPANIONS, getCompanionById } from '@/lib/companions';

export function generateStaticParams() {
  return COMPANIONS.map((c) => ({ id: c.id }));
}

export default async function CharacterProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const companion = getCompanionById(id);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      <header className="border-b border-white/10 bg-zinc-950/80 px-4 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All Characters
          </Link>
          <span className="text-sm font-bold text-white">Maya Jaal Mei</span>
          <Link
            href={`/chat?persona=${companion.id}`}
            className="rounded-full bg-rose-500 px-4 py-1.5 text-xs font-semibold text-white hover:bg-rose-600"
          >
            Chat Now
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 shadow-2xl">
          {companion.avatarUrl ? (
            <img
              src={companion.avatarUrl}
              alt={companion.name}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${companion.gradient} text-5xl font-bold text-white`}
            >
              {companion.initials}
            </div>
          )}
        </div>

        <div>
          <span className="inline-flex items-center rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">
            {companion.vibe}
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-white">
            {companion.name}, {companion.age}
          </h1>
          <p className="mt-3 text-base text-zinc-300">{companion.tagline}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {companion.traits.map((trait) => (
              <span
                key={trait}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200"
              >
                {trait}
              </span>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              First Message
            </p>
            <p className="mt-1.5 text-sm italic text-zinc-200">
              &ldquo;{companion.greeting}&rdquo;
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/chat?persona=${companion.id}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-rose-500/25 transition hover:brightness-110"
            >
              <MessageCircleHeart className="h-4 w-4" />
              Start Chatting with {companion.name}
            </Link>
            <Link
              href="/decoder"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-semibold text-zinc-200 hover:bg-white/10"
            >
              <Sparkles className="h-4 w-4 text-rose-400" />
              Text Decoder
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
