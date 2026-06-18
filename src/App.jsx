import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Brands from './components/Brands.jsx'
import Categories from './components/Categories.jsx'
import Solutions from './components/Solutions.jsx'
import Support from './components/Support.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Brands />
        <Categories />
        <Solutions />
        <Support />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
