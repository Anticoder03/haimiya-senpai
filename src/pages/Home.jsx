import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Heart, Clock, Award } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import mangaData from '../data/chapters.json'

const { manga, chapters } = mangaData
const latestChapters = [...chapters].sort((a, b) => b.id - a.id).slice(0, 6)
const featuredChapter = chapters[chapters.length - 1]

export default function Home() {
  const heroRef = useRef(null)
  const featuredRef = useRef(null)
  const latestRef = useRef(null)
  const aboutRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()
    tl.from('.hero-title', { opacity: 0, y: 40, duration: 1, ease: 'power3.out' })
      .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.hero-description', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .from('.hero-cta', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.3')
      .from('.hero-image', { opacity: 0, scale: 1.05, duration: 1.2, ease: 'power3.out' }, '-=1')

    gsap.utils.toArray('.section-title').forEach((title) => {
      gsap.from(title, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: title, start: 'top 80%' }
      })
    })

    gsap.utils.toArray('.chapter-card').forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: i * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%' }
      })
    })

    gsap.from('.stat-card', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.stats-grid', start: 'top 80%' }
    })
  }, { scope: heroRef })

  return (
    <div ref={heroRef}>
      <section className="relative min-h-[100dvh] flex items-center pt-24 pb-16 lg:pb-24 bg-white/30" aria-labelledby="hero-title">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block badge badge-primary mb-6 animate-fade-in">New Chapter Released</span>
              <h1 id="hero-title" className="hero-title text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight text-deep-charcoal leading-none mb-6">
                Haimiya-senpai is<br /><span className="text-primary">Scary but Cute</span>
              </h1>
              <p className="hero-subtitle text-lg md:text-xl text-ash-grey leading-relaxed mb-8 max-w-xl">
                Discover the heartwarming gap between an intimidating appearance and an adorable personality. A romantic comedy that will melt your heart.
              </p>
              <div className="hero-cta flex flex-col sm:flex-row gap-4">
                <Link to={`/reader/${featuredChapter.id}`} className="btn btn-primary group">
                  Read Latest Chapter
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link to="/chapters" className="btn btn-secondary">
                  Explore All Chapters
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 hero-image relative">
              <div className="relative aspect-[3/4] max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent-bg/50 rounded-[2rem] blur-2xl" aria-hidden="true" />
                <div className="relative card-elevated rounded-[1.5rem] overflow-hidden aspect-[3/4] bg-white/70">
                  <div className="relative flex items-center justify-center h-full p-8">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-slate-blue to-deep-charcoal flex items-center justify-center shadow-card">
                        <img src={`${import.meta.env.BASE_URL}images/icon.png`} alt="Haimiya-senpai" className="w-24 h-24 object-cover rounded-full" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-display font-medium text-deep-charcoal mb-2">
                        {manga.title}
                      </h2>
                      <p className="text-ash-grey text-sm uppercase tracking-wider mb-1">{manga.titleJapanese}</p>
                      <p className="text-primary font-medium">Chapter {featuredChapter.number} &middot; {featuredChapter.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={featuredRef} className="section-lg bg-white/55" aria-labelledby="featured-title">
        <div className="container-main">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <h2 id="featured-title" className="section-title text-3xl md:text-4xl font-display font-medium text-deep-charcoal">
                Featured Chapter
              </h2>
              <p className="text-ash-grey mt-2">Latest release &middot; Updated {new Date(featuredChapter.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>
            <Link to={`/reader/${featuredChapter.id}`} className="btn btn-primary group mt-4 md:mt-0">
              Read Now
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="card-elevated p-6 md:p-8 rounded-xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent-bg/10" aria-hidden="true" />
            <div className="relative grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-1 relative aspect-[3/4] max-w-xs mx-auto md:mx-0">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent-bg/20 rounded-lg" aria-hidden="true" />
                <div className="relative card rounded-lg overflow-hidden bg-gradient-to-br from-slate-blue/10 to-blush-pink/10">
                  <div className="absolute top-4 right-4 badge badge-gold">Latest</div>
                  <div className="relative aspect-[3/4] flex items-center justify-center p-8">
                    <div className="text-center">
                      <BookOpen className="w-20 h-20 mx-auto mb-4 text-primary/50" aria-hidden="true" />
                      <p className="text-sm text-ash-grey">Chapter Cover</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="flex flex-wrap gap-2 mb-4">
                  {manga.genre.map((g) => (
                    <span key={g} className="badge badge-primary">{g}</span>
                  ))}
                  {featuredChapter.special && <span className="badge badge-gold">Special Chapter</span>}
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-medium text-deep-charcoal mb-3">
                  Chapter {featuredChapter.number}: {featuredChapter.title}
                </h3>
                <p className="text-ash-grey text-lg leading-relaxed mb-6 max-w-2xl">
                  {featuredChapter.titleJapanese ? `\u300C${featuredChapter.titleJapanese}\u300D` : ''}
                  {manga.description}
                </p>
                <div className="flex flex-wrap items-center gap-6 text-sm text-ash-grey">
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredChapter.pages} pages</span>
                  <span className="flex items-center gap-1"><Award className="w-4 h-4" /> #{featuredChapter.id} of {manga.totalChapters}</span>
                  <span className="flex items-center gap-1"><Heart className="w-4 h-4 text-blush-pink" /> Romance &middot; Comedy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={latestRef} className="section-lg" aria-labelledby="latest-title">
        <div className="container-main">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <h2 id="latest-title" className="section-title text-3xl md:text-4xl font-display font-medium text-deep-charcoal">
                Latest Chapters
              </h2>
              <p className="text-ash-grey mt-2">Recent releases and updates</p>
            </div>
            <Link to="/chapters" className="btn btn-secondary group mt-4 md:mt-0">
              View All
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {latestChapters.map((chapter, index) => (
              <article
                key={chapter.id}
                className="chapter-card group"
                role="listitem"
              >
                <Link to={`/reader/${chapter.id}`} className="block">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent-bg/20 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">{chapter.number}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-deep-charcoal group-hover:text-primary transition-colors line-clamp-1">
                          Chapter {chapter.number}: {chapter.title}
                        </h3>
                        {chapter.special && <span className="badge badge-gold text-xs">Special</span>}
                      </div>
                      <p className="text-sm text-ash-grey line-clamp-2">{chapter.titleJapanese}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-silver-grey flex items-center justify-between">
                    <time className="text-xs text-ash-grey" dateTime={chapter.date}>
                      {new Date(chapter.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </time>
                    <span className="text-xs font-medium text-primary group-hover:underline">Read Chapter \u2192</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-lg bg-white/55" aria-labelledby="stats-title">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 id="stats-title" className="section-title text-3xl md:text-4xl font-display font-medium text-deep-charcoal">
              Manga Statistics
            </h2>
            <p className="text-ash-grey mt-2">Track your reading journey</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 stats-grid">
            <div className="stat-card card p-6 text-center">
              <div className="text-4xl md:text-5xl font-display font-medium text-primary mb-2">{chapters.length}</div>
              <div className="text-ash-grey text-sm">Total Chapters</div>
            </div>
            <div className="stat-card card p-6 text-center">
              <div className="text-4xl md:text-5xl font-display font-medium text-primary mb-2">{chapters.reduce((sum, c) => sum + c.pages, 0)}</div>
              <div className="text-ash-grey text-sm">Total Pages</div>
            </div>
            <div className="stat-card card p-6 text-center">
              <div className="text-4xl md:text-5xl font-display font-medium text-primary mb-2">{manga.year}</div>
              <div className="text-ash-grey text-sm">Started</div>
            </div>
            <div className="stat-card card p-6 text-center">
              <div className="text-4xl md:text-5xl font-display font-medium text-primary mb-2">Ongoing</div>
              <div className="text-ash-grey text-sm">Status</div>
            </div>
          </div>
        </div>
      </section>

      <section ref={aboutRef} className="section-lg" aria-labelledby="about-title">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h2 id="about-title" className="section-title text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-6">
                About the Manga
              </h2>
              <div className="prose prose-ash max-w-none">
                <p className="text-ash-grey leading-relaxed mb-6 text-lg">
                  {manga.description}
                </p>
                <p className="text-ash-grey leading-relaxed mb-6">
                  Written and illustrated by <strong className="text-deep-charcoal">{manga.author}</strong>, this series explores the delightful contrast between appearances and reality. Haimiya-senpai may look terrifying at first glance, but beneath that intimidating exterior lies a genuinely sweet and caring person.
                </p>
                <p className="text-ash-grey leading-relaxed mb-6">
                  Follow the daily adventures as the protagonist navigates school life, seasonal events, and the blossoming romance that develops through understanding and acceptance. Each chapter brings new moments of comedy, heartwarming interactions, and the gradual closing of distance between two very different people.
                </p>
              </div>
              <Link to="/about" className="btn btn-secondary inline-flex items-center gap-2 mt-4">
                Learn More
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="font-medium text-deep-charcoal mb-4">Genre & Themes</h3>
                <div className="flex flex-wrap gap-2">
                  {manga.genre.map((g) => (
                    <span key={g} className="badge badge-primary">{g}</span>
                  ))}
                </div>
              </div>
              <div className="card p-6">
                <h3 className="font-medium text-deep-charcoal mb-4">Publication Info</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-ash-grey">Author</dt>
                    <dd className="text-deep-charcoal font-medium">{manga.author}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ash-grey">Status</dt>
                    <dd className="text-deep-charcoal font-medium">{manga.status}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ash-grey">Chapters</dt>
                    <dd className="text-deep-charcoal font-medium">{manga.totalChapters}+</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ash-grey">Year Started</dt>
                    <dd className="text-deep-charcoal font-medium">{manga.year}</dd>
                  </div>
                </dl>
              </div>
              <div className="card p-6">
                <h3 className="font-medium text-deep-charcoal mb-4">Reading Progress</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-ash-grey">Chapters Read</span>
                      <span className="text-deep-charcoal font-medium">0 / {manga.totalChapters}</span>
                    </div>
                    <div className="h-2 bg-silver-grey rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: '0%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-ash-grey">Pages Read</span>
                      <span className="text-deep-charcoal font-medium">0 / {chapters.reduce((sum, c) => sum + c.pages, 0)}</span>
                    </div>
                    <div className="h-2 bg-silver-grey rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: '0%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-lg bg-white/55 border-t border-silver-grey" aria-labelledby="cta-title">
        <div className="container-main text-center">
          <h2 id="cta-title" className="section-title text-3xl md:text-4xl font-display font-medium text-deep-charcoal mb-4">
            Start Reading Today
          </h2>
          <p className="text-ash-grey text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of readers enjoying Haimiya-senpai's adorable adventures. Free to read, no account required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reader/1" className="btn btn-primary group">
              Read from Beginning
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link to="/chapters" className="btn btn-secondary">
              Browse Chapters
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)