import PhotoDisplay from '@/components/PhotoDisplay'

export default function Nov14() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="date-header">
          <h1>💌 Asking Her Out</h1>
          <div className="date">November 14, 2024</div>
        </div>

        <div className="content-section fade-in">
          <div className="photo-placeholder">
            <PhotoDisplay 
              photoPath="/photos/nov-14/photo1.jpg"
              alt="November 14 Photo"
              folderPath="nov-14"
            />
          </div>
          
          <div className="text-content">
            <p>
              {/* Add your written content here */}
              Asked you out. I still dont know how i gathered soo much courage to ask you out...
            </p>
          </div>

          <div className="decorative-element">💌 🌷 🍓</div>
        </div>
      </div>
    </div>
  )
}

