import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { FavoriteProvider } from './context/FavoriteContext.jsx'
import { RecipesProvider } from './context/RecipesContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <RecipesProvider>
          <FavoriteProvider>
            <App />
          </FavoriteProvider>
        </RecipesProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
