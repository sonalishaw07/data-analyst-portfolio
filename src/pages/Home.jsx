import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const FRAME_COUNT = 64
const STEP = 360 / FRAME_COUNT
const base = import.meta.env.BASE_URL

// Turns from angle a toward angle b by the shortest way around the circle
function lerpAngle(a, b, t) {
  const diff = ((b - a + 540) % 360) - 180
  return a + diff * t
}

function Home() {
  const heroRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    // 1. Load all the pictures one time
    const center = new Image()
    center.src = base + 'frames/center.webp'
    const frames = []
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.src = `${base}frames/frame_${String(i).padStart(2, '0')}.webp`
      frames.push(img)
    }

    // 2. Remember where the cursor is
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let mouse = null // null means "no cursor yet"
    const onMove = (e) => {
      if (!reduceMotion) mouse = { x: e.clientX, y: e.clientY }
    }
    const onTouch = (e) => {
      if (!reduceMotion && e.touches[0]) {
        mouse = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }
    }
    const onLeave = () => { mouse = null }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('touchmove', onTouch)
    document.addEventListener('mouseleave', onLeave)

    // 3. Draw exactly ONE picture on the canvas
    const draw = (img) => {
      if (img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        return true
      }
      return false
    }

    let angle = 0
    let shown = null
    let rafId

    // 4. This runs about 60 times every second
    const loop = () => {
      const rect = hero.getBoundingClientRect()
      let wanted = center

      if (mouse) {
        // Her face is in the middle of the picture, a little above the center
        const faceX = rect.left + rect.width * 0.5
        const faceY = rect.top + rect.height * 0.46
        const dx = mouse.x - faceX
        const dy = mouse.y - faceY

        // Cursor close to her face? Then she looks straight at you.
        if (Math.hypot(dx, dy) > rect.width * 0.12) {
          const target = (Math.atan2(dy, dx) * 180) / Math.PI
          angle = lerpAngle(angle, target, 0.26)
          const raw = Math.round((angle + 90) / STEP)
          const index = ((raw % FRAME_COUNT) + FRAME_COUNT) % FRAME_COUNT
          wanted = frames[index]
        }
      }

      if (wanted !== shown) {
        if (draw(wanted)) shown = wanted
        else if (shown === null) draw(center)
      }
      rafId = requestAnimationFrame(loop)
    }
    loop()

    // 5. Clean up when you leave the page
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchmove', onTouch)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section className="hero-wrap">
      <div className="hero" ref={heroRef}>
        <canvas ref={canvasRef} width="1280" height="720" className="hero-canvas" />
      </div>

      <div className="hero-text">
        <p className="hello">Hi, I'm</p>
        <h1 className="hero-name">Sonali Shaw</h1>
        <p className="hero-bio">
          MCA student and aspiring data analyst. I turn raw numbers into clear,
          useful insights and build projects to grow my skills.
        </p>
        <div className="hero-buttons">
          <Link to="/projects" className="pill solid">View Projects →</Link>
          <Link to="/contact" className="pill glass">Contact Me</Link>
        </div>
      </div>
    </section>
  )
}

export default Home