"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useLocale, useTranslations } from "next-intl"
import { Linkedin, Mail, Phone, MessageCircle } from "lucide-react"
import Image from "next/image"

export function Footer() {
  const t = useTranslations()
  const locale = useLocale()

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/hayyak-solutions",
      label: "LinkedIn",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/966511047242",
      label: "WhatsApp",
    },
    {
      icon: Mail,
      href: "mailto:info@hayyaksa.com",
      label: "Email",
    },
    {
      icon: Phone,
      href: "tel:+966511047242",
      label: "Phone",
    },
  ]

  return (
    <footer className="bg-[#00338D] text-white" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 md:py-10">
        {/* Main Footer Grid */}
        <div
  className={`grid grid-cols-1 md:grid-cols-4 gap-8 ${
    locale === "ar" ? "text-right" : "text-left"
  }`}
>
          {/* Brand — full width above navigation columns */}
       <div className="md:col-span-4 mb-6 text-center">
            <Link href="/" className="flex justify-center mb-3">
               <div className="h-12 w-fit">
  <Image
    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo-rmj25DNHKbxaX098OEXcFYJgEV3ayM.png"
    alt="H&S - Hayyak & Solutions"
    width={200}
    height={80}
    className="h-8 w-auto brightness-0 invert"
  />
</div>
            </Link>
            <p className="text-white/70 text-sm leading-6 mb-4 max-w-md mx-auto">
              {t("footer.companyDesc")}
            </p>
            <div className="flex justify-center items-center gap-3 mt-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="md:col-span-4 border-t border-white/10 mt-6 mb-6"></div>

          {/* Company */}
          <div className={locale === "ar" ? "md:order-5" : "md:order-2"}>
            <h4 className="text-base font-semibold uppercase tracking-wide mb-3">{t("footer.navigation")}</h4>
            <ul className="space-y-1">
              <li>
                <Link
                  href={`/${locale}/#about`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("navbar.aboutUs")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#why-hs`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("navbar.whyChooseUs")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#industries`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("navbar.industries")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#contact`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("navbar.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className={locale === "ar" ? "md:order-4" : "md:order-3"}>
            <h4 className="text-base font-semibold uppercase tracking-wide mb-3">{t("footer.services")}</h4>
            <ul className="space-y-1">
              <li>
                <Link
                  href={`/${locale}/#services`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("services.service1Title")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#services`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("services.service2Title")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#services`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("services.service3Title")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#services`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("services.service4Title")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Links */}
          <div className={locale === "ar" ? "md:order-3" : "md:order-4"}>
           <h4 className="text-base font-semibold uppercase tracking-wide mb-3">
  {t("footer.contactTitle")}
</h4>
            <ul className="space-y-1">
              <li>
                <Link
                  href={`/${locale}/#contact`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.contactUs")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#contact`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.riyadhOffice")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#contact`}
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.scheduleCall")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className={locale === "ar" ? "md:order-2" : "md:order-5"}>
            <h4 className="text-base font-semibold uppercase tracking-wide mb-3">{t("footer.legal")}</h4>
            <ul className="space-y-1">
              <li>
                <Link
                  href="#"
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.terms")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-xs text-white/70 hover:text-white transition-colors"
                >
                  {t("footer.cookies")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/15 pt-4 mt-6 text-center footer-copyright">
          <p className="text-sm text-white/60" style={{ textAlign: "center" }}>{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  )
}