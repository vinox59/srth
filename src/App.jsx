import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import PageHero from './components/PageHero.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Gallery from './pages/Gallery.jsx';
import Rooms from './pages/Rooms.jsx';
import Contact from './pages/Contact.jsx';
import { usePageTitle } from './hooks.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  usePageTitle('Page not found');
  return (
    <>
      <PageHero title="Page Not Found" eyebrow="Error 404" sub="The page you are looking for does not exist." />
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/" className="btn btn--gold">
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
