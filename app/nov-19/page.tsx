import PhotoDisplay from '@/components/PhotoDisplay'

export default function Nov19() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🌹 First Date</h1>
          <div className="date">November 19, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/nov-19/photo1.jpg"
              alt="November 19 Photo"
              folderPath="nov-19"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our first date...too overwhelmed while making this website but will update this soon.
            </p>
          </div>

          <div className="decorative-element">🌹 🌷 🍓 💕</div>
        </div>
      </div>
    </div>
  )
}

