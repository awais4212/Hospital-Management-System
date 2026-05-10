import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='sticky top-0 z-50 bg-white border-b border-blue-100 shadow-sm'>
      <div className='max-w-6xl mx-auto px-8 h-16 flex items-center justify-between'>

        {/* Logo */}
        <Link href='\' className='flex items-center gap-2.5'>
          <div className='w-9 h-9 bg-gradient-to-br from-blue-600 to-sky-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-200'>
            M
          </div>
          <span className='text-slate-800 font-semibold text-xl tracking-tight'>
            My<span className='text-blue-600'>Hospital</span>
          </span>
        </Link>

        {/* Nav Links */}
        <ul className='flex items-center gap-1'>
          {['Home', 'About', 'Contact'].map((item) => (
            <li key={item}>
              <Link href='\' className='px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all'>
                {item}
              </Link>
            </li>
          ))}
          <li>
            <Link href='\Appointment' className='ml-2 px-5 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-sky-500 shadow-md shadow-blue-200 hover:shadow-lg hover:-translate-y-0.5 transition-all'>
              Book Appointment
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  )
}

export default Navbar