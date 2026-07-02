"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useTranslations, useLocale } from "next-intl"
import {
  Target,
  MapPin,
  Briefcase,
  TrendingUp,
} from "lucide-react"

export default function OurApproachSection() {
  const t = useTranslations()
  const locale = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const approaches = [
  {
    icon: Target,
    titleKey: "ourApproach.approach1Title",
    descriptionKey: "ourApproach.approach1Description",
  },
  {
    icon: MapPin,
    titleKey: "ourApproach.approach2Title",
    descriptionKey: "ourApproach.approach2Description",
  },
  {
    icon: Briefcase,
    titleKey: "ourApproach.approach3Title",
    descriptionKey: "ourApproach.approach3Description",
  },
  {
    icon: TrendingUp,
    titleKey: "ourApproach.approach4Title",
    descriptionKey: "ourApproach.approach4Description",
  },
]
  return (
    <section id="approach" className="py-24 bg-white" ref={ref} suppressHydrationWarning>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl mx-auto text-center"
        >
          <span className="text-sm font-semibold text-[#4B9FE1] uppercase tracking-wider">
            {t("ourApproach.sectionLabel")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-2">
            {t("ourApproach.title")}
          </h2>
          <p className="text-lg text-gray-600 mt-4">
            {t("ourApproach.subtitle")}
          </p>
        </motion.div>

        {/* Four-Card Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 + 0.1 * index }}
              className="h-full"
            >
              <div
                className={`bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow p-8 flex flex-col h-full ${
                  locale === "ar" ? "text-right" : ""
                }`}
              >
                <div className="flex items-start mb-4">
  <div className="w-12 h-12 rounded-xl bg-[#EEF6FD]center justify-center">
    <approach.icon className="w-6 h-6  text-[#00338D]"/>
  </div>
</div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {t(approach.titleKey)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t(approach.descriptionKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
