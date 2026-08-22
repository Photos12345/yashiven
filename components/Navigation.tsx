'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import './Navigation.css'

export default function Navigation() {
  const pathname = usePathname()
  const [openGroup, setOpenGroup] = useState<null | 'dates' | 'meetups' | 'special'>(null)

  // Close any open dropdown on navigation.
  useEffect(() => {
    setOpenGroup(null)
  }, [pathname])

  const navGroups = useMemo(
    () => ({
      dates: [
        { href: '/nov-19', label: '19 Nov', emoji: '🌹' },
        { href: '/nov-29', label: '29 Nov', emoji: '✨' },
        { href: '/dec-26', label: '26 Dec', emoji: '🎄' },
        { href: '/feb-13', label: '13 Feb', emoji: '💘' },
      ],
      meetups: [
        { href: '/dec-4', label: '4 Dec', emoji: '💕' },
        { href: '/dec-7', label: '7 Dec', emoji: '🍓' },
        { href: '/dec-10', label: '10 Dec', emoji: '🌷' },
        { href: '/dec-24', label: '24 Dec', emoji: '💕' },
        { href: '/jan-3', label: '3 Jan', emoji: '💕' },
        { href: '/jan-13', label: '13 Jan', emoji: '💕' },
        { href: '/jan-15', label: '15 Jan', emoji: '💕' },
        { href: '/jan-16', label: '16 Jan', emoji: '💕' },
        { href: '/jan-19', label: '19 Jan', emoji: '💕' },
        { href: '/jan-28', label: '28 Jan', emoji: '💕' },
        { href: '/jan-31', label: '31 Jan', emoji: '💕' },
        { href: '/feb-2', label: '2 Feb', emoji: '💕' },
        { href: '/feb-5', label: '5 Feb', emoji: '💕' },
        { href: '/feb-9', label: '9 Feb', emoji: '💕' },
        { href: '/feb-16', label: '16 Feb', emoji: '💕' },
        { href: '/feb-17', label: '17 Feb', emoji: '💕' },
      ],
      special: [
        { href: '/trip', label: 'Trip', emoji: '✈️' },
        { href: '/vision-board', label: 'Vision', emoji: '✨' },
        { href: '/nov-8', label: '8 Nov', emoji: '💻' },
        { href: '/nov-13', label: '13 Nov', emoji: '📞' },
        { href: '/nov-14', label: '14 Nov', emoji: '💌' },
        { href: '/dec-3', label: '3 Dec', emoji: '💔' },
        { href: '/my-biggest-mistake', label: 'Mistake', emoji: '💔' },
        { href: '/proposal', label: 'Proposal', emoji: '💍' },
      ],
    }),
    []
  )

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          💕 Yashiven's Story
        </Link>
        <div className="nav-menu">
          <NavGroup
            id="dates"
            label="Dates"
            emoji="📅"
            links={navGroups.dates}
            pathname={pathname}
            openGroup={openGroup}
            setOpenGroup={setOpenGroup}
          />
          <NavGroup
            id="meetups"
            label="Meetups"
            emoji="🤝"
            links={navGroups.meetups}
            pathname={pathname}
            openGroup={openGroup}
            setOpenGroup={setOpenGroup}
          />
          <NavGroup
            id="special"
            label="Special"
            emoji="✨"
            links={navGroups.special}
            pathname={pathname}
            openGroup={openGroup}
            setOpenGroup={setOpenGroup}
          />
        </div>
      </div>
    </nav>
  )
}

function NavGroup({
  id,
  label,
  emoji,
  links,
  pathname,
  openGroup,
  setOpenGroup,
}: {
  id: 'dates' | 'meetups' | 'special'
  label: string
  emoji: string
  links: Array<{ href: string; label: string; emoji: string }>
  pathname: string | null
  openGroup: null | 'dates' | 'meetups' | 'special'
  setOpenGroup: (value: null | 'dates' | 'meetups' | 'special') => void
}) {
  const isOpen = openGroup === id
  const isActive = !!pathname && links.some((l) => pathname === l.href || pathname.startsWith(`${l.href}/`))

  return (
    <div className={`nav-group ${isOpen ? 'open' : ''}`}>
      <button
        type="button"
        className={`nav-link nav-group-button ${isActive ? 'active' : ''}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setOpenGroup(isOpen ? null : id)}
      >
        <span className="nav-emoji">{emoji}</span>
        <span className="nav-label">{label}</span>
        <span className="nav-caret">▾</span>
      </button>

      <div className="nav-dropdown" data-group={id} role="menu" aria-label={label}>
        {links.map((link) => {
          const linkActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-dropdown-link ${linkActive ? 'active' : ''}`}
              role="menuitem"
              onClick={() => setOpenGroup(null)}
            >
              <span className="nav-dropdown-emoji">{link.emoji}</span>
              <span className="nav-dropdown-label">{link.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
