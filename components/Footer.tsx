import { Github, Linkedin, Phone, Instagram, Facebook, Mail } from 'lucide-react'
import { SquareGrid } from './HexagonalGrid'

export function Footer() {
  return (
    <footer className="relative bg-primary-bg dark:bg-gray-900 transition-colors duration-300 py-12 px-4 overflow-hidden">
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-[#3c4a54] dark:text-white">Contact</h3>
            <div className="space-y-2">
              <a
                href="mailto:mprveen.maurya9199@gmail.com"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 text-[#3c4a54] dark:text-white" />
                <span className="text-sm font-semibold text-[#3c4a54] dark:text-white">mprveen.maurya9199@gmail.com</span>
              </a>
              <a
                href="tel:6392776952"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-[#3c4a54] dark:text-white" />
                <span className="text-sm font-semibold text-[#3c4a54] dark:text-white">6392776952</span>
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-[#3c4a54] dark:text-white">Follow Me</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.linkedin.com/in/praveen-maurya-1392051b6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#3c4a54] dark:text-white" />
                <span className="text-sm font-semibold text-[#3c4a54] dark:text-white">LinkedIn</span>
              </a>
              <a
                href="https://github.com/praveen-Maurya121"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Github className="w-4 h-4 text-[#3c4a54] dark:text-white" />
                <span className="text-sm font-semibold text-[#3c4a54] dark:text-white">GitHub</span>
              </a>
              <a
                href="https://www.instagram.com/mpraveen.maurya919"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#3c4a54] dark:text-white" />
                <span className="text-sm font-semibold text-[#3c4a54] dark:text-white">Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/praveen.maurya.5895"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#3c4a54] dark:text-white" />
                <span className="text-sm font-semibold text-[#3c4a54] dark:text-white">Facebook</span>
              </a>
            </div>
          </div>

          {/* About */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-semibold mb-4 text-[#3c4a54] dark:text-white">About</h3>
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-[#3c4a54] dark:text-white">
                Full-stack developer with hands-on experience designing, building, and deploying production-ready web and mobile applications across healthcare, mobility, and service-based platforms. Focus on creating scalable, secure systems aligned with real-world workflows.
              </p>
              
        

             
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 text-center">
          <p className="text-sm font-semibold text-[#3c4a54] dark:text-white">
            © {new Date().getFullYear()} Preveen Maurya. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
