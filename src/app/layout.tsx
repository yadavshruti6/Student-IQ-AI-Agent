import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
export const metadata = {
    title: "StudentIQ — AI Study Assistant",
    description: "StudentIQ is an AI-powered academic assistant for college students — doubt solving, revision notes, quizzes and study planning.",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
  <Providers>
    {children}
  </Providers>
</body>


    </html>
  );
}
