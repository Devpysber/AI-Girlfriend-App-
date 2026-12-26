'use client';

import { useEffect, useState } from 'react';
import { PhoneOff, Mic, MicOff, Volume2, Video } from 'lucide-react';
import { CompanionPersona } from '@/lib/companions';

interface CallModalProps {
  open: boolean;
  mode: 'voice' | 'video';
  companion: CompanionPersona;
  onClose: () => void;
}

export default function CallModal({
  open,
  mode,
  companion,
  onClose,
}: CallModalProps) {
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSeconds(0);
      return;
    }
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [open]);

  if (!open) return null;

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#1B1E32] p-6 text-white">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-rose-300">
          {mode === 'video' ? (
            <>
              <Video className="h-3.5 w-3.5" /> Live Video Call
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5" /> Live Voice Call
            </>
          )}
        </span>
        <h2 className="mt-3 font-serif text-3xl font-bold">{companion.name}</h2>
        <p className="mt-1 text-sm text-white/70">
          {seconds < 2 ? 'Connecting...' : `${mins}:${secs}`}
        </p>
      </div>

      <div className="relative flex items-center justify-center">
        {mode === 'video' && companion.videoUrl ? (
          <div className="h-80 w-56 overflow-hidden rounded-3xl border-2 border-white/20 shadow-2xl">
            <video
              src={companion.videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative">
            <div className="absolute -inset-4 animate-ping rounded-full bg-[#B03A5B]/30" />
            {companion.avatarUrl ? (
              <img
                src={companion.avatarUrl}
                alt={companion.name}
                className="relative h-40 w-40 rounded-full border-4 border-[#B03A5B] object-cover object-top shadow-2xl"
              />
            ) : (
              <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-[#B03A5B] font-serif text-4xl font-bold">
                {companion.initials}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className={`flex h-14 w-14 items-center justify-center rounded-full border transition ${
            muted
              ? 'border-rose-400 bg-rose-500/20 text-rose-300'
              : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
          }`}
          aria-label="Toggle Mute"
        >
          {muted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D62839] text-white shadow-xl transition hover:bg-[#B81D2C]"
          aria-label="End Call"
        >
          <PhoneOff className="h-7 w-7" />
        </button>
      </div>
    </div>
  );
}
