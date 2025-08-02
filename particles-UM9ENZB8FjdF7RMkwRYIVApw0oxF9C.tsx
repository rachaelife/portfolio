"use client"

import type React from "react"
import { useRef, useEffect } from "react"

interface Particle {
  x: number
  y: number
  size: number
  color: string
  speedX: number
  speedY: number
}

interface ParticlesProps {
  particleCount?: number
  particleSpread?: number
  speed?: number
  particleColors?: string[]
  moveParticlesOnHover?: boolean
  particleHoverFactor?: number
  alphaParticles?: boolean
  particleBaseSize?: number
  sizeRandomness?: number
  cameraDistance?: number
  disableRotation?: boolean
  className?: string
}

const Particles: React.FC<ParticlesProps> = ({
  particleCount = 150,
  particleSpread = 10,
  speed = 0.1,
  particleColors = ["#ffffff"],
  moveParticlesOnHover = true,
  particleHoverFactor = 3,
  alphaParticles = true,
  particleBaseSize = 5,
  sizeRandomness = 0.5,
  cameraDistance = 20,
  disableRotation = false,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let mouseX = 0
    let mouseY = 0

    const initializeParticles = () => {
      if (!canvas) return
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight

      particlesRef.current = Array.from({ length: particleCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: particleBaseSize * (1 + Math.random() * sizeRandomness),
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
        speedX: (Math.random() - 0.5) * speed,
        speedY: (Math.random() - 0.5) * speed,
      }))
    }

    const drawParticles = () => {
      if (!canvas) return
      if (!ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle) => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        if (alphaParticles) {
          ctx.globalAlpha = 0.6
        }
        ctx.fill()
        ctx.globalAlpha = 1
      })
    }

    const updateParticles = () => {
      if (!canvas) return

      particlesRef.current.forEach((particle) => {
        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x < 0 || particle.x > canvas.width) {
          particle.speedX *= -1
        }
        if (particle.y < 0 || particle.y > canvas.height) {
          particle.speedY *= -1
        }

        if (moveParticlesOnHover) {
          const dx = mouseX - particle.x
          const dy = mouseY - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < particleSpread) {
            particle.x += (dx / distance) * particleHoverFactor
            particle.y += (dy / distance) * particleHoverFactor
          }
        }
      })
    }

    const animate = () => {
      updateParticles()
      drawParticles()
      animationFrameId = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return
      mouseX = e.clientX - canvas.offsetLeft
      mouseY = e.clientY - canvas.offsetTop
    }

    initializeParticles()
    animate()

    if (moveParticlesOnHover) {
      canvas.addEventListener("mousemove", handleMouseMove)
    }

    window.addEventListener("resize", initializeParticles)

    return () => {
      if (moveParticlesOnHover) {
        canvas.removeEventListener("mousemove", handleMouseMove)
      }
      window.removeEventListener("resize", initializeParticles)
      cancelAnimationFrame(animationFrameId)
    }
  }, [
    particleCount,
    particleSpread,
    speed,
    particleColors,
    moveParticlesOnHover,
    particleHoverFactor,
    alphaParticles,
    particleBaseSize,
    sizeRandomness,
  ])

  return <canvas ref={canvasRef} className={className} />
}

export default Particles
