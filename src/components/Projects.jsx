
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {
  faGithub,
} from '@fortawesome/free-brands-svg-icons'

import {
  faExternalLinkAlt,
  faCode,
} from '@fortawesome/free-solid-svg-icons'

const projects = [
  {
    title: 'KO Kart',
    category: 'Full Stack E-Commerce',
    image: '/images/kokart.png',
    description:
      'A full-stack e-commerce application featuring user authentication, shopping cart, wishlist, checkout, order management, reviews and live order tracking.',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Firebase',
      'JWT',
      'Razorpay',
      'Cloudinary',
      'Tailwind CSS',
    ],
    github: 'https://github.com/Komethagan25/Kokart-Ecommerce-website',
    live: 'https://kokart-ecommerce-website-1gra.vercel.app',
  },
  {
    title: 'Bulk Mail',
    category: 'Bulk Email Application',
    image: '/images/bulkmail.png',
    description:
      'A MERN stack bulk email application with Excel file upload and Brevo API integration to simplify sending emails to multiple recipients.',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Brevo API',
      'XLSX',
    ],
    github: 'https://github.com/Komethagan25/bulkmail-app',
    live: 'https://bulkmail-app-three.vercel.app',
  },
  {
    title: 'EduTutor AI',
    category: 'IBM Project',
    image: '/images/edututor.png',
    description:
      'A Python-based AI education project developed as part of an IBM project. The repository includes the application source code and project documentation.',
    tech: ['Python', 'AI'],
    github: 'https://github.com/Komethagan25/IBM-Project',
    live: '',
  },
  {
    title: 'Nostra',
    category: 'E-Commerce Website',
    image: '/images/nostra.png',
    description:
      'A responsive fashion e-commerce website showcasing new arrivals, popular products, brand highlights and promotional offers with interactive shopping sections.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Komethagan25/Nostra-E-commerce-website-',
    live: 'https://komethagan25.github.io/Nostra-E-commerce-website-/',
  },
  {
    title: 'Greenden',
    category: 'Plant E-Commerce Website',
    image: '/images/greenden.png',
    description:
      'A responsive plant-themed e-commerce landing page featuring product sections, a mobile-friendly navigation bar, attractive layouts and interactive hover effects.',
    tech: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/Komethagan25/Greenden-Tailwind',
    live: 'https://komethagan25.github.io/Greenden-Tailwind/',
  },
  {
    title: 'Udemy Clone',
    category: 'Learning Platform UI',
    image: '/images/udemy.png',
    description:
      'A front-end recreation of the Udemy homepage featuring navigation, course categories, promotional banners, recommended courses and popular course sections.',
    tech: ['HTML5', 'CSS3'],
    github: 'https://github.com/Komethagan25/Udemy-Clone-Project',
    live: 'https://komethagan25.github.io/Udemy-Clone-Project/',
  },
]

function ProjectCard({ project, index }) {
  const reverseLayout = index % 2 !== 0

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group grid overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:scale-[1.02] hover:border-primary/50 hover:shadow-xl hover:shadow-blue-500/10 lg:min-h-108 lg:grid-cols-2"
    >
      {/* Project Content */}
      <div
        className={`order-1 flex flex-col justify-center p-6 md:p-8 ${
          reverseLayout ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <p className="mb-3 text-sm font-semibold text-accent">
          Featured Project
        </p>

        <h3 className="mb-5 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-lime-400 md:text-3xl">
          {project.title} – {project.category}
        </h3>

        <p className="mb-5 rounded-xl border border-border bg-background/70 p-4 text-sm leading-7 text-gray-300">
          {project.description}
        </p>

        <div className="mb-5">
          <p className="mb-3 font-mono text-xs tracking-widest text-gray-500">
            BUILT WITH
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-xs text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto flex gap-5 pt-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-[#f4eded]"
            >
              <FontAwesomeIcon icon={faGithub} />
              GitHub
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-lime-500"
            >
              <FontAwesomeIcon icon={faExternalLinkAlt} />
              Live Demo
            </a>
          )}
        </div>
      </div>

      {/* Project Screenshot */}
      <div
        className={`relative order-2 min-h-64 overflow-hidden bg-slate-900 p-3 lg:min-h-0 ${
          reverseLayout ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-background">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} website screenshot`}
              className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full min-h-64 w-full flex-col items-center justify-center gap-3 text-gray-500">
              <FontAwesomeIcon icon={faCode} className="text-4xl text-primary" />
              <p className="text-sm font-medium">Project Preview</p>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 px-6 pt-2 pb-10 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-left">
          <p className="mb-3 font-mono text-sm tracking-widest text-accent">
            WHAT I'VE BUILT
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Featured Projects
            <span className="text-primary">.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-gray-400">
            A collection of web applications and projects I've developed
            using modern technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
