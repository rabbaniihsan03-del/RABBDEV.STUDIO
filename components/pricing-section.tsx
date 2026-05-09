"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

gsap.registerPlugin(ScrollTrigger)

const pricingPlans = [
  {
    name: "Joki Tugas Sekolah/Kuliah",
    price: "30 - 200",
    description: "Cocok untuk bisnis yang baru memulai",
    features: [
      "Landing Page 1 Halaman",
      "Design Responsive",
      "WhatsApp CTA Button",
      "Hosting 1 Tahun",
      "Domain .com",
      "Revisi 2x",
    ],
    popular: false,
    gradient: "from-slate-600 to-slate-800",
  },
  {
    name: "Standard",
    price: "500 - 1.5",
    description: "Paling populer untuk UMKM",
    features: [
      "Website Multi Section",
      "Animasi Modern",
      "SEO Basic Optimization",
      "Hosting 1 Tahun",
      "Domain .com",
      "Revisi 5x",
      "Form Kontak",
      "Integrasi Sosmed",
    ],
    popular: true,
    gradient: "from-primary to-accent",
  },
  {
    name: "Premium",
    price: "2.5",
    description: "Untuk bisnis yang ingin tampil maksimal",
    features: [
      "Custom Design Premium",
      "Animasi GSAP Premium",
      "Full Responsive Design",
      "Optimasi Performa",
      "SEO Advanced",
      "Hosting 1 Tahun",
      "Domain .com",
      "Revisi Unlimited",
      "Support 30 Hari",
      "Dashboard Admin",
    ],
    popular: false,
    gradient: "from-purple-600 to-pink-600",
  },
]



export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pricing-title",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".pricing-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".pricing-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const scrollToContact = () => {
    const element = document.querySelector("#kontak")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="harga"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Paket Harga
          </span>
          <h2 className="pricing-title text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Pilih Paket yang{" "}
            <span className="text-primary text-glow">Sesuai</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Harga transparan tanpa biaya tersembunyi. Pilih paket yang sesuai
            dengan kebutuhan bisnis Anda.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto"
        >
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card relative glass rounded-2xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] ${
                plan.popular
                  ? "border-2 border-primary glow-blue"
                  : "border-gradient"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1">
                  Paling Populer
                </Badge>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Paket {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-lg text-muted-foreground">Rp</span>
                  <span
                    className={`text-5xl font-bold ${
                      plan.popular ? "text-primary text-glow" : "text-foreground"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span className="text-lg text-muted-foreground">juta</span>
                </div>
              </div>

              

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular ? "bg-primary" : "bg-primary/20"
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${
                          plan.popular ? "text-primary-foreground" : "text-primary"
                        }`}
                      />
                    </div>
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToContact}
                className={`w-full py-6 font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground glow-blue-soft"
                    : "bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-primary/30"
                }`}
              >
                Pilih Paket {plan.name}
              </Button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-muted-foreground mt-12">
          * Harga dapat disesuaikan dengan kebutuhan dan kompleksitas project
        </p>
      </div>
    </section>
  )
}
