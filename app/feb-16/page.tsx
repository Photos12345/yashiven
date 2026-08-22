import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Feb16() {
  return (
    <PageWithNav category="meetups">
      <div className="page-container">
        <div className="container">
          <div className="date-header">
            <h1>💕 Meetup</h1>
            <div className="date">February 16</div>
          </div>

          <div className="content-section fade-in">
            <div className="photo-placeholder">
              <PhotoSlideshow folderPath="feb-16" alt="February 16" />
            </div>

            <div className="text-content">
              <p>
                {/* Add your written content here */}
                Our February 16 meetup... Write here about what made this day special.
              </p>
            </div>

            <div className="decorative-element">💕 🌷 🍓</div>
          </div>
        </div>
      </div>
    </PageWithNav>
  )
}
