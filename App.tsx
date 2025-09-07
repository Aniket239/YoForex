import React from 'react'
import Index from './src/Index'
import { ThemeProvider } from './src/hooks/ThemeContext'
import { ToastProvider } from './src/hooks/ToastContext'

const App = () => {
  return (
    <>
        <ThemeProvider>
          <ToastProvider>
            <Index />
          </ToastProvider>
        </ThemeProvider>
    </>
  )
}

export default App
