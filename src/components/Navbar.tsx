import './Navbar.css'

function Navbar() {
    return (
        <header className="navbar"> 
            <nav className="navbar-container">
                <a href="#home" className="navbar-logo">
                    eleanor<span>.</span>
                </a>
                <ul className="navbar-links">
                    <li><a href="#about">about</a></li>
                    <li><a href="#work">work</a></li>
                    <li><a href="#playground">playground</a></li>
                    <li><a href="#contact">contact</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar