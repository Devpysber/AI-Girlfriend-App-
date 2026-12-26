import { NextRequest, NextResponse } from 'next/server';

interface DecoderResult {
  interestScore: number;
  vibe: string;
  subtext: string;
  replies: { style: string; text: string }[];
}

function fallbackDecode(herText: string): DecoderResult {
  const lower = herText.toLowerCase();
  if (lower.includes('busy') || lower.includes('later') || lower.includes('fine')) {
    return {
      interestScore: 54,
      vibe: 'Guarded / Testing Your Patience',
      subtext:
        'She is either genuinely occupied or pulling back slightly to see if you over-pursue. Do not double-text or ask "what\'s wrong?"',
      replies: [
        {
          style: 'Calm & Unbothered',
          text: 'No rush at all—catch up when you’re free.',
        },
        {
          style: 'Playful Tease',
          text: 'All good, I’ll try not to miss you too much 😉',
        },
        {
          style: 'Hinglish Confidence',
          text: 'Koi baat nahi, araam se free ho jao. Baad mein baat karte hain.',
        },
      ],
    };
  }

  return {
    interestScore: 82,
    vibe: 'Warm & Receptive',
    subtext:
      'She is keeping the door open and matching your energy. Keep it light, playful, and lead toward a concrete plan.',
    replies: [
      {
        style: 'Flirty & Direct',
        text: 'You’re trouble, you know that? When are we grabbing that coffee?',
      },
      {
        style: 'Playful Hinglish',
        text: 'Acha ji? Itna bhi sweet mat bano, warna aadat lag jayegi 😉',
      },
      {
        style: 'Cool & Intriguing',
        text: 'Interesting… tell me that in person this week.',
      },
    ],
  };
}

export async function POST(req: NextRequest) {
  try {
    const { herText, context } = await req.json();
    if (!herText || typeof herText !== 'string') {
      return NextResponse.json({ error: 'Missing text' }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const prompt = `You are Maya, a sharp, perceptive female-psychology & dating wingwoman.
Analyze this message from a woman: "${herText}"
Context: "${context || 'None provided'}"
Return ONLY valid JSON with this exact shape:
{
  "interestScore": number (0-100),
  "vibe": "short 2-4 word label",
  "subtext": "2-3 sentence breakdown of what she really means",
  "replies": [
    { "style": "Flirty & Direct", "text": "..." },
    { "style": "Playful Hinglish", "text": "..." },
    { "style": "Calm & Unbothered", "text": "..." }
  ]
}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (raw) {
          return NextResponse.json(JSON.parse(raw));
        }
      }
    }

    return NextResponse.json(fallbackDecode(herText));
  } catch {
    return NextResponse.json(fallbackDecode(''));
  }
}
