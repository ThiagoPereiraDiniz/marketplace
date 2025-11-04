import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SessionProvider } from "@/components/session-provider"
import { AccessibilityProvider } from "@/lib/accessibility-context"
import { AccessibilityPanel } from "@/components/accessibility-panel"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MarketHub - Buy & Sell Digital Products",
  description: "Professional marketplace for digital and physical products",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <SessionProvider>
          <AccessibilityProvider>
            {children}
            <AccessibilityPanel />
            <Toaster />
          </AccessibilityProvider>
        </SessionProvider>
        <Analytics />
      </body>
    </html>
  )
}
