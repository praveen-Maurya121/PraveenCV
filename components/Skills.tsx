import { Palette, Settings, Database, Cloud, Bot } from 'lucide-react'
import { SquareGrid } from './HexagonalGrid'

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Shadcn UI', 'Material UI', 'Untitled UI', 'State Management'],
    Icon: Palette,
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'NestJS', 'JWT', 'Bcrypt', 'Email/SMS OTP Auth', 'WebSockets'],
    Icon: Settings,
  },
  {
    title: 'Database & Caching',
    skills: ['MongoDB', 'PostgreSQL', 'Prisma ORM v7', 'Redis'],
    Icon: Database,
  },
  {
    title: 'DevOps & Cloud',
    skills: ['AWS EC2 (Ubuntu)', 'Nginx', 'PM2', 'SSL Configuration', 'S3 Storage'],
    Icon: Cloud,
  },
  {
    title: 'Payments & AI',
    skills: ['Razorpay Integration', 'AI API Integration'],
    Icon: Bot,
  },
]

export function Skills() {
  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-primary-bg dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
      <SquareGrid />
      <div className="relative max-w-6xl mx-auto z-10">
        <h2 className="text-4xl font-bold text-darkText dark:text-gray-100 mb-12 text-center">
          <span className="relative inline-block">
            Skills & Tech Stack
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary dark:via-accent to-transparent"></span>
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-2 hover:scale-[1.02] backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <category.Icon className="w-6 h-6 text-secondary dark:text-accent" />
                <h3 className="text-lg font-semibold text-secondary dark:text-accent">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-accent/20 dark:bg-accent/30 text-darkText dark:text-gray-200 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
