import { useEffect, useRef } from 'react'
import type { FlowerConfig } from '../../types/flower'
import {
    sakuraConfig,
    hibiscusConfig,
    bluebellConfig,
    orchidConfig,
} from '../../data/flowerConfigs'
import './BouquetCanvas.css'
import {
    transformPoint,
    getBezierPoint,
    type Point,
    type BezierCurve
} from '../../math/geometry'
import { createLeafPath } from '../../math/leaf'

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
            rotation: number,
            layers: number = 1
        ) => {
            ctx.save()

            // position the flower
            ctx.translate(x, y)

            // orient the flower
            ctx.scale(1, -1)
            ctx.rotate(Math.PI / 2 + (config.baseRotation ?? 0) + rotation)

            // retrieve its color
            const primaryColor = styles
                .getPropertyValue(config.primaryColor)
                .trim()

            const secondaryColor = styles
                .getPropertyValue(config.secondaryColor)
                .trim()

            const backgroundColor = styles
                .getPropertyValue('--color-background')
                .trim()

            // generate mathematical path
            const flowerPath = config.createPath(scale)

            ctx.fillStyle = backgroundColor
            ctx.fill(flowerPath)

            // draw layers
            for (let i = 0; i < layers; i++) {
                ctx.save()

                const layerScale = 1 - i * config.scaleStep
                const layerRotation = i * config.rotationStep

                ctx.rotate(layerRotation)
                ctx.scale(layerScale, layerScale)

                ctx.strokeStyle =
                    i % 2 === 0 ? primaryColor : secondaryColor

                ctx.globalAlpha = 1 - i * 0.1
                ctx.lineWidth = 1.8 / layerScale
                ctx.lineJoin = 'round'

                ctx.stroke(flowerPath)

                ctx.restore()
            }

            ctx.restore()
        }

        const drawStem = (curve: BezierCurve) => {
            const { start, control1, control2, end } = curve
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

        const drawLeaf = (
            position: Point,
            length: number,
            width: number,
            curvature: number,
            rotation: number
        ) => {
            ctx.save()

            ctx.translate(position.x, position.y)

            ctx.rotate(rotation)

            const leafPath = createLeafPath(length, width, curvature)

            ctx.strokeStyle = styles
                .getPropertyValue('--faded-denim')
                .trim()
            
            ctx.lineWidth = 1.8
            ctx.lineCap = 'round'

            ctx.fillStyle = styles
                .getPropertyValue('--color-background')
                .trim()

            ctx.fill(leafPath)

            ctx.stroke(leafPath)

            // draw the central vein
            ctx.beginPath()
            ctx.moveTo(0, 0)

            ctx.quadraticCurveTo(
                length / 2, 0,
                length, curvature
            )

            ctx.lineWidth = 1
            ctx.globalAlpha = 0.6
            ctx.stroke()

            ctx.restore()
        }

        const drawRibbon = (
            position: Point,
            scale: number,
            rotation: number
        ) => {
            ctx.save()

            ctx.translate(position.x, position.y)
            ctx.rotate(rotation)
            ctx.scale(scale, scale)

            ctx.strokeStyle = styles
                .getPropertyValue('--antique-rose')
                .trim()

            ctx.fillStyle = styles
                .getPropertyValue('--color-background')
                .trim()

            ctx.lineWidth = 2 / scale
            ctx.lineCap = 'round'
            ctx.lineJoin = 'round'

            // left loop
            ctx.beginPath()
            ctx.moveTo(0, 0)
            ctx.bezierCurveTo(
                -45, -50,
                -125, -55,
                -110, -12
            )
            ctx.bezierCurveTo(
                -100, 20,
                -40, 15,
                0, 0
            )
            ctx.closePath()
            ctx.fill()
            ctx.stroke()

            // right loop
            ctx.beginPath()
            ctx.moveTo(0, 0)
            ctx.bezierCurveTo(
                45, -55,
                115, -65,
                105, -20
            )
            ctx.bezierCurveTo(
                98, 15,
                45, 18,
                0, 0
            )
            ctx.closePath()
            ctx.fill()
            ctx.stroke()

            // left trailing ribbon
            ctx.beginPath()
            ctx.moveTo(-5, 5)
            ctx.bezierCurveTo(
                -45, 35,
                -30, 90,
                -85, 125
            )
            ctx.stroke()

            // right trailing ribbon
            ctx.beginPath()
            ctx.moveTo(5, 5)
            ctx.bezierCurveTo(
                50, 40,
                10, 105,
                65, 145
            )
            ctx.stroke()

            // center knot
            ctx.beginPath()
            ctx.ellipse(0, 0, 13, 10, 0, 0, Math.PI * 2)
            ctx.fill()
            ctx.stroke()

            ctx.restore()
        }
        const sakuraPosition = { x: 600, y: 245 }
        const orchidPosition = { x: 430, y: 465 }
        const hibiscusPosition = { x: 680, y: 485 }

        const bluebellPosition = { x: 320, y: 275 }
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

        const bluebellStem: BezierCurve = {
            start: bluebellStemEnd,
            control1: bluebellNextControl,
            control2: { x: 390, y: 650 },
            end: { x: 550, y: 925 }
        }

        const orchidStem: BezierCurve = {
            start: orchidPosition,
            control1: { x: 390, y: 660 },
            control2: { x: 560, y: 760 },
            end: { x: 510, y: 920 }
        }

        const sakuraStem: BezierCurve = {
            start: sakuraPosition,
            control1: { x: 670, y: 450 },
            control2: { x: 490, y: 700 },
            end: { x: 470, y: 940 }
        }

        const hibiscusStem: BezierCurve = {
            start: hibiscusPosition,
            control1: { x: 700, y: 640 },
            control2: { x: 500, y: 780 },
            end: { x: 435, y: 910 }
        }

        drawStem(bluebellStem)
        drawStem(sakuraStem)
        drawStem(orchidStem)
        drawStem(hibiscusStem)

        // left leaf
        drawLeaf(
            getBezierPoint(bluebellStem, 0.70),
            195,
            32,
            25,
            -2.9
        )

        // right leaf
        drawLeaf(
            getBezierPoint(hibiscusStem, 0.55),
            160,
            26,
            -30,
            -0.4
        )

        // upper leaf
        drawLeaf(
            getBezierPoint(sakuraStem, 0.28),
            130,
            19,
            -20,
            -0.6
        )

        drawFlower(sakuraConfig, sakuraPosition.x, sakuraPosition.y, 125, -0.15, 16)

        drawFlower(
            bluebellConfig,
            bluebellPosition.x,
            bluebellPosition.y,
            bluebellScale,
            bluebellRotation,
            3
        )
        
        drawFlower(hibiscusConfig, hibiscusPosition.x, hibiscusPosition.y, 125, -0.25, 3)
        drawFlower(orchidConfig, orchidPosition.x, orchidPosition.y, 135, 0.1, 3)

        drawRibbon(
            { x: 490, y: 810 },
            0.85,
            -0.12
        )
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