import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Nov8() {
  return (
    <PageWithNav category="special">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💻 HackCBS</h1>
          <div className="date">November 8, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="nov-8" alt="November 8" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              This is where our story began... at HackCBS. Meeting you for the first time in my life never thought ki itna sb hojayega, but hogya and now today i am making this website just to tell you how much i have started to love you.</p>
              <p>Let's just start from the beginning......
              First i got late and phir mai metro mein chd gya lol phr pehli baar we met at kohat enclave and i offered you a simple handshake aur tumne sahi se haath tak nhi milaya but chlo koini mai late issliye i didn't mind itna. Phir 1st conversation...kya hi bolu mtlb aise kon ice break krta hai but atleast it was unique aajtk kisine ajwain toh nhi bola mujhe. Phir normal group conversations hui jb saath the lekin phir jb we were alone on 8th ki raat first time had a great conversation with you and i felt like i knew you for a long time. Aur like bahut normal sii conversation thi but still it felt different uske baad bs hum sirf baatein krte gye...mai khud sochra tha ki mai kbse itni baatein krne lg gya, also u were not like my friend or something, aryan ki dost hi tha mere liye but still kuch toh tha different. Then results aaye aur tumne mujhe IG pe request bheji tab i didnt thought itna sb hoga. Mujhe lga tha ki thodi bahut baat krenge and it will end bs 1-2 weeks maximum but know it feels like ki it will last forever.
            </p>
          </div>

          <div className="decorative-element">💻 🌷</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

