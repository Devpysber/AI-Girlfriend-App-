'use client';

import { useState } from 'react';
import { Sparkles, PlayCircle, Crown, X } from 'lucide-react';

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
  onGrantCredits: (amount: number) => void;
}

export default function UpgradeModal({
  open,
  onClose,
  onGrantCredits,
}: UpgradeModalProps) {
  const [watchingAd, setWatchingAd] = useState(false);
  const [countdown, setCountdown] = useState(3);

  if (!open) return null;

  const handleWatchAd = () => {
    if (watchingAd) return;
    setWatchingAd(true);
    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setWatchingAd(false);
          onGrantCredits(5);
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-zinc-900 p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-fuchsia-600 text-white shadow-lg shadow-rose-500/25">
          <Crown className="h-6 w-6" />
        </div>

        <h2 className="mt-4 text-xl font-bold text-white">
          Unlock Unlimited Maya
        </h2>
        <p className="mt-1.5 text-sm text-zinc-400">
          Get unlimited Hinglish/English chat, expressive voice notes, and full Text Decoder access.
        </p>

        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={handleWatchAd}
            disabled={watchingAd}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <PlayCircle className="h-4 w-4 text-amber-400" />
            {watchingAd
              ? `Rewarding +5 credits in ${countdown}s...`
              : 'Watch Short Ad (+5 Free Messages)'}
          </button>

          <button
            type="button"
            onClick={() => {
              onGrantCredits(50);
              onClose();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" />
            Upgrade to Maya Pro — ₹299/mo
          </button>
        </div>
      </div>
    </div>
  );
}
