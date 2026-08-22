'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import './flowers.css'

interface FlowerPhoto {
  photoPath: string
  date: string
  alt: string
}

export default function Flowers() {
  const flowerPhotos: FlowerPhoto[] = [
    { photoPath: '/photos/flowers/photo1.jpg', date: 'November 14, 2024', alt: 'Flower Photo 1' },
    { photoPath: '/photos/flowers/photo2.jpg', date: 'December 4, 2024', alt: 'Flower Photo 2' },
    { photoPath: '/photos/flowers/photo3.jpg', date: 'December 10, 2024', alt: 'Flower Photo 3' },
    { photoPath: '/photos/flowers/photo4.jpg', date: 'Add Date', alt: 'Flower Photo 4' },
    { photoPath: '/photos/flowers/photo5.jpg', date: 'January 19, 2026', alt: 'Flower Photo 5' },
    { photoPath: '/photos/flowers/photo6.jpg', date: 'January 28, 2026', alt: 'Flower Photo 6' },
  ]

  return (
    <div className="flowers-container">
      <div className="flowers-hero">
        <div className="flowers-floating-elements">
          <span className="flowers-float">🌷</span>
          <span className="flowers-float" style={{ animationDelay: '0.3s' }}>🌹</span>
          <span className="flowers-float" style={{ animationDelay: '0.6s' }}>🌺</span>
          <span className="flowers-float" style={{ animationDelay: '0.9s' }}>🌸</span>
          <span className="flowers-float" style={{ animationDelay: '1.2s' }}>🌻</span>
          <span className="flowers-float" style={{ animationDelay: '1.5s' }}>🌷</span>
        </div>
        <h1 className="flowers-title fade-in">🌷 All The Flowers I've Given You</h1>
        <p className="flowers-subtitle fade-in">Every flower tells a story of love, care, and beautiful moments together</p>
      </div>

      <div className="flowers-gallery">
        {flowerPhotos.map((flower, index) => (
          <FlowerPhotoItem key={index} flower={flower} index={index} />
        ))}
      </div>

      <div className="flowers-footer">
        <p>Each flower was chosen with love, hoping to bring a smile to your face 💕</p>
        <div className="flowers-footer-icons">🌷 🌹 🌺 🌸 🌻 💕</div>
      </div>
    </div>
  )
}

function FlowerPhotoItem({ flower, index }: { flower: FlowerPhoto; index: number }) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState(flower.photoPath)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const basePath = flower.photoPath.replace(/\/[^/]+$/, '')
    const fileName = flower.photoPath.replace(/^.*\//, '').replace(/\.[^/.]+$/, '')
    
    const variations = [
      `${basePath}/${fileName}.jpg`,
      `${basePath}/${fileName}.jpeg`,
      `${basePath}/${fileName}.png`,
      `${basePath}/${fileName}.webp`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpg`,
      `${basePath}/${fileName.charAt(0).toUpperCase() + fileName.slice(1)}.jpeg`,
      `${basePath}/Photo${index + 1}.jpg`,
      `${basePath}/photo${index + 1}.jpg`,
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
      setImageSrc(flower.photoPath)
      setImageError(false)
      setIsLoading(false)
    }
    originalImg.onerror = () => {
      tryImage(0)
    }
    originalImg.src = flower.photoPath
  }, [flower.photoPath, index])

  return (
    <div className="flower-photo-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
      {isLoading && !imageError && (
        <div className="flower-image-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>Loading photo...</div>
        </div>
      )}
      {!imageError && !isLoading && (
        <div className="flower-image-wrapper">
          <Image 
            src={imageSrc} 
            alt={flower.alt} 
            width={600} 
            height={600}
            className="flower-image"
            unoptimized={true}
            onError={() => {
              setImageError(true)
            }}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      )}
      {imageError && (
        <div className="flower-image-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          <div>No photo found. Please add a photo to the folder.</div>
        </div>
      )}
      <div className="flower-date">{flower.date}</div>
    </div>
  )
}

