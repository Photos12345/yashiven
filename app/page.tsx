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
    { date: '24 Dec', title: 'Meetup', href: '/dec-24', emoji: '💕', color: 'var(--strawberry)' },
    { date: '26 Dec', title: 'Third Date', href: '/dec-26', emoji: '🎄', color: 'var(--tulip-purple)' },
    { date: 'Trip', title: 'Our Trip Together', href: '/trip', emoji: '✈️', color: 'var(--pistachio)' },
    { date: 'Vision', title: 'Vision Board', href: '/vision-board', emoji: '✨', color: 'var(--tulip-purple)' },
    { date: '', title: 'My Biggest Mistake', href: '/my-biggest-mistake', emoji: '', color: 'var(--pistachio-dark)' },
    { date: '3 Jan', title: 'Meetup', href: '/jan-3', emoji: '💕', color: 'var(--strawberry)' },
    { date: '13 Jan', title: 'Meetup', href: '/jan-13', emoji: '💕', color: 'var(--strawberry)' },
    { date: '15 Jan', title: 'Meetup', href: '/jan-15', emoji: '💕', color: 'var(--strawberry)' },
    { date: '16 Jan', title: 'Meetup', href: '/jan-16', emoji: '💕', color: 'var(--strawberry)' },
    { date: '19 Jan', title: 'Meetup', href: '/jan-19', emoji: '💕', color: 'var(--strawberry)' },
    { date: '28 Jan', title: 'Meetup', href: '/jan-28', emoji: '💕', color: 'var(--strawberry)' },
    { date: '31 Jan', title: 'Meetup', href: '/jan-31', emoji: '💕', color: 'var(--strawberry)' },
    { date: '2 Feb', title: 'Meetup', href: '/feb-2', emoji: '💕', color: 'var(--strawberry)' },
    { date: '5 Feb', title: 'Meetup', href: '/feb-5', emoji: '💕', color: 'var(--strawberry)' },
    { date: '9 Feb', title: 'Meetup', href: '/feb-9', emoji: '💕', color: 'var(--strawberry)' },
    { date: '13 Feb', title: 'Fourth Date', href: '/feb-13', emoji: '💘', color: 'var(--tulip-purple)' },
    { date: '16 Feb', title: 'Meetup', href: '/feb-16', emoji: '💕', color: 'var(--strawberry)' },
    { date: '17 Feb', title: 'Meetup', href: '/feb-17', emoji: '💕', color: 'var(--strawberry)' },
    { date: 'Special', title: 'Proposal', href: '/proposal', emoji: '💍', color: 'var(--strawberry)' },
  ]

  return (
    <div className="homepage">
      <div className="hero-section">
        <div className="floating-elements">
          <span className="float">🌷</span>
          <span className="float" style={{ animationDelay: '0.5s' }}>🍓</span>
          <Link href="/how-much-i-love-you" className="float float-link" style={{ animationDelay: '1s' }}>💕</Link>
          <span className="float" style={{ animationDelay: '1.5s' }}>🌷</span>
        </div>
        <h1 className="hero-title fade-in">Yashiven's Story</h1>
        <p className="hero-subtitle fade-in">A beautiful journey filled with strawberries and tulips 💕</p>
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
        <div className="footer-icons">
          <Link href="/flowers" className="footer-icon-link">🌷</Link>
          <Link href="/photos" className="footer-icon-link">📸</Link>
          <Link href="/meals" className="footer-icon-link">🍽️</Link>
          <span>🍓</span>
          <Link href="/how-much-i-love-you" className="footer-icon-link">💕</Link>
        </div>
      </div>
    </div>
  )
}

