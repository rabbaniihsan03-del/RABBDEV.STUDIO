"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: "Website Ayam Geprek",
    category: "Restaurant",
    description:
      "Landing page modern untuk restoran ayam geprek dengan menu digital dan pemesanan online.",
    tags: ["Next.js", "Tailwind CSS", "Responsive"],
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Landing Page Coffee Shop",
    category: "Cafe",
    description:
      "Website elegan untuk coffee shop dengan galeri produk dan integrasi sosial media.",
    tags: ["React", "GSAP", "Modern UI"],
    gradient: "from-amber-600 to-yellow-700",
  },
  {
    title: "Website Clothing Brand",
    category: "Fashion",
    description:
      "E-commerce landing page untuk brand fashion dengan katalog produk yang menarik.",
    tags: ["TypeScript", "Next.js", "Premium"],
    gradient: "from-purple-600 to-pink-500",
  },
]

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-title",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".project-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 60 },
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

  return (
    <section
      ref={sectionRef}
      id="project"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Portfolio
          </span>
          <h2 className="project-title text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Project{" "}
            <span className="text-primary text-glow">Terbaru</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Beberapa project website yang telah saya kerjakan dengan standar
            kualitas tinggi dan desain modern.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group glass rounded-2xl overflow-hidden border-gradient transition-all duration-500 hover:scale-[1.02] hover:glow-blue-soft"
            >
              {/* Project Image Placeholder */}
              <div
                className={`relative h-48 md:h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass-light rounded-xl p-4 md:p-6">
                    <span className="text-xl md:text-2xl font-bold text-white">
                      {project.title}
                    </span>
                  </div>
                </div>
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <Button
                    variant="secondary"
                    className="bg-white/90 text-primary hover:bg-white font-medium"
                  >
                    Lihat Website
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <span className="text-xs text-primary font-medium uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold mt-2 mb-3 text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
