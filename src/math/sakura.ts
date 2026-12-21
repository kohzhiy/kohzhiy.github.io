import  {polarToCartesian, type Point} from './geometry'

export function sakura(theta: number): Point {
    const r = 
    1 + 
    0.32 * Math.cos(5 * theta) -
    0.15 * Math.cos(10 * theta)

    return polarToCartesian(r, theta)
}