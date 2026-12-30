import { Sprout } from 'lucide-react'
import './Garden.css'

function Garden() {
    return (
        <section className="garden" id="garden">

            <div className="garden-content">

                <Sprout
                    className="garden-sprout"
                    size={40}
                    strokeWidth={1.2}
                    aria-hidden="true"
                />

                <h2 className="garden-heading">
                    Garden<span>.</span>
                </h2>

                <p className="garden-description">
                    A little collection of experiments in
                    mathematics, code, and creativity.
                </p>

                <p className="garden-in-progress">
                    This garden is still growing.
                    <br />
                    Come back soon to see what's in bloom!
                </p>
            </div>
        </section>
    )
}

export default Garden