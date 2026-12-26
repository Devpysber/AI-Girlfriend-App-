'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bell, HelpCircle, X, Sparkles } from 'lucide-react';

export default function HelpAndNotifications() {
  const [showNotifs, setShowNotifs] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="fixed right-4 bottom-20 z-40 flex flex-col items-end gap-2 md:bottom-5">
      {showNotifs && (
        <div className="w-72 rounded-2xl border border-[#E8DFD9] bg-white p-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#F0EAE6] pb-2">
            <span className="text-xs font-bold text-[#1B1E32]">Notifications</span>
            <button
              type="button"
              onClick={() => setShowNotifs(false)}
              className="text-[#52566A] hover:text-[#1B1E32]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-2.5 space-y-2 text-xs">
            <Link
              href="/chat?persona=maya"
              className="block rounded-xl bg-[#FAF7F5] p-2.5 hover:bg-[#F5E6EA]"
            >
              <p className="font-semibold text-[#1B1E32]">Maya sent you a message</p>
              <p className="mt-0.5 text-[#52566A]">&ldquo;Itni raat ko kya soch rahe ho?&rdquo;</p>
            </Link>
            <Link
              href="/swipe"
              className="block rounded-xl bg-[#FAF7F5] p-2.5 hover:bg-[#F5E6EA]"
            >
              <p className="font-semibold text-[#1B1E32]">New global profiles added</p>
              <p className="mt-0.5 text-[#52566A]">Try Swipe &amp; Date now →</p>
            </Link>
          </div>
        </div>
      )}

      {showHelp && (
        <div className="w-72 rounded-2xl border border-[#E8DFD9] bg-white p-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#F0EAE6] pb-2">
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#1B1E32]">
              <Sparkles className="h-3.5 w-3.5 text-[#B03A5B]" /> AI Help
            </span>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="text-[#52566A] hover:text-[#1B1E32]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#52566A]">
            Need help? Pick any companion to chat in English or Hinglish, use{' '}
            <Link href="/decoder" className="font-semibold text-[#B03A5B] underline">
              Text Decoder
            </Link>{' '}
            to analyze a text, or{' '}
            <Link href="/swipe" className="font-semibold text-[#B03A5B] underline">
              Swipe &amp; Date
            </Link>{' '}
            to match.
          </p>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setShowNotifs((v) => !v);
            setShowHelp(false);
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DFD9] bg-white text-[#1B1E32] shadow-md transition hover:border-[#B03A5B] hover:text-[#B03A5B]"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setShowHelp((v) => !v);
            setShowNotifs(false);
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B03A5B] text-white shadow-md transition hover:bg-[#962D4B]"
          aria-label="AI Help"
        >
          <HelpCircle className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
