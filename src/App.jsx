import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';

// Inner pages are code-split so the home page loads as fast as possible.
const About = lazy(() => import('./pages/About'));
const Cakes = lazy(() => import('./pages/Cakes'));
const CakeDetails = lazy(() => import('./pages/CakeDetails'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Occasions = lazy(() => import('./pages/Occasions'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * `reducedMotion="user"` turns off movement animations for visitors who
 * enable "reduce motion" in their OS settings.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="cakes" element={<Cakes />} />
          <Route path="cakes/:slug" element={<CakeDetails />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="occasions" element={<Occasions />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
