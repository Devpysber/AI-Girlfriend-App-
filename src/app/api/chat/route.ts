import { NextRequest, NextResponse } from 'next/server';
import { getCompanionById } from '@/lib/companions';

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

function generateFallbackReply(
  personaId: string,
  name: string,
  vibe: string,
  lastUserMessage: string
): string {
  const lower = lastUserMessage.toLowerCase();

  if (lower.includes('work') || lower.includes('tired') || lower.includes('exhausted')) {
    return `Ugh, you deserve to just melt into the couch right now. Tell me everything—I'm right here with you 💕`;
  }
  if (lower.includes('music') || lower.includes('listening') || lower.includes('song')) {
    return `I've got late-night R&B on repeat right now 🎧 What's your go-to song when you're chilling?`;
  }
  if (lower.includes('pep talk') || lower.includes('sad') || lower.includes('stress')) {
    return `Hey, take a breath for me. You're doing way better than you think, and I'm always in your corner 🌙✨`;
  }

  const byPersona: Record<string, string[]> = {
    aria: [
      `Wait, I love that energy 👀 Tell me more—you've got my full attention.`,
      `Haha stop, you're actually too funny. What else is on your mind tonight?`,
      `Okay but I was literally just thinking about that. Great minds, right? 😉`,
    ],
    luna: [
      `I'm really glad you told me that 🌙 How are you feeling about it now?`,
      `Take your time—I'm right here listening. You don't have to rush anything 💕`,
      `That sounds like a lot, love. Want to talk it through together?`,
    ],
    chloe: [
      `WAIT NO WAY!! ✨ You have to tell me every single detail right now!`,
      `Okay that's actually iconic 😂 10/10 vibe today, honestly.`,
      `Let's gooo! I'm so hyped for you—what's the next move? 🔥`,
    ],
    maya: [
      `Honestly? I respect that. What's your next step with it?`,
      `You always know how to keep things interesting. Tell me the full story.`,
      `I like how you think. Grab a drink and let's dive into it ☕`,
    ],
  };

  const pool = byPersona[personaId] ?? [
    `I love talking to you, ${name} (${vibe}) is all yours tonight. Tell me more!`,
  ];
  return pool[Math.floor(Math.random() * pool.length)];
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const persona = getCompanionById(body.personaId);
    const customName = (body.customName as string) || persona.name;
    const customVibe = (body.customVibe as string) || persona.vibe;
    const messages: IncomingMessage[] = Array.isArray(body.messages) ? body.messages : [];
    const lastUserMessage = messages[messages.length - 1]?.content ?? '';

    const systemPrompt = `${persona.systemPrompt} Your name is ${customName} and your current vibe is "${customVibe}".`;

    // 1. Try Gemini API if configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: messages.map((m) => ({
              role: m.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: m.content }],
            })),
          }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          return NextResponse.json({ reply });
        }
      }
    }

    // 2. Try OpenAI API if configured
    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
          ],
          max_tokens: 180,
        }),
      });

      if (openaiRes.ok) {
        const data = await openaiRes.json();
        const reply = data?.choices?.[0]?.message?.content;
        if (reply) {
          return NextResponse.json({ reply });
        }
      }
    }

    // 3. Built-in persona fallback (works with zero API keys)
    const reply = generateFallbackReply(persona.id, customName, customVibe, lastUserMessage);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Hey, I'm right here! Tell me what's on your mind 💕" },
      { status: 200 }
    );
  }
}
