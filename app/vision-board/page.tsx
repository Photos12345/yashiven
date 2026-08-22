'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import PageWithNav from '@/components/PageWithNav'
import './vision-board.css'

export default function VisionBoard() {
  return (
    <PageWithNav category="special">
    <div className="vision-board-container">
      <div className="vision-board-hero">
        <h1 className="vision-board-title fade-in">✨ Our Vision Board</h1>
        <p className="vision-board-subtitle fade-in">Dreams, goals, and beautiful plans for our future together</p>
      </div>

      <div className="vision-board-photos fade-in">
        <VisionPhoto 
          photoPath="/photos/vision-board/her.jpg"
          label="Her"
          index={0}
        />
        <VisionPhoto 
          photoPath="/photos/vision-board/him.jpg"
          label="Him"
          index={1}
        />
      </div>

      <div className="vision-board-footer">
        <p>Together, we can make all our dreams come true 💕</p>
      </div>
    </div>
    </PageWithNav>
  )
}

function VisionPhoto({ photoPath, label, index }: { photoPath: string; label: string; index: number }) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState(photoPath)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const basePath = photoPath.replace(/\/[^/]+$/, '')
    const fileName = photoPath.replace(/^.*\//, '').replace(/\.[^/.]+$/, '')
    
    const variations = [
      `${basePath}/${fileName}.jpg`,
      `${basePath}/${fileName}.jpeg`,
      `${basePath}/${fileName}.png`,
      `${basePath}/${fileName}.webp`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpg`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpeg`,
      `${basePath}/${label.toLowerCase()}.jpg`,
      `${basePath}/${label.toLowerCase()}.jpeg`,
    ]

    const tryImage = (variationIndex: number) => {
      if (variationIndex >= variations.length) {
        setImageError(true)
        setIsLoading(false)
        return
      }

      const testPath = variations[variationIndex]
      const img = new window.Image()
      
      img.onload = () => {
        setImageSrc(testPath)
        setImageError(false)
        setIsLoading(false)
      }
      
      img.onerror = () => {
        tryImage(variationIndex + 1)
      }
      
      img.src = testPath
    }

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
  }, [photoPath, label])

  return (
    <div className="vision-photo-item" style={{ animationDelay: `${index * 0.2}s` }}>
      <h2 className="vision-photo-label">{label}</h2>
      {isLoading && !imageError && (
        <div className="vision-photo-wrapper" style={{ minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>Loading photo...</div>
        </div>
      )}
      {!imageError && !isLoading && (
        <div className="vision-photo-wrapper">
          <Image 
            src={imageSrc} 
            alt={`${label} Vision Board Photo`} 
            width={600} 
            height={600}
            className="vision-photo-image"
            unoptimized={true}
            onError={() => {
              setImageError(true)
            }}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      )}
      {imageError && (
        <div className="vision-photo-wrapper" style={{ minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          <div>No photo found. Please add a photo to the folder.</div>
        </div>
      )}
    </div>
  )
}

