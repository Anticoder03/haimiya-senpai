import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Search, Bookmark, History } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const navRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: 'main',
        start: 'top top',
        onEnter: () => setIsScrolled(true),
        onLeaveBack: () => setIsScrolled(false)
      })
    }, navRef)
    return () => ctx.revert()
  }, { scope: navRef })

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/chapters', label: 'Chapters' },
    { path: '/about', label: 'About' }
  ]

  return (
    <header
      ref={navRef}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[1200px] px-4 transition-all duration-300 ${isScrolled ? 'top-4 bg-white/72 backdrop-blur-xl shadow-soft' : 'bg-transparent'}`}
    >
      <nav className="flex items-center justify-between h-16" role="navigation" aria-label="Main navigation">
        <Link to="/" className="nav-brand flex items-center gap-2" aria-label="HAIMIYA Home">
          <span className="text-xl font-display font-medium text-deep-charcoal tracking-tight">HAIMIYA</span>
          <span className="text-xs text-ash-grey uppercase tracking-widest hidden sm:inline">MANGA</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button className="btn-icon relative" aria-label="Search chapters">
            <Search className="w-5 h-5" />
          </button>
          <button className="btn-icon relative" aria-label="Bookmarks">
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="btn-icon relative" aria-label="Reading history">
            <History className="w-5 h-5" />
          </button>
        </div>

        <button
          className="md:hidden btn-icon"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="py-4 space-y-2 border-t border-silver-grey">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link block px-2 py-2 ${location.pathname === link.path ? 'active text-primary' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 pt-2 border-t border-silver-grey">
            <button className="btn-icon flex-1 justify-start gap-2 px-2" aria-label="Search chapters">
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
            <button className="btn-icon flex-1 justify-start gap-2 px-2" aria-label="Bookmarks">
              <Bookmark className="w-5 h-5" />
              <span>Bookmarks</span>
            </button>
            <button className="btn-icon flex-1 justify-start gap-2 px-2" aria-label="Reading history">
              <History className="w-5 h-5" />
              <span>History</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)