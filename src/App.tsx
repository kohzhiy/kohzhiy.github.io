import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import './App.css'
import About from './sections/About'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About/>      
      </main>
    </>
  )
}

export default App