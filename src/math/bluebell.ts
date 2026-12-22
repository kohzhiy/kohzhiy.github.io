import type { Point } from "./geometry";

export function bluebellBody(
    t: number,
    side: 1 | -1
): Point {
    const neckWidth = 0.1
    const bodyWidth = 0.32
    const flare = 0.55
    const height = 1.4

    // height
    const h = 0.65 - height * t 

    // width
    const w = neckWidth + bodyWidth * Math.sin(Math.PI * t) + flare * Math.pow(t, 4)

    return {
        x: h,
        y: side * w,
    }
}

export function bluebellOpening(t: number): Point {
    const amplitude = 0.15
    const scallops = 3

    const bottom = bluebellBody(1, 1)

    const h = bottom.x
    const w = bottom.y

    const x = h - amplitude * Math.pow(Math.sin(scallops * Math.PI * t), 2)
    const y = w * (1 - 2 * t)

    return {x, y}

}

export function createBluebellPath(scale: number): Path2D {
    const flower = new Path2D()

    const numberOfPoints = 500

    for (let i = 0; i <= numberOfPoints; i++) {
        const t = i / numberOfPoints

        const point = bluebellBody(t, 1)

        if (i === 0) {
            flower.moveTo(point.x * scale, point.y * scale)
        } else {
            flower.lineTo(point.x * scale, point.y * scale)
        }
    }

    // loop to draw the opening of flower
    for (let i = 0; i <= numberOfPoints; i ++) {
        const t = i / numberOfPoints

        const point = bluebellOpening(t)

        flower.lineTo(point.x * scale, point.y * scale)
    }

    for (let i = numberOfPoints; i >= 0; i--) {
        const t = i / numberOfPoints
        const point = bluebellBody(t, -1)

        flower.lineTo(point.x * scale, point.y * scale) 
    }

    const neck = bluebellBody(0, 1)

    const neckCurve = 0.15
    flower.quadraticCurveTo(
    (neck.x + neckCurve) * scale,
    0,
    neck.x * scale,
    neck.y * scale
    )
    flower.closePath()

    const stemStart = neck.x + neckCurve / 2

    flower.moveTo(stemStart * scale, 0)

    flower.bezierCurveTo(
        1.05 * scale,
        0,
        1.25 * scale,
        -0.35 * scale,
        1.15 * scale,
        -0.65 * scale
    )

    return flower
}