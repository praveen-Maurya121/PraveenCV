import { CheckCircle2 } from 'lucide-react'
import { SquareGrid } from './HexagonalGrid'

const capabilities = [
  'Built complete systems from scratch',
  'Strong backend & data flow understanding',
  'Secure authentication & authorization',
  'Scalable deployment on AWS',
  'Git-based collaboration & repo management',
]

export function Experience() {
  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-primary-bg dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
      <SquareGrid />
      <div className="relative max-w-4xl mx-auto z-10">
        <h2 className="text-4xl font-bold text-darkText dark:text-gray-100 mb-12 text-center">
          <span className="relative inline-block">
            Experience & Capabilities
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary dark:via-accent to-transparent"></span>
          </span>
        </h2>
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 sm:p-10 shadow-lg border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
          <ul className="space-y-4">
            {capabilities.map((capability, index) => (
              <li 
                key={index} 
                className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle2 className="text-accent dark:text-secondary w-5 h-5 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-base text-darkText dark:text-gray-300 leading-relaxed">{capability}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
