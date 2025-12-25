import PhotoDisplay from '@/components/PhotoDisplay'

export default function Nov29() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>✨ Second Date</h1>
          <div className="date">November 29, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/nov-29/photo1.jpg"
              alt="November 29 Photo"
              folderPath="nov-29"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our second date...Your first kiss...too overwhelmed not writing anything ab.
            </p>
          </div>

          <div className="decorative-element">✨ 🌷 🍓 🌰</div>
        </div>
      </div>
    </div>
  )
}

