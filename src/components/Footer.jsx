import { BookOpen } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-brand"><BookOpen size={18}/> book<span>nook</span></div>
      <p>Made for curious minds and one-more-chapter nights.</p>
      <small>Book data provided by Open Library · © 2027 BookNook</small>
    </footer>
  )
}