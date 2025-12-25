import PhotoDisplay from '@/components/PhotoDisplay'

export default function Dec3() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💔 First Fight</h1>
          <div className="date">December 3, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/dec-3/photo1.jpg"
              alt="December 3 Photo"
              folderPath="dec-3"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              HONOURABLE MENTION: ARYAN CHOUDHARY
              Our first fight... or as i say our first misunderstanding.
            </p>
          </div>

          <div className="decorative-element">💔 → 💕</div>
        </div>
      </div>
    </div>
  )
}

