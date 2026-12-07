/*
 *  Forex News website
 *  https://forexnews.app
 *
 *  This is a content site with no wallet features, so it mounts without the wallet and
 *  query providers. That keeps the first load small and fast.
 */

import './tracing'
import './console-capture'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import App from './App'
import { installShareSync } from './lib/share'
import './index.css'

installShareSync()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster position="top-center" />
  </StrictMode>,
)
