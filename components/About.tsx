import { Code2, Database, Shield, Rocket, Briefcase, Wrench, Target } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-darkText dark:text-gray-100 mb-12 text-center">
          <span className="relative inline-block">
            About
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary dark:via-accent to-transparent"></span>
          </span>
        </h2>

        {/* Introduction */}
        <div className="bg-primary-bg dark:bg-gray-900/50 rounded-2xl p-8 sm:p-10 shadow-lg border border-accent/20 dark:border-gray-700 backdrop-blur-sm mb-12">
          <p className="text-lg leading-relaxed text-darkText dark:text-gray-300 text-center max-w-4xl mx-auto">
            Full-stack developer with hands-on experience designing, building, and deploying production-ready web and mobile applications across healthcare, mobility, and service-based platforms. I focus on creating systems that are scalable, secure, and aligned with real-world workflows, not just demos.
          </p>
        </div>

        {/* What I Do */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-darkText dark:text-gray-100 mb-6 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-secondary dark:text-accent" />
            What I Do
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <p className="text-darkText dark:text-gray-300 leading-relaxed">
                Build end-to-end applications — from database schema and backend APIs to responsive frontend and deployment
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <p className="text-darkText dark:text-gray-300 leading-relaxed">
                Design secure authentication systems using JWT, bcrypt, email/SMS OTP, and role-based access control
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <p className="text-darkText dark:text-gray-300 leading-relaxed">
                Develop domain-specific platforms such as pathology lab booking systems, ride-sharing apps, and service marketplaces
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <p className="text-darkText dark:text-gray-300 leading-relaxed">
                Integrate payments, real-time features, and third-party APIs into production environments
              </p>
            </div>
          </div>
        </div>

        {/* Project Experience Highlights */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-darkText dark:text-gray-100 mb-6 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-secondary dark:text-accent" />
            Project Experience Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <h4 className="text-lg font-semibold text-secondary dark:text-accent mb-3">Pathology Management Platform</h4>
              <p className="text-darkText dark:text-gray-300 leading-relaxed text-sm">
                Designed a complete diagnostic booking system including test catalogs (CBC, LFT, KFT, HbA1c), appointment scheduling, role-based dashboards, and structured medical data handling.
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <h4 className="text-lg font-semibold text-secondary dark:text-accent mb-3">Car Sharing / Ride Booking Application</h4>
              <p className="text-darkText dark:text-gray-300 leading-relaxed text-sm">
                Built a ride-sharing platform with trip posting, booking flows, user authentication, and backend logic for ride lifecycle management and safety-oriented data models.
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <h4 className="text-lg font-semibold text-secondary dark:text-accent mb-3">Marriage & Event Booking Platform</h4>
              <p className="text-darkText dark:text-gray-300 leading-relaxed text-sm">
                Developed a service-booking system with modular UI components, booking workflows, and admin controls to support scalable service listings.
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <h4 className="text-lg font-semibold text-secondary dark:text-accent mb-3">Utility & Logic-Driven Applications</h4>
              <p className="text-darkText dark:text-gray-300 leading-relaxed text-sm">
                Created lightweight applications to validate logic, state management, randomness, and deployment pipelines.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Focus */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-darkText dark:text-gray-100 mb-6 flex items-center gap-2">
            <Wrench className="w-6 h-6 text-secondary dark:text-accent" />
            Technical Focus
          </h3>
          <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 sm:p-8 border border-accent/20 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h4 className="text-base font-semibold text-secondary dark:text-accent mb-3">Frontend</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Shadcn', 'Material UI', 'Untitled UI'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary/20 dark:bg-accent/30 text-secondary dark:text-accent rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-base font-semibold text-secondary dark:text-accent mb-3">Backend</h4>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express', 'NestJS', 'REST APIs', 'WebSockets'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary/20 dark:bg-accent/30 text-secondary dark:text-accent rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-base font-semibold text-secondary dark:text-accent mb-3">Data & Caching</h4>
                <div className="flex flex-wrap gap-2">
                  {['MongoDB', 'PostgreSQL', 'Prisma ORM', 'Redis'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary/20 dark:bg-accent/30 text-secondary dark:text-accent rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-base font-semibold text-secondary dark:text-accent mb-3">DevOps & Cloud</h4>
                <div className="flex flex-wrap gap-2">
                  {['AWS EC2 (Ubuntu)', 'Nginx', 'PM2', 'SSL', 'S3 Bucket'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary/20 dark:bg-accent/30 text-secondary dark:text-accent rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-base font-semibold text-secondary dark:text-accent mb-3">Integrations</h4>
                <div className="flex flex-wrap gap-2">
                  {['Razorpay', 'AI APIs', 'Real-time features'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary/20 dark:bg-accent/30 text-secondary dark:text-accent rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How I Work */}
        <div>
          <h3 className="text-2xl font-bold text-darkText dark:text-gray-100 mb-6 flex items-center gap-2">
            <Target className="w-6 h-6 text-secondary dark:text-accent" />
            How I Work
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <p className="text-darkText dark:text-gray-300 leading-relaxed">
                <span className="font-semibold text-secondary dark:text-accent">Product-oriented mindset</span> — I think in flows, failure cases, and scalability
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <p className="text-darkText dark:text-gray-300 leading-relaxed">
                <span className="font-semibold text-secondary dark:text-accent">Strong emphasis</span> on clean data models, API contracts, and system reliability
              </p>
            </div>
            <div className="bg-primary-bg dark:bg-gray-900/50 rounded-xl p-6 border border-accent/20 dark:border-gray-700">
              <p className="text-darkText dark:text-gray-300 leading-relaxed">
                <span className="font-semibold text-secondary dark:text-accent">Practical engineering</span> — Comfortable working independently or collaborating via Git-based workflows. Prefer practical decisions over buzzwords or over-engineering
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
