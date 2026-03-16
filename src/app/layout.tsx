import type { Metadata } from "next"
import { DM_Sans, Bebas_Neue } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
})

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Hilti Reel — Träningsklipp",
  description: "Teknikklippen för Hilti BJJ Västerås medlemmar",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="sv" className="dark">
      <body className={`${dmSans.variable} ${bebasNeue.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
