"use client"

import { motion } from "framer-motion"
import { useTranslations, useLocale } from "next-intl"
import {
  Building2,
  Users,
  LayoutGrid,
  PieChart,
  Globe,
  Handshake,
  TrendingUp,
  Network,
} from "lucide-react"

// Services configuration with icons
const servicesConfig = [
  {
    id: "service1",
    icon: Building2,
    titleKey: "services.service1Title",
    descKey: "services.service1Desc",
  },
  {
    id: "service2",
    icon: Users,
    titleKey: "services.service2Title",
    descKey: "services.service2Desc",
  },
  {
    id: "service3",
    icon: LayoutGrid,
    titleKey: "services.service3Title",
    descKey: "services.service3Desc",
  },
  {
    id: "service4",
    icon: PieChart,
    titleKey: "services.service4Title",
    descKey: "services.service4Desc",
  },
  {
    id: "service5",
    icon: Globe,
    titleKey: "services.service5Title",
    descKey: "services.service5Desc",
  },
  {
    id: "service6",
    icon: Handshake,
    titleKey: "services.service6Title",
    descKey: "services.service6Desc",
  },
  {
    id: "service7",
    icon: TrendingUp,
    titleKey: "services.service7Title",
    descKey: "services.service7Desc",
  },
  {
    id: "service8",
    icon: Network,
    titleKey: "services.service8Title",
    descKey: "services.service8Desc",
  },
]

export function ServicesSection() {
  const t = useTranslations()
  const locale = useLocale()
  const isRTL = locale === "ar"

  return (
    <section id="services" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span 
            className={`text-sm font-semibold text-[#4B9FE1] uppercase tracking-wider block ${locale === "ar" ? "" : "text-center"}`}
            style={locale === "ar" ? { textAlign: "center" } : {}}
          >
            {t("services.sectionLabel")}
          </span>
          <h2 
            className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance ${locale === "ar" ? "" : "text-center"}`}
            style={locale === "ar" ? { textAlign: "center" } : {}}
          >
            {t("services.title")}
          </h2>
          <p
  className="
    mt-6
    mx-auto
    max-w-[720px]
    text-center
    text-lg
    leading-8
    text-muted-foreground
    text-balance
  "
>
            {t("services.subtitle")}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesConfig.map((service, index) => {
            const IconComponent = service.icon

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0, 51, 141, 0.1)" }}
                className="
group
relative
flex
flex-col
h-full
rounded-2xl
border
border-slate-200
bg-white
p-8
transition-all
duration-300
hover:-translate-y-2
hover:border-[#00338D]/20
hover:shadow-xl
"
              >
                {/* Icon Container */}
                <div className="mb-6 inline-block">
                  <div className="
flex
h-16
w-16
items-center
justify-center
rounded-2xl
bg-[#EEF5FF]
transition-colors
group-hover:bg-[#00338D]
">
                    <IconComponent
                      className="
h-8
w-8
text-[#00338D]
transition-colors
duration-300
group-hover:text-white
"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="min-h-[64px] text-xl font-semibold text-foreground">
                  {t(service.titleKey)}
                </h3>

                {/* Description */}
                <p className="mt-3 text-[15px] leading-7 text-muted-foreground flex-grow">
                  {t(service.descKey)}
                </p>

                {/* Hover Accent */}
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-[#00338D] to-[#4B9FE1] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
