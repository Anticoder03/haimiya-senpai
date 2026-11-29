import { Link } from 'react-router-dom'
import { ArrowRight, Heart, BookOpen, Calendar, User, Award, Star, Sparkles } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import mangaData from '../data/chapters.json'

const { manga, chapters } = mangaData

export default function About() {
  const aboutRef = useRef(null)

  useGSAP(() => {
    gsap.from('.about-header', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' })
    gsap.from('.about-card', { opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.about-grid', start: 'top 80%' } })
    gsap.from('.char-card', { opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.chars-grid', start: 'top 80%' } })
    gsap.from('.timeline-item', { opacity: 0, x: -30, duration: 0.6, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.timeline', start: 'top 80%' } })
  }, { scope: aboutRef })

  const specialChapters = chapters.filter(c => c.special).length
  const totalPages = chapters.reduce((sum, c) => sum + c.pages, 0)

  return (
    <div ref={aboutRef} className="pt-24 pb-16 bg-white/22">
      <div className="container-main">
        <header className="about-header text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block badge badge-primary mb-6">About the Manga</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-deep-charcoal tracking-tight mb-6">
            {manga.title}
          </h1>
          <p className="text-xl text-ash-grey leading-relaxed">
            {manga.description}
          </p>
        </header>

        <section className="mb-16" aria-labelledby="details-title">
          <h2 id="details-title" className="text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-8 text-center">Manga Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 about-grid">
            <div className="about-card card p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent-bg flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-deep-charcoal mb-1">Total Chapters</h3>
              <p className="text-3xl font-display font-medium text-primary">{chapters.length}</p>
            </div>
            <div className="about-card card p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent-bg flex items-center justify-center">
                <Calendar className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-deep-charcoal mb-1">Total Pages</h3>
              <p className="text-3xl font-display font-medium text-primary">{totalPages.toLocaleString()}</p>
            </div>
            <div className="about-card card p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent-bg flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-deep-charcoal mb-1">Special Chapters</h3>
              <p className="text-3xl font-display font-medium text-primary">{specialChapters}</p>
            </div>
            <div className="about-card card p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent-bg flex items-center justify-center">
                <Award className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-deep-charcoal mb-1">Status</h3>
              <p className="text-3xl font-display font-medium text-primary">{manga.status}</p>
            </div>
          </div>
        </section>

        <section className="mb-16" aria-labelledby="synopsis-title">
          <h2 id="synopsis-title" className="text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-8 text-center">Story Synopsis</h2>
          <div className="max-w-3xl mx-auto prose prose-ash">
            <p className="text-ash-grey leading-relaxed mb-6 text-lg">
              {manga.description}
            </p>
            <p className="text-ash-grey leading-relaxed mb-6">
              Written and illustrated by <strong className="text-deep-charcoal">{manga.author}</strong>, this series explores the delightful contrast between appearances and reality. Haimiya-senpai may look terrifying at first glance, but beneath that intimidating exterior lies a genuinely sweet and caring person who just wants to connect with others.
            </p>
            <p className="text-ash-grey leading-relaxed mb-6">
              The story follows the daily adventures as the protagonist navigates school life, seasonal events, and the blossoming romance that develops through understanding and acceptance. Each chapter brings new moments of comedy, heartwarming interactions, and the gradual closing of distance between two very different people who discover they're not so different after all.
            </p>
            <p className="text-ash-grey leading-relaxed mb-6">
              With themes of <strong className="text-deep-charcoal">self-acceptance</strong>, <strong className="text-deep-charcoal">looking beyond appearances</strong>, and <strong className="text-deep-charcoal">the courage to be vulnerable</strong>, this manga delivers a heartwarming message wrapped in delightful romantic comedy.
            </p>
          </div>
        </section>

        <section className="mb-16" aria-labelledby="characters-title">
          <h2 id="characters-title" className="text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-8 text-center">Main Characters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 chars-grid">
            <div className="char-card card p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" aria-hidden="true" />
              <div className="relative flex items-start gap-4">
                <div className="flex-shrink-0 w-20 h-20 rounded-xl bg-gradient-to-br from-slate-blue to-deep-charcoal flex items-center justify-center shadow-card">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-medium text-deep-charcoal mb-1">Haimiya-senpai</h3>
                  <p className="text-sm text-ash-grey mb-3">The "Scary" Senpai</p>
                  <p className="text-ash-grey text-sm leading-relaxed">
                    Despite her intimidating appearance and stern expression, Haimiya-senpai is incredibly sweet, shy, and caring. She struggles to express her true feelings but shows affection through small gestures.
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-silver-grey flex flex-wrap gap-2">
                <span className="badge badge-primary">Tsundere</span>
                <span className="badge badge-primary">Caring</span>
                <span className="badge badge-primary">Shy</span>
              </div>
            </div>

            <div className="char-card card p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-bg/50 to-transparent" aria-hidden="true" />
              <div className="relative flex items-start gap-4">
                <div className="flex-shrink-0 w-20 h-20 rounded-xl bg-gradient-to-br from-ash-grey to-deep-charcoal flex items-center justify-center shadow-card">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-medium text-deep-charcoal mb-1">Protagonist</h3>
                  <p className="text-sm text-ash-grey mb-3">The Observer</p>
                  <p className="text-ash-grey text-sm leading-relaxed">
                    A perceptive and kind-hearted student who sees past Haimiya-senpai's scary exterior. Patient and understanding, they help her open up while discovering their own feelings along the way.
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-silver-grey flex flex-wrap gap-2">
                <span className="badge badge-primary">Perceptive</span>
                <span className="badge badge-primary">Kind</span>
                <span className="badge badge-primary">Patient</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16" aria-labelledby="timeline-title">
          <h2 id="timeline-title" className="text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-8 text-center">Story Timeline</h2>
          <div className="timeline max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-silver-grey" aria-hidden="true" />
              {[
                { title: 'First Meeting', desc: 'Protagonist encounters the intimidating Haimiya-senpai', icon: Star },
                { title: 'Lunch Together', desc: 'First shared meal reveals her true nature', icon: Heart },
                { title: 'Cultural Festival', desc: 'Working together brings them closer', icon: Sparkles },
                { title: 'Summer Festival', desc: 'Fireworks and yukata - a turning point', icon: Heart },
                { title: 'Confession', desc: 'Feelings finally expressed under the sunset', icon: Star },
                { title: 'New Beginnings', desc: 'Graduation and university life together', icon: Sparkles },
              ].map((item, index) => (
                <div key={index} className="timeline-item relative pl-16 pb-10">
                  <div className="absolute left-0 top-1 w-12 h-12 rounded-full bg-primary flex items-center justify-center z-10 shadow-card">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="card p-4">
                    <h3 className="font-medium text-deep-charcoal mb-1">{item.title}</h3>
                    <p className="text-ash-grey text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-16" aria-labelledby="genres-title">
          <h2 id="genres-title" className="text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-8 text-center">Genres & Themes</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {manga.genre.map((g) => (
              <span key={g} className="badge badge-primary text-base px-4 py-2">{g}</span>
            ))}
            <span className="badge badge-gold text-base px-4 py-2">Slice of Life</span>
            <span className="badge badge-gold text-base px-4 py-2">Character Development</span>
            <span className="badge badge-gold text-base px-4 py-2">Slow Burn Romance</span>
          </div>
        </section>

        <section className="text-center" aria-labelledby="cta-title">
          <h2 id="cta-title" className="text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-4">Start Reading Now</h2>
          <p className="text-ash-grey text-lg mb-8 max-w-xl mx-auto">
            Experience the heartwarming story of Haimiya-senpai. Free to read, no account required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reader/1" className="btn btn-primary group">
              Read from Chapter 1
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link to="/chapters" className="btn btn-secondary">
              Browse All Chapters
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)