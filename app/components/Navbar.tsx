"use client";
import * as React from "react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Left: Logo for mobile, Desktop links for larger screens */}
          <div className="flex items-center">
            {/* Mobile Logo */}
            <Link href="/" className="sm:hidden flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center">
                <span className="text-white font-bold text-sm">RGM</span>
              </div>
            </Link>

            {/* Desktop Links */}
            <nav className="hidden sm:flex sm:items-center sm:space-x-8 ml-8">
              <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                Our Vision
              </Link>
              <Link href="/projects" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                Our Mission
              </Link>
              
            </nav>
          </div>

          {/* Center: Desktop Logo */}
          <div className="hidden sm:flex absolute left-1/2 transform -translate-x-1/2">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center">
                <span className="text-white font-bold text-sm">RGM</span>
              </div>
              <span className="font-bold text-gray-900 tracking-tight text-lg">Rohi Global Ministries</span>
            </Link>
          </div>

          {/* Right: Desktop CTA + Mobile buttons */}
          <div className="flex items-center space-x-4">
            {/* Desktop Contact Button */}
            <div className="hidden sm:block">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-black text-white text-sm font-medium px-6 py-2.5 hover:bg-gray-800 transition-colors"
              >
                Connect
              </Link>
            </div>

            {/* Mobile Contact Button - Clean version */}
            <Link
              href="/contact"
              className="sm:hidden inline-flex items-center rounded-full bg-black text-white text-sm font-medium px-4 py-2 hover:bg-gray-800 transition-colors"
            >
              Connect 
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="sm:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="sm:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg">
            <div className="py-4 space-y-1">
              <Link 
                href="/vision" 
                className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-50 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Our Vision
              </Link>
              <Link 
                href="/mission" 
                className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-50 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Our Mission
              </Link>
              
            </div>
          </div>
        )}
      </div>
    </header>
  );
}