import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import HelpAndNotifications from "@/components/HelpAndNotifications";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maya Jaal Mei — Your AI Girlfriend, Confidante & Wingwoman",
  description:
    "Chat with Maya in English or Hinglish. Decode female psychology, unspoken attraction signals, and modern dating dynamics 24/7.",
  openGraph: {
    title: "Maya Jaal Mei — Meet Maya, Your AI Confidante",
    description:
      "10+ AI companions, Hinglish voice replies, and Maya's Text Decoder. Start chatting free.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F5] text-[#1B1E32] font-sans">
        {children}
        <HelpAndNotifications />
      </body>
    </html>
  );
}
