import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Feb17() {
  return (
    <PageWithNav category="meetups">
      <div className="page-container">
        <div className="container">
          <div className="date-header">
            <h1>💕 Meetup</h1>
            <div className="date">February 17</div>
          </div>

          <div className="content-section fade-in">
            <div className="photo-placeholder">
              <PhotoSlideshow folderPath="feb-17" alt="February 17" />
            </div>

            <div className="text-content">
              <p>
                {/* Add your written content here */}
                Our February 17 meetup... Write here about what made this day special.
              </p>
            </div>

            <div className="decorative-element">💕 🌷 🍓</div>
          </div>
        </div>
      </div>
    </PageWithNav>
  )
}
