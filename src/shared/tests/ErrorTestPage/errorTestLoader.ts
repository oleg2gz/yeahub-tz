export function errorTestLoader(): never {
  throw new Response('Test loader error', {
    status: 500,
    statusText: 'Internal Server Error',
  })
}
