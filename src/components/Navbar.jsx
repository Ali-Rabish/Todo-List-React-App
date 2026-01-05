import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-indigo-700 text-white py-2'>
        <div className="logo font-bold text-xl mx-8">
            iTodo
        </div>
        <ul className="flex gap-5 mx-9">
            <li  className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Task</li>
        </ul>

    </nav>
  )
}

export default Navbar