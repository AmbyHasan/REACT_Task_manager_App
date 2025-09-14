import React from 'react'

const NavBar = () => {
  return (
  <nav className='flex justify-between bg-pink-600 text-white p-3'>
 
        <div className="logo">
          <span className='font-bold  text-xl '>myTasks</span>  
        </div>
        <ul className="flex gap-9">
        <li className="cursor-pointer hover:font-bold transition-all ">Home</li>
        <li className="cursor-pointer hover:font-bold transition-all ">Tasks</li>

    </ul>

  </nav>
  )
}

export default NavBar
