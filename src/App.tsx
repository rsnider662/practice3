import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout.tsx'
import HomePage from './pages/HomePage.tsx'
import BooksPage from './pages/BooksPage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import BookPage from './pages/BookPage.tsx'
import PageTitle from './components/PageTitle.tsx'
import { Link } from 'react-router'

export default function App() {
  return (
    <main>
      <PageTitle />
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<HomePage />} />
          <Route path='/books' element={<BooksPage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/books/:id' element={<BookPage />} />
          <Route path='*' element={<div><h1>Страницы не существует</h1><Link to={'/'}>Вернуться</Link></div> } />
      </Route>
      </Routes>
    </main>
  )
}