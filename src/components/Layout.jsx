import { useRef } from 'react'
import { Outlet } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const layoutRef = useRef(null)

  useGSAP(() => {
    gsap.from('.nav-brand', {
      opacity: 0,
      y: -20,
      duration: 0.8,
      ease: 'power3.out'
    })
    gsap.from('.nav-link', {
      opacity: 0,
      y: -20,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.2
    })
  }, { scope: layoutRef })

  return (
    <div ref={layoutRef} className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}