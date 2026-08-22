import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'
import '../trip.css'

export default function TripDay3() {
  return (
    <PageWithNav category="special">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🌇 Day 3 - Memories Forever</h1>
          <div className="date">The Final Day of Our Trip</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="trip/day-3" alt="Trip Day 3" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              The last day of our trip, but certainly not the last of our adventures together.
              We made the most of every moment, knowing that even though the trip was ending,
              our journey together was just beginning. These memories will stay with us forever.
            </p>
          </div>

          <div className="decorative-element">🌇 ✈️ 💕 🧳</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

