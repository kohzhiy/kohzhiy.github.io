import { createCurvePath, rotatePoint, type Point } from "./geometry"

export interface OrchidPetal {
    // petal length
    length: number
    width: number
    angle: number
    curvature: number
}

const petals: OrchidPetal[] = [
    // upper petal
    {
        length: 1.1,
        width: 0.32,
        angle: 0,
        curvature: 0
    },
    // left
    {
        length: 1.15,
        width: 0.65,
        angle: 70 * Math.PI / 180,
        curvature: -0.12
    },

    // right
    {
        length: 1.15,
        width: 0.65,
        angle: -70 * Math.PI / 180,
        curvature: 0.12
    },

    // lower left
    {
        length: 0.95,
        width: 0.30,
        angle: 145 * Math.PI / 180,
        curvature: 0.08
    },

    // lower right
    {
        length: 0.95,
        width: 0.30,
        angle: -145 * Math.PI / 180,
        curvature: -0.08
    }
]

export function orchidPetal (
    t: number,
    petal: OrchidPetal
): Point {
    const u = (1 - Math.cos(t))/ 2

    const x = petal.length * u
    const y = petal.width * Math.sin(t) * (0.4 + 0.8 * u) + petal.curvature * Math.pow(u, 2)
    return { x, y }
}

export function orchidLip(t: number): Point {
    const u = (1 - Math.cos(t)) /2

    const x = -0.55 * u
    const y = 0.25 * Math.sin(t) * (0.15 + 1.5 * Math.pow(u, 2))
    return {x, y}
}

export function createOrchidPath(scale: number): Path2D {
    const flower = new Path2D()

    for (const petal of petals) {
        const path = createCurvePath(
            (t) => {
                const point = orchidPetal(t, petal)
                return rotatePoint(point, petal.angle)
            },
            scale
        )
        flower.addPath(path)
    }

    const lip = createCurvePath(orchidLip, scale)

    flower.addPath(lip)

    return flower
}