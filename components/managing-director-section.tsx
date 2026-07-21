"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useTranslations, useLocale } from "next-intl"
import Image from "next/image"

export function ManagingDirectorSection() {
  const t = useTranslations()
  const locale = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
<section className="relative py-24 overflow-hidden" ref={ref}>
  {/* Gradient Background */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#00338D] via-[#0047B3] to-[#001A4D]" />

  {/* Soft Glow Effect */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[#4B9FE1]/15 blur-3xl" />

  {/* Content */}
  <div className="relative z-10">
    <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Single Column Layout - Centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={locale === "ar" ? "text-center" : ""}
        >
          {/* Label */}
          <span 
            className={`text-sm font-semibold text-[#4B9FE1] uppercase tracking-wider block ${locale === "ar" ? "" : "text-center"}`}
            style={locale === "ar" ? { textAlign: "center" } : {}}
          >
            {t("managingDirector.sectionLabel")}
          </span>

          {/* Title */}
          <h2 
            className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-12 text-balance ${locale === "ar" ? "" : "text-center"}`}
            style={locale === "ar" ? { textAlign: "center" } : {}}
          >
            {t("managingDirector.messageTitle")}
          </h2>

          {/* Image - Large, Centered, Premium Styling */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mb-10"
          >
            <div className="relative max-w-sm mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/10">
                <a
                  href="https://www.linkedin.com/in/mostafa-aouich-business-consultant/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mostafa-51xHUepPEIh9M7lBZp1pWErBakoeqX.png"
                    alt={t("managingDirector.name")}
                    width={400}
                    height={500}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </a>
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-[#4B9FE1]/30 rounded-2xl -z-10" />
              <div className="absolute -top-3 -left-3 w-full h-full border-2 border-[#4B9FE1]/20 rounded-2xl -z-10" />
            </div>
          </motion.div>

          {/* Name */}
          <motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6, delay: 0.4 }}
  className="text-center mb-14"
>
  <h3 className="font-serif text-3xl text-white">
    {t("managingDirector.name")}
  </h3>

  <p className="mt-2 text-[#4B9FE1] font-medium">
    {t("managingDirector.role")}
  </p>

  <p className="text-white/60 text-sm">
    {t("managingDirector.company")}
  </p>

  <div
  className={`mt-8 max-w-2xl mx-auto ${
    locale === "ar"
      ? "border-r-4 border-[#4B9FE1] pr-6 text-right"
      : "border-l-4 border-[#4B9FE1] pl-6 text-left"
  }`}
>
  <p className="text-xl italic text-white">
    "{t("managingDirector.leadershipQuote")}"
  </p>
</div>
</motion.div>

          {/* Message Text - Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="max-w-3xl mx-auto space-y-8 text-center">
  <p className="text-xl leading-9 text-white/90">
    {t("managingDirector.messageP1")}
  </p>

  <p className="text-xl leading-9 text-white/80">
    {t("managingDirector.messageP2")}
  </p>
</div>
          </motion.div>
        </motion.div>
      </div>
       </div>
    </section>
  )
}