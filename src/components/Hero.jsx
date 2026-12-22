
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'

import {
  faLocationDot,
  faUser,
  faArrowRight,
  faDownload,
  faChevronDown,
} from '@fortawesome/free-solid-svg-icons'

function Hero() {

  const roles = [
    'Full Stack Web Developer',
    'Software Engineer',
    'React.js Developer',
    'Frontend Developer',
  ]

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]

    const speed = isDeleting ? 45 : 90

    // Wait 2 seconds 
    const delay =
      !isDeleting && displayText === currentRole
        ? 2000
        : speed

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.substring(0, displayText.length + 1))
        } else {
          setIsDeleting(true)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.substring(0, displayText.length - 1))
        } else {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-25 lg:px-10"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Left: Introduction */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          {/* Availability */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm font-medium text-green-400">
              Available for opportunities
            </span>
          </div>

          <p className="mb-3 text-lg font-medium text-gray-400">
            Hello, I'm
          </p>

          <h1 className="text-4xlxl font-extrabold tracking-tight text-white sm:text-6xl xl:text-7xl">
            Komethagan
            <span className="text-lime-400">.</span>T

          </h1>


          <h2 className="min-h-20 mt-4 bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent sm:text-4xl md:text-5xl">
            {displayText}
            <span className="ml-1 animate-pulse text-accent"> |</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            I build modern, responsive web applications using the MERN stack,
            turning ideas into practical digital experiences.
          </p>

          {/* Location */}
          <div className="mt-5 flex items-center gap-2 text-gray-400">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="text-blue-400"
            />
            <span className="text-sm">
              Chennai, Tamil Nadu, India
            </span>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-blue-500"
            >
              View Projects

              <FontAwesomeIcon
                icon={faArrowRight}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-xl border border-gray-700 px-6 py-3.5 font-semibold text-gray-200 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
            >
              Download Resume

              <FontAwesomeIcon icon={faDownload} />
            </a>
          </div>
        </motion.div>

        {/* Right: Rectangular Profile Image Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative w-full max-w-md">

            {/* Outer image border */}
            <div className="relative border border-gray-600/70 bg-card p-3 shadow-2xl shadow-black/30 transition-all duration-500 hover:border-blue-500/60">

              {/* Temporary image placeholder */}
              <div className="flex h-86 items-center justify-center overflow-hidden bg-linear-to-br from-gray-800 via-gray-900 to-blue-950 sm:h-100 lg:h-116">
                <img
                  src="/images/profile.jpg"
                  alt="Komethagan"
                  className="h-full w-full object-cover"
                />

              </div>


            </div>

            {/* Decorative top-right corner */}
            <div className="pointer-events-none absolute -right-2 -top-2 h-16 w-16 border-r-2 border-t-2 border-blue-500" />

            {/* Decorative bottom-left corner */}
            <div className="pointer-events-none absolute -bottom-2 -left-2 h-16 w-16 border-b-2 border-l-2 border-cyan-400" />

          </div>
        </motion.div>

      </div>
      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
      >
        <span className="text-[10px] font-mono tracking-[0.25em] text-gray-500">
          SCROLL TO EXPLORE
        </span>

        <div className="flex h-12 w-7 justify-center rounded-full border-2 border-blue-400/70 p-1">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="h-2 w-2 rounded-full bg-cyan-400"
          />
        </div>
      </motion.a>
    </section>
  )
}

export default Hero
