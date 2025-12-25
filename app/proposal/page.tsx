import PhotoDisplay from '@/components/PhotoDisplay'
import './proposal.css'

export default function Proposal() {
  return (
    <div className="proposal-page">
      <div className="container">
        <div className="proposal-header fade-in">
          <h1 className="proposal-title">💍</h1>
          <h2 className="proposal-subtitle">Will You Be Mine Forever?</h2>
          <div className="proposal-date">A Special Moment</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder proposal-photo">
            <PhotoDisplay 
              photoPath="/photos/proposal/photo1.jpg"
              alt="Proposal Photo"
              folderPath="proposal"
            />
          </div>
          
          <div className="text-content proposal-text">
            <p>
              {/* Add your proposal message here */}
              hmmm
            </p>
            
            <p style={{ marginTop: '1.5rem' }}>
              hmmm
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
  )
}

