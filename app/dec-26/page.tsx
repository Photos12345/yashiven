import PhotoDisplay from '@/components/PhotoDisplay'

export default function Dec26() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🎄 Third Date</h1>
          <div className="date">December 26, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/dec-26/photo1.jpg"
              alt="December 26 Photo"
              folderPath="dec-26"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our third date, proposed you.
            </p>
          </div>

          <div className="decorative-element">🎄 🌷 🍓 💕</div>
        </div>
      </div>
    </div>
  )
}

