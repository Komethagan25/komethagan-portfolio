
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHtml5,
  faCss3Alt,
  faJs,
  faReact,
  faNodeJs,
  faGitAlt,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";

import {
  faCode,
  faServer,
  faDatabase,
  faWrench,
  faPuzzlePiece,
  faArrowUpRightFromSquare,
  faCloud,
  faCreditCard,
  faEnvelope,
  faFileExcel,
  faFire,
} from "@fortawesome/free-solid-svg-icons";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive interfaces and modern user experiences.",
    icon: faCode,
    skills: [
      { name: "HTML5", icon: faHtml5, color: "#E34F26" },
      { name: "CSS3", icon: faCss3Alt, color: "#1572B6" },
      { name: "JavaScript (ES6+)", icon: faJs, color: "#F7DF1E" },
      { name: "React.js", icon: faReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: faCode, color: "#06B6D4" },
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Developing server-side applications and RESTful APIs.",
    icon: faServer,
    skills: [
      { name: "Node.js", icon: faNodeJs, color: "#339933" },
      { name: "Express.js", icon: faServer, color: "#9CA3AF" },
      { name: "REST APIs", icon: faCode, color: "#38BDF8" },
    ],
  },
  {
    number: "03",
    title: "Database",
    description: "Working with databases, data storage, and queries.",
    icon: faDatabase,
    skills: [
      { name: "MongoDB", icon: faDatabase, color: "#47A248" },
      { name: "MongoDB Atlas", icon: faDatabase, color: "#47A248" },
      { name: "Mongoose ORM", icon: faDatabase, color: "#880000" },
      { name: "SQL (Basics)", icon: faDatabase, color: "#00758F" },
    ],
  },
  {
    number: "04",
    title: "Tools & Platforms",
    description: "Using development tools and platforms for project delivery.",
    icon: faWrench,
    skills: [
      { name: "Git", icon: faGitAlt, color: "#F05032" },
      { name: "GitHub", icon: faGithub, color: "#FFFFFF" },
      { name: "Postman", icon: faServer, color: "#FF6C37" },
      { name: "Vercel", icon: faCode, color: "#FFFFFF" },
      { name: "Render", icon: faCloud, color: "#46E3B7" },
    ],
  },
  {
    number: "05",
    title: "Integrations & Services",
    description: "Integrating external services and application features.",
    icon: faPuzzlePiece,
    skills: [
      { name: "Firebase Authentication", icon: faFire, color: "#FFCA28" },
      { name: "Razorpay Integration", icon: faCreditCard, color: "#3395FF" },
      { name: "Brevo API", icon: faEnvelope, color: "#0B996E" },
      { name: "Cloudinary", icon: faCloud, color: "#3448C5" },
      { name: "XLSX Data Parsing", icon: faFileExcel, color: "#217346" },
    ],
  },
];

function SkillCard({ group }) {
  return (
    <div className="group flex h-full min-h-260px flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-blue-500/5">

      {/* Card Heading */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="pt-1 font-mono text-xs tracking-widest text-gray-500">
            {group.number}
          </span>

          <div>
            <h3 className="text-lg font-semibold uppercase tracking-tight text-white">
              {group.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              {group.description}
            </p>
          </div>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-gray-400 transition-colors duration-300 group-hover:border-primary group-hover:text-lime-300">
          <FontAwesomeIcon icon={group.icon} />
        </div>
      </div>

      {/* Divider */}
      <div className="my-5 h-px w-full bg-border" />

      {/* Skill Tags */}
      <div className="flex flex-wrap content-start gap-2">
        {group.skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-2 border border-border bg-background px-3 py-2 text-xs text-gray-300 transition-all duration-200 hover:border-primary/50 hover:text-white"
          >
            {skill.icon && (
              <FontAwesomeIcon
                icon={skill.icon}
                className="text-sm"
                style={{ color: skill.color || "#9CA3AF" }}
              />
            )}

            <span>{skill.name}</span>
          </div>
        ))}
      </div>

      {/* Bottom Divider and Arrow */}
      <div className="mt-auto pt-5">
        <div className="flex items-center justify-end border-t border-border pt-4">
          <FontAwesomeIcon
            icon={faArrowUpRightFromSquare}
            className="text-sm text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
          />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="px-6 pb-24 pt-13 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 font-mono text-sm text-accent">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Technical Skills
          </h2>

          <p className="mt-4 max-w-2xl text-gray-400">
            Technologies and tools I use to build modern web applications
            and develop full-stack solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <SkillCard key={group.number} group={group} />
          ))}
        </div>

      </div>
    </section>
  );
}
