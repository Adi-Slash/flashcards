import { PageContainer } from '../routes'
import { Flashcard } from '../components/Flashcard'

export function StudyPage() {
  return (
    <PageContainer>
      <section className="page">
        <h2 className="page-title">Flashcard Study</h2>
        <p className="page-description">
          Tap the card to reveal the English translation. Once flipped, you can mark whether you
          knew the answer.
        </p>
        <div className="page-body">
          <Flashcard spanish="la manzana" english="the apple" />
        </div>
      </section>
    </PageContainer>
  )
}


