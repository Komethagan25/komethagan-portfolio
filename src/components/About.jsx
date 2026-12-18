
import { motion } from 'framer-motion'

const details = [
    {
        label: 'EDUCATION',
        title: 'B.Sc Computer Science',
        subtitle: 'Govt Arts College, Chennai',
    },
    {
        label: 'CGPA',
        title: '8.28',
        suffix: '/ 10',
        // subtitle: '✓ First Class',
        highlight: true,
    },
    {
        label: 'LOCATION',
        title: 'Chennai, India',
        subtitle: 'Open to Relocation',
    },
    {
        label: 'AVAILABILITY',
        title: 'Immediate Joiner',
        subtitle: 'Full-Time Roles',
        highlight: true,
    },
]

function About() {
    return (
        <section id="about" className="scroll-mt-24 px-6 pt-5 pb-24 lg:px-10" >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="mx-auto max-w-7xl"
            >
                {/* Section heading */}
                <p className="mb-3 font-mono text-sm tracking-widest text-blue-400">
                    GET TO KNOW ME
                </p>

                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    About Me<span className="text-lime-400">.</span>
                </h2>

                <div className="mt-4 h-1 w-12 rounded-full bg-blue-500" />

                <h3 className="mt-8 text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                    I'm Komethagan, a Full Stack Developer.
                </h3>

                {/* Content layout */}
                <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">

                    {/* Left: About content */}
                    <div className="space-y-5 text-base leading-8 text-gray-300">

                        <p className="mt-5 text-base leading-8 text-gray-400">
                            I completed my B.Sc in Computer Science and have knowledge
                            of full-stack web development using the MERN stack. I enjoy
                            building responsive web applications and working with modern
                            technologies to create practical solutions.
                        </p>

                        <p className="mt-4 text-base leading-8 text-gray-400">
                            Currently looking for an entry-level Full Stack Developer
                            opportunity where I can apply my skills and continue growing
                            as a developer.
                        </p>
                    </div>

                    {/* Right: Information cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {details.map((item, index) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                className="rounded-2xl border border-gray-800 bg-gray-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
                            >
                                <p className="font-mono text-xs font-medium tracking-wider text-gray-500">
                                    {item.label}
                                </p>

                                <div className="mt-2 flex items-baseline gap-2">
                                    <h3
                                        className={`font-bold ${item.label === 'CGPA'
                                            ? 'text-2xl tracking-wide text-white'
                                            : 'text-sm text-white'
                                            }`}
                                    >
                                        {item.title}
                                    </h3>

                                    {item.suffix && (
                                        <span className="font-mono text-xs text-gray-500">
                                            {item.suffix}
                                        </span>
                                    )}
                                </div>

                                <p
                                    className={`mt-1 text-xs ${item.highlight
                                        ? 'font-medium text-emerald-400'
                                        : 'text-gray-400'
                                        }`}
                                >
                                    {item.subtitle}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    )
}

export default About
