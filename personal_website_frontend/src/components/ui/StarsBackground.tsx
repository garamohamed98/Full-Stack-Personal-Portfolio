"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function StarsBackground(
    {
        className = "",
    }:{
      className?: string;
    }
) {
  const mountRef = useRef<HTMLDivElement>(null)


  useEffect(() => {
    if (!mountRef.current) return

    console.log("3d are building ")

    //######################################################################################################
    // Renderer
    //######################################################################################################

    const width = mountRef.current.clientWidth
    const height = mountRef.current.clientHeight

    const renderer = new THREE.WebGLRenderer({ antialias: true })

    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(new THREE.Color("#0b0809"),1)

    const container = mountRef.current
    container.appendChild(renderer.domElement)

    //######################################################################################################
    // Camera
    //######################################################################################################

    // fov: Controls how wide the camera sees
    const fov = 75;
    // aspect: The shape of the screen or the camera example: 1200 / 600 = 2 The screen is twice as wide as it is tall.
    const aspect = width / height;
    // near: The closest distance the camera can see
    const near = 0.1;
    // far: The maximum visible distance
    const far = 100;

    const camera = new THREE.PerspectiveCamera(fov, aspect, near, far)
    // Little back away to see what's in the center of the scene
    camera.position.z = 2


    // adapting render and camera to the screen size

    const handleResize = () => {
      if (!mountRef.current) return

      const width = mountRef.current.clientWidth
      const height = mountRef.current.clientHeight
      renderer.setSize(width, height)

      camera.aspect = width / height
      camera.updateProjectionMatrix()

    }

    window.addEventListener("resize", handleResize)


    //######################################################################################################
    // Texture loader
    //######################################################################################################

    const loader = new THREE.TextureLoader()
    const star = loader.load("/star.png")



    //######################################################################################################
    // Geometry
    //######################################################################################################
    const particlesGeometry = new THREE.BufferGeometry;


    const particlesCount = 10000;

    const posArray = new Float32Array(particlesCount *3);

    for(let i = 0; i < particlesCount *3; ++i) {
      posArray[i] = (Math.random() -0.5) *5
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray,3));

    //######################################################################################################
    // Material
    //######################################################################################################

    const material = new THREE.PointsMaterial(
        {
          size: 0.01,
          map: star,
          transparent: true,
        }
    )

    //######################################################################################################
    // Mesh
    //######################################################################################################
    const particleMesh = new THREE.Points(particlesGeometry, material)


    //######################################################################################################
    // Light
    //######################################################################################################
    const light = new THREE.PointLight(0xffffff, 2)
    light.position.set(2, 3, 4)


    //######################################################################################################
    // Scene
    //######################################################################################################

    const scene = new THREE.Scene()
    scene.add(particleMesh)
    scene.add(light)


    //######################################################################################################
    // Animation
    //######################################################################################################
    // Target rotation (where we want to go)
    let targetX = 0
    let targetY = 0

    // Current rotation (where we are, starts at 0)
    let currentX = 0
    let currentY = 0

    const handleMouseMovement = (event:MouseEvent)=>{
      targetY = -event.clientX * 0.0003
      targetX = -event.clientY * 0.0003
    }

    document.addEventListener('mousemove',handleMouseMovement)

    const startTime = performance.now()

    let animationId: number;
    const animate = () => {
      const elapsedTime = (performance.now() - startTime) / 1000  // ms → seconds
      // Update

      const lerpFactor = 0.05
      currentX += (targetX - currentX) * lerpFactor
      currentY += (targetY - currentY) * lerpFactor

      particleMesh.rotation.x = elapsedTime * 0.05 + currentX
      particleMesh.rotation.y = elapsedTime * 0.05 + currentY

      renderer.render(scene, camera)
      animationId = requestAnimationFrame(animate)
    }

    animate()

    //######################################################################################################
    // Cleanup
    //######################################################################################################

    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener('mousemove', handleMouseMovement)
      window.removeEventListener("resize", handleResize)

      particlesGeometry.dispose()
      renderer.dispose()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      scene.children.map(child => {
        scene.remove(child)
      })

    }
  }, [])

  return <div ref={mountRef} className={`${className}`}/>
}