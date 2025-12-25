import PhotoDisplay from '@/components/PhotoDisplay'

export default function Dec4() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Special Meetup</h1>
          <div className="date">December 4, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/dec-4/photo1.jpg"
              alt="December 4 Photo"
              folderPath="dec-4"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Meeting you after our first fight...just wanted to make you feel special.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓 🌰</div>
        </div>
      </div>
    </div>
  )
}

