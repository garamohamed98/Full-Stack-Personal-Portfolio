"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

function createRenderer(): THREE.WebGLRenderer | null {
  const attempts: THREE.WebGLRendererParameters[] = [
    { antialias: true, powerPreference: "high-performance" },
    { antialias: false },
    { antialias: false, powerPreference: "low-power" },
  ]

  for (const params of attempts) {
    try {
      // Create a fresh canvas each attempt: a canvas that failed can't be reused
      const canvas = document.createElement("canvas")
      return new THREE.WebGLRenderer({ canvas, ...params })
    } catch {
      // try next config
    }
  }
  return null
}

export default function StarsBackground({
                                          className = "",
                                        }: {
  className?: string
}) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    //##################################################################
    // Renderer
    //##################################################################
    const renderer = createRenderer()
    if (!renderer) {
      console.warn("WebGL is not available, skipping stars background.")
      return
    }

    const getSize = () => ({
      width: Math.max(1, container.clientWidth),
      height: Math.max(1, container.clientHeight),
    })

    const { width, height } = getSize()
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(new THREE.Color("#0b0809"), 1)
    container.appendChild(renderer.domElement)

    //##################################################################
    // Camera
    //##################################################################
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 100)
    camera.position.z = 2

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = getSize()
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    })
    resizeObserver.observe(container)

    //##################################################################
    // Texture
    //##################################################################
    const star = new THREE.TextureLoader().load("/star1.png")

    //##################################################################
    // Geometry
    //##################################################################
    const particlesGeometry = new THREE.BufferGeometry()
    const particlesCount = 10000
    const posArray = new Float32Array(particlesCount * 3)

    for (let i = 0; i < posArray.length; ++i) {
      posArray[i] = (Math.random() - 0.5) * 5
    }

    particlesGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(posArray, 3)
    )

    //##################################################################
    // Material + Mesh
    // (PointsMaterial is unlit, so the PointLight was unnecessary)
    //##################################################################
    const material = new THREE.PointsMaterial({
      size: 0.01,
      map: star,
      transparent: true,
    })

    const particleMesh = new THREE.Points(particlesGeometry, material)

    const scene = new THREE.Scene()
    scene.add(particleMesh)

    //##################################################################
    // Animation
    //##################################################################
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const handleMouseMovement = (event: MouseEvent) => {
      targetY = -event.clientX * 0.0003
      targetX = -event.clientY * 0.0003
    }
    document.addEventListener("mousemove", handleMouseMovement)

    const startTime = performance.now()
    let animationId = 0

    const animate = () => {
      const elapsedTime = (performance.now() - startTime) / 1000

      const lerpFactor = 0.05
      currentX += (targetX - currentX) * lerpFactor
      currentY += (targetY - currentY) * lerpFactor

      particleMesh.rotation.x = elapsedTime * 0.05 + currentX
      particleMesh.rotation.y = elapsedTime * 0.05 + currentY

      renderer.render(scene, camera)
      animationId = requestAnimationFrame(animate)
    }
    animate()

    //##################################################################
    // Cleanup
    //##################################################################
    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener("mousemove", handleMouseMovement)
      resizeObserver.disconnect()

      particlesGeometry.dispose()
      material.dispose()
      star.dispose()

      scene.clear()
      renderer.dispose()
      renderer.forceContextLoss()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  // Fallback color shows if WebGL isn't available
  return (
      <div
          ref={mountRef}
          className={className}
          style={{ backgroundColor: "#0b0809" }}
      />
  )
}