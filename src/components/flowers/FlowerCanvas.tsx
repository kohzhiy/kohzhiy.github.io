import React, { useEffect, useRef, useState } from 'react'
import { sakura } from '../../math/sakura'
import { lerp } from '../../math/geometry'
import './FlowerCanvas.css'

function FlowerCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [paused, setPaused] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const elapsedRef = useRef(0)

  const mouseRef = useRef({
    x: 0,
    y: 0,
  })

  const targetMouseRef = useRef({
    x: 0,
    y: 0,
  })

  const handlePointerMove = (
    event: React.PointerEvent<HTMLCanvasElement>
  ) => {
    if (paused || event.pointerType === 'touch') return

    const rect = event.currentTarget.getBoundingClientRect()

    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    targetMouseRef.current.x = (x / rect.width) * 2 - 1
    targetMouseRef.current.y = (y / rect.height) * 2 - 1
  }

  const handlePointerLeave = () => {
    targetMouseRef.current.x = 0
    targetMouseRef.current.y = 0
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // canvas configuration
    const size = 1000
    const scale = 300
    const numberOfPoints = 1000

    // flower configuration
    const layers = 16
    const scaleStep = 0.045
    const rotationStep = 0.055

    // animation configuration
    const breathingAmplitude = 0.025
    const breathingSpeed = 0.7

    const rotationAmplitude = 0.030
    const rotationSpeed = 0.6

    const phaseShift = 0.15

    // interaction configuration
    const mouseRotationStrength = 0.20
    const mouseSpacingStrength = 0.004
    const smoothingSpeed = 4

    canvas.width = size
    canvas.height = size

    // get colors from CSS
    const styles = getComputedStyle(canvas)

    const primaryColor = styles
      .getPropertyValue('--antique-rose')
      .trim()

    const secondaryColor = styles
      .getPropertyValue('--dusty-rose')
      .trim()

    // calculate the flower geometry once
    const flowerPath = new Path2D()

    for (let i = 0; i <= numberOfPoints; i++) {
      const theta = (i / numberOfPoints) * 2 * Math.PI

      const point = sakura(theta)

      const x = point.x * scale
      const y = point.y * scale

      if (i === 0) {
        flowerPath.moveTo(x, y)
      } else {
        flowerPath.lineTo(x, y)
      }
    }

    flowerPath.closePath()

    // render a single frame
    const draw = (time: number) => {
      ctx.clearRect(0, 0, size, size)

      ctx.save()

      // set up coordinate system
      ctx.translate(size / 2, size / 2)
      ctx.scale(1, -1)
      ctx.rotate(Math.PI / 2)

      // gentle overall rotation
      const sway = 0.045 * Math.sin(time * 0.35)

      const mouseRotation = 
        -mouseRef.current.x * mouseRotationStrength

      ctx.rotate(sway + mouseRotation)

      // breathing effect
      const breathing =
        1 + breathingAmplitude * Math.sin(time * breathingSpeed)

      ctx.scale(breathing, breathing)

      // draw individual layers
      for (let i = 0; i < layers; i++) {
        ctx.save()

        const dynamicScaleStep =
            scaleStep + mouseRef.current.y * mouseSpacingStrength

        const layerScale = 1 - i * dynamicScaleStep

        const oscillation =
          rotationAmplitude *
          Math.sin(time * rotationSpeed + i * phaseShift)

        const rotation =
          i * rotationStep + oscillation

        ctx.rotate(rotation)
        ctx.scale(layerScale, layerScale)

        ctx.strokeStyle =
          i % 2 === 0 ? primaryColor : secondaryColor

        ctx.globalAlpha = 1 - i * 0.035

        ctx.lineWidth = 2 / (layerScale * breathing)

        ctx.stroke(flowerPath)

        ctx.restore()
      }

      ctx.restore()
    }

    // display the initial frame
    draw(elapsedRef.current)

    if (paused) return

    // animation loop
    let animationId: number
    let previousTime: number | null = null

    const animate = (timestamp: number) => {
      if (previousTime !== null) {
        const deltaTime =
          Math.min(timestamp - previousTime, 100) / 1000

        elapsedRef.current += deltaTime

        const factor = 
            1 - Math.exp(-smoothingSpeed * deltaTime)

        mouseRef.current.x = lerp(
            mouseRef.current.x,
            targetMouseRef.current.x,
            factor
        )

        mouseRef.current.y = lerp(
            mouseRef.current.y,
            targetMouseRef.current.y,
            factor
        )
      }

      previousTime = timestamp

      draw(elapsedRef.current)

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    // clean up animation
    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [paused])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="flower-canvas"
        role="img"
        aria-label="Interactive mathematical cherry blossom"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
      />

      <button
        className="animation-toggle"
        onClick={() => setPaused(!paused)}
      >
        {paused ? 'play' : 'pause'}
      </button>
    </>
  )
}

export default FlowerCanvas