"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Star, Quote } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Owner Ayam Geprek Mantap",
    avatar: "BS",
    rating: 5,
    comment:
      "Website yang dibuat sangat profesional dan modern. Pelanggan saya jadi lebih mudah memesan online. Penjualan meningkat 40%!",
  },
  {
    name: "Sarah Anggraeni",
    role: "Founder Kopi Nusantara",
    avatar: "SA",
    rating: 5,
    comment:
      "Desainnya elegan dan loading-nya cepat. Tim rabbdev sangat responsif dan hasil kerjanya memuaskan. Highly recommended!",
  },
  {
    name: "Ahmad Rizki",
    role: "CEO Urban Clothing",
    avatar: "AR",
    rating: 5,
    comment:
      "Website e-commerce kami jadi terlihat premium. Pengalaman berbelanja pelanggan jauh lebih baik. Terima kasih rabbdev!",
  },
]

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-title",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".testimonial-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".testimonial-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/3 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Testimoni
          </span>
          <h2 className="testimonial-title text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Apa Kata{" "}
            <span className="text-primary text-glow">Klien Kami</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Kepuasan klien adalah prioritas utama kami. Berikut testimoni dari
            beberapa klien yang telah bekerja sama dengan kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card glass rounded-2xl p-6 md:p-8 border-gradient transition-all duration-500 hover:scale-[1.02] hover:glow-blue-soft"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-primary/30" />
              </div>

              {/* Comment */}
              <p className="text-foreground/90 mb-6 leading-relaxed text-pretty">
              &quot;{testimonial.comment}&quot;
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-500 text-yellow-500"
                  />
                ))}
              </div>

              {/* Profile */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
