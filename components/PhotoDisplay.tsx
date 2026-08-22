'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

interface PhotoDisplayProps {
  photoPath: string
  alt: string
  folderPath: string
}

export default function PhotoDisplay({ photoPath, alt, folderPath }: PhotoDisplayProps) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState(photoPath)
  const [isLoading, setIsLoading] = useState(true)

  // Try different image variations (case and extension)
  useEffect(() => {
    const basePath = photoPath.replace(/\/[^/]+$/, '') // Get folder path
    const fileName = photoPath.replace(/^.*\//, '').replace(/\.[^/.]+$/, '') // Get filename without extension
    
    // Try different variations
    const variations = [
      `${basePath}/${fileName}.jpg`,
      `${basePath}/${fileName}.jpeg`,
      `${basePath}/${fileName}.png`,
      `${basePath}/${fileName}.webp`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpg`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpeg`,
      `${basePath}/Photo1.jpg`,
      `${basePath}/Photo1.jpeg`,
      `${basePath}/photo1.jpg`,
      `${basePath}/photo1.jpeg`,
    ]

    const tryImage = (index: number) => {
      if (index >= variations.length) {
        setImageError(true)
        setIsLoading(false)
        return
      }

      const testPath = variations[index]
      const img = new window.Image()
      
      img.onload = () => {
        setImageSrc(testPath)
        setImageError(false)
        setIsLoading(false)
      }
      
      img.onerror = () => {
        tryImage(index + 1)
      }
      
      img.src = testPath
    }

    // First try the original path
    const originalImg = new window.Image()
    originalImg.onload = () => {
      setImageSrc(photoPath)
      setImageError(false)
      setIsLoading(false)
    }
    originalImg.onerror = () => {
      tryImage(0)
    }
    originalImg.src = photoPath
  }, [photoPath])

  return (
    <div className="photo-display-container">
      <a 
        href={`/photos/${folderPath}`} 
        className="photo-folder-link"
      >
        📸 View Photos Folder
      </a>
      {isLoading && !imageError && (
        <div className="photo-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>Loading photo...</div>
        </div>
      )}
      {!imageError && !isLoading && (
        <div className="photo-wrapper">
          <Image 
            src={imageSrc} 
            alt={alt} 
            width={800} 
            height={600}
            className="photo-image"
            unoptimized={true}
            onError={() => {
              setImageError(true)
            }}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      )}
      {imageError && (
        <div className="photo-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          <div>No photo found. Please add a photo to the folder.</div>
        </div>
      )}
    </div>
  )
}

