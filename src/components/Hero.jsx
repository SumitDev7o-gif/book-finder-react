import { Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="pill"><Sparkles size={14} /> A little magic for your reading list</div>
        <h1>Find your next<br /><em>great read.</em></h1>
        <p>Big adventures, quiet moments, and ideas that stay with you. Search millions of books and find the one that feels just right.</p>
        <a className="hero-link" href="#discover">Explore the bookshelf <span>↓</span></a>
      </div>
      <div className="hero-art" aria-label="Decorative stack of books">
        <div className="sun"></div><div className="plant plant-one">✳</div>
        <div className="book-stack">
          <div className="book book-back">THE ART OF<br/>SLOW LIVING</div>
          <div className="book book-mid">WONDER<br/><small>IS EVERYWHERE</small></div>
          <div className="book book-front">A GOOD<br/>STORY</div>
        </div>
        <div className="art-note">turn the page <span>✦</span></div>
      </div>
    </section>
  )
}