import type React from "react"
import type { Metadata } from "next"
import { PostHogProvider } from "./providers"
import "./globals.css"

export const metadata: Metadata = {
  title: "Kien Dang",
  description: "Personal website of Kien Dang, Software Developer",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/favicon.png" }],
  },
  themeColor: "#000000", // This controls the browser UI color
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  )
}
