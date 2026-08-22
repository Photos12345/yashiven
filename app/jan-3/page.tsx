import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Jan3() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">January 3</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="jan-3" alt="January 3" />
          </div>
          
          <div className="text-content">
            <p>Another Day, Another Meetup. Really special meetup like every other one, had food(burger aur momos thuse) had a laugh, trip se pehle last meetup. Reallyy excited for the trip and the trip went absoulte PERFECT. Chotu saa meetup but tune chat glti se chat krdie yrrr, but uske thodi der baad hi saare chat bhejne ka try kra, like how can someone not love you, like howwwwwwww. Tu itni pyaari hai, itni achi hai. Terse glti se chat dlt hogyi toh u tried to send all the chats back to me. I reallyyyyyy loveee youu babyyyy and all your efforts. Thank you for being there with me all the time.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}
