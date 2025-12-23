import { useState } from 'react'
import { PageContainer } from '../routes'
import { Flashcard } from '../components/Flashcard'

type StudyCard = { id: string; spanish: string; english: string }

const baseDeck: StudyCard[] = [
  { id: '1', spanish: 'la manzana', english: 'the apple' },
  { id: '2', spanish: 'el libro', english: 'the book' },
  { id: '3', spanish: 'la casa', english: 'the house' },
  { id: '4', spanish: 'el perro', english: 'the dog' },
  { id: '5', spanish: 'la gata', english: 'the cat' },
  { id: '6', spanish: 'la escuela', english: 'the school' },
  { id: '7', spanish: 'el coche', english: 'the car' },
  { id: '8', spanish: 'la mesa', english: 'the table' },
  { id: '9', spanish: 'la silla', english: 'the chair' },
  { id: '10', spanish: 'el agua', english: 'the water' },
  { id: '11', spanish: 'la ventana', english: 'the window' },
  { id: '12', spanish: 'la puerta', english: 'the door' },
  { id: '13', spanish: 'el zapato', english: 'the shoe' },
  { id: '14', spanish: 'la camisa', english: 'the shirt' },
  { id: '15', spanish: 'la ciudad', english: 'the city' },
  { id: '16', spanish: 'el árbol', english: 'the tree' },
  { id: '17', spanish: 'la noche', english: 'the night' },
  { id: '18', spanish: 'el día', english: 'the day' },
  { id: '19', spanish: 'la familia', english: 'the family' },
  { id: '20', spanish: 'el trabajo', english: 'the work' },
]

function shuffleDeck(cards: StudyCard[]): StudyCard[] {
  return [...cards].sort(() => Math.random() - 0.5)
}

export function StudyPage() {
  // Each session should consist of 10 random Spanish phrases selected from the pool
  const sessionSize = 10
  const [deck, setDeck] = useState<StudyCard[]>(() => shuffleDeck(baseDeck).slice(0, sessionSize))
  const [index, setIndex] = useState(0)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [stats, setStats] = useState({ studied: 0, correct: 0, incorrect: 0 })

  const current = deck[index]

  const handleMarked = (result: 'correct' | 'incorrect') => {
    setStats((prev) => ({
      studied: prev.studied + 1,
      correct: prev.correct + (result === 'correct' ? 1 : 0),
      incorrect: prev.incorrect + (result === 'incorrect' ? 1 : 0),
    }))

    setIndex((prev) => {
      const nextIndex = prev + 1
      if (nextIndex >= deck.length) {
        setSessionComplete(true)
        return prev
      }
      return nextIndex
    })
  }

  const handleRestart = () => {
    setDeck(shuffleDeck(baseDeck).slice(0, sessionSize))
    setIndex(0)
    setSessionComplete(false)
    setStats({ studied: 0, correct: 0, incorrect: 0 })
  }

  return (
    <PageContainer>
      <section className="page">
        <h2 className="page-title">Flashcard Study</h2>
        <p className="page-description">
          Tap the card to reveal the English translation. Once flipped, you can mark whether you
          knew the answer. After marking a card as correct or incorrect, the next card will appear.
          Each card is shown only once per session.
        </p>
        <div className="page-body">
          <div className="session-stats">
            <span className="session-stats__item">
              Studied: <strong>{stats.studied}</strong>
            </span>
            <span className="session-stats__item session-stats__item--correct">
              Correct: <strong>{stats.correct}</strong>
            </span>
            <span className="session-stats__item session-stats__item--incorrect">
              Incorrect: <strong>{stats.incorrect}</strong>
            </span>
          </div>

          {sessionComplete ? (
            <div className="session-complete">
              <p className="session-complete__text">
                Session complete! You have seen all flashcards.
              </p>
              <button type="button" className="auth-submit" onClick={handleRestart}>
                Restart Session
              </button>
            </div>
          ) : (
            <Flashcard
              key={current.id}
              spanish={current.spanish}
              english={current.english}
              onMarked={handleMarked}
            />
          )}
        </div>
      </section>
    </PageContainer>
  )
}


