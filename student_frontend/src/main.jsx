import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
//import App from './App.jsx'
import Stu_app from './Student_app.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Stu_app />
  </StrictMode>,
)
