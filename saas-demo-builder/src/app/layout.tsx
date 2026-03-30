
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { DemoProvider } from '../context/DemoContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SaaS Demo Builder',
  description: 'Create embeddable, interactive product demos for SaaS websites',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <DemoProvider>
          {children}
        </DemoProvider>
      </body>
    </html>
  )
}
