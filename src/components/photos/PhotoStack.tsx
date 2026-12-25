import { useState } from 'react'
import { photos } from '../../data/photo'
import './PhotoStack.css'

function PhotoStack() {
    const [currentIndex, setCurrentIndex] = useState(0)

    if (photos.length === 0) return null

    const currentPhoto = photos[currentIndex]

    const nextPhoto = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % photos.length)
    }

    const prevPhoto = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + photos.length) % photos.length)
    }

    return (
        <div className="photo-stack">
            <div className='polaroid'>
                <div className='photo-frame'>
                    <img src={currentPhoto.src} alt={currentPhoto.alt} />
                </div>                
                <p className='photo-caption'>
                    {currentPhoto.caption}
                </p>
            </div>
            
            <div className='photo-controls'>
                <button className='photo-nav-button'
                    onClick={prevPhoto}
                    aria-label='previous'>
                        ←
                </button>

                <span className='photo-counter'>
                    {String(currentIndex + 1).padStart(2, '0')} 
                    {' / '}  
                    {String(photos.length).padStart(2, '0')}  
                </span>

                <button className='photo-nav-button' 
                    onClick={nextPhoto}
                    aria-label='next'>
                        →
                </button>
            </div> 
        </div>
    )
}

export default PhotoStack