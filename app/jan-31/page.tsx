import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Jan31() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">January 31</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="jan-31" alt="January 31" />
          </div>
          
          <div className="text-content">
            <p>Konsa meetup, literally crashed your date with sudiksha aapke kehne pr, lol feeling sad for her baby. You shouldnt have called me there, but it is what it is. Really loved to crash the date and gave both of you flowers, usko bhi psnd aaye hi honge aur merse impressed hogyi hogi lol. Had fun, really loved the way you kissed me several times. Clicked great pictures, wo kiss wali bhi kitni achi aayi hai. Saket bhi ghum liye aur aapka janana wala bhi nhi mila.
              <br /> I LOVEE YOUU.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}
