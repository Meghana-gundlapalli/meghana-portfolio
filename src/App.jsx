import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Footer from './sections/Footer'
// Below-the-fold sections with images load as separate chunks.
const Projects = lazy(() => import('./sections/Projects'))
const Achievements = lazy(() => import('./sections/Achievements'))
const Certifications = lazy(() => import('./sections/Certifications'))
const Contact = lazy(() => import('./sections/Contact'))
export default function App() {
  return <><Navbar /><main><Hero /><About /><Skills />
    <Suspense fallback={<div style={{ minHeight: '60vh' }} />}><Projects /><Achievements /><Certifications /><Contact /></Suspense>
  </main><Footer /></>
}
