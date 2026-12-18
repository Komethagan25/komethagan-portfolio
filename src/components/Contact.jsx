
import { motion } from "framer-motion";
import {
  faEnvelope,
  faArrowUpRightFromSquare,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const contactLinks = [
  {
    name: "GITHUB",
    href: "https://github.com/Komethagan25",
    icon: faGithub,
    external: true,
  },
  {
    name: "LINKEDIN",
    href: "https://www.linkedin.com/in/komethagan/",
    icon: faLinkedin,
    external: true,
  },
  {
    name: "DOWNLOAD RESUME",
    href: "/resume.pdf",
    icon: faDownload,
    download: true,
  },
];

function Contact() {
  return (
    <section id="contact" className="px-5 py-10 lg:px-10 pt-15">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {/* Heading */}
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's build
            <br />
            <span className="text-primary">
              something together
            </span>
            <span className="text-lime-400">.</span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-2xl font-medium leading-8 text-gray-400 sm:text-lg">
            I'm currently available for full-time opportunities.
            Feel free to reach out for job opportunities or
            professional discussions.
          </p>

          {/* Direct Email */}
          <div className="mt-12">
            <p className="mb-4 font-mono text-xs font-semibold tracking-[0.2em] text-gray-500">
              CONTACT DIRECTLY
            </p>

            <a
              href="mailto:komethagan12@gmail.com"
              className="group inline-flex items-center gap-3 text-lg font-medium text-white transition-colors duration-300 hover:text-primary sm:text-xl"
            >
              <FontAwesomeIcon
                icon={faEnvelope}
                className="text-primary"
              />

              <span>komethagan12@gmail.com</span>

              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className="text-sm text-gray-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-300"
              />
            </a>
          </div>

          {/* Divider */}
          <div className="my-12 h-px w-full bg-border" />

          {/* Social and Resume Links */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                download={link.download ? "Komethagan-Resume.pdf" : undefined}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group flex items-center justify-center gap-3 border border-border px-4 py-4 text-sm font-semibold tracking-wide text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary/10 hover:text-primary"
              >
                <FontAwesomeIcon
                  icon={link.icon}
                  className="text-base"
                />

                <span>{link.name}</span>

                {link.external && (
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="text-xs opacity-50 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                  />
                )}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
