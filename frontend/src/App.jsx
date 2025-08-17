import React from 'react'
import Navbar from './components/Navbar'
import MainRoutes from './routes/MainRoutes'

const App = () => {
  return (
    <div className="flex h-screen"> {/* full screen split */}
      <Navbar />
      <main className="flex-1 overflow-y-auto bg-gray-50"> {/* right side scrolls */}
        <MainRoutes />
      </main>
    </div>
  )
}

export default App
