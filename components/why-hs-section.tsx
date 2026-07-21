"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { useTranslations, useLocale } from "next-intl"
import { MapPin, Network, Lightbulb, Compass, Users } from "lucide-react"

const benefitIcons = [MapPin, Network, Lightbulb, Compass, Users]

function AnimatedCounter({ value, suffix, isText }: { value: number; suffix: string; isText?: boolean }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView && !isText) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value, isText])

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-[#00338D]">
      {isText ? suffix : `${count}${suffix}`}
    </span>
  )
}

export function WhyHSSection() {
  const t = useTranslations()
  const locale = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { value: 100, suffix: "+", label: t("whyHS.stat1Label"), isText: false },
    { value: 50, suffix: "+", label: t("whyHS.stat2Label"), isText: false },
    { value: 10, suffix: "+", label: t("whyHS.stat3Label"), isText: false },
    { value: 0, suffix: "GCC", label: t("whyHS.stat4Label"), isText: true },
  ]

  const benefits = [
    {
      icon: benefitIcons[0],
      titleKey: "whyHS.benefit1Title",
      descKey: "whyHS.benefit1Desc",
    },
    {
      icon: benefitIcons[1],
      titleKey: "whyHS.benefit2Title",
      descKey: "whyHS.benefit2Desc",
    },
    {
      icon: benefitIcons[2],
      titleKey: "whyHS.benefit3Title",
      descKey: "whyHS.benefit3Desc",
    },
    {
      icon: benefitIcons[3],
      titleKey: "whyHS.benefit4Title",
      descKey: "whyHS.benefit4Desc",
    },
    {
      icon: benefitIcons[4],
      titleKey: "whyHS.benefit5Title",
      descKey: "whyHS.benefit5Desc",
    },
  ]

  return (
    <section id="why-hs" className="py-24 bg-[#F8F9FB]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <span 
            className={`text-sm font-semibold text-[#4B9FE1] uppercase tracking-wider block ${locale === "ar" ? "" : "text-center"}`}
            style={locale === "ar" ? { textAlign: "center" } : {}}
          >
            {t("whyHS.sectionLabel")}
          </span>
          <h2 
            className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance ${locale === "ar" ? "" : "text-center"}`}
            style={locale === "ar" ? { textAlign: "center" } : {}}
          >
            {t("whyHS.title")}
          </h2>
          <p className="mx-auto max-w-2xl text-center text-lg leading-8 text-muted-foreground">
            {t("whyHS.subtitle")}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group flex flex-col h-full p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} isText={stat.isText} />
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.titleKey}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + 0.1 * index }}
              className={`
group
p-6
bg-white
rounded-2xl
shadow-sm
hover:shadow-md
transition-all
duration-300
flex
flex-col
h-full
lg:col-span-2
${index === 3 ? "lg:col-start-2" : ""}
${index === 4 ? "lg:col-start-4" : ""}
`}
            >
              <div className="w-14 h-14 rounded-xl bg-[#DCEBFA] flex items-center justify-center mb-4 group-hover:bg-[#00338D] transition-colors">
                <benefit.icon className="w-6 h-6 text-[#00338D] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-3">{t(benefit.titleKey)}</h3>
              <p className="mt-auto text-muted-foreground text-sm leading-relaxed">{t(benefit.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
