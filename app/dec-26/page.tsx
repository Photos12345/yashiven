import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Dec26() {
  return (
    <PageWithNav category="dates">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🎄 Third Date</h1>
          <div className="date">December 26, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="dec-26" alt="December 26" />
          </div>
          
          <div className="text-content">
            <p>Hello GIRLFRIEND, 
              <br /> So from where do i start, 
            </p>
          </div>

          <div className="decorative-element">🎄 🌷 🍓 💕</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

