import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'
import '../trip.css'

export default function TripDay2() {
  return (
    <PageWithNav category="special">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🌄 Day 2 - Exploring Together</h1>
          <div className="date">The Second Day of Our Trip</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="trip/day-2" alt="Trip Day 2" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Day 2 brought new adventures and discoveries. We explored places we'd never been,
              tried new things together, and created memories that will last a lifetime.
              Every laugh, every smile, every moment was perfect.
            </p>
          </div>

          <div className="decorative-element">🌄 🗺️ 📸 💕</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

