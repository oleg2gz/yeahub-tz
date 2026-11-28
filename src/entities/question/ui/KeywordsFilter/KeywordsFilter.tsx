import s from './KeywordsFilter.module.css'

type KeywordsFilterProps = {
  keywords: string[]
  onSingleKeywordClick: (keyword: string) => void
  onAllKeywordsClick: () => void
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void
}

export function KeywordsFilter({
  keywords,
  onSingleKeywordClick,
  onAllKeywordsClick,
  onKeyDown,
}: KeywordsFilterProps) {
  const keywordElements = keywords.map((keyword) => (
    <span
      key={keyword}
      className={s.keyword}
      title={`Найти вопросы с тегом #${keyword}`}
      onClick={(e) => {
        e.stopPropagation()
        onSingleKeywordClick(keyword)
      }}
    >
      #{keyword}
    </span>
  ))

  return (
    <div className={s.filterGroup}>
      <h3 className={s.filterTitle}>Ключевые слова:</h3>

      <div
        className={s.keywordsContainer}
        role="button"
        tabIndex={0}
        title="Найти вопросы, содержащие все эти теги"
        onClick={onAllKeywordsClick}
        onKeyDown={onKeyDown}
      >
        {keywordElements}
      </div>
    </div>
  )
}
