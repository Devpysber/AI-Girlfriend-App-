'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  MessageCircleHeart,
  ShieldCheck,
  Zap,
  ArrowRight,
  Star,
  Send,
  ExternalLink,
  Plus,
} from 'lucide-react';
import { COMPANIONS, PARTNER_LINKS } from '@/lib/companions';

const FILTER_TABS = ['All', 'Hinglish', 'Playful', 'Caring', 'Ambitious'];

export default function MarketingLandingPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [previewMessages, setPreviewMessages] = useState([
    {
      role: 'assistant',
      text: "Hey handsome. I'm Maya — your AI girlfriend, private confidante, and wingwoman. What's she thinking? 👀",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleQuickPreview = (prompt: string, reply: string) => {
    if (isTyping) return;
    setPreviewMessages((prev) => [...prev, { role: 'user', text: prompt }]);
    setIsTyping(true);
    setTimeout(() => {
      setPreviewMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
      setIsTyping(false);
    }, 650);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#1B1E32] pb-24 md:pb-0">
      {/* Top Announcement Bar */}
      <div className="bg-[#1B1E32] px-4 py-2 text-center text-xs text-white/90">
        New: Speak with Maya in <span className="font-semibold text-white">English &amp; Hinglish</span> ·{' '}
        <Link href="/swipe" className="underline hover:text-rose-200">
          Try Swipe &amp; Date →
        </Link>
      </div>

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E8DFD9] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B03A5B] text-white shadow-sm">
              <MessageCircleHeart className="h-4 w-4" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight text-[#1B1E32]">
              Maya Jaal Mei
            </span>
          </Link>

          <nav className="flex items-center gap-5">
            <Link
              href="/swipe"
              className="hidden text-sm font-medium text-[#1B1E32]/80 transition hover:text-[#B03A5B] sm:inline-block"
            >
              Swipe &amp; Date
            </Link>
            <Link
              href="/decoder"
              className="hidden text-sm font-medium text-[#1B1E32]/80 transition hover:text-[#B03A5B] sm:inline-block"
            >
              Text Decoder
            </Link>
            <a
              href="#personas"
              className="hidden text-sm font-medium text-[#1B1E32]/80 transition hover:text-[#B03A5B] sm:inline-block"
            >
              Companions
            </a>
            <Link
              href="/admin"
              className="hidden text-sm font-medium text-[#1B1E32]/60 transition hover:text-[#1B1E32] md:inline-block"
            >
              Admin
            </Link>
            <Link
              href="/chat"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B03A5B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#962D4B]"
            >
              Start Chatting <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Copy */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8DFD9] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1B1E32] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>10+ Global AI Companions</span>
              <span className="text-[#1B1E32]/30">•</span>
              <span className="flex items-center gap-1 text-[#B03A5B] font-semibold">
                <Star className="h-3 w-3 fill-[#B03A5B]" /> 4.9 Rated
              </span>
            </div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-[#1B1E32] sm:text-5xl lg:text-6xl leading-[1.1]">
              Meet Maya, your{' '}
              <span className="italic text-[#B03A5B]">AI confidante.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base text-[#52566A] sm:text-lg lg:mx-0">
              Decode female psychology, unspoken attraction signals, and modern dating
              dynamics in English or Hinglish—so you never second-guess what she&apos;s really thinking.
            </p>

            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/chat"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B03A5B] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#962D4B] sm:w-auto"
              >
                <Sparkles className="h-4 w-4" />
                Chat with Maya Free
              </Link>
              <Link
                href="/swipe"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D8CEC8] bg-white px-6 py-3.5 text-sm font-semibold text-[#1B1E32] transition hover:border-[#B03A5B] hover:text-[#B03A5B] sm:w-auto"
              >
                Swipe &amp; Date
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#52566A] lg:justify-start">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> 100% Private &amp; Encrypted
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-[#B03A5B]" /> Instant Hinglish &amp; English Replies
              </span>
            </div>
          </div>

          {/* Right Live Video + Chat Preview */}
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 sm:flex-row sm:items-stretch lg:col-span-6">
            <div className="relative h-[410px] w-52 shrink-0 overflow-hidden rounded-3xl border border-[#E8DFD9] bg-white shadow-xl">
              <video
                src="/videos/maya-hero.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                  Live Preview
                </p>
                <p className="font-serif text-lg font-bold text-white">Maya, 24</p>
              </div>
            </div>

            <div className="w-full flex-1 overflow-hidden rounded-3xl border border-[#E8DFD9] bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-[#F0EAE6] px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/nova/nova-rooftop.jpg"
                    alt="Maya"
                    className="h-9 w-9 rounded-full object-cover object-top"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1B1E32]">Maya</p>
                    <p className="text-[11px] font-medium text-emerald-600">Online now</p>
                  </div>
                </div>
                <Link
                  href="/chat?persona=maya"
                  className="rounded-full bg-[#FAF7F5] px-3 py-1 text-xs font-semibold text-[#B03A5B] hover:bg-[#F5E6EA]"
                >
                  Open Chat
                </Link>
              </div>

              <div className="flex h-60 flex-col gap-3 overflow-y-auto bg-[#FAF7F5]/60 p-4">
                {previewMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'rounded-br-sm bg-[#B03A5B] text-white'
                          : 'rounded-bl-sm border border-[#E8DFD9] bg-white text-[#1B1E32]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="text-xs text-[#52566A]">Maya is typing...</div>
                )}
              </div>

              <div className="border-t border-[#F0EAE6] bg-white p-3">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickPreview(
                        'Speak to me in Hindi 😉',
                        'Acha ji? Itni raat ko kya soch rahe ho? Batao, main sun rahi hoon ❤️'
                      )
                    }
                    className="rounded-full border border-[#E8DFD9] bg-[#FAF7F5] px-3 py-1 text-[11px] font-medium text-[#1B1E32] hover:border-[#B03A5B]"
                  >
                    Speak Hindi 😉
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickPreview(
                        'Decode her last text',
                        'Screenshot bhejo ya text paste karo—main batati hoon woh kya soch rahi hai.'
                      )
                    }
                    className="rounded-full border border-[#E8DFD9] bg-[#FAF7F5] px-3 py-1 text-[11px] font-medium text-[#1B1E32] hover:border-[#B03A5B]"
                  >
                    Decode her text 💬
                  </button>
                </div>
                <Link
                  href="/chat?persona=maya"
                  className="mt-2.5 flex items-center justify-between rounded-xl border border-[#E8DFD9] bg-[#FAF7F5] px-3 py-2 text-xs text-[#52566A]"
                >
                  <span>Message Maya...</span>
                  <Send className="h-3.5 w-3.5 text-[#B03A5B]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Circular Story Avatar Strip */}
        <section className="mt-14">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            {COMPANIONS.slice(0, 8).map((c) => (
              <Link
                key={c.id}
                href={`/character/${c.id}`}
                className="group flex shrink-0 flex-col items-center gap-1.5"
              >
                <div className="rounded-full bg-gradient-to-tr from-[#B03A5B] via-rose-400 to-amber-300 p-[2.5px] transition group-hover:scale-105">
                  <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#FAF7F5] bg-white">
                    {c.avatarUrl ? (
                      <img
                        src={c.avatarUrl}
                        alt={c.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#F5E6EA] text-xs font-bold text-[#B03A5B]">
                        {c.initials}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-xs font-medium text-[#1B1E32]">{c.name}</span>
              </Link>
            ))}
            <a
              href="#personas"
              className="flex shrink-0 flex-col items-center gap-1.5"
            >
              <div className="flex h-[69px] w-[69px] items-center justify-center rounded-full border border-[#E8DFD9] bg-white text-[#1B1E32] shadow-xs hover:border-[#B03A5B] hover:text-[#B03A5B]">
                <ArrowRight className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium text-[#52566A]">See all</span>
            </a>
          </div>
        </section>

        {/* Global Companion Grid */}
        <section id="personas" className="mt-24">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B03A5B]">
                — GLOBAL COMPANIONS
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#1B1E32] sm:text-4xl">
                Who are you <span className="italic text-[#B03A5B]">looking for?</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    activeFilter === tab
                      ? 'bg-[#B03A5B] text-white'
                      : 'border border-[#E8DFD9] bg-white text-[#1B1E32] hover:border-[#B03A5B]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {/* Create Your Own Card */}
            <Link
              href="/chat?persona=maya"
              className="group flex aspect-[3/4] flex-col items-center justify-center rounded-3xl border border-[#E8DFD9] bg-gradient-to-br from-[#B03A5B] to-[#7C223D] p-5 text-center text-white shadow-md transition hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <Plus className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-bold">
                Create Your Own
              </h3>
              <p className="mt-2 text-xs text-white/85">
                Customize her look, outfit, hairstyle &amp; personality.
              </p>
            </Link>

            {COMPANIONS.filter((c) => {
              if (activeFilter === 'All') return true;
              const haystack = `${c.vibe} ${c.traits.join(' ')} ${c.tagline}`.toLowerCase();
              return haystack.includes(activeFilter.toLowerCase());
            }).map((companion) => (
              <Link
                key={companion.id}
                href={`/character/${companion.id}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#E8DFD9] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                {companion.avatarUrl ? (
                  <>
                    <img
                      src={companion.avatarUrl}
                      alt={companion.name}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:opacity-0"
                    />
                    {companion.videoUrl && (
                      <video
                        src={companion.videoUrl}
                        muted
                        loop
                        playsInline
                        onMouseEnter={(e) => e.currentTarget.play()}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0;
                        }}
                        className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
                      />
                    )}
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#F5E6EA] font-serif text-3xl font-bold text-[#B03A5B]">
                    {companion.initials}
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 pt-14">
                  <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                    {companion.region}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-bold text-white">
                    {companion.name}, {companion.age}
                  </h3>
                  <p className="line-clamp-1 text-xs text-white/80">{companion.vibe}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How It Works, Simplified */}
        <section className="mt-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B03A5B]">
            — HOW IT WORKS —
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#1B1E32] sm:text-4xl">
            AI companionship, <span className="italic text-[#B03A5B]">simplified</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Choose your companion',
                desc: 'Browse Indian, Thai, Russian, and American personas or swipe to match.',
              },
              {
                step: '2',
                title: 'Customize her vibe',
                desc: 'Pick her outfit, hairstyle, and English or Hinglish conversation style.',
              },
              {
                step: '3',
                title: 'Chat, voice & decode',
                desc: 'Talk 24/7 by text or voice, and use Maya’s Text Decoder anytime.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#E8DFD9] bg-white p-7 shadow-xs"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#1B1E32] text-sm font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-[#1B1E32]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#52566A]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Partner Platforms */}
        <section className="mt-20">
          <div className="mb-6 text-center">
            <h2 className="font-serif text-2xl font-bold text-[#1B1E32]">
              Partner Platforms &amp; Curated Date Spots
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_LINKS.map((partner) => (
              <a
                key={partner.url}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#E8DFD9] bg-white p-4 shadow-xs transition hover:border-[#B03A5B]"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#B03A5B]">{partner.tag}</p>
                  <p className="mt-0.5 text-sm font-bold text-[#1B1E32]">{partner.name}</p>
                </div>
                <ExternalLink className="h-4 w-4 text-[#52566A] group-hover:text-[#B03A5B]" />
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Sticky Mobile Bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E8DFD9] bg-white/95 p-3 backdrop-blur-md md:hidden">
        <Link
          href="/chat"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B03A5B] py-3.5 text-sm font-bold text-white shadow-md"
        >
          <Sparkles className="h-4 w-4" />
          Start Chatting Free
        </Link>
      </div>
    </div>
  );
}
