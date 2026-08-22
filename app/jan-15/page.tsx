import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Jan15() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">January 15</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="jan-15" alt="January 15" />
          </div>
          
          <div className="text-content">
            <p>Different meetup, its not at mayur vihar ph1 or at noida or at your office or at a cafe or anywhere else, it was at my fucking house. Baby how the fuck we have so much courage in use ki you literally come to my house and i said ki tu aaja and u actually showed up. Really glad to have to have someone by my side aur apan dono itne guts wale hai, i didnt know that aaj se pehle tk but aaj pta chl gya. I know it didnt went how we thought it would and next coming days will be near to hell but we passed through that and i am still with you stronger than ever. I really love you and sorry for everything which is going to happen in the next few days.
            <br />I LOVE YOU.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}
