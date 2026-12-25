import { useState } from 'react'
import { photos } from '../../data/photo'
import './PhotoStack.css'

function PhotoStack() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const [direction, setDirection] = useState<
        'next' | 'prev' | null
    >(null)

    const isAnimating = direction !== null
    const isNavigationDisabled = isAnimating || photos.length < 2

    if (photos.length === 0) return null

    const visiblePhotos = Array.from(
    { length: Math.min(3, photos.length) },
    (_, offset) => {
        const photoIndex = (currentIndex + offset) % photos.length

        return photos[photoIndex]
    }
)

    const nextPhoto = () => {
        if (isAnimating || photos.length < 2) return
        setDirection('next')
    }

    const prevPhoto = () => {
        if (isAnimating || photos.length < 2) return

        setCurrentIndex((prevIndex) =>
            (prevIndex - 1 + photos.length) % photos.length
        )

        setDirection('prev')
    }

    const handleAnimationEnd = (
        event: React.AnimationEvent<HTMLElement>
    ) => {
        if (event.target !== event.currentTarget) return

        if (event.animationName === 'slideOut') {
            setCurrentIndex((prevIndex) =>
                (prevIndex + 1) % photos.length
            )
        }

        if (
            event.animationName === 'slideOut' ||
            event.animationName === 'slideIn'
        ) {
            setDirection(null)
        }
    }

    return (
        <div className="photo-stack">
            <div className="photo-deck">
                {visiblePhotos.map((photo, index) => {
                    const isFront = index === 0

                    const animationClass =
                        isFront && direction === 'next'
                            ? 'slide-out'
                            : isFront && direction === 'prev'
                                ? 'slide-in'
                                : ''

                    return (
                        <div
                            key={photo.id}
                            className={`polaroid ${animationClass}`}
                            onAnimationEnd={handleAnimationEnd}
                            aria-hidden={!isFront}
                            style={{
                                zIndex: visiblePhotos.length - index,
                                rotate: `${photo.rotation}deg`,
                                scale: 1 - index * 0.04,
                            }}
                        >
                            <div className="photo-frame">
                                <img
                                    src={photo.src}
                                    alt={photo.alt}
                                />
                            </div>

                            <p className="photo-caption">
                                {photo.caption}
                            </p>
                        </div>
                    )
                })}
            </div>
            
            <div className='photo-controls'>
                <button className='photo-nav-button'
                    onClick={prevPhoto}
                    aria-label='previous'
                    disabled={isNavigationDisabled}>
                        ←
                </button>

                <span className='photo-counter'>
                    {String(currentIndex + 1).padStart(2, '0')} 
                    {' / '}  
                    {String(photos.length).padStart(2, '0')}  
                </span>

                <button className='photo-nav-button' 
                    onClick={nextPhoto}
                    aria-label='next'
                    disabled={isNavigationDisabled}>
                        →
                </button>
            </div> 
        </div>
    )
}

export default PhotoStack