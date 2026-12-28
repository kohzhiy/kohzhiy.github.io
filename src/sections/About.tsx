import './About.css'
import PhotoStack from '../components/photos/PhotoStack'

function About() {
    return (
        <section className= "about" id="about">
            <div className="about-visual">
                <PhotoStack />
            </div>

            <div className="about-content">
                <section className='about-subsection'>
                    <h2 className="about-heading">
                        01 | Who I am
                    </h2>

                    <p className='about-description'>
                        I grew up in Kuala Lumpur, Malaysia, surrounded by skyscrapers and a vibrant 
                        mix of cultures. Being immersed in such diversity inspired me to find meaningful 
                        ways to connect with others through different languages, cultures, and perspectives.
                    </p>
                </section>
                
                <section className='about-subsection'>
                    <h2 className="about-heading">
                        02 | What I do
                    </h2>

                    <p className='about-description'>
                        I'm currently a senior at Hope College, majoring in Computer Science with minors
                        in Data Science, Mathematics, and Japanese. This past summer, I developed an app 
                        to track and identify trends in data related to Parkinson's disease through an 
                        internship with Hope College. Through this project, I discovered that I wanted to
                        steer my future towards connecting technology and healthcare. I'm passionate about
                        utilizing my tech background to help improve people's lives! 
                    </p>
                </section>

                <section className='about-subsection'>
                    <h2 className="about-heading">
                        03 | Beyond programming
                    </h2>

                    <p className='about-description'>
                        When I'm not sitting at my desk in front of my computer, I'm probably trying
                        to learn a new language, battling monsters in the fields of Hyrule, or 
                        researching my next travel destination.
                    </p>                    
                </section>                        
            </div>
        </section>
    )
}

export default About