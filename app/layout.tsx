import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Officer Snowball\'s Big Chase',
  description: 'An animated story adventure',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
