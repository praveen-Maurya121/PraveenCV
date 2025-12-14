'use client'

import { useEffect, useRef } from 'react'

export function SquareGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Matrix characters (numbers and symbols)
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const charArray = chars.split('')

    // Columns configuration
    const fontSize = 14
    const columns = Math.floor(canvas.width / fontSize)
    const drops: number[] = []

    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100
    }

    // Animation function
    const draw = () => {
      // Get theme color first
      const isDark = document.documentElement.classList.contains('dark')
      
      // Semi-transparent background for trail effect - different for each theme
      if (isDark) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)'
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)'
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Colors for characters
      const primaryColor = isDark ? 'rgba(144, 171, 139, 0.4)' : 'rgba(17, 24, 38, 0.7)'
      const highlightColor = isDark ? 'rgba(144, 171, 139, 0.8)' : 'rgba(17, 24, 38, 0.9)'

      ctx.font = `${fontSize}px monospace`

      // Draw characters
      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize

        // Gradient effect - brighter at top
        const opacity = Math.max(0.2, 1 - (y / canvas.height) * 0.8)
        ctx.fillStyle = y % (fontSize * 2) < fontSize ? highlightColor : primaryColor
        ctx.globalAlpha = opacity
        ctx.fillText(text, x, y)

        // Reset drop if it reaches bottom
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }

        drops[i]++
      }

      ctx.globalAlpha = 1
      requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.6 }}
      />
  )
}
