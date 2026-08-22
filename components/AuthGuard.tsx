'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check authentication status (session-based)
    const authStatus = sessionStorage.getItem('authenticated') === 'true'
    
    // Allow access to login page
    if (pathname === '/login') {
      setIsAuthenticated(true)
      return
    }

    if (!authStatus) {
      // Redirect to login if not authenticated
      router.push('/login')
      setIsAuthenticated(false)
    } else {
      setIsAuthenticated(true)
    }
  }, [pathname, router])

  // Show nothing while checking authentication
  if (isAuthenticated === null) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, var(--cream) 0%, var(--rose) 100%)'
      }}>
        <div style={{ fontSize: '1.5rem', color: 'var(--strawberry)' }}>Loading...</div>
      </div>
    )
  }

  // Show content (Navigation will be hidden on login page via conditional rendering)
  return <>{children}</>
}

