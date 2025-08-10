import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const linkStyles = 'block py-2 px-4 text-gray-700 hover:text-coral';

  return (
    <nav className='bg-white shadow sticky top-0 z-50'>
      <div className='max-w-6xl mx-auto px-4'>
        <div className='flex justify-between items-center h-16'>

          {/* Logo */}
          <Link to='/' className='text-2xl font-bold text-indigo-700 hover:text-pink-500'>
           Beauty Hub Salon
          </Link>

          {/* Desktop Nav Links */}
          <div className='hidden md:flex space-x-6'>
            <NavLink
              to='/'
              className={({ isActive }) =>
                isActive ? 'text-coral font-semibold' : linkStyles
              }
            >
              Home
            </NavLink>

            <NavLink
              to='/executive-summary'
              className={({ isActive }) =>
                isActive ? 'text-coral font-semibold' : linkStyles
              }
            >
              Executive Summary
            </NavLink>

            <NavLink
              to='/Services' 
              className={({ isActive}) => 
              isActive ? 'text-coral font-semibold' : linkStyles}>
                Services
                </NavLink>

              <NavLink 
              to = '/Samples'
              className={({ isActive}) => isActive ? 
            'text-coral font-semibold' : linkStyles}>
                Samples
                </NavLink>

            <NavLink
              to='/proposal'
              className={({ isActive }) =>
                isActive ? 'text-coral font-semibold' : linkStyles
              }
            >
              Proposal
            </NavLink>
          </div>

          {/* Hamburger (mobile only) */}
          <div className='md:hidden'>
            <button onClick={toggleMenu}>
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div className='md:hidden mt-2 space-y-2 bg-white border-t pt-2'>
            <NavLink to='/' onClick={() => setMenuOpen(false)} className={linkStyles}>
              Home
            </NavLink>
            <NavLink to='/executive-summary' onClick={() => setMenuOpen(false)} className={linkStyles}>
              Executive Summary
            </NavLink>
            <NavLink to='/Services' onClick={({}) => setMenuOpen(false)} className={linkStyles} >
              Services
              </NavLink>
            <NavLink to='/Samples' onClick={({}) => setMenuOpen(false)} className={linkStyles}>
            Samples
            </NavLink>
            <NavLink to='/proposal' onClick={() => setMenuOpen(false)} className={linkStyles}>
              Proposal
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}


