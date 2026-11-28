import { SearchIcon } from './SearchIcon'
import styles from './SearchInput.module.css'

type SearchInputProps = {
  value: string
  onSearch: (searchTerm: string) => void
  onFocus: () => void
  onBlur: () => void
}

export function SearchInput({
  value,
  onSearch,
  onFocus,
  onBlur,
}: SearchInputProps) {
  return (
    <div className={styles.searchWrapper}>
      <SearchIcon size={20} color="#A3A3A3" className={styles.searchIcon} />

      <input
        type="text"
        className={styles.searchInput}
        placeholder="Введите вопрос..."
        value={value}
        onChange={(e) => onSearch(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </div>
  )
}
