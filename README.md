# BookNook — React Single-Page App

A responsive book discovery app rebuilt with React and Vite. Search books by title or author using the Open Library Search API.

## Features
- Search by book title or author
- Displays cover, title, author and first publication year
- Sort results by relevance, newest or oldest
- Loading, error and empty states
- Responsive layout for desktop, tablet and mobile
- Opens book records on Open Library

## Tech stack
- React 18
- Vite
- JavaScript
- CSS
- Open Library Search API

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/
2. Open this project folder in VS Code.
3. Open the terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build for production
Run `npm run build`. Vite creates the production site in the `dist` folder.
Run `npm run preview` to preview the production build locally.

## Component structure
- `src/App.jsx` — parent component; owns query, input, sort, loading, error and book results state. Uses `useState` and `useEffect` to fetch data.
- `src/components/Header.jsx` — site logo and navigation.
- `src/components/Hero.jsx` — introduction / hero section.
- `src/components/SearchBar.jsx` — controlled search input; receives value and callbacks through props.
- `src/components/SortControls.jsx` — controlled sorting select; receives value and callback through props.
- `src/components/BookGrid.jsx` — displays loading, error, empty or results state.
- `src/components/BookCard.jsx` — displays one book; receives a book object through props.
- `src/components/Footer.jsx` — footer section.

## React concepts demonstrated
- Components: the interface is split into reusable components.
- Props: App passes data and event handlers to SearchBar, SortControls, BookGrid and BookCard.
- State: `useState` manages search text, query, sorting and request status.
- Effect: `useEffect` loads API data when the search query changes and aborts stale requests during cleanup.

## API
Open Library Search API:
`https://openlibrary.org/search.json`

The app requests `title`, `author_name`, `first_publish_year` and `cover_i` fields. Cover images are loaded from Open Library Covers.

## Deploy
### Netlify
1. Push this folder to a GitHub repository.
2. Sign in at https://www.netlify.com/ and choose **Add new site → Import an existing project**.
3. Connect GitHub and select your repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click **Deploy** and copy the live URL.

### Vercel
1. Sign in at https://vercel.com/ and choose **Add New → Project**.
2. Import the GitHub repository.
3. Framework preset: Vite (or leave auto-detected).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy** and copy the live URL.

## Submission
Submit both:
- Live deployed website URL
- GitHub repository URL

Before submitting, confirm the live website opens and a search returns book results.
