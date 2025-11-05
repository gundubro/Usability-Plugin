import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

console.log('main.tsx is loading...')
console.log('Document ready state:', document.readyState)
console.log('Root element:', document.getElementById('root'))

try {
  const rootElement = document.getElementById('root')
  if (!rootElement) {
    throw new Error('Root element not found!')
  }
  
  console.log('Creating React root...')
  const root = ReactDOM.createRoot(rootElement)
  
  console.log('Rendering App component...')
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
  
  console.log('React app mounted successfully!')
} catch (error) {
  console.error('Failed to mount React app:', error)
  
  // Fallback: try to show something in the root element
  const rootElement = document.getElementById('root')
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="padding: 20px; background: white; font-family: Arial, sans-serif;">
        <h1 style="color: red;">Error Loading Plugin</h1>
        <p>Error: ${(error as Error).message}</p>
        <p>Check the console for more details.</p>
      </div>
    `
  }
}
