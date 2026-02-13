import PhotoSlideshow from '@/components/PhotoSlideshow'

export default function Feb2() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">February 2</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="feb-2" alt="February 2" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our February 2 meetup... Write here about what made this day special.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
  )
}
