
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {
  faLocationDot,
  faUser,
  faArrowRight,
  faDownload,
} from '@fortawesome/free-solid-svg-icons'

function Hero() {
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


          <h2 className="mt-4 bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent sm:text-4xl xl:text-5xl">
            Full Stack  Developer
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
    </section>
  )
}

export default Hero
