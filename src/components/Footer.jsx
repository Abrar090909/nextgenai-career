import React from 'react'
import { FaXTwitter, FaGithub, FaLinkedin } from 'react-icons/fa6'

const careersUrl = 'https://scale.com/careers'

export default function Footer() {
  return (
    <footer className="footer-premium">
      <div className="footer-grid" data-reveal>
        <div>
          <h4 className="footer-title">Company</h4>
          <a href={careersUrl} target="_blank" rel="noreferrer">
            Home
          </a>
          <a href={careersUrl} target="_blank" rel="noreferrer">
            About
          </a>
          <a href={careersUrl} target="_blank" rel="noreferrer">
            Careers
          </a>
        </div>

        <div>
          <h4 className="footer-title">Legal</h4>
          <a href={careersUrl} target="_blank" rel="noreferrer">
            Terms
          </a>
          <a href={careersUrl} target="_blank" rel="noreferrer">
            Privacy
          </a>
        </div>

        <div>
          <h4 className="footer-title">Contact</h4>
          <a href={careersUrl} target="_blank" rel="noreferrer">
            Email Us
          </a>
          <a href={careersUrl} target="_blank" rel="noreferrer">
            Contact Form
          </a>
        </div>

        <div>
          <h4 className="footer-title">Follow Us</h4>
          <div className="footer-icons">
            <a href={careersUrl} target="_blank" rel="noreferrer">
              <FaXTwitter />
            </a>
            <a href={careersUrl} target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href={careersUrl} target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      <p className="footer-copy" data-reveal>© {new Date().getFullYear()} NextGenAI. All rights reserved.</p>
    </footer>
  )
}
