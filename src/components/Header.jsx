import { BookOpen } from 'lucide-react'

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="BookNook home">
        <span className="brand-icon"><BookOpen size={21} /></span>
        <span>book<span className="brand-accent">nook</span></span>
      </a>
      <nav><a href="#discover">Discover</a><a href="#about">About</a></nav>
      <a className="header-cta" href="#discover">Find a book <span>↗</span></a>
    </header>
  )
}