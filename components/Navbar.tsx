'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]

export function Navbar() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id))
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(section.id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-40 bg-white/30 dark:bg-gray-800/30 backdrop-blur-xl border border-gray-200/30 dark:border-gray-700/30 transition-all duration-300 shadow-2xl backdrop-saturate-150 rounded-full px-4 sm:px-6 py-2">
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <Image
            src="/photo.png"
            alt="Preveen Maurya"
            width={32}
            height={32}
            className="rounded-full object-cover border-2 border-secondary dark:border-accent"
          />
          <span className="hidden sm:inline text-base font-bold text-secondary dark:text-accent">
            Preveen Maurya
          </span>
        </button>
        
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                activeSection === item.id
                  ? 'text-secondary dark:text-accent bg-primary-bg/50 dark:bg-gray-900/50'
                  : 'text-darkText/70 dark:text-gray-400 hover:text-secondary dark:hover:text-accent hover:bg-white/20 dark:hover:bg-gray-700/20'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        
        <ThemeToggle />
      </div>
    </nav>
  )
}
