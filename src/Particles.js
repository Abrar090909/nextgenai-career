export function initParticles() {
  const hero = document.querySelector('.hero')
  if (!hero) return () => {}

  // ensure hero is positioned so the canvas can be absolutely positioned inside
  const prevPos = hero.style.position
  if (getComputedStyle(hero).position === 'static') {
    hero.style.position = 'relative'
  }

  // create canvas inside hero (so particles appear only behind hero)
  let canvas = hero.querySelector('#particles-canvas')
  if (!canvas) {
    canvas = document.createElement('canvas')
    canvas.id = 'particles-canvas'
    canvas.style.position = 'absolute'
    canvas.style.inset = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.zIndex = '0'
    canvas.style.pointerEvents = 'none'
    hero.insertBefore(canvas, hero.firstChild)
  }

  const ctx = canvas.getContext('2d')
  let particles = []
  let raf = null

  function resize() {
    const rect = hero.getBoundingClientRect()
    canvas.width = Math.max(1, Math.floor(rect.width))
    canvas.height = Math.max(1, Math.floor(rect.height))
  }

  resize()

  // recreate particles when resizing or first run
  function createParticles() {
    particles = []
    const count = Math.min(180, Math.floor((canvas.width * canvas.height) / 4000))
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.2 + 0.4,
        speedX: (Math.random() - 0.5) * 0.6,
        speedY: (Math.random() - 0.5) * 0.6,
      })
    }
  }

  createParticles()

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particles.forEach((p) => {
      ctx.fillStyle = 'rgba(180, 195, 255, 0.08)'
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()

      p.x += p.speedX
      p.y += p.speedY

      if (p.x < 0) p.x = canvas.width
      if (p.x > canvas.width) p.x = 0
      if (p.y < 0) p.y = canvas.height
      if (p.y > canvas.height) p.y = 0
    })

    raf = requestAnimationFrame(draw)
  }

  // handle resize using ResizeObserver when available
  let ro
  if (window.ResizeObserver) {
    ro = new ResizeObserver(() => {
      resize()
      createParticles()
    })
    ro.observe(hero)
  } else {
    window.addEventListener('resize', () => {
      resize()
      createParticles()
    })
  }

  draw()

  // cleanup function so callers can stop animation
  return function destroy() {
    if (raf) cancelAnimationFrame(raf)
    if (ro) ro.disconnect()
    else window.removeEventListener('resize', resize)
    // remove canvas if we created it
    if (canvas && canvas.parentNode === hero) {
      canvas.parentNode.removeChild(canvas)
    }
    // restore original position style if changed
    if (getComputedStyle(hero).position === 'relative' && prevPos === '') {
      hero.style.position = prevPos
    }
  }
}
