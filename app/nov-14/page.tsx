import PhotoSlideshow from '@/components/PhotoSlideshow'
import PageWithNav from '@/components/PageWithNav'

export default function Nov14() {
  return (
    <PageWithNav category="special">
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💌 Asking Her Out</h1>
          <div className="date">November 14, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoSlideshow folderPath="nov-14" alt="November 14" />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Asked you out. I still dont know how i gathered soo much courage to ask you out... like 5 din bhi nhi huye sahi se humme baat krte huye and i asked you out but u know mere mnn m starting se hi like 9th k baad se hi tha ki you are different and maybe theres a chance ki we might hit the vibe, and something might happen in the future but itna nhi socha but then after that phn call, after you replying to me even on your birthday party, ki like mere liye time nikala toh i felt special, issliye i asked you out itna jldi, i hope our date goes well.
              <br /> Update: It did.
            </p>
          </div>

          <div className="decorative-element">💌 🌷 🍓</div>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

