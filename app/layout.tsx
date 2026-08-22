import './globals.css'
import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import AuthGuard from '@/components/AuthGuard'
import ConditionalNavigation from '@/components/ConditionalNavigation'

export const metadata: Metadata = {
  title: "Yashiven's Story 💕",
  description: 'A beautiful journey of love',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthGuard>
          <ConditionalNavigation />
          {children}
        </AuthGuard>
      </body>
    </html>
  )
}

