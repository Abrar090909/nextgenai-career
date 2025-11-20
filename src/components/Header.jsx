import React from 'react'

export default function Header() {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div className="brand">NextGenAI</div>
      </div>

      <nav className="nav-links" style={{ display: 'flex', gap: 20 }}>
        <a href="#jobs">Careers</a>
        <a href="#credos">Values</a>
        <a href="#benefits">Benefits</a>
      </nav>
    </>
  )
}
