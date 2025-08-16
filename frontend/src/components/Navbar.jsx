import React from 'react'
import { NavLink } from 'react-router-dom'
import { ChevronDown } from "lucide-react"

const Navbar = () => {
  return (
    <nav className='w-44 h-screen bg-black p-4'>
      <div className='p-1 mb-8'>
        <h1 className='font-semibold text-zinc-50 tracking-tight'>
          Prompt <span className='font-semibold text-sky-500 tracking-tight'>Vault</span>
        </h1>
      </div>

      <div className='flex flex-col gap-4'>
        <h1 className='font-semibold text-zinc-500 text-sm'>General</h1>
        <div className='flex flex-col gap-6 p-1 transition-all duration-75'>
          <NavLink 
            to="/"
            className={({ isActive }) => 
              `rounded-md p-2 hover:bg-sky-400 text-zinc-50 ${isActive && "bg-sky-500 font-bold"}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink 
            to="/vault"
            className={({ isActive }) => 
              `rounded-md p-2 hover:bg-sky-500 text-zinc-50 ${isActive && "bg-sky-500 font-bold"}`
            }
          >
            My Vault
          </NavLink>

          <NavLink 
            to="/fav"
            className={({ isActive }) => 
              `rounded-md p-2 hover:bg-sky-500 text-zinc-50 ${isActive && "bg-sky-500 font-bold"}`
            }
          >
            Favorites
          </NavLink>

          <NavLink 
            to="/exports"
            className={({ isActive }) => 
              `rounded-md p-2 hover:bg-sky-500 text-zinc-50 ${isActive && "bg-sky-500 font-bold"}`
            }
          >
            Exports
          </NavLink>

          <NavLink 
            to="/Settings"
            className={({ isActive }) => 
              `rounded-md p-2 hover:bg-sky-500 flex gap-2 text-zinc-50 ${isActive && "bg-sky-500 font-bold"}`
            }
          >
            Settings <ChevronDown />
          </NavLink>

          <NavLink 
            className={({ isActive }) => 
              `rounded-md p-2 hover:bg-sky-500 text-zinc-50 ${isActive && "bg-sky-500 font-bold"}`
            }
          >
            LogOut
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
