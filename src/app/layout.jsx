import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelegramBar from "../component/Telegrambar";
import ChatBox from "../component/Chatbox";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PropEA | Pass Prop Firm Trading Challenges",
  description:
    "PropEA's primary focus is the protection of your funds. Pass your prop challenge fully automated, without risky speculation.",
  keywords: "PropEA, prop firm, trading bot, MetaTrader, EA, automated trading",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
        <TelegramBar />
        <ChatBox />
      </body>
    </html>
  );
}