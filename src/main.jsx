import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Mount before the browser captures the incoming document for a page transition.
const root = createRoot(document.getElementById('root'))
flushSync(() => root.render(<StrictMode><App /></StrictMode>))
