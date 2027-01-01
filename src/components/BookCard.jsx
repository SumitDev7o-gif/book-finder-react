import { ExternalLink } from 'lucide-react'

export default function BookCard({ book }) {
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : ''
  const bookUrl = book.key ? `https://openlibrary.org${book.key}` : 'https://openlibrary.org'
  return (
    <article className="book-card">
      <a className="cover-wrap" href={bookUrl} target="_blank" rel="noreferrer" aria-label={`View ${book.title} on Open Library`}>
        {cover ? <img src={cover} alt={`Cover of ${book.title}`} loading="lazy" /> : <div className="cover-fallback">BOOK<br/>NOOK</div>}
        <span className="cover-open"><ExternalLink size={15} /></span>
      </a>
      <div className="book-info">
        <h3 title={book.title}>{book.title || 'Untitled'}</h3>
        <p className="author">{book.author_name?.slice(0, 2).join(', ') || 'Unknown author'}</p>
        <p className="year">{book.first_publish_year || 'Publication year unavailable'}</p>
      </div>
    </article>
  )
}