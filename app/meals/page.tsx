'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import './meals.css'

interface MealPhoto {
  photoPath: string
  date: string
  alt: string
}

export default function Meals() {
  const mealPhotos: MealPhoto[] = [
    { photoPath: '/photos/meals/photo1.jpg', date: 'Add Date', alt: 'Meal Photo 1' },
    { photoPath: '/photos/meals/photo2.jpg', date: 'Add Date', alt: 'Meal Photo 2' },
    { photoPath: '/photos/meals/photo3.jpg', date: 'Add Date', alt: 'Meal Photo 3' },
    { photoPath: '/photos/meals/photo4.jpg', date: 'Add Date', alt: 'Meal Photo 4' },
    { photoPath: '/photos/meals/photo5.jpg', date: 'Add Date', alt: 'Meal Photo 5' },
    { photoPath: '/photos/meals/photo6.jpg', date: 'Add Date', alt: 'Meal Photo 6' },
  ]

  return (
    <div className="meals-container">
      <div className="meals-hero">
        <div className="meals-floating-elements">
          <span className="meals-float">🍕</span>
          <span className="meals-float" style={{ animationDelay: '0.3s' }}>🍔</span>
          <span className="meals-float" style={{ animationDelay: '0.6s' }}>🍜</span>
          <span className="meals-float" style={{ animationDelay: '0.9s' }}>🍰</span>
          <span className="meals-float" style={{ animationDelay: '1.2s' }}>🍝</span>
          <span className="meals-float" style={{ animationDelay: '1.5s' }}>🍕</span>
        </div>
        <h1 className="meals-title fade-in">🍽️ All The Meals We Had Together</h1>
        <p className="meals-subtitle fade-in">Every meal shared is a memory made, a moment cherished</p>
      </div>

      <div className="meals-gallery">
        {mealPhotos.map((meal, index) => (
          <MealPhotoItem key={index} meal={meal} index={index} />
        ))}
      </div>

      <div className="meals-footer">
        <p>Food tastes better when shared with someone special 💕</p>
        <div className="meals-footer-icons">🍕 🍔 🍜 🍰 🍝 💕</div>
      </div>
    </div>
  )
}

function MealPhotoItem({ meal, index }: { meal: MealPhoto; index: number }) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState(meal.photoPath)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const basePath = meal.photoPath.replace(/\/[^/]+$/, '')
    const fileName = meal.photoPath.replace(/^.*\//, '').replace(/\.[^/.]+$/, '')
    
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
      setImageSrc(meal.photoPath)
      setImageError(false)
      setIsLoading(false)
    }
    originalImg.onerror = () => {
      tryImage(0)
    }
    originalImg.src = meal.photoPath
  }, [meal.photoPath, index])

  return (
    <div className="meal-photo-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
      {isLoading && !imageError && (
        <div className="meal-image-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>Loading photo...</div>
        </div>
      )}
      {!imageError && !isLoading && (
        <div className="meal-image-wrapper">
          <Image 
            src={imageSrc} 
            alt={meal.alt} 
            width={600} 
            height={600}
            className="meal-image"
            unoptimized={true}
            onError={() => {
              setImageError(true)
            }}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      )}
      {imageError && (
        <div className="meal-image-wrapper" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          <div>No photo found. Please add a photo to the folder.</div>
        </div>
      )}
      <div className="meal-date">{meal.date}</div>
    </div>
  )
}
