import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Dec3() {
  return (
    <PageWithNav category="special">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💔 First Fight</h1>
          <div className="date">December 3, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="dec-3" alt="December 3" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              HONOURABLE MENTION: ARYAN CHOUDHARY
              <br />Our first fight... or as i say our first misunderstanding. Yrr i care about you and how to feel and didnt want to make you feel uncared, that wasnt my intention, it was just ki i thought baat itni badi nhi hai aur aryan dalla usne bola hn itna kuch nhi hai itna mat mana. Toh i thought maybe I'll kill a plant by over watering it and that day i realize my mistake and i misunderstood you and you actually different from every girl i ever talked. And ye smjhne m thodi der krdi aur terko itna hurt krdia, puri raat you waited for me to message and i didnt bs good night bolkr sogya without checking. But, i promise you this is only time i acted like this and i wont be like this ever ever again. SORRY for what i did. I CARE for you.
            </p>
          </div>

          <div className="decorative-element">💔 → 💕</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

