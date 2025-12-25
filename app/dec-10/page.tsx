import PhotoDisplay from '@/components/PhotoDisplay'

export default function Dec10() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🌷 Meetup</h1>
          <div className="date">December 10, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/dec-10/photo1.jpg"
              alt="December 10 Photo"
              folderPath="dec-10"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Another beautiful small date...
            </p>
          </div>

          <div className="decorative-element">🌷 🍓 🌰 💕</div>
        </div>
      </div>
    </div>
  )
}

