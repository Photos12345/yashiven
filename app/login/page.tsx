'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import './login.css'

// Set your password here
const PASSWORD = 'yashiven2024' // Change this to your desired password

export default function Login() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check if already authenticated (session-based)
    const isAuthenticated = sessionStorage.getItem('authenticated') === 'true'
    if (isAuthenticated) {
      router.push('/')
    }
  }, [router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate a small delay for better UX
    setTimeout(() => {
      if (password === PASSWORD) {
        sessionStorage.setItem('authenticated', 'true')
        router.push('/')
        router.refresh()
      } else {
        setError('Incorrect password. Please try again.')
        setPassword('')
        setIsLoading(false)
      }
    }, 300)
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🔒 Protected</h1>
          <p>Enter the password to access this website</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="password-input"
              autoFocus
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading || !password}
          >
            {isLoading ? 'Checking...' : 'Enter'}
          </button>
        </form>

        <div className="login-footer">
          <p>💕 Made with love</p>
        </div>
      </div>
    </div>
  )
}

