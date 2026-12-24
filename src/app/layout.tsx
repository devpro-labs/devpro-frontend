import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
//@ts-ignore
import "./globals.css"
import { ClerkProvider } from "@clerk/nextjs"
import { QueryClientProviderWrapper } from "@/context/Query"
import { Toaster } from "sonner"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DevPro - Code. Run. Debug. Solve real dev challenges",
  description:
    "A platform like LeetCode where developers solve real-life problems like API, database, auth and more across various frameworks",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9641963820563153"
     crossOrigin="anonymous"/>
      <body className={`font-sans antialiased`}>
        <ClerkProvider>
          <QueryClientProviderWrapper>
            {children}
            <Toaster theme="dark" position="top-right" richColors />
            {/* <Analytics /> */}
          </QueryClientProviderWrapper>
        </ClerkProvider>
      </body>
    </html>
  )
}
