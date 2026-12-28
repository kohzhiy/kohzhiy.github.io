import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import './App.css'
import About from './sections/About'
import Work from './sections/Work'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About/>      
        <Work />
      </main>
    </>
  )
}

export default App