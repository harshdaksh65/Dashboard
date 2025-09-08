import React from 'react'
import Navbar from './Components/Navbar'
import Dashboard from './Components/Dashboard'
import Addwidget from './Components/Addwidget'

import { useState } from 'react';

function App() {
  const [showAddWidget, setShowAddWidget] = useState(false);

  return (
    <div className="app-container bg-[#f0f5fa] p-4 min-h-screen">
      <Navbar onAddWidget={() => setShowAddWidget(true)} />
      <Dashboard />
      {showAddWidget && <Addwidget onClose={() => setShowAddWidget(false)} />}
    </div>
  );
}

export default App