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
         <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
  {t("ourApproach.subtitle")}
</p>
        </motion.div>

        {/* Four-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 + 0.1 * index }}
              className="h-full"
            >
              <div
  className={`group h-full rounded-2xl bg-white border border-gray-200 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#00338D]/20 ${
    locale === "ar" ? "text-right" : ""
  }`}
>
                <div className="flex items-start mb-4">
  <div className="w-14 h-14 rounded-xl bg-[#DCEBFA] flex items-center justify-center mb-6 group-hover:bg-[#00338D] transition-colors duration-300">
  <approach.icon className="w-7 h-7 text-[#00338D] group-hover:text-white transition-colors duration-300" />
</div>
</div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {t(approach.titleKey)}
                </h3>
                <p className="text-muted-foreground leading-7 text-[15px]">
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
