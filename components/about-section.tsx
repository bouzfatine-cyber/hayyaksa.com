"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useTranslations, useLocale } from "next-intl"
import { MapPin, Network, Compass, HeartHandshake } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  const t = useTranslations()
  const locale = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const pillars = [
    {
      icon: MapPin,
      titleKey: "aboutUs.pillar1Title",
      descKey: "aboutUs.pillar1Desc",
    },
    {
      icon: Network,
      titleKey: "aboutUs.pillar2Title",
      descKey: "aboutUs.pillar2Desc",
    },
    {
      icon: Compass,
      titleKey: "aboutUs.pillar3Title",
      descKey: "aboutUs.pillar3Desc",
    },
    {
      icon: HeartHandshake,
      titleKey: "aboutUs.pillar4Title",
      descKey: "aboutUs.pillar4Desc",
    },
  ]

  return (
    <section id="about" className="py-32 bg-[#F8F9FB]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="space-y-20">
          {/* Image */}
          <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8 }}
  className="relative"
>
  <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
    <Image
  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/meeting%20room%20about%20us-HUImJyyzyYnydqTYazHcC9mdOYC4vf.png"
  alt="H&S Executive Boardroom with Riyadh skyline view"
  width={1400}
  height={800}
  className="w-full h-[520px] object-cover transition-transform duration-700 group-hover:scale-105"
/>
  </div>

  <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-br from-[#00338D] to-[#4B9FE1] rounded-3xl -z-10" />
</motion.div>

          {/* Content */}
          <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="max-w-4xl mx-auto text-center"
>
            <span className="text-sm font-semibold text-[#4B9FE1] uppercase tracking-wider">
              {t("aboutUs.sectionLabel")}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-center text-balance">
  {t("aboutUs.title")}
</h2>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-center text-muted-foreground mb-8">
              {t("aboutUs.para1")}
            </p>
            <p className="mx-auto max-w-3xl leading-8 text-center text-muted-foreground mb-12">
              {t("aboutUs.para2")}
            </p>

            {/* Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + 0.1 * index }}
                  className={`
  ${
    locale === "ar"
      ? "flex-row-reverse text-right"
      : "text-left"
  }
  flex items-start gap-4
  rounded-2xl
  bg-white
  p-6
  shadow-sm
  hover:shadow-lg
  transition-all
  duration-300
`}
                >
                  <div className="w-12 h-12 rounded-lg bg-[#DCEBFA] flex items-center justify-center flex-shrink-0">
                    <pillar.icon className="w-6 h-6 text-[#00338D]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {t(pillar.titleKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {t(pillar.descKey)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}