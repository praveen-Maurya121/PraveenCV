'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Prevent hydration mismatch by showing default icon until mounted
  if (!mounted) {
    return (
      <button
        className="p-1.5 rounded-full hover:bg-white/20 dark:hover:bg-gray-700/20 transition-all duration-300"
        aria-label="Toggle theme"
      >
        <Moon className="w-4 h-4 text-darkText dark:text-gray-200" />
      </button>
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-1.5 rounded-full hover:bg-white/20 dark:hover:bg-gray-700/20 transition-all duration-300"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="w-4 h-4 text-darkText dark:text-gray-200" />
      ) : (
        <Sun className="w-4 h-4 text-darkText dark:text-gray-200" />
      )}
    </button>
  )
}
