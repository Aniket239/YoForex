import React from 'react'
import Index from './src/Index'
import { ThemeProvider } from './src/hooks/ThemeContext'
import { ToastProvider } from './src/hooks/ToastContext'
import { Provider } from 'react-redux'
import { store } from './src/redux/store'

const App = () => {
  return (
    <>
      <Provider store={store}>
        <ThemeProvider>
          <ToastProvider>
            <Index />
          </ToastProvider>
        </ThemeProvider>
      </Provider>
    </>
  )
}

export default App
