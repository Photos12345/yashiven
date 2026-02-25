import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Dec10() {
  return (
    <PageWithNav category="meetups">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>🌷 Meetup</h1>
          <div className="date">December 10, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="dec-10" alt="December 10" />
          </div>
          
          <div className="text-content">
            <p>Another exam, another meetup. This meetup was different like every other meetups, CD ka exam bahut hi bekar jaane k baad, soni ke kamre se phn lene gya aur terko mssg bhul gya sowie aap gussa bhi hogye but phr bhi manalia aur phr mille apan samaypur p late hogya aane mein phrse lol, but koini itna toh chlta hai ji. Cute meetup, really needed exam khrb jaane ke baad, tere saath khana khaya baatein kri bada acha lga, lekin jo boba sprite pilayi aapne chi chi chi badi bekar thi but koina pi liya... didnt like jb tumne mera haath shoulder se hataya but koina itni teasing to nrml hi hai i guess(phele khudne hi haath hataya phir khud hi gussa hogyi lol) Really cute meetup and u were also looking pretty. Had fun, had a good laugh overall 10on10 meetup with a 10on10 baddie after thk thk exam. HIGHLY RECOMMENDED.
            <br /> I didnt check out that girl...in fact there wasnt even a girl maine toh aivai tease krne ke liye boldia tha.
            </p>
          </div>

          <div className="decorative-element">🌷 🍓 💕</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

