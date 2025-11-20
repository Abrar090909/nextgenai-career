import React, { useEffect } from 'react'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Mission from '../components/Mission.jsx'
import Credos from '../components/Credos.jsx'
import Support from '../components/Support.jsx'
import Footer from '../components/Footer.jsx'

import { initParticles } from '../Particles'
import useScrollAnimation from '../useScrollAnimation'

export default function Home() {
  useScrollAnimation()

  useEffect(() => {
    const cleanup = initParticles()
    return () => {
      if (typeof cleanup === 'function') cleanup()
    }
  }, [])

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Header />
        </div>
      </header>

      <main>
        <Hero />

        <section className="section" id="mission">
          <div className="container">
            <div data-reveal className="mission-grid">
              <Mission />
            </div>
          </div>
        </section>

        <section className="section" id="credos" style={{ background: 'transparent' }}>
          <div className="container">
            <div data-reveal>
              <Credos />
            </div>
          </div>
        </section>

        <section className="section" id="benefits" style={{ background: 'transparent' }}>
          <div className="container">
            <div data-reveal>
              <Support />
            </div>
          </div>
        </section>

        <section className="section" id="jobs">
          <div className="container">
            <div className="headline" data-reveal>
              <p className="smallcap">OPEN POSITIONS</p>
              <h2 style={{ fontSize: 38, fontWeight: 300 }}>
                Help us bring human intelligence to software
              </h2>
            </div>

            <div
              data-reveal
              style={{ marginTop: 28, textAlign: 'center', paddingBottom: 80 }}
            >
              <p style={{ maxWidth: 620, margin: '0 auto 32px', color: 'var(--muted)' }}>
                We’ve centralized all current roles on Scale’s primary careers hub. Click the link
                below to explore every open opportunity, learn more about the mission, and submit
                your application directly.
              </p>
              <a
                className="btn glass"
                href="https://scale.com/careers"
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: 16, display: 'inline-flex' }}
              >
                Visit the Scale Careers Page ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <Footer />
        </div>
      </footer>
    </>
  )
}
