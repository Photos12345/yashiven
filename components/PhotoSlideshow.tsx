'use client'

import Image from 'next/image'
import { useState, useEffect, useCallback } from 'react'

const MAX_PHOTOS = 10
const EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp']
const AUTO_ADVANCE_MS = 1000

interface PhotoSlideshowProps {
  folderPath: string
  alt: string
}

function tryLoadImage(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new window.Image()
    img.onload = () => resolve(src)
    img.onerror = () => reject(new Error('load failed'))
    img.src = src
  })
}

export default function PhotoSlideshow({ folderPath, alt }: PhotoSlideshowProps) {
  const [sources, setSources] = useState<string[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isHovering, setIsHovering] = useState(false)

  const basePath = `/photos/${folderPath}`

  useEffect(() => {
    let cancelled = false
    const found: string[] = []
    let consecutiveEmpty = 0

    const tryPhotoNumber = (n: number): Promise<void> => {
      if (cancelled || n > MAX_PHOTOS) {
        if (!cancelled) {
          setSources([...found])
          setIsLoading(false)
        }
        return Promise.resolve()
      }
      const startCount = found.length
      const names = [`photo${n}`, `Photo${n}`]
      const attempts: string[] = []
      names.forEach((name) => {
        EXTENSIONS.forEach((ext) => {
          attempts.push(`${basePath}/${name}${ext}`)
        })
      })
      let idx = 0
      const tryOne = (): Promise<void> => {
        if (cancelled || idx >= attempts.length) {
          // No variant found for this number.
          if (!cancelled) {
            if (found.length === startCount) {
              consecutiveEmpty += 1
            } else {
              consecutiveEmpty = 0
            }
            // Stop early if we've hit several empty slots in a row – assume no more photos.
            if (consecutiveEmpty >= 2) {
              setSources([...found])
              setIsLoading(false)
              return Promise.resolve()
            }
          }
          return tryPhotoNumber(n + 1)
        }
        const path = attempts[idx]
        idx += 1
        return tryLoadImage(path)
          .then((src) => {
            if (cancelled) return
            found.push(src)
            consecutiveEmpty = 0
            return tryPhotoNumber(n + 1)
          })
          .catch(() => tryOne())
      }
      return tryOne()
    }

    tryPhotoNumber(1)

    return () => {
      cancelled = true
    }
  }, [folderPath, basePath])

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => (i <= 0 ? Math.max(0, sources.length - 1) : i - 1))
  }, [sources.length])

  const goNext = useCallback(() => {
    setCurrentIndex((i) => (i >= sources.length - 1 ? 0 : i + 1))
  }, [sources.length])

  useEffect(() => {
    if (!isHovering) return
    if (sources.length <= 1) return
    const t = setInterval(goNext, AUTO_ADVANCE_MS)
    return () => clearInterval(t)
  }, [sources.length, goNext, isHovering])

  if (isLoading && sources.length === 0) {
    return (
      <div className="photo-display-container">
        <a href={`/photos/${folderPath}`} className="photo-folder-link">
          View Photos Folder
        </a>
        <div className="photo-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>Loading photos...</div>
        </div>
      </div>
    )
  }

  if (sources.length === 0) {
    return (
      <div className="photo-display-container">
        <a href={`/photos/${folderPath}`} className="photo-folder-link">
          View Photos Folder
        </a>
        <div className="photo-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          <div>No photos found. Please add photos to the folder.</div>
        </div>
      </div>
    )
  }

  const currentSrc = sources[currentIndex]

  return (
    <div
      className="photo-display-container photo-slideshow-container"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <a href={`/photos/${folderPath}`} className="photo-folder-link">
        View Photos Folder
      </a>
      <div className="photo-slideshow">
        <button type="button" className="slideshow-btn slideshow-prev" onClick={goPrev} aria-label="Previous photo">
          &#8249;
        </button>
        <div className="photo-wrapper slideshow-frame">
          <Image
            key={currentSrc}
            src={currentSrc}
            alt={`${alt} ${currentIndex + 1} of ${sources.length}`}
            width={800}
            height={600}
            className="photo-image"
            sizes="(max-width: 900px) 100vw, 800px"
          />
        </div>
        <button type="button" className="slideshow-btn slideshow-next" onClick={goNext} aria-label="Next photo">
          &#8250;
        </button>
      </div>
      {sources.length > 1 && (
        <div className="slideshow-dots">
          {sources.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`slideshow-dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
