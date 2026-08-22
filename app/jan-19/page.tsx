import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Jan19() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">January 19</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="jan-19" alt="January 19" />
          </div>
          
          <div className="text-content">
            <p>Another Day, Another Meetup. Not a normal meetup, meeting you after literally making you hate me and do things i never thought i would do to you. You means world to me baby and sorry for everything i did to you. The way i broke your trust and made you hate me, i am sorry for that and i am sorry for everything i did to you. I love you and i am sorry for everything i did to you. Bought a bouquets for you for the first time abhi normal hi flowers diye the but this time bought a bouquet wo bhi roses to show the longivity of our relationship, acc. to me roses are the oldest flower which are given from ages and i wanted to showyou that these roses shows the longivity of our relationship and I will never ever leave you again and do something to make you leave and will always give my best and will always be there for you and will always be there for us. Btw did u like the roses? I know you dont like roses much but that was my theory behind it and it was something i gave you to show my love and care for you.
            <br />I LOVE YOU FOREVER AND ALWAYS.
            </p>
          </div>

          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

