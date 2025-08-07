import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Quiz from './pages/Quiz'
import './App.css'

import { matematica, geografia, portugues, ingles } from './data/database'
import Home from './pages/Home'
import Header from './Components/Header'

const data = { matematica, geografia, portugues, ingles }


function App() {

  const [categoria, setCategoria] = React.useState("")
  const [nivel, setNivel] = React.useState("")

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Header />
      <section className='py-8'>
        <Routes>
          <Route path='/' element={
            <Home
              setCategoria={setCategoria}
              setNivel={setNivel}
            />} />

          <Route path='/quiz' element={
            <Quiz
              data={data}
              nivel={nivel}
              setNivel={setNivel}
              categoria={categoria}
              setCategoria={setCategoria}
            />} />
        </Routes>
      </section>
    </main>
  )
}

export default App
