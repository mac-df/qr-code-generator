import type React from "react"
import "./globals.css"

export const metadata = {
  title: "QR Code Generator",
  description: "Generate customizable QR codes for web, Android, and iOS",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}

