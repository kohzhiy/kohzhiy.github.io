import type { Point } from './geometry'

export function leafBody(
    t: number,
    side: 1 | -1,
    length: number,
    width: number,
    curvature: number
): Point {

    const x = length * t

    const y = side * width * Math.sin(Math.PI * t) + curvature * Math.pow(t, 2)

    return { x, y }
}

export function createLeafPath(
    length: number,
    width: number,
    curvature: number
): Path2D {
    const leaf = new Path2D()

    const numberOfPoints = 100

    // Draw the first edge
    for (let i = 0; i <= numberOfPoints; i++) {
        const t = i / numberOfPoints

        // Calculate the point
        const point = leafBody(t, 1, length, width, curvature)

        // Move or draw to the point
        if (i === 0) {
            leaf.moveTo(point.x, point.y)
        } else {
            leaf.lineTo(point.x, point.y)
        }
    }

    // Draw the opposite edge
    for (let i = numberOfPoints; i >= 0; i--) {
        const t = i / numberOfPoints

        // Calculate the point
        const point = leafBody(t, -1, length, width, curvature)

        // Draw to the point
        leaf.lineTo(point.x, point.y)
    }

    leaf.closePath()

    return leaf
}