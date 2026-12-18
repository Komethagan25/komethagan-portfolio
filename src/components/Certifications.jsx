
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {
    faFilePdf,
    faExternalLinkAlt,
    faArrowRight,
    faXmark,
} from '@fortawesome/free-solid-svg-icons'

const certificates = [
    {
        title: 'Full Stack MERN Development Bootcamp',
        issuer: 'EMC',
        type: 'Certificate of Excellence',
        date: '14 June 2026',
        image: '/images/certificates/mern-bootcamp.jpg',
        file: '/certificates/mern-bootcamp.pdf',
    },
    {
        title: 'Prompt Engineering Course',
        issuer: 'EMC',
        type: 'Certificate of Excellence',
        date: '11 March 2026',
        image: '/images/certificates/prompt-engineering.jpg',
        file: '/certificates/prompt-engineering.pdf',
    },
    {
        title: 'Generative AI with IBM SkillsBuild',
        issuer: 'TNSDC · SmartBridge · IBM',
        type: 'Certificate of Achievement',
        date: '',
        image: '/images/certificates/generative-ai-ibm.jpg',
        file: '/certificates/generative-ai-ibm.pdf',
    },
]

function CertificateCard({ certificate, index, onView }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-blue-500/10"
        >
            {/* Certificate preview placeholder */}
            {/* <div className="mb-4 flex aspect-4/3 items-center justify-center overflow-hidden rounded-lg border border-border bg-background">
        <div className="flex flex-col items-center gap-3 text-center">
          <FontAwesomeIcon
            icon={faFilePdf}
            className="text-4xl text-primary"
          />
          <p className="font-mono text-xs tracking-widest text-gray-500">
            CERTIFICATE PDF
          </p>
        </div>
      </div> */}

            <div className="mb-4 aspect-4/3 overflow-hidden rounded-lg border border-border bg-background">
                <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            <p className="mb-2 text-xs font-semibold text-accent">
                {certificate.type}
            </p>

            <h3 className="mb-2 text-base font-bold text-white transition-colors duration-300 group-hover:text-lime-400">
                {certificate.title}
            </h3>

            <p className="mb-1 text-sm text-gray-400">
                {certificate.issuer}
            </p>

            {certificate.date && (
                <p className="mb-4 text-xs text-gray-500">
                    Awarded on {certificate.date}
                </p>
            )}

            <button
                onClick={() => onView(certificate)}
                className="mt-3 flex items-center gap-2 border-t border-border pt-3 text-sm font-medium text-primary transition-colors hover:text-accent"
            >
                View Certificate
                <FontAwesomeIcon icon={faExternalLinkAlt} />
            </button>
        </motion.article>
    )
}

export default function Certifications() {
    const [selectedCertificate, setSelectedCertificate] = useState(null)

    const handleViewAll = () => {
        document.getElementById('certificate-gallery')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
        })
    }

    return (
        <section
            id="certifications"
            className="scroll-mt-24 px-6 py-24 lg:px-10 pt-10"
        >
            <div className="mx-auto max-w-7xl">

                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.7fr] lg:items-center pt-2">

                    {/* Left: Introduction */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="mb-3 font-mono text-sm tracking-widest text-accent">
                            PROFESSIONAL DEVELOPMENT
                        </p>

                        <h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">
                            My Certificates
                            <span className="text-lime-400">.</span>
                        </h2>

                        <p className="mb-7 max-w-md leading-7 text-gray-400">
                            A collection of certifications and courses I have completed
                            to strengthen my technical knowledge and development skills.
                        </p>

                        <button
                            onClick={handleViewAll}
                            className="group flex items-center gap-3 border border-lime-500 px-5 py-3 text-sm font-semibold text-lime-400 transition-all duration-300 hover:text-primary hover:border-primary"
                        >
                            View All
                            <FontAwesomeIcon
                                icon={faArrowRight}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </button>
                    </motion.div>

                    {/* Right: Certificate Cards */}
                    <div
                        id="certificate-gallery"
                        className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
                    >
                        {certificates.map((certificate, index) => (
                            <CertificateCard
                                key={certificate.title}
                                certificate={certificate}
                                index={index}
                                onView={setSelectedCertificate}
                            />
                        ))}
                    </div>

                </div>
            </div>

            {/* Same-page PDF Viewer */}
            {selectedCertificate && (
                <div
                    className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedCertificate(null)}
                >
                    <div
                        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border bg-card"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-4 border-b border-border p-4">
                            <div>
                                <h3 className="font-semibold text-white">
                                    {selectedCertificate.title}
                                </h3>
                                <p className="mt-1 text-xs text-gray-400">
                                    {selectedCertificate.issuer}
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedCertificate(null)}
                                aria-label="Close certificate preview"
                                className="rounded-lg border border-border px-3 py-2 text-gray-300 transition-colors hover:border-primary hover:text-primary"
                            >
                                <FontAwesomeIcon icon={faXmark} />
                            </button>
                        </div>

                        <iframe
                            src={selectedCertificate.file}
                            title={selectedCertificate.title}
                            className="min-h-0 w-full flex-1 bg-white"
                        />
                    </div>
                </div>
            )}

        </section>
    )
}
