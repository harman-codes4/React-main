import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import products
 from './components/Data.js'
import Products from './components/products.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Hero/>
    <Products/>
    
  </StrictMode>,
)
