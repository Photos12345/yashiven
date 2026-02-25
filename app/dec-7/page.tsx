import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Dec7() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🍓 Meetup</h1>
          <div className="date">December 7, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="dec-7" alt="December 7" />
          </div>
          
          <div className="text-content">
            <p>Small meetup still feels special. Exams ke beech tujhse milna was i think the most loverboy thing ill every did for anyone and it felt good jb exam ekdm 10 on 10 jaaye aur tere saath 1 ghnte bhi mil jaaye, its like the cherry on the top. Thodi baatein, thodi flirting aur momos thusne ke baad mast cold coffee aur iced tea pikr ended this small meetup. Felt special every second of it. 
            <br/> Update: I got 50/50 on this exam lol 
            </p>
          </div>

          <div className="decorative-element">🍓 🌷 💕</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

