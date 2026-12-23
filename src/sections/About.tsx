import './About.css'

function About() {
    return (
        <section className= "about" id="about">
            <div className="about-visual">
                
            </div>

            <div className="about-content">
                <h2 className="about-me">
                    01 | Who I am
                </h2>

                <p className='about-me-description'>
                    I grew up in the capital of Malaysia, Kuala Lumpur, surrounded by
                    skyscrapers and an explosion of cultures. Being immersed in such diversity
                    inspired me to find meaningful ways to connenct with others through different
                    languages, cultures, and perspectives.
                </p>

                <h2 className="about-work">
                    02 | What I do
                </h2>

                <p className='about-work-description'>
                    I'm currently a senior at Hope College, majoring in Computer Science with minors
                    in Data Science, Mathematics, and Japanese. This past summer, I developed an app 
                    to track and identify trends in data related to Parkinson's disease through an 
                    internship with Hope College. Through this project, I discovered that I wanted to
                    steer my future towards connecting technology and healthcare. I'm passionate about
                    utilizing my tech background to help improve peoples' lives! 
                </p>

                <h2 className="about-extra">
                    03 | Beyond programming
                </h2>

                <p className='about-extra-description'>
                    When I'm not sitting at my desk in front of my computer, I'm probably trying
                    to learn a new language, battling monsters in the fields of Hyrule, or 
                    reading comics.
                </p>
            </div>
        </section>
    )
}

export default About