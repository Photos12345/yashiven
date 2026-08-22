import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Jan16() {
  return (
    <PageWithNav category="meetups">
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
            <p>NOTHING TO WRITE ABOUT THIS DAY. JUST WANT TO SAY I LOVE YOU.
              
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}
