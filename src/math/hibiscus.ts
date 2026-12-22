import { createCurvePath, rotatePoint } from "./geometry";

export function hibiscusPetal(t: number) {
    const petalLength = 1.15
    const petalWidth = 0.65
    const ruffleAmplitude = 0.03
    const ruffleFrequency = 10
    const curvature = 0.12

    const u = (1 - Math.cos(t)) / 2

    // ruffles to imitate real 무궁화
    const w = ruffleAmplitude * Math.sin(ruffleFrequency * t) * Math.pow(u, 3)

    // imitate natural curves on the petal cuz hibiscuses are
    // not so symmetrical
    const c = curvature * Math.pow(u, 2)

    const x = petalLength * u + w
    const y = petalWidth * Math.sin(t) * (0.3 + 0.9 * u) * (1 + w) + c

    return { x, y}
}

export function createHibiscusPath(scale: number): Path2D {
    const flower = new Path2D

    const petalCount = 5
    
    for (let i = 0; i < petalCount; i++) {
        const angle = i * ((2 * Math.PI) / petalCount)

        const petal = createCurvePath(
            (t) => {
                const point = hibiscusPetal(t)

                return rotatePoint(point, angle)
            },
            scale
        )

        flower.addPath(petal)
    }
    return flower
}