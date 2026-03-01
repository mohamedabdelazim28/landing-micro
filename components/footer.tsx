'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter } from 'lucide-react';
import './footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Logo & Branding */}
          <div className="footer-section footer-logo-section">
            <Link href="/" className="footer-logo">
              <div className="footer-logo-icon">A</div>
              <span className="footer-logo-text">Arena</span>
            </Link>
            <p className="footer-description">
              Empowering the next generation of tech leaders through competitive coding and technical excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Navigation</h3>
            <ul className="footer-links">
              <li>
                <a href="/#how-it-works" className="footer-link">
                  How it Works
                </a>
              </li>
              <li>
                <a href="/#tracks" className="footer-link">
                  Tracks
                </a>
              </li>
              <li>
                <a href="/#leaderboard" className="footer-link">
                  LeaderBoard
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-section">
            <h3>Resources</h3>
            <ul className="footer-links">
              <li>
                <a href="#" className="footer-link">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Community
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="footer-social">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Twitter"
              >
                <Twitter />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <Github />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="footer-divider" />

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 Arena Competition Platform. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">
              Privacy Policy
            </a>
            <a href="#" className="footer-bottom-link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
