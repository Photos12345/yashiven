import PhotoSlideshow from '@/components/PhotoSlideshow'

export default function Jan19() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">January 19</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="jan-19" alt="January 19" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our January meetup... Write here about what made this day
              special for you both, the little moments, conversations,
              and feelings you never want to forget.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
  )
}

