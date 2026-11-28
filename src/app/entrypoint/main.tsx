import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Router } from '../routes'
import { Provider as StoreProvider } from 'react-redux'
import { store } from '../store'

import '../styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreProvider store={store}>
      <Router />
    </StoreProvider>
  </StrictMode>,
)
