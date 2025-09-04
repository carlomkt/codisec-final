import React from 'react'
import * as ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Make React available globally
window.React = React;

// Make sure React is loaded before proceeding
if (!window.React) {
  console.error('React is not available globally. Check if React CDN is loaded correctly.');
}

const rootElement = document.getElementById('root')
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}