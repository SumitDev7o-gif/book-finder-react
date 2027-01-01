import BookCard from './BookCard.jsx'

export default function BookGrid({ books, loading, error }) {
  if (loading) return <div className="state-box"><div className="loader"></div><h3>Finding your next read...</h3><p>Searching the shelves for you.</p></div>
  if (error) return <div className="state-box error-state"><h3>We hit a little plot twist.</h3><p>{error}</p></div>
  if (!books.length) return <div className="state-box"><span className="empty-icon">⌕</span><h3>No books found</h3><p>Try another title or author name.</p></div>
  return <div className="book-grid">{books.map((book, index) => <BookCard key={book.key || `${book.title}-${index}`} book={book} />)}</div>
}