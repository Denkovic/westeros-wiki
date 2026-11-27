import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Books from './pages/Books';
import BookDetail from './pages/BookDetail';
import Characters from './pages/Characters';
import CharacterDetail from './pages/CharacterDetail';
import Houses from './pages/Houses';
import HouseDetail from './pages/HouseDetail';
import Favorites from './pages/Favorites';
import NotFound from './pages/NotFound';

const Atlas = lazy(() => import('./pages/Atlas'));
const Collections = lazy(() => import('./pages/Collections'));

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-paper focus:px-4 focus:py-2">
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<p className="p-6">Loading page…</p>}><Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/characters/:id" element={<CharacterDetail />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/houses/:id" element={<HouseDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/map" element={<Atlas />} />
          {['swords', 'dragons'].map(type => (
            <Route key={type} path={`/${type}/:id?`} element={<Collections key={type} type={type} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes></Suspense>
      </main>
      <Footer />
    </div>
  );
}
