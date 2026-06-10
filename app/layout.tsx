import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Safe Place of Hope | Life Restoration Services',
  description:
    'Safe Place of Hope provides compassionate life restoration services including addiction recovery, mental health support, grief counseling, life coaching, marriage ministry, event planning, and community programs.',
  keywords:
    'life restoration, addiction recovery, mental health, grief counseling, life coach, marriage ministry, community programs, event planning',
  openGraph: {
    title: 'Safe Place of Hope | Life Restoration Services',
    description:
      'Compassionate life restoration services for individuals and families in need. Healing, hope, and community.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
