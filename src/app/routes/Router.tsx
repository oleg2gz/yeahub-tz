import { RouterProvider } from 'react-router'
import { routes } from './routes'

export function Router() {
  return <RouterProvider router={routes} />
}
