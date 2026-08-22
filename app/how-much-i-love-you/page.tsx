import './love.css'

export default function HowMuchILoveYou() {
  return (
    <div className="love-container">
      <div className="love-hero">
        <h1 className="love-title fade-in">💕 How Much I Love You</h1>
        <p className="love-subtitle fade-in">Small writeups about my feelings for you</p>
      </div>

      <div className="love-content fade-in">
        <div className="love-writeup-section">
          <div className="love-writeup">
            <p>
              {/* Write your first small writeup here */}
              I love you more than words can express. Every moment with you feels like a dream, and I never ever want to wake up from it. Every single
            </p>
          </div>

          <div className="love-writeup">
            <p>
              {/* Write your second small writeup here */}
              Your smile lights up my world in ways I never knew were possible.
              I fall in love with you more and more each day.
            </p>
          </div>

          <div className="love-writeup">
            <p>
              {/* Write your third small writeup here */}
              Being with you makes me the happiest person in the world.
              I'm grateful for every second we spend together.
            </p>
          </div>

          {/* Add more writeup divs as needed */}
        </div>
      </div>

      <div className="love-footer">
        <p>💕 My love for you grows stronger every day</p>
      </div>
    </div>
  )
}
