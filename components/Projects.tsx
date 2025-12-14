import { ExternalLink, Clock } from 'lucide-react'

const projects = [
  {
    name: 'Pathology Lab Booking Platform',
    description: 'Complete healthcare booking system with appointment management, role-based access, and secure payment integration.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Prisma', 'Razorpay'],
    liveUrl: 'https://jppathlabs.in',
    comingSoon: false,
  },
  {
    name: 'Car Sharing / Ride Booking App',
    description: 'Mobility platform enabling car sharing and ride bookings with real-time tracking and secure transactions.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'WebSockets', 'AWS'],
    liveUrl: null,
    comingSoon: true,
  },
  {
    name: 'Marriage Booking Platform',
    description: 'Service marketplace for wedding venues and services with booking management and payment processing.',
    tech: ['React', 'Express', 'PostgreSQL', 'Prisma', 'JWT'],
    liveUrl: 'http://13.49.18.70/',
    comingSoon: false,
  },
  {
    name: 'Coin Flip Utility App',
    description: 'Simple utility application for coin flip decisions with clean UI and smooth animations.',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    liveUrl: null,
    comingSoon: true,
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-darkText dark:text-gray-100 mb-12 text-center">
          <span className="relative inline-block">
            Projects
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary dark:via-accent to-transparent"></span>
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-accent/20 dark:border-gray-700 transform hover:-translate-y-2 hover:scale-[1.02] backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-bold text-secondary dark:text-accent mb-3">{project.name}</h3>
              <p className="text-base text-darkText dark:text-gray-300 mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-secondary/20 dark:bg-accent/30 text-secondary dark:text-accent rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.comingSoon ? (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg text-sm font-medium cursor-not-allowed">
                  <Clock className="w-4 h-4" />
                  Coming Soon
                </div>
              ) : project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-secondary dark:bg-accent text-white rounded-lg text-sm font-medium hover:bg-secondary/90 dark:hover:bg-accent/90 transition-all duration-300"
                >
                  Live Demo
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
