import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene3D({ style }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    // ── Renderer ────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(el.clientWidth, el.clientHeight)
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 0.1, 200)
    camera.position.set(0, 0, 22)

    // ── Palette ─────────────────────────────────────────────────────────
    const C_OLIVE  = new THREE.Color(0x6B7A3C)
    const C_BEIGE  = new THREE.Color(0xD4C4A5)
    const C_BROWN  = new THREE.Color(0x8B6914)
    const C_OLIVE2 = new THREE.Color(0x8A9A52)
    const C_PALE   = new THREE.Color(0xB8C47A)
    const palette  = [C_OLIVE, C_BEIGE, C_BROWN, C_OLIVE2, C_PALE]

    // ── Floating icosahedrons (skin cell metaphor) ───────────────────────
    const cells = []
    const cellGeo = new THREE.IcosahedronGeometry(1, 0)

    for (let i = 0; i < 28; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        roughness: 0.55,
        metalness: 0.15,
        transparent: true,
        opacity: 0.55 + Math.random() * 0.3,
        wireframe: Math.random() > 0.65,
      })
      const mesh = new THREE.Mesh(cellGeo, mat)
      const r    = 8 + Math.random() * 11
      const phi  = Math.acos(-1 + (2 * i) / 28)
      const theta= Math.sqrt(28 * Math.PI) * phi
      mesh.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      )
      const s = 0.25 + Math.random() * 0.85
      mesh.scale.setScalar(s)
      mesh.userData = {
        speed:     0.004 + Math.random() * 0.006,
        rotSpeed:  (Math.random() - 0.5) * 0.012,
        floatAmp:  0.4 + Math.random() * 0.8,
        floatFreq: 0.3 + Math.random() * 0.7,
        phase:     Math.random() * Math.PI * 2,
        origY:     mesh.position.y,
      }
      scene.add(mesh)
      cells.push(mesh)
    }

    // ── Central DNA helix ring ────────────────────────────────────────────
    const helixGroup = new THREE.Group()
    const torusGeo   = new THREE.TorusGeometry(3.5, 0.08, 8, 80)
    const torusMat   = new THREE.MeshStandardMaterial({ color: C_OLIVE, roughness: 0.4, metalness: 0.3, transparent: true, opacity: 0.7 })
    const ring       = new THREE.Mesh(torusGeo, torusMat)
    helixGroup.add(ring)

    // Small spheres along helix path
    for (let i = 0; i < 24; i++) {
      const t     = (i / 24) * Math.PI * 2
      const sph   = new THREE.SphereGeometry(0.12, 6, 6)
      const smat  = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? C_OLIVE : C_BEIGE,
        roughness: 0.3, metalness: 0.5,
      })
      const m = new THREE.Mesh(sph, smat)
      m.position.set(3.5 * Math.cos(t), 3.5 * Math.sin(t), 0)
      helixGroup.add(m)
    }
    helixGroup.position.set(0, 0, -2)
    scene.add(helixGroup)

    // ── Particle field ────────────────────────────────────────────────────
    const pCount  = 500
    const pPosit  = new Float32Array(pCount * 3)
    for (let i = 0; i < pCount; i++) {
      pPosit[i*3]   = (Math.random() - 0.5) * 50
      pPosit[i*3+1] = (Math.random() - 0.5) * 50
      pPosit[i*3+2] = (Math.random() - 0.5) * 30
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPosit, 3))
    const pMat = new THREE.PointsMaterial({ color: C_OLIVE, size: 0.08, transparent: true, opacity: 0.45 })
    scene.add(new THREE.Points(pGeo, pMat))

    // ── Lights ────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xF7F3EC, 1.2))
    const dir1 = new THREE.DirectionalLight(0x8A9A52, 2.5)
    dir1.position.set(10, 15, 10)
    scene.add(dir1)
    const dir2 = new THREE.DirectionalLight(0xD4C4A5, 1.5)
    dir2.position.set(-8, -5, 5)
    scene.add(dir2)

    // ── Mouse parallax ────────────────────────────────────────────────────
    let mouseX = 0, mouseY = 0
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)

    // ── Resize ────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(el.clientWidth, el.clientHeight)
    }
    window.addEventListener('resize', onResize)

    // ── Animate ───────────────────────────────────────────────────────────
    let raf, t = 0
    const animate = () => {
      raf = requestAnimationFrame(animate)
      t += 0.008

      // camera parallax
      camera.position.x += (mouseX * 2 - camera.position.x) * 0.03
      camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.03
      camera.lookAt(scene.position)

      // cells
      cells.forEach((c) => {
        c.rotation.x += c.userData.rotSpeed * 0.7
        c.rotation.y += c.userData.rotSpeed
        c.position.y = c.userData.origY + Math.sin(t * c.userData.floatFreq + c.userData.phase) * c.userData.floatAmp
      })

      // central ring
      helixGroup.rotation.z += 0.004
      helixGroup.rotation.x += 0.002

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} style={{ width: '100%', height: '100%', ...style }} />
}
