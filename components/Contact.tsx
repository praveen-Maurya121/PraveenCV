'use client'

import { useState } from 'react'
import { Github, Linkedin, Phone, Mail, Send, Instagram, Facebook } from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you'd send this to an API endpoint
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-darkText dark:text-gray-100 mb-12 text-center">
          <span className="relative inline-block">
            Get In Touch
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary dark:via-accent to-transparent"></span>
          </span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 sm:p-8 shadow-lg border border-accent/20 dark:border-gray-700 backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-secondary dark:text-accent mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-darkText dark:text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkText dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-secondary transition-all"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-darkText dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkText dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-secondary transition-all"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-darkText dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-darkText dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-secondary transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-secondary dark:bg-accent text-white rounded-lg text-sm font-medium hover:bg-secondary/90 dark:hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 sm:p-8 shadow-lg border border-accent/20 dark:border-gray-700 backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-secondary dark:text-accent mb-6">Contact Information</h3>
            <div className="space-y-4">
              <a
                href="mailto:mprveen.maurya9199@gmail.com"
                className="flex items-center gap-3 text-darkText dark:text-gray-300 hover:text-secondary dark:hover:text-accent transition-colors"
              >
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-base">mprveen.maurya9199@gmail.com</span>
              </a>
              <a
                href="tel:6392776952"
                className="flex items-center gap-3 text-darkText dark:text-gray-300 hover:text-secondary dark:hover:text-accent transition-colors"
              >
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-base">6392776952</span>
              </a>
              <a
                href="https://github.com/praveen-Maurya121"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-darkText dark:text-gray-300 hover:text-secondary dark:hover:text-accent transition-colors"
              >
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <Github className="w-4 h-4" />
                </div>
                <span className="text-base">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/praveen-maurya-1392051b6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-darkText dark:text-gray-300 hover:text-secondary dark:hover:text-accent transition-colors"
              >
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <Linkedin className="w-4 h-4" />
                </div>
                <span className="text-base">LinkedIn</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-darkText dark:text-gray-300 hover:text-secondary dark:hover:text-accent transition-colors"
              >
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <Instagram className="w-4 h-4" />
                </div>
                <span className="text-base">Instagram</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-darkText dark:text-gray-300 hover:text-secondary dark:hover:text-accent transition-colors"
              >
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <Facebook className="w-4 h-4" />
                </div>
                <span className="text-base">Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
