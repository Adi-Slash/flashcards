import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageContainer } from '../routes'
import { createUser, findUserByUsername } from '../storage'

type Mode = 'login' | 'register'

export function LoginPage() {
  const [mode, setMode] = useState<Mode>('register')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const toggleMode = (next: Mode) => {
    setMode(next)
    setMessage(null)
    setError(null)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setMessage(null)
    setError(null)

    if (!username.trim() || !password) {
      setError('Please enter both a username and password.')
      return
    }

    if (mode === 'register') {
      const result = createUser({ username, password })
      if (!result.ok) {
        if (result.error === 'duplicate') {
          setError('That username is already taken. Please choose another one.')
        } else {
          setError('Username and password are required.')
        }
        return
      }

      setMessage(`Welcome, ${result.user.username}! Your account has been created.`)
      setUsername('')
      setPassword('')
      return
    }

    // Simple login placeholder – full login/logout behavior comes in Phase 2 (User Login / Logout)
    const existing = findUserByUsername(username)
    if (!existing || existing.password !== password) {
      setError('Invalid username or password.')
      return
    }

    setMessage(`Welcome back, ${existing.username}!`)
  }

  return (
    <PageContainer>
      <section className="page">
        <h2 className="page-title">Login / Register</h2>
        <p className="page-description">
          Create a simple account stored locally in your browser. Later phases will add full login
          sessions and per-user statistics.
        </p>

        <div className="page-body auth-card">
          <div className="auth-toggle">
            <button
              type="button"
              className={`auth-toggle-button ${mode === 'register' ? 'auth-toggle-button--active' : ''}`}
              onClick={() => toggleMode('register')}
            >
              Register
            </button>
            <button
              type="button"
              className={`auth-toggle-button ${mode === 'login' ? 'auth-toggle-button--active' : ''}`}
              onClick={() => toggleMode('login')}
            >
              Login
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
              <span className="auth-label">Username</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="auth-input"
                autoComplete="username"
              />
            </label>

            <label className="auth-field">
              <span className="auth-label">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              />
            </label>

            <button type="submit" className="auth-submit">
              {mode === 'register' ? 'Create Account' : 'Log In'}
            </button>
          </form>

          {message && <p className="auth-message auth-message--success">{message}</p>}
          {error && <p className="auth-message auth-message--error">{error}</p>}
        </div>
      </section>
    </PageContainer>
  )
}


