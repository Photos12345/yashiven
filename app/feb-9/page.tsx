import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Feb9() {
  return (
    <PageWithNav category="meetups">
      <div className="page-container">
        <div className="container">
          <div className="date-header">
            <h1>💕 Meetup</h1>
            <div className="date">February 9</div>
          </div>

          <div className="content-section fade-in">
            <div className="photo-placeholder">
              <PhotoSlideshow folderPath="feb-9" alt="February 9" />
            </div>

            <div className="text-content">
              <p>
                {/* Add your written content here */}
                Our February 9 meetup... Write here about what made this day special.
              </p>
            </div>

            <div className="decorative-element">💕 🌷 🍓</div>
          </div>
        </div>
      </div>
    </PageWithNav>
  )
}
