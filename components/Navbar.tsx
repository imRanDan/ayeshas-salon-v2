'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white">
      <nav className="min-h-[70px] flex justify-between items-center px-6">
        <Link href="/" className="logo">
          <Image 
            src="/img/dark_logo.png" 
            alt="Ayesha's Hair Salon Logo" 
            width={100} 
            height={100}
            className="w-[100px]"
          />
        </Link>
        
        <ul className={`nav-menu md:flex md:justify-between md:items-center md:gap-[3.75rem] md:static md:bg-transparent md:w-auto md:flex-row ${
          isMenuOpen 
            ? 'fixed top-[70px] left-0 flex flex-col bg-white w-full border-t border-gray-300 transition-all duration-300 z-50' 
            : 'hidden'
        }`}>
          <li className="md:m-0 m-4 py-2 w-[90%] border-b border-gray-300 md:border-0 md:w-auto">
            <Link 
              href="#home" 
              className="text-black uppercase no-underline transition-colors duration-700 hover:text-blue-600 font-playfair"
              onClick={closeMenu}
            >
              home
            </Link>
          </li>
          <li className="md:m-0 m-4 py-2 w-[90%] border-b border-gray-300 md:border-0 md:w-auto">
            <Link 
              href="#about" 
              className="text-black uppercase no-underline transition-colors duration-700 hover:text-blue-600 font-playfair"
              onClick={closeMenu}
            >
              about
            </Link>
          </li>
          <li className="md:m-0 m-4 py-2 w-[90%] border-b border-gray-300 md:border-0 md:w-auto">
            <Link 
              href="#services" 
              className="text-black uppercase no-underline transition-colors duration-700 hover:text-blue-600 font-playfair"
              onClick={closeMenu}
            >
              services
            </Link>
          </li>
          <li className="md:m-0 m-4 py-2 w-[90%] border-b border-gray-300 md:border-0 md:w-auto">
            <Link 
              href="#lookbook" 
              className="text-black uppercase no-underline transition-colors duration-700 hover:text-blue-600 font-playfair"
              onClick={closeMenu}
            >
              lookbook
            </Link>
          </li>
          <li className="md:m-0 m-4 py-2 w-[90%] border-b border-gray-300 md:border-0 md:w-auto">
            <Link 
              href="#news" 
              className="text-black uppercase no-underline transition-colors duration-700 hover:text-blue-600 font-playfair"
              onClick={closeMenu}
            >
              news
            </Link>
          </li>
          <li className="md:m-0 m-4 py-2 w-[90%] border-b border-gray-300 md:border-0 md:w-auto">
            <Link 
              href="#contact" 
              className="text-black uppercase no-underline transition-colors duration-700 hover:text-blue-600 font-playfair"
              onClick={closeMenu}
            >
              contact
            </Link>
          </li>
        </ul>
        
        <div 
          className="hamburger md:hidden cursor-pointer"
          onClick={toggleMenu}
        >
          <span className={`bar block w-[25px] h-[3px] my-[5px] bg-black transition-all duration-300 ${
            isMenuOpen ? 'translate-y-2 rotate-45' : ''
          }`}></span>
          <span className={`bar block w-[25px] h-[3px] my-[5px] bg-black transition-all duration-300 ${
            isMenuOpen ? 'opacity-0' : ''
          }`}></span>
          <span className={`bar block w-[25px] h-[3px] my-[5px] bg-black transition-all duration-300 ${
            isMenuOpen ? '-translate-y-2 -rotate-45' : ''
          }`}></span>
        </div>
      </nav>
    </header>
  )
}

