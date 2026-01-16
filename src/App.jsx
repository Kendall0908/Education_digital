import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Premier  from './page/premier.jsx'
import LoginPage from "./page/authentification/LoginPageWrapper.jsx"
import InscriptionPage from "./page/authentification/RegisterPageWrapper.jsx"
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        {/* Your routes and components go here */}
        <Routes>
          <Route path="/" element={<Premier />} />
          <Route path="/connexion" element={<LoginPage />} />
          <Route path="/inscription" element={<InscriptionPage />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
