"use client"

import { useEffect, useRef } from "react"

/**
 * Halo de luz sutil que segue o cursor do mouse, usando as cores primary/accent
 * do tema. Ignorado em telas de toque (não faz sentido sem cursor) e respeita
 * prefers-reduced-motion.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches

    if (prefersReducedMotion || isTouchDevice) return

    let frame = 0
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let currentX = targetX
    let currentY = targetY

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08

      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${currentX}px, ${currentY}px)`
      }

      frame = requestAnimationFrame(animate)
    }

    window.addEventListener("mousemove", handleMouseMove)
    frame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.15] blur-[100px] will-change-transform hidden md:block"
      style={{
        background: "radial-gradient(circle, var(--color-primary) 0%, var(--color-accent) 50%, transparent 70%)",
      }}
    />
  )
}
