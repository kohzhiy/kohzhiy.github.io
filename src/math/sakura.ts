import  {polarToCartesian, createCurvePath, type Point} from './geometry'

export function sakura(theta: number): Point {
    const r = 
    1 + 
    0.32 * Math.cos(5 * theta) -
    0.15 * Math.cos(10 * theta)

    return polarToCartesian(r, theta)
}

export function createSakuraPath(scale: number): Path2D {
    return createCurvePath(sakura, scale)
}