'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/landingpage.png)',
          width: '100vw',
          height: '100vh',
        }}
      />
      <nav className="relative z-10 flex items-center justify-between p-6 text-white">
        <div className="text-lg">TCHEEVY STUDIO</div>
        <div className="flex gap-10 mr-12">
          <Link
            href="/about"
            className="hover:underline transition-opacity hover:opacity-80"
          >
            ABOUT
          </Link>
          <Link
            href="/insights"
            className="hover:underline transition-opacity hover:opacity-80"
          >
            INSIGHTS
          </Link>
          <Link
            href="/submit"
            className="hover:underline transition-opacity hover:opacity-80"
          >
            SUBMIT A CASE
          </Link>
        </div>
      </nav>
    </div>
  )
}

