import { Link } from 'react-router-dom'
import { Heart, BookOpen, ExternalLink, MessageSquare, Mail } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

export default function Footer() {
  const footerRef = useRef(null)

  useGSAP(() => {
    gsap.from('.footer-section', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 85%'
      }
    })
  }, { scope: footerRef })

  return (
    <footer ref={footerRef} className="border-t border-silver-grey bg-white/55 backdrop-blur-sm" role="contentinfo">
      <div className="container-main py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="footer-section">
            <Link to="/" className="flex items-center gap-2 mb-4" aria-label="HAIMIYA Home">
              <span className="text-xl font-display font-medium text-deep-charcoal tracking-tight">HAIMIYA</span>
              <span className="text-xs text-ash-grey uppercase tracking-widest">MANGA</span>
            </Link>
            <p className="text-ash-grey text-sm leading-relaxed max-w-xs">
              A premium digital manga reading experience dedicated to Haimiya-senpai.
              Discover the gap between scary appearance and adorable reality.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="btn-icon text-ash-grey hover:text-primary" aria-label="GitHub">
                <ExternalLink className="w-5 h-5" />
              </a>
              <a href="#" className="btn-icon text-ash-grey hover:text-primary" aria-label="Twitter">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="btn-icon text-ash-grey hover:text-primary" aria-label="Discord">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="font-body font-semibold text-deep-charcoal mb-4">Navigation</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                <li><Link to="/" className="text-ash-grey hover:text-primary transition-colors text-sm">Home</Link></li>
                <li><Link to="/chapters" className="text-ash-grey hover:text-primary transition-colors text-sm">All Chapters</Link></li>
                <li><Link to="/about" className="text-ash-grey hover:text-primary transition-colors text-sm">About the Manga</Link></li>
              </ul>
            </nav>
          </div>

          <div className="footer-section">
            <h3 className="font-body font-semibold text-deep-charcoal mb-4">Manga Info</h3>
            <ul className="space-y-3 text-sm text-ash-grey">
              <li className="flex items-center gap-2"><BookOpen className="w-4 h-4" /> 50+ Chapters</li>
              <li className="flex items-center gap-2"><Heart className="w-4 h-4 text-blush-pink" /> Romance & Comedy</li>
              <li className="flex items-center gap-2">Status: Ongoing</li>
              <li className="flex items-center gap-2">Author: Manga Horizon</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="font-body font-semibold text-deep-charcoal mb-4">Support</h3>
            <p className="text-ash-grey text-sm leading-relaxed mb-4">
              Enjoy reading? Support the official release and the creators.
            </p>
            <a href="#" className="btn btn-secondary text-sm" target="_blank" rel="noopener noreferrer">
              Read Official Release
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-silver-grey flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ash-grey text-sm">
            &copy; {new Date().getFullYear()} HAIMIYA. Fan-made tribute site. All rights belong to respective owners.
          </p>
          <div className="flex items-center gap-4 text-sm text-ash-grey">
            <Link to="#" className="hover:text-primary transition-colors">Privacy</Link>
            <span aria-hidden="true">&middot;</span>
            <Link to="#" className="hover:text-primary transition-colors">Terms</Link>
            <span aria-hidden="true">&middot;</span>
            <Link to="#" className="hover:text-primary transition-colors">DMCA</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)