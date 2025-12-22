import { useState } from 'react'

export interface FlashcardProps {
  spanish: string
  english: string
}

export function Flashcard({ spanish, english }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false)

  const handleFlip = () => {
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
          disabled={!flipped}
        >
          Correct
        </button>
        <button
          type="button"
          className="answer-button answer-button--incorrect"
          disabled={!flipped}
        >
          Incorrect
        </button>
      </div>
    </div>
  )
}


