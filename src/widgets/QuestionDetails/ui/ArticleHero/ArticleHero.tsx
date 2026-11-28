import s from './ArticleHero.module.css'

import type { QuestionType } from '@/entities/question'

type ArticleHeroProps = {
  question: QuestionType
}

export function ArticleHero({ question }: ArticleHeroProps) {
  return (
    <div className={`card ${s.heroCard}`}>
      <div className={s.heroImage}>
        <img
          src="/assets/pix/suricate.png"
          alt="Сурикат в очках читает книгу"
          width={120}
          height={120}
        />
      </div>

      <div className={s.heroContent}>
        <h1 className={s.heroTitle}>{question.title}</h1>

        <p className={s.heroSubtitle}>{question.description}</p>
      </div>
    </div>
  )
}
