import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Desi Tour & Travels - Discover Incredible India | Authentic Travel Experiences",
  description:
    "Experience the incredible diversity of India through our carefully curated tours. From Rajasthan's royal heritage to Kerala's serene backwaters, discover authentic Indian culture with expert local guides.",
  keywords:
    "India tours, travel India, Rajasthan tours, Kerala backwaters, Goa beaches, Indian culture, travel packages, authentic experiences",
  authors: [{ name: "Desi Tour & Travels" }],
  icons: {
    icon: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754076942/bg-desi2-removebg-preview_tmcbgz.png",
    apple: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754076942/bg-desi2-removebg-preview_tmcbgz.png",
    shortcut: "https://res.cloudinary.com/dqjmyfsef/image/upload/v1754076942/bg-desi2-removebg-preview_tmcbgz.png",
  },
  openGraph: {
    title: "Desi Tour & Travels - Discover Incredible India",
    description: "Experience authentic Indian culture through our carefully curated travel experiences",
    type: "website",
    locale: "en_US",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
