import React, { useState } from 'react'
import { languages, type Language } from '../data/languages'
import { flowerConfigs, sakuraConfig } from '../data/flowerConfigs'
import FlowerCanvas from '../components/flowers/FlowerCanvas'
import './Hero.css'

function Hero() {
  const [language, setLanguage] = useState<Language>('en')

  const [displayedLanguage, setDisplayedLanguage] =
    useState<Language>('en')

  const isChanging = language !== displayedLanguage

  const currentLanguage = languages[displayedLanguage]

  const selectedFlower = flowerConfigs[currentLanguage.flower] ?? sakuraConfig

  const handleAnimationEnd = (
    event: React. AnimationEvent<HTMLDivElement>
  ) => {
    if (event.target !== event.currentTarget) return
    if (event.animationName === 'flowerFadeOut') {
      setDisplayedLanguage(language)
    }
  }

  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <h1 
          className={`hero-title 
          ${isChanging ? 'is-changing' : 'is-visible'}`}
          lang={displayedLanguage}
        >
          {currentLanguage.greeting}

          <span className="hero-name-group">
            <span className="name-accent">
                {currentLanguage.name}
            </span>
                {currentLanguage.ending}
        </span>
        </h1>

        <p className="hero-description">
          I'm a senior studying Computer Science 
          with minors in Data Science, Mathematics, and Japanese, who loves
          transforming data into useful information. 
        </p>

        <div className="language-selector">
          {(Object.keys(languages) as Language[]).map((lang) => (
            <button
              key={lang}
              lang={lang}
              className={`language-button ${
                language === lang ? 'active' : ''
              }`}
              aria-pressed={language === lang}
              onClick={() => setLanguage(lang)}
            >
              {languages[lang].label}
            </button>
          ))}
        </div>

      </div>

      <div 
        className={`hero-visual 
        ${isChanging ? 'is-changing' : 'is-visible'}`} 
        onAnimationEnd={handleAnimationEnd}
        >
        <FlowerCanvas config={selectedFlower} />

        <p className="flower-equation">
            {currentLanguage.flowerName} - {currentLanguage.flower} 
        </p>
      </div>

    </section>
  )
}

export default Hero