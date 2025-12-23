import { useState } from 'react'

export interface FlashcardProps {
  spanish: string
  english: string
  onMarked?: (result: 'correct' | 'incorrect') => void
}

export function Flashcard({ spanish, english, onMarked }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false)
  const [answered, setAnswered] = useState(false)

  const handleFlip = () => {
    if (answered) return
    setFlipped((prev) => !prev)
  }

  return (
    <div className="flashcard-wrapper">
      <button
        type="button"
        className={`flashcard ${flipped ? 'flashcard--back' : 'flashcard--front'}`}
        onClick={handleFlip}
      >
        <span className="flashcard-label">{flipped ? 'English' : 'Spanish'}</span>
        <span className="flashcard-text">{flipped ? english : spanish}</span>
        <span className="flashcard-hint">Tap to flip</span>
      </button>

      <div className="flashcard-actions">
        <button
          type="button"
          className="answer-button answer-button--correct"
          disabled={!flipped || answered}
          onClick={() => {
            if (!flipped || answered) return
            onMarked?.('correct')
            setAnswered(true)
          }}
        >
          Correct
        </button>
        <button
          type="button"
          className="answer-button answer-button--incorrect"
          disabled={!flipped || answered}
          onClick={() => {
            if (!flipped || answered) return
            onMarked?.('incorrect')
            setAnswered(true)
          }}
        >
          Incorrect
        </button>
      </div>
    </div>
  )
}


