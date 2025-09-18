import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "AI FOR EVERYONE - Step into the Future of Artificial Intelligence",
  description:
    "Master AI skills in just 2 hours. Join our comprehensive AI course for only ₹99 (originally ₹999). September 16, 2025 | 5:30 PM - 7:30 PM IST",
  generator: "v0.app",
  keywords: "AI course, artificial intelligence, machine learning, AI training, professional development",
  openGraph: {
    title: "AI FOR EVERYONE - Step into the Future of AI",
    description: "Transform your career with AI skills. Limited time offer: ₹99 only!",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
