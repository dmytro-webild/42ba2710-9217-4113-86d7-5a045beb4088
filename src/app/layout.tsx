import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'BYS Store | Golf Accessories & Breathing Trainers',
  description: 'Shop durable golf club bag clips, putter clamp holders, and breathing trainer respirators. Enhance your game and wellness with premium accessories for men and women.',
  keywords: ["golf accessories, golf club clips, putter clamp holder, breathing trainer, respirator, plastic golf accessories, e-commerce, online store"],
  openGraph: {
    "title": "BYS Store | Golf Accessories & Breathing Trainers",
    "description": "Shop durable golf club bag clips, putter clamp holders, and breathing trainer respirators. Enhance your game and wellness with premium accessories for men and women.",
    "url": "https://bys-store.com",
    "siteName": "BYS Store",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/view-golf-balls-with-other-paraphernalia_23-2150424606.jpg",
        "alt": "Collection of golf accessories"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "BYS Store | Golf Accessories & Breathing Trainers",
    "description": "Shop durable golf club bag clips, putter clamp holders, and breathing trainer respirators. Enhance your game and wellness with premium accessories for men and women.",
    "images": [
      "http://img.b2bpic.net/free-photo/view-golf-balls-with-other-paraphernalia_23-2150424606.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
