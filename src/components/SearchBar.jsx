import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, onSearch }) {
  return (
    <form className="search-form" onSubmit={onSearch} id="discover">
      <Search size={21} />
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search by book title or author..." aria-label="Search books" />
      <button type="submit">Search books <span>↗</span></button>
    </form>
  )
}