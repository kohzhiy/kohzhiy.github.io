import './Footer.css'

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">

            <span className="footer-copyright">
                © {currentYear} Eleanor Koh
            </span>

            <span className="footer-message">
                Designed and coded by yours truly in Visual Studio Code. 
                Built with React, TypeScript, and CSS, with AI as my learning companion.
            </span>

            <a className="footer-top" href="#home">
                Back to top ↑
            </a>

        </footer>
    )
}

export default Footer