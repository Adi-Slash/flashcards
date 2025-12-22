import type { ReactNode } from 'react'

export type AppRouteId =
  | 'login'
  | 'study'
  | 'reviewIncorrect'
  | 'quiz'
  | 'sessionStats'

export interface AppRoute {
  id: AppRouteId
  path: string
  label: string
}

export const routes: AppRoute[] = [
  { id: 'login', path: '/', label: 'Login / Register' },
  { id: 'study', path: '/study', label: 'Flashcard Study' },
  { id: 'reviewIncorrect', path: '/review-incorrect', label: 'Review Incorrect' },
  { id: 'quiz', path: '/quiz', label: 'Quiz' },
  { id: 'sessionStats', path: '/stats', label: 'Session Statistics' },
]

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Spanish Flashcards</h1>
      </header>
      <nav className="app-nav">
        {routes.map((route) => (
          <a key={route.id} href={route.path} className="nav-link">
            {route.label}
          </a>
        ))}
      </nav>
      <main className="app-main">{children}</main>
    </div>
  )
}


