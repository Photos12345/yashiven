import PhotoSlideshow from '@/components/PhotoSlideshow'

export default function Jan16() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">January 16</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="jan-16" alt="January 16" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our January 16 meetup... Write here about what made this day special.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
  )
}
