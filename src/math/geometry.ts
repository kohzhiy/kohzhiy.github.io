export interface Point {
    x: number
    y: number
}

export function polarToCartesian (
    r: number,
    theta: number
): Point {
    return {
        x: r * Math.cos(theta),
        y: r * Math.sin(theta),
    }
}

export function lerp(
    current: number,
    target: number,
    factor: number  
): number {
    return current + (target - current) * factor
}

export function createCurvePath (
    equation: (theta: number) => Point,
    scale: number,
    numberOfPoints = 1000
): Path2D {
    const path = new Path2D()

    for (let i = 0; i <= numberOfPoints; i++) {
      const theta = (i / numberOfPoints) * 2 * Math.PI
    
      const point = equation(theta)
    
      const x = point.x * scale
        const y = point.y * scale
    
        if (i === 0) {
        path.moveTo(x, y)
        } else {
            path.lineTo(x, y)
        }
    }
    path.closePath()
    
    return path
}