const MAX_RATING = 5

export const RATES = Array.from({ length: MAX_RATING }, (_, index) => ({
  id: index + 1,
  label: String(index + 1),
  apiValue: String(index + 1),
}))
