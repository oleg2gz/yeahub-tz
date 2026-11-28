export function ErrorTestPage(): never {
  throw new Error(
    'Test error: ErrorTestPage intentionally threw during render.',
  )
}
