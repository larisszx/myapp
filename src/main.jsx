import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'

import './index.css'
import App from './pages/App.jsx'
import Home from './pages/Home.jsx'
import Sobre from './pages/sobre.jsx'
import Contato from './pages/cont.jsx'

import MainLayout from './layouts/MainLayout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>

        <Route path='/app' element={<App />} />

        <Route element={<MainLayout />} >
          <Route index element={<Home />} />
          <Route path='/Sobre' element={<Sobre />} />
          <Route path='/Contato' element={<Contato />} />
        </Route>

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
