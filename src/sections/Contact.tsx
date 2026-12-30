import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import './Contact.css'
import BouquetCanvas from '../components/flowers/BouquetCanvas'

function Contact() {
    const [copied, setCopied] = useState(false)

    const email = 'kohzhiy@gmail.com'

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email)

            setCopied(true)

            setTimeout(() => {
                setCopied(false)
            }, 2000)

        } catch (error) {
            console.error('Failed to copy email:', error)
        }
    }
    return (
        <section className="contact" id="contact">

            <div className="contact-content">
                <h2 className="contact-heading">
                    Let's get in touch<span>.</span>
                </h2>

                <p className="contact-description">
                    Please feel free to get in touch with me, whether
                    you have a question, an opportunity, or simply want to
                    say hello. I'd love to hear from you! 
                </p>

                <div className="contact-email-group">
                    <a
                        className="contact-email"
                        href={`mailto:${email}`}
                    >
                        {email}
                    </a>

                    <button
                        type="button"
                        className={`copy-button ${copied ? 'is-copied' : ''}`}
                        onClick={handleCopy}
                        disabled={copied}
                        aria-label={copied ? 'Email copied' : 'Copy email address'}
                        title={copied ? 'Copied!' : 'Copy email address'}
                    >
                        {copied
                            ? <Check size={20} strokeWidth={1.5} />
                            : <Copy size={20} strokeWidth={1.5} />
                        }
                    </button>
                </div>

                <div className="contact-links">
                    <a
                        className="contact-link"
                        href='https://www.linkedin.com/in/eleanorkohzhiy/'
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn ↗
                    </a>
                    <a
                        className="contact-link"
                        href='https://github.com/kohzhiy'
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub ↗
                    </a>
                </div>
            </div>

            <div className="contact-visual">
                <BouquetCanvas />
            </div>    
        </section>
    )
}

export default Contact