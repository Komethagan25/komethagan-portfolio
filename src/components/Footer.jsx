
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">

        {/* Copyright */}
        <p className="text-center text-sm text-gray-500">
          © 2026 <span className="font-medium text-gray-300">Komethagan T.</span>
          {" "}All rights reserved.
        </p>

        {/* Built With */}
        <p className="text-sm text-gray-500">
          Built with <span className="text-primary">React</span> &{" "}
          <span className="text-primary">Tailwind CSS</span>
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Komethagan25"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-400 transition-colors duration-300 hover:text-primary"
          >
            <FontAwesomeIcon icon={faGithub} className="text-xl" />
          </a>

          <a
            href="https://www.linkedin.com/in/komethagan/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 transition-colors duration-300 hover:text-primary"
          >
            <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
