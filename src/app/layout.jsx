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
  title: "ForexaCore | Smart Forex Trading Solutions",
  
  description:
    "ForexaCore provides smart, secure, and automated forex trading solutions to help traders grow with confidence and advanced technology.",

  keywords:
    "ForexaCore, forex trading, automated trading, forex EA, trading bot, MetaTrader, forex automation, prop firm trading",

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