import PhotoSlideshow from '@/components/PhotoSlideshow'

export default function Dec24() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">December 24</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="dec-24" alt="December 24" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our December 24 meetup... Write here about what made this day special.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
  )
}
