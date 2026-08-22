import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Feb2() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">February 2</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="feb-2" alt="February 2" />
          </div>
          
          <div className="text-content">
            <p>Another Day, Another Meetup, and it was special like every other. Ohho aaj toh kurti m aayi thi, maza hi aagye terko kurti m dekhkr. Ekdm soni lgri thi ekdm pyari, kurti pehni hai aur m khudko control krlu hahahahahaha aisa toh nhi hora. Kr hi lia makeout office ki chtt pr, felt really really good to do makeout with you wo bhi office ki terrace pe. Adrenaline rush jo hua cant tell you that ekdm butterflies plus ftri thi ki koi aagya toh. Office ki terrace pe lol. Loved every second of this meetup and sorry ki maine teri nmn ke ghr jaane wali baat aryan ko btati, silly of me socha hi nhi itna sb hojayega, ruined your planning, sorry for that.
              <br /> I LOVEEE YOUUU. 
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}
