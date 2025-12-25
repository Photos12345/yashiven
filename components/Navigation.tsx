'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import './Navigation.css'

export default function Navigation() {
  const pathname = usePathname()

  const navLinks = [
    { href: '/', label: 'Home', emoji: '🏠' },
    { href: '/nov-8', label: '8 Nov', emoji: '💻' },
    { href: '/nov-13', label: '13 Nov', emoji: '📞' },
    { href: '/nov-14', label: '14 Nov', emoji: '💌' },
    { href: '/nov-19', label: '19 Nov', emoji: '🌹' },
    { href: '/nov-29', label: '29 Nov', emoji: '✨' },
    { href: '/dec-3', label: '3 Dec', emoji: '💔' },
    { href: '/dec-4', label: '4 Dec', emoji: '💕' },
    { href: '/dec-7', label: '7 Dec', emoji: '🍓' },
    { href: '/dec-10', label: '10 Dec', emoji: '🌷' },
    { href: '/dec-26', label: '26 Dec', emoji: '🎄' },
    { href: '/proposal', label: '💍', emoji: '💍' },
  ]

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          💕 Yashiven's Story
        </Link>
        <div className="nav-menu">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? 'active' : ''}`}
            >
              <span className="nav-emoji">{link.emoji}</span>
              <span className="nav-label">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

