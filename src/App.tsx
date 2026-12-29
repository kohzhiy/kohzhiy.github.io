import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import './App.css'
import About from './sections/About'
import Work from './sections/Work'
import Contact from './sections/Contact'
import Footer from './components/footer/Footer'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About/>      
        <Work />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App