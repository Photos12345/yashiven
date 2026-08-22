import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'
import '../trip.css'

export default function TripDay1() {
  return (
    <PageWithNav category="special">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🌅 Day 1 - Our Adventure Begins</h1>
          <div className="date">The First Day of Our Trip</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="trip/day-1" alt="Trip Day 1" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              The excitement of starting our journey together... Every moment was filled with anticipation and joy.
              From packing our bags to arriving at our destination, Day 1 was just the beginning of something magical.
            </p>
          </div>

          <div className="decorative-element">✈️ 🌅 🗺️ 💕</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

