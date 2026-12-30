import { useEffect, useRef } from 'react'
import type { FlowerConfig } from '../../types/flower'
import {
    sakuraConfig,
    hibiscusConfig,
    bluebellConfig,
    orchidConfig,
} from '../../data/flowerConfigs'
import './BouquetCanvas.css'
import { transformPoint, type Point } from '../../math/geometry'

function BouquetCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const size = 1000

        canvas.width = size
        canvas.height = size

        const styles = getComputedStyle(canvas)

        const drawFlower = (
            config: FlowerConfig,
            x: number,
            y: number,
            scale: number,
            rotation: number
        ) => {
            ctx.save()

            // position the flower
            ctx.translate(x, y)

            // orient the flower
            ctx.scale(1, -1)
            ctx.rotate(Math.PI / 2 + (config.baseRotation ?? 0) + rotation)

            // retrieve its colour
            const primaryColor = styles
                .getPropertyValue(config.primaryColor)
                .trim()

            // generate its mathematical path
            const flowerPath = config.createPath(scale)

            // fill the flower
            ctx.fillStyle = styles
                .getPropertyValue('--color-background')
                .trim()

            ctx.fill(flowerPath)

            // draw the outline
            ctx.strokeStyle = primaryColor
            ctx.lineWidth = 2

            ctx.stroke(flowerPath)


            ctx.restore()
        }

        const drawStem = (
            start: Point,
            control1: Point,
            control2: Point,
            end: Point
        ) => {
            ctx.save()

            ctx.beginPath()

            ctx.moveTo(start.x, start.y)

            ctx.bezierCurveTo(
                control1.x, control1.y,
                control2.x, control2.y,
                end.x, end.y
            )

            ctx.strokeStyle = styles
                .getPropertyValue('--faded-denim')
                .trim()

            ctx.lineWidth = 1.8
            ctx.lineCap = 'round'

            ctx.stroke()

            ctx.restore()
        }

        const bluebellPosition = { x: 220, y: 320 }
        const bluebellScale = 115
        const bluebellRotation = 0.05

        const bluebellAngle =
            Math.PI / 2 +
            (bluebellConfig.baseRotation ?? 0) +
            bluebellRotation

        const bluebellStemEnd = transformPoint(
            {
                x: 1.15 * bluebellScale,
                y: -0.65 * bluebellScale
            },
            bluebellPosition,
            bluebellAngle
        )

        const bluebellPreviousControl = transformPoint(
            {
                x: 1.25 * bluebellScale,
                y: -0.35 * bluebellScale
            },
            bluebellPosition,
            bluebellAngle
        )

        const bluebellNextControl = {
            x: 2 * bluebellStemEnd.x - bluebellPreviousControl.x,
            y: 2 * bluebellStemEnd.y - bluebellPreviousControl.y
        }

        // Bluebell
        drawStem(
            bluebellStemEnd,
            bluebellNextControl,
            { x: 390, y: 650 },
            { x: 550, y: 925 }
        )

        // orchid
        drawStem(
            { x: 430, y: 450 },
            { x: 410, y: 600 },
            { x: 550, y: 750 },
            { x: 510, y: 920 }
        )

        // sakura
        drawStem(
            { x: 650, y: 220 },
            { x: 670, y: 450 },
            { x: 490, y: 700 },
            { x: 470, y: 940 }
        )

        // hibiscus
        drawStem(
            { x: 740, y: 490 },
            { x: 700, y: 640 },
            { x: 500, y: 780 },
            { x: 435, y: 910 }
        )

        drawFlower(sakuraConfig, 650, 220, 125, -0.15)

        drawFlower(
            bluebellConfig,
            bluebellPosition.x,
            bluebellPosition.y,
            bluebellScale,
            bluebellRotation
        )

        drawFlower(hibiscusConfig, 745, 510, 125, -0.25)
        drawFlower(orchidConfig, 420, 490, 135, 0.1)


    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="bouquet-canvas"
            aria-hidden="true"
        />
    )
}

export default BouquetCanvas