
import { useState } from 'react'
import './App.css'
import Increment from './Increment'
import Decrement from './Decrement'

function App() {
  return (
    <>
      <div className="main-container">
        <h1>Counter Application</h1>

        <div className="card-container">
          <Increment />
          <Decrement />
        </div>
      </div>
    </>
  )
}

export default App