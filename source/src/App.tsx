import './App.css'
import { LoginPage } from './pages/LoginPage'
import { StudyPage } from './pages/StudyPage'
import { PageContainer } from './routes'

function App() {
  const path = window.location.pathname

  if (path === '/study') {
    return <StudyPage />
  }

  if (
    path === '/review-incorrect' ||
    path === '/quiz' ||
    path === '/stats'
  ) {
    // For Phase 1, these are static placeholders to satisfy navigation requirements.
    const pageTitle =
      path === '/review-incorrect'
        ? 'Review Incorrect Cards'
        : path === '/quiz'
          ? 'Quiz Mode'
          : 'Session Statistics'

    const description =
      path === '/review-incorrect'
        ? 'This page will let you review only the cards you struggle with most.'
        : path === '/quiz'
          ? 'This page will provide multiple-choice and fill-in-the-blank quiz questions.'
          : 'This page will summarize your performance for the current study session.'

    return (
      <PageContainer>
        <section className="page">
          <h2 className="page-title">{pageTitle}</h2>
          <p className="page-description">{description}</p>
        </section>
      </PageContainer>
    )
  }

  return <LoginPage />
}

export default App
