import type { Metadata } from "next";
import { Fredoka, Patrick_Hand } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fredoka",
  subsets: ["latin"],
});

const patrickHand = Patrick_Hand({
  weight: "400",
  variable: "--font-patrick",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lilac Pomodoro 🍇",
  description: "A cozy, cute focus timer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fredoka.variable} ${patrickHand.variable} antialiased bg-[#f8f4ff] text-[#4a3b59] overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}