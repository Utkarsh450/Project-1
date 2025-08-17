import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import Favourites from '../pages/Favourites'
import Settings from '../pages/Settings'
import Login from '../pages/Login'
import Register from '../pages/Register'
import PageNotFound from '../pages/PageNotFound'
import CreatePrompt from '../pages/Create'
import MyPrompts from '../pages/MyPrompts'

const MainRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/fav" element={<Favourites/>}/>
        <Route path="/Settings" element={<Settings/>}/>
        <Route path="/vault" element={<MyPrompts/>}/>
        <Route path="/create" element={<CreatePrompt/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="*" element={<PageNotFound/>}/>


      </Routes>
    </div>
  )
}

export default MainRoutes