import { useEffect, useState } from 'react'
import { BookOpen, Search, Sparkles } from 'lucide-react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SearchBar from './components/SearchBar.jsx'
import SortControls from './components/SortControls.jsx'
import BookGrid from './components/BookGrid.jsx'
import Footer from './components/Footer.jsx'

const API = 'https://openlibrary.org/search.json'

export default function App() {
  const [query, setQuery] = useState('harry potter')
  const [input, setInput] = useState('harry potter')
  const [books, setBooks] = useState([])
  const [sort, setSort] = useState('relevance')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    async function loadBooks() {
      if (!query.trim()) {
        setBooks([])
        setLoading(false)
        return
      }
      setLoading(true)
      setError('')
      try {
        const url = `${API}?q=${encodeURIComponent(query)}&fields=key,title,author_name,first_publish_year,cover_i&limit=24`
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error('The book service is not responding. Please try again.')
        const data = await response.json()
        setBooks(data.docs || [])
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Something went wrong.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadBooks()
    return () => controller.abort()
  }, [query])

  const sortedBooks = [...books].sort((a, b) => {
    if (sort === 'newest') return (b.first_publish_year || 0) - (a.first_publish_year || 0)
    if (sort === 'oldest') return (a.first_publish_year || 9999) - (b.first_publish_year || 9999)
    return 0
  })

  function handleSearch(event) {
    event.preventDefault()
    const value = input.trim()
    if (value) {
      setQuery(value)
      setSearched(true)
    }
  }

  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <section className="search-section" aria-label="Find books">
          <SearchBar value={input} onChange={setInput} onSearch={handleSearch} />
          <div className="results-toolbar">
            <div>
              <p className="eyebrow">YOUR PERSONAL BOOKSHELF</p>
              <h2>{searched ? `Results for “${query}”` : 'Popular discoveries'}</h2>
              {!loading && !error && <p className="result-count">{books.length} books found</p>}
            </div>
            <SortControls value={sort} onChange={setSort} />
          </div>
          <BookGrid books={sortedBooks} loading={loading} error={error} />
        </section>
      </main>
      <Footer />
    </div>
  )
}