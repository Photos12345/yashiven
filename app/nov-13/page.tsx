import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Nov13() {
  return (
    <PageWithNav category="special">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>📞 First Phone Call</h1>
          <div className="date">November 13, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="nov-13" alt="November 13" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              First Phone Call. BC ptani mere mein kahan se itna confidence aaya ki i told u ki aaj se phn krunga when u said ki poochna bhi hota hai..and sirf bola hi nhi i actually called u and then we had a hour long conversation about you, about ur birthday celebration and after this phone call i actually felt really different dont know what but haan something was different was unique.
            </p>
          </div>

          <div className="decorative-element">📞 🍓 💕</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

