'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import '../photos.css'

interface FolderPageProps {
  params: {
    folder: string
  }
}

export default function PhotosFolderPage({ params }: FolderPageProps) {
  const { folder } = params

  // We guess common filenames: photo1..photo12 in this folder.
  const photoPaths = Array.from({ length: 12 }, (_, i) => `/photos/${folder}/photo${i + 1}.jpg`)

  const [loadedPhotos, setLoadedPhotos] = useState<string[]>([])

  return (
    <div className="photos-container">
      <div className="photos-gallery">
        {photoPaths.map((photoPath, index) => (
          <PhotoItem
            key={photoPath}
            photoPath={photoPath}
            index={index}
            onLoad={(finalSrc) => {
              setLoadedPhotos((prev) => (prev.includes(finalSrc) ? prev : [...prev, finalSrc]))
            }}
          />
        ))}
      </div>
      {loadedPhotos.length === 0 && (
        <div className="photos-empty-message">
          <p>📸 No photos found for this folder yet.</p>
          <p>
            Add files like <code>photo1.jpg</code>, <code>photo2.jpg</code>, etc. to
            <code> /public/photos/{folder}/</code>.
          </p>
        </div>
      )}
    </div>
  )
}

function PhotoItem({
  photoPath,
  index,
  onLoad,
}: {
  photoPath: string
  index: number
  onLoad: (finalSrc: string) => void
}) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const basePath = photoPath.replace(/\/[^/]+$/, '')
    const fileName = photoPath.replace(/^.*\//, '').replace(/\.[^/.]+$/, '')

    const variations = [
      photoPath, // original guess
      `${basePath}/${fileName}.jpg`,
      `${basePath}/${fileName}.jpeg`,
      `${basePath}/${fileName}.png`,
      `${basePath}/${fileName}.webp`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpg`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpeg`,
      `${basePath}/Photo${index + 1}.jpg`,
      `${basePath}/Photo${index + 1}.jpeg`,
      `${basePath}/photo${index + 1}.jpg`,
      `${basePath}/photo${index + 1}.jpeg`,
    ]

    let mounted = true

    const tryImage = (variationIndex: number) => {
      if (!mounted) return

      if (variationIndex >= variations.length) {
        setImageError(true)
        setIsLoading(false)
        return
      }

      const testPath = variations[variationIndex]
      const img = new window.Image()

      img.onload = () => {
        if (!mounted) return
        setImageSrc(testPath)
        setImageError(false)
        setIsLoading(false)
        onLoad(testPath)
      }

      img.onerror = () => {
        if (!mounted) return
        tryImage(variationIndex + 1)
      }

      img.src = testPath
    }

    tryImage(0)

    return () => {
      mounted = false
    }
  }, [photoPath, index, onLoad])

  if (imageError) {
    return null
  }

  return (
    <div className="photo-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
      {isLoading && (
        <div
          className="photo-wrapper"
          style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}
        >
          <div>Loading...</div>
        </div>
      )}
      {!isLoading && imageSrc && (
        <a href={imageSrc} download className="photo-wrapper" title="Click to view / download full photo">
          <Image
            src={imageSrc}
            alt={`Photo ${index + 1}`}
            width={600}
            height={600}
            className="photo-image"
            unoptimized={true}
            onError={() => {
              setImageError(true)
            }}
            onLoad={() => {
              setIsLoading(false)
            }}
          />
        </a>
      )}
    </div>
  )
}

