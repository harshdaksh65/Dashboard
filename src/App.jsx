import React from 'react'
import Navbar from './Components/Navbar'
import Dashboard from './Components/Dashboard'

function App() {
  return (
    <div className="app-container bg-[#f0f5fa] p-4 min-h-screen">
      <Navbar />
      <Dashboard />
    </div>
  )
}

export default App