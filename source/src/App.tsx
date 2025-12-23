import './App.css'
import { LoginPage } from './pages/LoginPage'
import { StudyPage } from './pages/StudyPage'
import { PageContainer } from './routes'

const staticPages: Record<
  string,
  {
    title: string
    description: string
  }
> = {
  '/review-incorrect': {
    title: 'Review Incorrect Cards',
    description: 'This page will let you review only the cards you struggle with most.',
  },
  '/quiz': {
    title: 'Quiz Mode',
    description: 'This page will provide multiple-choice and fill-in-the-blank quiz questions.',
  },
  '/stats': {
    title: 'Session Statistics',
    description: 'This page will summarize your performance for the current study session.',
  },
}

function App() {
  const path = window.location.pathname

  if (path === '/study') {
    return <StudyPage />
  }

  const staticPage = staticPages[path]

  if (staticPage) {
    return (
      <PageContainer>
        <section className="page">
          <h2 className="page-title">{staticPage.title}</h2>
          <p className="page-description">{staticPage.description}</p>
        </section>
      </PageContainer>
    )
  }

  return <LoginPage />
}

export default App
