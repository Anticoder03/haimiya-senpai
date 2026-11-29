import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, BookOpen, Heart, Clock } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import mangaData from '../data/chapters.json'

const { manga, chapters } = mangaData

export default function Chapters() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('desc')
  const [viewMode, setViewMode] = useState('grid')
  const chaptersRef = useRef(null)
  const headerRef = useRef(null)

  const filteredChapters = useMemo(() => {
    let result = [...chapters]
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(c =>
        c.title.toLowerCase().includes(query) ||
        c.titleJapanese?.toLowerCase().includes(query) ||
        c.number.includes(query)
      )
    }
    result.sort((a, b) => sortOrder === 'asc' ? a.id - b.id : b.id - a.id)
    return result
  }, [searchQuery, sortOrder])

  useGSAP(() => {
    gsap.from('.chapters-header', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out'
    })
  }, { scope: chaptersRef })

  return (
    <div ref={chaptersRef} className="pt-24 pb-16 bg-white/22">
      <div className="container-main">
        <header className="chapters-header mb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-medium text-deep-charcoal">All Chapters</h1>
              <p className="text-ash-grey mt-1">{filteredChapters.length} of {chapters.length} chapters</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ash-grey" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search chapters..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input pl-10 pr-4"
                  aria-label="Search chapters"
                />
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="input py-2 px-8 appearance-none bg-no-repeat bg-right"
                  style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23777987%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpolyline points=%226 9 12 15 18 9%22%3E%3C/polyline%3E%3C/svg%3E")', backgroundPosition: 'right 0.75rem center', backgroundSize: '1rem' }}
                  aria-label="Sort chapters"
                >
                  <option value="desc">Newest First</option>
                  <option value="asc">Oldest First</option>
                </select>
                <button
                  onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                  className="btn-icon"
                  aria-label={viewMode === 'grid' ? 'Switch to list view' : 'Switch to grid view'}
                >
                  {viewMode === 'grid' ? (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="card p-4">
              <BookOpen className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-display font-medium text-deep-charcoal">{chapters.length}</div>
              <div className="text-xs text-ash-grey">Total Chapters</div>
            </div>
            <div className="card p-4">
              <Heart className="w-6 h-6 mx-auto mb-2 text-blush-pink" />
              <div className="text-2xl font-display font-medium text-deep-charcoal">{chapters.reduce((sum, c) => sum + c.pages, 0)}</div>
              <div className="text-xs text-ash-grey">Total Pages</div>
            </div>
            <div className="card p-4">
              <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-display font-medium text-deep-charcoal">{Math.round(chapters.reduce((sum, c) => sum + c.pages, 0) / 30)}h</div>
              <div className="text-xs text-ash-grey">Est. Read Time</div>
            </div>
            <div className="card p-4">
              <div className="w-6 h-6 mx-auto mb-2 text-primary font-display font-medium text-2xl">★</div>
              <div className="text-2xl font-display font-medium text-deep-charcoal">{manga.year}</div>
              <div className="text-xs text-ash-grey">Year Started</div>
            </div>
          </div>
        </header>

        <div className={`chapters-grid grid gap-6 ${viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`} role="list">
          {filteredChapters.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <Search className="w-12 h-12 mx-auto text-silver-grey mb-4" />
              <h3 className="text-deep-charcoal font-medium mb-2">No chapters found</h3>
              <p className="text-ash-grey">Try adjusting your search or filter</p>
            </div>
          ) : (
            filteredChapters.map((chapter, index) => (
              <article
                key={chapter.id}
                className={`chapter-card ${viewMode === 'list' ? 'flex-row' : ''}`}
                role="listitem"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <Link to={`/reader/${chapter.id}`} className="block w-full">
                  <div className={`flex items-start gap-4 ${viewMode === 'list' ? 'w-full' : ''}`}>
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent-bg/20 flex items-center justify-center">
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
                      {viewMode === 'list' && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="badge badge-primary">Ch. {chapter.number}</span>
                          <span className="text-xs text-ash-grey">{chapter.pages} pages</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-silver-grey flex items-center justify-between">
                    <time className="text-xs text-ash-grey" dateTime={chapter.date}>
                      {new Date(chapter.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </time>
                    <span className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                      Read Chapter
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </span>
                  </div>
                </Link>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)