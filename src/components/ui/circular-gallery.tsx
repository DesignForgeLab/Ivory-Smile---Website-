"use client"

import * as React from "react"
import { motion, useMotionValue, useSpring, useAnimationFrame } from "framer-motion"

export interface CircularGalleryItem {
  content: React.ReactNode
  id: string | number
}

interface CircularGalleryProps {
  items: CircularGalleryItem[]
  radius?: number
  cardWidth?: number
  cardHeight?: number
  autoRotateSpeed?: number
  className?: string
  /** "horizontal" = merry-go-round (rotateY), "vertical" = Ferris wheel (rotateX) */
  direction?: "horizontal" | "vertical"
}

export function CircularGallery({
  items,
  radius = 460,
  cardWidth = 340,
  cardHeight = 420,
  autoRotateSpeed = 0.18,
  className = "",
  direction = "horizontal",
}: CircularGalleryProps) {
  const count = items.length
  const containerRef = React.useRef<HTMLDivElement>(null)
  const isVertical = direction === "vertical"

  // Track drag
  const isDragging = React.useRef(false)
  const lastPos = React.useRef(0)
  const dragVelocity = React.useRef(0)

  // Total rotation angle in degrees
  const rawAngle = useMotionValue(0)
  const smoothAngle = useSpring(rawAngle, { stiffness: 60, damping: 18, mass: 0.8 })

  // Auto-rotate each frame, slow on hover/drag
  const isHovered = React.useRef(false)
  const autoSpeed = React.useRef(autoRotateSpeed)

  useAnimationFrame((_t, delta) => {
    if (!isDragging.current) {
      const targetSpeed = isHovered.current ? autoRotateSpeed * 0.25 : autoRotateSpeed
      autoSpeed.current += (targetSpeed - autoSpeed.current) * 0.05
      rawAngle.set(rawAngle.get() + autoSpeed.current * (delta / 16.67))
    }
  })

  // Pointer drag handlers — read clientY for vertical, clientX for horizontal
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true
    lastPos.current = isVertical ? e.clientY : e.clientX
    dragVelocity.current = 0
    containerRef.current?.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return
    const pos = isVertical ? e.clientY : e.clientX
    const delta = pos - lastPos.current
    dragVelocity.current = delta
    // Invert vertical drag so dragging down = rotating forward (natural feel)
    rawAngle.set(rawAngle.get() + delta * 0.2 * (isVertical ? -1 : 1))
    lastPos.current = pos
  }

  const handlePointerUp = () => {
    isDragging.current = false
    const momentum = dragVelocity.current * 0.8 * (isVertical ? -1 : 1)
    rawAngle.set(rawAngle.get() + momentum)
  }

  // Scene height: vertical needs full orbit diameter to be visible
  const sceneHeight = isVertical ? radius * 2 + cardHeight : cardHeight + 200

  return (
    <div
      ref={containerRef}
      className={`relative select-none touch-none cursor-grab active:cursor-grabbing overflow-hidden ${className}`}
      style={{ height: sceneHeight }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onMouseEnter={() => { isHovered.current = true }}
      onMouseLeave={() => { isHovered.current = false }}
    >
      {/* 3D Scene */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: 1200, perspectiveOrigin: "50% 50%" }}
      >
        <motion.div
          style={{
            width: 1,
            height: 1,
            position: "relative",
            transformStyle: "preserve-3d",
            // Vertical = Ferris wheel (rotateX), Horizontal = merry-go-round (rotateY)
            ...(isVertical
              ? { rotateX: smoothAngle }
              : { rotateY: smoothAngle }),
          }}
        >
          {items.map((item, i) => {
            const angle = (360 / count) * i
            const rad = (angle * Math.PI) / 180

            // For vertical, cards orbit around the X axis
            const itemTransform = isVertical
              ? `rotateX(${angle}deg) translateZ(${radius}px)`
              : `rotateY(${angle}deg) translateZ(${radius}px)`

            // For vertical, counter-rotate cards so text stays upright
            const innerTransform = isVertical
              ? `rotateX(${-angle}deg)`
              : undefined

            return (
              <div
                key={item.id}
                style={{
                  position: "absolute",
                  width: cardWidth,
                  height: cardHeight,
                  left: -cardWidth / 2,
                  top: -cardHeight / 2,
                  transform: itemTransform,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  zIndex: Math.round(Math.cos(rad) * 100 + 100),
                }}
              >
                <div
                  className="w-full h-full"
                  style={{ transform: innerTransform }}
                >
                  {item.content}
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
