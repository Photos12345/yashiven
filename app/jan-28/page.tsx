import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Jan28() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💕 Meetup</h1>
          <div className="date">January 28</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="jan-28" alt="January 28" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Our January 28 meetup... A little different than others, came to meet you to your office with all my heart as always, more excited than the last time always waiting to see you, meet you, talk to you, hold your hand. A little happier because i planned to ask you to be my valentine a little better, socha tha chtt pr puchunga office ke baad, but u were busy thoda then i thought why not the same exact place where i broke ur trust, ur heart and so on... Why not make that place special again...thats why told you to go sector 18 phrse, i know ek bad memory associated hai but tried my best and will always try my best to make you forget that place, and with all my heart asked you to be my valentine and asked you to give me your hairband wapas jisko maine hi terko wapas kra tha ik sbse glti thi but still trying my best to make you forget. Now sector 18 wont be only a bad memory afterall. Thoda saa gussa cuz u didnt kiss me after promising me ki office ki chtt m elevator m krogi... bad luck of me ki aaj bc teri meeting bhi lambi chl gyi. Kam baat hopayiii, and one more thing i dunno why but u were thoda silent thoda shaant starting se hi ikk its normal maybe but mujhe lga toh writing this. 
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
