'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import './photos.css'

export default function Photos() {
  // Add as many photos as you want - they'll be displayed in a grid
  const photoPaths = [
    '/photos/photos/photo1.jpg',
    '/photos/photos/photo2.jpg',
    '/photos/photos/photo3.jpg',
    '/photos/photos/photo4.jpg',
    '/photos/photos/photo5.jpg',
    '/photos/photos/photo6.jpg',
    '/photos/photos/photo7.jpg',
    '/photos/photos/photo8.jpg',
    '/photos/photos/photo9.jpg',
  ]

  const [loadedPhotos, setLoadedPhotos] = useState<string[]>([])

  return (
    <div className="photos-container">
      <div className="photos-gallery">
        {photoPaths.map((photoPath, index) => (
          <PhotoItem 
            key={index} 
            photoPath={photoPath} 
            index={index}
            onLoad={() => {
              setLoadedPhotos(prev => [...prev, photoPath])
            }}
          />
        ))}
      </div>
      {loadedPhotos.length === 0 && (
        <div className="photos-empty-message">
          <p>📸 Add your photos to the <code>/public/photos/photos/</code> folder</p>
          <p>Name them: photo1.jpg, photo2.jpg, etc.</p>
        </div>
      )}
    </div>
  )
}

function PhotoItem({ photoPath, index, onLoad }: { photoPath: string; index: number; onLoad: () => void }) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const basePath = photoPath.replace(/\/[^/]+$/, '')
    const fileName = photoPath.replace(/^.*\//, '').replace(/\.[^/.]+$/, '')
    
    const variations = [
      photoPath, // Try original first
      `${basePath}/${fileName}.jpg`,
      `${basePath}/${fileName}.jpeg`,
      `${basePath}/${fileName}.png`,
      `${basePath}/${fileName}.webp`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpg`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpeg`,
      `${basePath}/Photo${index + 1}.jpg`,
      `${basePath}/photo${index + 1}.jpg`,
      `${basePath}/Photo${index + 1}.jpeg`,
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
        if (mounted) {
          setImageSrc(testPath)
          setImageError(false)
          setIsLoading(false)
          onLoad()
        }
      }
      
      img.onerror = () => {
        if (mounted) {
          tryImage(variationIndex + 1)
        }
      }
      
      img.src = testPath
    }

    tryImage(0)

    return () => {
      mounted = false
    }
  }, [photoPath, index, onLoad])

  if (imageError) {
    return null // Don't render if photo doesn't exist
  }

  return (
    <div className="photo-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
      {isLoading && (
        <div className="photo-wrapper" style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          <div>Loading...</div>
        </div>
      )}
      {!isLoading && imageSrc && (
        <div className="photo-wrapper">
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
        </div>
      )}
    </div>
  )
}

