import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Elementdemo from './Elementdemo.jsx'
//import Counter from './counter.jsx'
//import Sum2 from './Sum2.jsx'
import Hookdemo from './Hookdemo.jsx'
import Sumdemo from './Sumdemo.jsx'
import Sumdemo2 from './sumdemo2.jsx'
import Form from './Form.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Form/>
  </StrictMode>,
)
