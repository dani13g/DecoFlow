import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Home Page - Interior Design (Hebrew)",
  description: "B2B SaaS application for interior designers",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-display">{children}</body>
    </html>
  )
}

