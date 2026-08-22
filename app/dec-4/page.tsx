import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Dec4() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Special Meetup</h1>
          <div className="date">December 4, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="dec-4" alt="December 4" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Meeting you after our first fight...just wanted to make you feel special. After making you feel uncared, thought of meeting you, making it special for you. Aryan aur Navya ne bhi bola tha pr maine unhe mana krdia tha, but pr mera mnn nhi mana aur i thought ki chlo terse milta hu ek baar hug kru and make you feel alright ik age jbhi raat mein hi if i messaged you toh you would have feel alright, feel cared, feel included but i didnt. Discarded you, without thinking about you. Yeh socha ki choti si hi toh baat and i might kill the plant by over watering cuz mujhe bola hui thi ye baat ki i overexplain, i over everything but i dont its just me, issliye i also wrote ki i think i explained myself pr usse mera yeh mtlb kuch aur tha which ill tell you baad mein, but meeting you after the fight made me feel alright and i hope it does make you too. Bahut hogyi emo baatein let me change the mood, oh my god, kissing you for the time, ikk cheeks pr tha ikk ab toh b1, b2 hochuka hai ikk but still kissing you for the first time on the cheeks hi bhale but yeah it feels so good when i kissed but the best part of the day when you kissed me while we were hugging like it was soo soo good, edited it again issliye baad ka likha hai dont get confused. But at the end just want to say SORRY again for that day, but love the way you kissed me. I LOVEEE YOUUU.
            </p>
          </div>
          <div className="decorative-element">💕 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

