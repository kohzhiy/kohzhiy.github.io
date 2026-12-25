import portrait from '../assets/photos/portrait.jpg'
import orchestra from '../assets/photos/hope_college_orchestra.jpg'
import noodles from '../assets/photos/salmon_noodles.jpg'
import travelKor from '../assets/photos/travel_kr.jpg'
import travelJap from '../assets/photos/travel_and_food_jp.jpg'
import klcc from '../assets/photos/klcc.jpg'

export interface Photo {
    id: number,
    src: string,
    alt: string,
    caption: string,
    rotation: number
} 

export const photos: Photo[] = [
    {
        id: 1,
        src: portrait,
        alt: 'A photo of Eleanor',
        caption: 'Hi, that\'s me!',
        rotation: -5
    },
    {
        id: 2,
        src: klcc,
        alt: 'A photo of the Kuala Lumpur Petronas Twin Towers at night',
        caption: 'This is Malaysia\'s Petronas Twin Towers!',
        rotation: 6
    },
    {
        id: 3,
        src: orchestra,
        alt: 'A photo of Eleanor perfoming the cello with the Hope College Orchestra',
        caption: 'I\'m also involved in the orchestra!',
        rotation: 6
    },
    {
        id: 4,
        src: travelKor,
        alt: 'A picture of a lake with a bridge and part of the Gyeongbokgung Palace in the distance',
        caption: 'I also really love traveling...',
        rotation: -5
    },
    {
        id: 5,
        src: noodles,
        alt: 'A photo of raw salmon noodles, topped with tempura',
        caption: '...and eating yummy food!',
        rotation: -5
    },
    {
        id: 6,
        src: travelJap,
        alt: 'A picture of 海鮮丼 (kaisendon / seafood bowl) taken in 北海道 (Hokkaido)',
        caption: 'I especially love seafood!',
        rotation: -5
    },
]