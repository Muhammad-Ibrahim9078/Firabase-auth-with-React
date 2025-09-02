import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="fixed top-0 w-full">
        <ul className="flex justify-center items-center gap-[10px]">
            <NavLink to={'/home'} className={({isActive}) => isActive ? 'bg-blue-400 rounded p-[2px] text-white' : 'hover:text-blue-400'}>Home</NavLink>
            <NavLink to={'/about'} className={({isActive}) => isActive ? 'bg-blue-400 rounded p-[2px] text-white' : 'hover:text-blue-400'}>About</NavLink>
            <NavLink to={'/contact'} className={({isActive}) => isActive ? 'bg-blue-400 rounded p-[2px] text-white' : 'hover:text-blue-400'}>Contact</NavLink>
        </ul>
    </header>
  )
}

export default Header
