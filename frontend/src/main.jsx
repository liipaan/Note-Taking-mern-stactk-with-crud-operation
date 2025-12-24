import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Toast from "react-hot-toast"
import {BrowserRouter} from "react-router-dom"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    <Toast position="bottom-center" duration={5000}/>
    </BrowserRouter>
    
  </StrictMode>,
)
