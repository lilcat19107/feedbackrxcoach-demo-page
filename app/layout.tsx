import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("host") ?? "feedbackrxcoach.com";
  const protocol = headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "FeedbackRx Coach | Private Product Demo",
    description: "Walk through the FeedbackRx Coach workflow and choose a private feature demo and Q&A webinar.",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "FeedbackRx Coach | Private Product Demo",
      description: "See how one feedback conversation becomes useful next steps, faculty coaching, and program-ready documentation.",
      images: [{ url: `${origin}/og.png`, width: 1536, height: 1024, alt: "FeedbackRx Coach product walkthrough" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "FeedbackRx Coach | Private Product Demo",
      description: "Walk through the feedback coaching workflow and choose a private feature demo.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
