import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'NextPro — Professional Site',
  description: 'Built with Next.js 15 + Tailwind + TypeScript',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800 font-sans">
        {/* Header Navbar */}
        <header className="flex justify-between items-center px-8 py-4 shadow-md sticky top-0 bg-white z-50">
          <h1 className="text-xl font-bold text-blue-600">NextPro</h1>
          <nav className="flex gap-6">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </nav>
        </header>

        {/* Page Content */}
        <main className="p-8 max-w-5xl mx-auto">{children}</main>
      </body>
    </html>
  )
}
