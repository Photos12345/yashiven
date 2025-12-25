import PhotoDisplay from '@/components/PhotoDisplay'

export default function Dec7() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🍓 Meetup</h1>
          <div className="date">December 7, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/dec-7/photo1.jpg"
              alt="December 7 Photo"
              folderPath="dec-7"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              A small, sweet date...filled with joy, hugs and ......
            </p>
          </div>

          <div className="decorative-element">🍓 🌷 💕</div>
        </div>
      </div>
    </div>
  )
}

