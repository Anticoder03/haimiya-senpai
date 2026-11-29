import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Expand, Minimize, Menu, X, RotateCcw, RotateCw, Download, BookOpen, Heart, Sun, Moon } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import * as pdfjsLib from 'pdfjs-dist'

// Use the local worker file served from /public (no CDN dependency)
pdfjsLib.GlobalWorkerOptions.workerSrc = `${import.meta.env.BASE_URL}pdf.worker.min.mjs`

import mangaData from '../data/chapters.json'

const { manga, chapters } = mangaData

export default function Reader() {
  const { chapterId } = useParams()
  const navigate = useNavigate()
  const chapterIdNum = parseFloat(chapterId)
  const chapter = chapters.find(c => c.id === chapterIdNum)
  const chapterIndex = chapters.findIndex(c => c.id === chapterIdNum)

  const [pages, setPages] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showControls, setShowControls] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [showChapterSelect, setShowChapterSelect] = useState(false)
  const [theme, setTheme] = useState('light')
  const [searchQuery, setSearchQuery] = useState('')

  const readerRef = useRef(null)
  const pagesContainerRef = useRef(null)
  const pdfRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          goToNextPage()
          break
        case 'ArrowLeft':
          e.preventDefault()
          goToPrevPage()
          break
        case 'ArrowUp':
          e.preventDefault()
          goToPrevPage()
          break
        case 'ArrowDown':
          e.preventDefault()
          goToNextPage()
          break
        case 'f':
          toggleFullscreen()
          break
        case 'Escape':
          if (isFullscreen) toggleFullscreen()
          if (showChapterSelect) setShowChapterSelect(false)
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isFullscreen, showChapterSelect])

  useEffect(() => {
    if (chapter) {
      loadChapter(chapter.fileName)
    }
  }, [chapterIdNum])

  const loadChapter = async (fileName) => {
    setIsLoading(true)
    setError(null)
    setPages([])

    try {
      // encodeURI preserves @ [ ] etc.; encoding @ as %40 makes Vite's dev server
      // treat the request as a SPA route and return index.html instead of the PDF.
      const response = await fetch(`${import.meta.env.BASE_URL}chapters/${encodeURI(fileName)}`)
      if (!response.ok) throw new Error(`Failed to load chapter (HTTP ${response.status})`)
      const contentType = response.headers.get('content-type') || ''
      if (contentType.includes('text/html')) {
        throw new Error('Chapter file not found on the server')
      }
      const arrayBuffer = await response.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      pdfRef.current = pdf

      const pageImages = []
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const viewport = page.getViewport({ scale: 1.5 })
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d')
        canvas.width = viewport.width
        canvas.height = viewport.height
        await page.render({ canvasContext: context, viewport }).promise
        pageImages.push(canvas.toDataURL('image/jpeg', 0.85))
      }
      setPages(pageImages)
      setCurrentPage(0)
    } catch (err) {
      setError(err.message)
      console.error('Failed to load chapter:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const goToNextPage = useCallback(() => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(p => p + 1)
    } else if (chapterIndex < chapters.length - 1) {
      navigate(`/reader/${chapters[chapterIndex + 1].id}`)
    }
  }, [currentPage, pages.length, chapterIndex, chapters, navigate])

  const goToPrevPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage(p => p - 1)
    } else if (chapterIndex > 0) {
      navigate(`/reader/${chapters[chapterIndex - 1].id}`)
    }
  }, [currentPage, chapterIndex, chapters, navigate])

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      readerRef.current?.requestFullscreen().catch(console.error)
    } else {
      document.exitFullscreen().catch(console.error)
    }
    setIsFullscreen(!isFullscreen)
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const progress = pages.length > 0 ? ((currentPage + 1) / pages.length) * 100 : 0

  useGSAP(() => {
    gsap.from('.reader-header', { opacity: 0, y: -20, duration: 0.5, ease: 'power3.out' })
    gsap.from('.reader-page', { opacity: 0, scale: 0.98, duration: 0.6, ease: 'power3.out' })
    gsap.from('.reader-footer', { opacity: 0, y: 20, duration: 0.5, ease: 'power3.out' })
  }, { scope: readerRef })

  if (!chapter) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8">
          <BookOpen className="w-16 h-16 mx-auto text-silver-grey mb-4" />
          <h2 className="text-2xl font-display font-medium text-deep-charcoal mb-2">Chapter Not Found</h2>
          <p className="text-ash-grey mb-6">The requested chapter doesn't exist.</p>
          <Link to="/chapters" className="btn btn-primary">Browse Chapters</Link>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={readerRef}
      className={`reader-container min-h-screen flex flex-col ${theme === 'dark' ? 'reader-dark' : ''}`}
      style={{ backgroundColor: theme === 'dark' ? '#1a1a2e' : 'rgba(250, 249, 248, 0.65)' }}
    >
      <header className="reader-header fixed top-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-silver-grey transition-all duration-300" style={{ opacity: showControls ? 1 : 0, pointerEvents: showControls ? 'auto' : 'none' }}>
        <div className="container-main h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="btn-icon text-ash-grey hover:text-primary" aria-label="Back to chapters">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <span className="text-lg font-display font-medium text-deep-charcoal">HAIMIYA</span>
            </Link>
            <span className="hidden sm:block w-px h-6 bg-silver-grey" />
            <div>
              <h1 className="text-sm font-medium text-deep-charcoal truncate max-w-xs">
                {manga.title}
              </h1>
              <p className="text-xs text-ash-grey">Chapter {chapter.number}: {chapter.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 px-3 py-1 bg-silver-grey/50 rounded-full">
              <span className="text-xs text-ash-grey">{currentPage + 1}</span>
              <span className="text-xs text-ash-grey">/</span>
              <span className="text-xs text-ash-grey">{pages.length}</span>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={goToPrevPage} disabled={currentPage === 0 && chapterIndex === 0} className="btn-icon text-ash-grey hover:text-primary disabled:opacity-30" aria-label="Previous page">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={goToNextPage} disabled={currentPage === pages.length - 1 && chapterIndex === chapters.length - 1} className="btn-icon text-ash-grey hover:text-primary disabled:opacity-30" aria-label="Next page">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <button onClick={() => setShowChapterSelect(true)} className="btn-icon text-ash-grey hover:text-primary" aria-label="Chapter selection">
              <Menu className="w-5 h-5" />
            </button>
            <button onClick={() => setZoom(z => Math.min(z + 0.1, 2))} className="btn-icon text-ash-grey hover:text-primary" aria-label="Zoom in">
              <RotateCw className="w-5 h-5" />
            </button>
            <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.5))} className="btn-icon text-ash-grey hover:text-primary" aria-label="Zoom out">
              <RotateCcw className="w-5 h-5" />
            </button>
            <button onClick={toggleFullscreen} className="btn-icon text-ash-grey hover:text-primary" aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Expand className="w-5 h-5" />}
            </button>
            <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} className="btn-icon text-ash-grey hover:text-primary" aria-label={theme === 'light' ? 'Dark mode' : 'Light mode'}>
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-primary to-accent" style={{ width: `${progress}%` }} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} />
      </header>

      <main className="flex-1 flex items-center justify-center pt-16 pb-20 px-4 overflow-y-auto">
        <div ref={pagesContainerRef} className="reader-pages w-full max-w-3xl" style={{ zoom }}>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
              <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
              <p className="text-ash-grey">Loading chapter {chapter.number}...</p>
              <p className="text-xs text-silver-grey">{chapter.pages} pages</p>
            </div>
          ) : error ? (
            <div className="text-center p-8">
              <BookOpen className="w-16 h-16 mx-auto text-silver-grey mb-4" />
              <h3 className="text-deep-charcoal font-medium mb-2">Failed to Load Chapter</h3>
              <p className="text-ash-grey mb-4">{error}</p>
              <button onClick={() => loadChapter(chapter.fileName)} className="btn btn-primary">Retry</button>
            </div>
          ) : (
            pages.map((pageSrc, index) => (
              <div key={index} className="reader-page mb-8 relative">
                <img
                  src={pageSrc}
                  alt={`Page ${index + 1} of Chapter ${chapter.number}`}
                  loading="lazy"
                  className="w-full h-auto rounded-lg shadow-card"
                  style={{ transformOrigin: 'center top' }}
                />
                {pages.length > 1 && (
                  <div className="absolute bottom-2 right-2 text-xs text-white/80 bg-black/50 px-2 py-1 rounded">
                    {index + 1} / {pages.length}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </main>

      <footer className="reader-footer fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-silver-grey transition-all duration-300" style={{ opacity: showControls ? 1 : 0, pointerEvents: showControls ? 'auto' : 'none' }}>
        <div className="container-main h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={goToPrevPage} disabled={currentPage === 0 && chapterIndex === 0} className="btn text-white btn-primary disabled:opacity-30">
              <ChevronLeft className="w-4 text-white h-4" />
              Previous
            </button>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-silver-grey/50 rounded-full">
              <span className="text-sm font-medium text-deep-charcoal">{currentPage + 1}</span>
              <span className="text-ash-grey">/</span>
              <span className="text-sm text-ash-grey">{pages.length}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setShowChapterSelect(true)} className="btn btn-ghost text-sm">
              <BookOpen className="w-4 h-4" />
              Chapters
            </button>
            <button onClick={goToNextPage} disabled={currentPage === pages.length - 1 && chapterIndex === chapters.length - 1} className="btn btn-primary disabled:opacity-30">
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {showChapterSelect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setShowChapterSelect(false)} role="dialog" aria-modal="true" aria-labelledby="chapter-select-title">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-elevated max-w-md w-full max-h-[80vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-silver-grey flex items-center justify-between">
              <h2 id="chapter-select-title" className="text-lg font-display text-white font-medium text-deep-charcoal">Select Chapter</h2>
              <button onClick={() => setShowChapterSelect(false)} className="btn-icon text-ash-grey hover:text-primary" aria-label="Close chapter selection">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 max-h-[60vh] overflow-y-auto">
              <input
                type="search"
                placeholder="Search chapters..."
                className="input mb-4"
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <div className="space-y-1">
                {chapters.filter(ch =>
                  !searchQuery ||
                  ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  ch.number.includes(searchQuery)
                ).map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => {
                      navigate(`/reader/${ch.id}`)
                      setShowChapterSelect(false)
                    }}
                    className={`w-full text-left p-3 text-white rounded-lg transition-colors flex items-center justify-between gap-3 ${
                      ch.id === chapterIdNum
                        ? 'bg-primary/10 text-white text-primary'
                        : 'hover:bg-silver-grey/50'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-white truncate">
                          Ch. {ch.number}: {ch.title}
                        </span>
                        {ch.special && <span className="badge badge-gold text-xs">Special</span>}
                      </div>
                      <p className="text-xs text-white truncate">{ch.titleJapanese}</p>
                    </div>
                    <span className="text-xs text-ash-grey whitespace-nowrap">{ch.pages}p</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-2" onMouseEnter={() => setShowControls(true)} onMouseLeave={() => setShowControls(false)}>
        <button onClick={goToPrevPage} disabled={currentPage === 0 && chapterIndex === 0} className="btn btn-primary btn-icon shadow-card disabled:opacity-30" aria-label="Previous page">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={goToNextPage} disabled={currentPage === pages.length - 1 && chapterIndex === chapters.length - 1} className="btn btn-primary btn-icon shadow-card disabled:opacity-30" aria-label="Next page">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}

import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)