import React from 'react'
import Navbar from './components/Navbar'
import MainRoutes from './routes/MainRoutes'

const App = () => {
  return (
    <div className='flex w-full h-screen'>
      <Navbar/>
      <div className='flex-1'>
        <MainRoutes/>
      </div>
    </div>
  )
}

export default App