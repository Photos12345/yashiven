'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import './PageWithNav.css'

const MEETUP_PATHS = ['/dec-4', '/dec-7', '/dec-10', '/dec-24', '/jan-3', '/jan-13', '/jan-15', '/jan-16', '/jan-19', '/jan-28', '/jan-31', '/feb-2', '/feb-5', '/feb-9', '/feb-16', '/feb-17']
const DATE_PATHS = ['/nov-19', '/nov-29', '/dec-26', '/feb-13']
const SPECIAL_PATHS = ['/trip', '/trip/day-1', '/trip/day-2', '/trip/day-3', '/vision-board', '/nov-8', '/nov-13', '/nov-14', '/dec-3', '/my-biggest-mistake', '/proposal']

const NAV_STORAGE_KEY = 'page-nav-direction'
const SLIDE_DURATION_MS = 280

type Category = 'meetups' | 'dates' | 'special'

function getPaths(category: Category): string[] {
  switch (category) {
    case 'meetups': return MEETUP_PATHS
    case 'dates': return DATE_PATHS
    case 'special': return SPECIAL_PATHS
  }
}

function findCurrentIndex(pathname: string | null, paths: string[]): number {
  if (!pathname) return -1
  const path = pathname.replace(/\/$/, '')
  const idx = paths.indexOf(path)
  if (idx >= 0) return idx
  for (let i = 0; i < paths.length; i++) {
    if (path === paths[i] || path.startsWith(paths[i] + '/')) return i
  }
  return -1
}

export default function PageWithNav({ category, children }: { category: Category; children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const contentRef = useRef<HTMLDivElement>(null)
  const [prevHref, setPrevHref] = useState<string | null>(null)
  const [nextHref, setNextHref] = useState<string | null>(null)
  const [navigating, setNavigating] = useState(false)

  const paths = getPaths(category)
  const index = findCurrentIndex(pathname, paths)

  useEffect(() => {
    if (index < 0) {
      setPrevHref(null)
      setNextHref(null)
      return
    }
    setPrevHref(index > 0 ? paths[index - 1] : null)
    setNextHref(index < paths.length - 1 ? paths[index + 1] : null)
  }, [index, paths])

  useEffect(() => {
    const dir = typeof window !== 'undefined' ? sessionStorage.getItem(NAV_STORAGE_KEY) : null
    if (!dir || !contentRef.current) return
    const el = contentRef.current
    if (dir === 'left') el.classList.add('page-enter-from-right')
    if (dir === 'right') el.classList.add('page-enter-from-left')
    sessionStorage.removeItem(NAV_STORAGE_KEY)
    const t = setTimeout(() => {
      el.classList.remove('page-enter-from-right', 'page-enter-from-left')
    }, SLIDE_DURATION_MS)
    return () => clearTimeout(t)
  }, [pathname])

  const goTo = useCallback((href: string, direction: 'left' | 'right') => {
    if (navigating) return
    setNavigating(true)
    if (!contentRef.current) {
      router.push(href)
      setNavigating(false)
      return
    }
    sessionStorage.setItem(NAV_STORAGE_KEY, direction)
    const el = contentRef.current
    if (direction === 'left') el.classList.add('page-exit-left')
    else el.classList.add('page-exit-right')
    setTimeout(() => {
      router.push(href)
      setNavigating(false)
    }, SLIDE_DURATION_MS)
  }, [router, navigating])

  if (index < 0) return <>{children}</>

  return (
    <div className="page-with-nav">
      <button
        type="button"
        className="page-nav-arrow page-nav-prev"
        onClick={() => prevHref && goTo(prevHref, 'right')}
        disabled={!prevHref || navigating}
        aria-label="Previous"
      >
        ←
      </button>
      <div ref={contentRef} className="page-nav-content">
        {children}
      </div>
      <button
        type="button"
        className="page-nav-arrow page-nav-next"
        onClick={() => nextHref && goTo(nextHref, 'left')}
        disabled={!nextHref || navigating}
        aria-label="Next"
      >
        →
      </button>
    </div>
  )
}
