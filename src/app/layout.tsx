import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from 'next/font/google'
import Shell from '@/components/Shell'
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display-font',
  weight: ['400', '500', '600', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: "culture: all",
  description: "Culture discovery app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  )
}
