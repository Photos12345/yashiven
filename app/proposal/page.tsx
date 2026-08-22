import PageWithNav from '@/components/PageWithNav'
import './proposal.css'

export default function Proposal() {
  return (
    <PageWithNav category="special">
    <div className="proposal-page">
      <div className="container">
        <div className="proposal-header fade-in">
          <h1 className="proposal-title">💍</h1>
          <h2 className="proposal-subtitle">Will You Be Mine Forever?</h2>
          <div className="proposal-date">A Special Moment</div>
        </div>

        <div className="content-section fade-in">
          <div className="proposal-video-wrapper">
            <video
              className="proposal-video"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/videos/proposal/video.mp4" type="video/mp4" />
              <source src="/videos/proposal/video.webm" type="video/webm" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          <div className="text-content proposal-text">
            <p>WHY?
            </p>
            
            <p style={{ marginTop: '1.5rem' }}>
              What was the need of that after those messages.
            </p>
          </div>

          <div className="proposal-elements">
            <div className="element">🌷</div>
            <div className="element">🍓</div>
            <div className="element">💍</div>
            <div className="element">💕</div>
          </div>
        </div>

        <div className="proposal-footer fade-in">
          <p className="footer-text">With all my love, forever and always</p>
        </div>
      </div>
    </div>
    </PageWithNav>
  )
}

