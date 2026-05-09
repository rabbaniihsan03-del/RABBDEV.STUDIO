"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ArrowRight, Zap, Smartphone, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { icon: Zap, label: "cepat responsif" },
  { icon: Smartphone, label: "support tampilan mobile" },
  { icon: Palette, label: "design bisa request" },
]

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subheadlineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const floatingCardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1 }
      )
        .fromTo(
          subheadlineRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          statsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          floatingCardRef.current,
          { opacity: 0, x: 100 },
          { opacity: 1, x: 0, duration: 1 },
          "-=0.8"
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-accent/15 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <h1
              ref={headlineRef}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance"
            >
              Jasa Pembuatan website dan aplikasi sederhana{" "}
              <span className="text-primary text-glow">RabbDevv.studio</span>
            </h1>

            <p
              ref={subheadlineRef}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-pretty"
            >
              Membantu UMKM, brand,projek sekolah/kuliah , dan bisnis tampil profesional dengan website
              modern, cepat, dan premium.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => scrollToSection("#kontak")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg glow-blue animate-pulse-glow transition-all duration-300 hover:scale-105"
              >
                Konsultasi Gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#project")}
                className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary font-semibold px-8 py-6 text-lg transition-all duration-300"
              >
                Lihat Project
              </Button>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4"
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Floating Card */}
          <div ref={floatingCardRef} className="hidden lg:block relative">
            <div className="relative animate-float">
              {/* Main Card */}
              <div className="glass rounded-2xl p-8 border-gradient glow-blue-soft">
                <div className="space-y-6">
                  {/* Code Preview Mock */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-4 text-sm text-muted-foreground font-mono">
                      hallo ,lagi cari website buat bisnis kamu? atau mungkin buat tugas sekolah/kuliah? jangan khawatir
                    </span>
                  </div>
                  <div className="font-mono text-sm space-y-2">
                    <p>
                      <span className="text-primary">perkenalkan saya</span>{" "}
                      <span className="text-accent">{"{ RabbDevv.studio }"}</span>{" "}
                      <span className="text-primary">siap</span>{" "}
                      <span className="text-green-400">&quot;membantu dan siap joki &quot;</span>
                    </p>
                    <p>
                      <span className="text-primary">bikin</span>{" "}
                      <span className="text-accent">{"{ bisnis kamu terlihat }"}</span>{" "}
                      <span className="text-primary">lebih </span>{" "}
                      <span className="text-green-400">&quot;profesional&quot;</span>
                    </p>
                    <p className="text-muted-foreground">
                      {"// dan tugas kamu cepat selesai tanpa ribet :)"}
                    </p>
                    <p>
                      <span className="text-primary">tenang</span>{" "}
                      <span className="text-accent">untuk</span>{" "}
                      <span className="text-yellow-400">harga</span>
                      {"() {"}
                    </p>
                    <p className="pl-4">
                      <span className="text-primary">bisa</span>{" "}
                      <span className="text-accent">{"<bisik bisik tetangga>"}</span>
                    </p>
                    <p>{"}"}</p>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 glass rounded-xl flex items-center justify-center animate-pulse-glow" style={{ animationDelay: "0.5s" }}>
                <span className="text-2xl font-bold text-primary">yuks</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 glass rounded-xl flex items-center justify-center animate-pulse-glow" style={{ animationDelay: "1s" }}>
                <span className="text-xl font-bold text-accent">gazz</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-sm text-muted-foreground">scroll bawah</span>
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
