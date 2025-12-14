'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Github, Linkedin, Phone, Mail } from 'lucide-react'
import { SquareGrid } from './HexagonalGrid'

export function Hero() {
  const fullName = 'Preveen Maurya'
  const [displayedName, setDisplayedName] = useState('')
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex < fullName.length) {
        setDisplayedName(fullName.substring(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(typingInterval)
      }
    }, 100)

    return () => clearInterval(typingInterval)
  }, [])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 530)

    return () => clearInterval(cursorInterval)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 
      bg-primary-bg dark:bg-gray-900 transition-colors duration-300 overflow-hidden">

      {/* Animated Square Grid Background */}
      <SquareGrid />

      {/* Soft background accent */}
      <div className="absolute -top-24 -left-24 w-[400px] h-[400px] bg-secondary/20 dark:bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-[400px] h-[400px] bg-secondary/20 dark:bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto w-full">
        <div className="flex flex-col items-center text-center">

          <span className="mb-4 text-sm tracking-wide uppercase 
            text-secondary dark:text-accent font-semibold">
            Full-Stack Engineer
          </span>

          <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold 
            text-darkText dark:text-gray-100 mb-6 leading-tight">
            {displayedName}
            <span className={`inline-block w-0.5 h-[0.9em] ml-1 bg-secondary dark:bg-accent ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}></span>
          </h1>

          <p className="text-lg sm:text-xl text-darkText/80 dark:text-gray-300 
            max-w-2xl mx-auto leading-relaxed mb-10">
            Building <span className="font-semibold text-darkText dark:text-white">
            production-ready web & mobile systems</span> with a strong focus on secure backend systems, scalable architectures, and real-world workflows across healthcare, mobility, and service platforms.
          </p>

            {/* CTA */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-2.5 rounded-lg text-sm font-medium text-white 
              bg-secondary dark:bg-accent
              hover:scale-[1.03] hover:shadow-xl
              transition-all duration-300"
            >
              View Projects
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2.5 rounded-lg text-sm font-medium
              border border-secondary dark:border-accent
              text-secondary dark:text-accent
              bg-white/80 dark:bg-gray-800/80 backdrop-blur
              hover:bg-secondary/10 dark:hover:bg-accent/10
              hover:scale-[1.03] hover:shadow-xl
              transition-all duration-300"
            >
              Contact Me
            </button>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-4 justify-center">
            {[
              { href: 'https://github.com/praveen-Maurya121', icon: Github },
              { href: 'https://linkedin.com/in/praveen-maurya-1392051b6', icon: Linkedin },
              { href: 'mailto:mprveen.maurya9199@gmail.com', icon: Mail },
              { href: 'tel:6392776952', icon: Phone },
            ].map(({ href, icon: Icon }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full
                bg-white/80 dark:bg-gray-800/80 backdrop-blur
                shadow-md hover:shadow-xl
                hover:scale-110
                transition-all duration-300"
              >
                <Icon className="w-5 h-5 text-darkText dark:text-gray-200" />
              </a>
            ))}
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <ChevronDown
            onClick={() => scrollToSection('about')}
            className="w-6 h-6 text-darkText/50 dark:text-gray-400 
            animate-bounce cursor-pointer hover:text-secondary dark:hover:text-accent"
          />
        </div>
      </div>
    </section>
  )
}
