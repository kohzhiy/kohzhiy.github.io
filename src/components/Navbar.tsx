import './Navbar.css'

function Navbar() {
    return (
        <header className="navbar"> 
            <nav className="navbar-container">
                <a href="#home" className="navbar-logo">
                    eleanor<span>.</span>
                </a>
                <ul className="navbar-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#work">Work</a></li>
                    <li><a href="#playground">Playground</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar