"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Palette, Search, Smartphone, Zap, Sparkles } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Palette,
    title: "Design sudah pasti modern",
    description: "Desain yang mengikuti tren terbaru dan terlihat premium",
  },
  {
    icon: Search,
    title: "Price",
    description: "website modern dengan harga ramah dompet tentunya",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description: "Tampilan sempurna di semua perangkat dan ukuran layar",
  },
  {
    icon: Zap,
    title: "Fast Loading",
    description: "Performa optimal dengan loading cepat",
  },
  {
    icon: Sparkles,
    title: "UI/UX Premium",
    description: "siap membuat pelanggan nyaman dengan pengalaman website yang menyenangkan",
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-title",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".about-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".about-description",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: {
            trigger: ".about-description",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".feature-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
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

  return (
    <section
      ref={sectionRef}
      id="tentang"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/3 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Tentang jasa kami
          </span>
          <h2 className="about-title text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Pusing proyek IT,Dikejar DEADLINE,promosi bisnis kurang modern?{" "}
            <span className="text-primary text-glow">tenang ada kami</span>
          </h2>
          <p className="about-description text-lg text-muted-foreground text-pretty">
            RabbDev.studio siap membantu bisnis dan UMKM memiliki website modern yang cepat,
            responsive, dan meningkatkan kepercayaan pelanggan, Dengan
            pengalaman dalam pengembangan web dan desain UI/UX modern,siap bikin tugas sekolah dan kuliah kamu sat set,
             setiap project dikerjakan dengan standar kualitas tinggi.            
          </p>
        </div>

        {/* Feature Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card group glass rounded-2xl p-6 border-gradient transition-all duration-500 hover:scale-105 hover:glow-blue-soft"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
