import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Cse from './Cse.jsx'
import Msg from './Msg.jsx'
import Car from './Car.jsx'
import Att from './Att.jsx'
import Listonmap from './Listonmap.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InsemLab />
  </StrictMode>,
)
