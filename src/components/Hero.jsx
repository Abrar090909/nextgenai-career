import React from 'react'
import Orb from './Orb'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <Orb hoverIntensity={0.5} rotateOnHover hue={0} forceHoverState={false} />
        <div className="hero-gradient" />
      </div>

      <div className="hero-inner">
        <h1>
          NextGenAI is growing.
          <br />
          <strong style={{ fontWeight: 700 }}>Grow with us.</strong>
        </h1>

        <p>
          We build reliable AI systems used to make important decisions. Join a team that values rigor, speed, and
          ownership.
        </p>

        <div className="hero-ctas">
          <a className="btn primary" href="#jobs">
            View Open Positions →
          </a>
          <a className="btn" href="#benefits">
            Benefits
          </a>
        </div>
      </div>
    </section>
  )
}
