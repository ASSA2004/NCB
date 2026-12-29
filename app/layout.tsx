import type React from "react"
import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"
import { ThemeProvider } from "@/contexts/theme-context"
import { LoadingScreen } from "@/components/loading-screen"
import { VisitorTracker } from "@/components/visitor-tracker"
import { Toaster } from "@/components/ui/sonner"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "New Crescent Builders - Quality Construction in Adirai",
  description:
    "Professional construction, architectural design, and interior elevation services in Adirai. Building dreams with quality craftsmanship.",
  generator: "v0.app",
  icons: {
    icon: "/logo-icon-dark.png",
    shortcut: "/logo-icon-dark.png",
    apple: "/logo-icon-dark.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`font-sans ${GeistMono.variable}`}>
        <ThemeProvider>
          <LanguageProvider>
            <Suspense fallback={<div>Loading...</div>}>
              <LoadingScreen />
              <VisitorTracker />
              {children}
            </Suspense>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
        <Toaster />
      </body>
    </html>
  )
}
