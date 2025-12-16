import { useState } from "react"
import { RiMenu3Line, RiCloseLine } from "react-icons/ri"
import { LINKS } from "../constants"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="border-b border-gray-200 bg-white fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">
        
        {/* Logo */}
        <a href="#home" className="font-bold tracking-widest text-sm">
          VASTUSPAZE<span className="ml-1">■</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-xs tracking-widest">
          {LINKS.map(item => (
            <a
              key={item.name}
              href={item.link}
              className="hover:text-gray-600 transition"
            >
              {item.name.toUpperCase()}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <RiCloseLine /> : <RiMenu3Line />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">
          {LINKS.map(item => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setIsOpen(false)}
              className="block text-sm tracking-widest"
            >
              {item.name.toUpperCase()}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
