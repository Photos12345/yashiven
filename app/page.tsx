import Link from 'next/link'
import './homepage.css'

export default function Home() {
  const moments = [
    { date: '8 Nov', title: 'HackCBS', href: '/nov-8', emoji: '💻', color: 'var(--pistachio)' },
    { date: '13 Nov', title: 'First Phone Call', href: '/nov-13', emoji: '📞', color: 'var(--strawberry)' },
    { date: '14 Nov', title: 'Asking Her Out', href: '/nov-14', emoji: '💌', color: 'var(--tulip-pink)' },
    { date: '19 Nov', title: 'First Date', href: '/nov-19', emoji: '🌹', color: 'var(--strawberry)' },
    { date: '29 Nov', title: 'Second Date', href: '/nov-29', emoji: '✨', color: 'var(--tulip-purple)' },
    { date: '3 Dec', title: 'First Fight', href: '/dec-3', emoji: '💔', color: 'var(--pistachio-dark)' },
    { date: '4 Dec', title: 'Special Meetup', href: '/dec-4', emoji: '💕', color: 'var(--strawberry)' },
    { date: '7 Dec', title: 'Meetup', href: '/dec-7', emoji: '🍓', color: 'var(--strawberry-light)' },
    { date: '10 Dec', title: 'Meetup', href: '/dec-10', emoji: '🌷', color: 'var(--tulip-pink)' },
    { date: '26 Dec', title: 'Third Date', href: '/dec-26', emoji: '🎄', color: 'var(--tulip-purple)' },
    { date: 'Special', title: 'Proposal', href: '/proposal', emoji: '💍', color: 'var(--strawberry)' },
  ]

  return (
    <div className="homepage">
      <div className="hero-section">
        <div className="floating-elements">
          <span className="float">🌷</span>
          <span className="float" style={{ animationDelay: '0.5s' }}>🍓</span>
          <span className="float" style={{ animationDelay: '1s' }}>🌰</span>
          <span className="float" style={{ animationDelay: '1.5s' }}>🌷</span>
        </div>
        <h1 className="hero-title fade-in">Yashiven's Story</h1>
        <p className="hero-subtitle fade-in">A beautiful journey filled with pistachios, strawberries, and tulips 💕</p>
      </div>

      <div className="moments-grid">
        {moments.map((moment, index) => (
          <Link key={moment.href} href={moment.href} className="moment-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="moment-emoji">{moment.emoji}</div>
            <div className="moment-date">{moment.date}</div>
            <div className="moment-title">{moment.title}</div>
            <div className="moment-arrow">→</div>
          </Link>
        ))}
      </div>

      <div className="home-footer">
        <p>Made with 💕 and lots of love</p>
        <div className="footer-icons">🌷 🍓 🌰 💕</div>
      </div>
    </div>
  )
}

