"use client"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"
import { Menu, X, MapPin } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
             <Image
              src="https://res.cloudinary.com/dqjmyfsef/image/upload/v1754076942/bg-desi2-removebg-preview_tmcbgz.png"
              alt="Logo"
              width={112}
              height={112}
         
              className="h-28 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">
              About
            </Link>
            <Link href="#destinations" className="text-gray-700 hover:text-orange-600 transition-colors">
              Destinations
            </Link>
            <Link href="#experiences" className="text-gray-700 hover:text-orange-600 transition-colors">
              Experiences
            </Link>
           
            <button className="bg-orange-600 text-white px-6 py-2 rounded-full hover:bg-orange-700 transition-colors">
              <Link href="#contact">
                Contact Us
              </Link>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-orange-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-orange-100">
              <Link
                href="#about"
                className="block px-3 py-2 text-gray-700 hover:text-orange-600"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                href="#destinations"
                className="block px-3 py-2 text-gray-700 hover:text-orange-600"
                onClick={() => setIsOpen(false)}
              >
                Destinations
              </Link>
              <Link
                href="#experiences"
                className="block px-3 py-2 text-gray-700 hover:text-orange-600"
                onClick={() => setIsOpen(false)}
              >
                Experiences
              </Link>
             
              <button className="w-full text-left px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                 <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
