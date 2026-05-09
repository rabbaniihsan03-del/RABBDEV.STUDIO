"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const technologies = [
  {
    name: "HTML",
    icon: "H",
    color: "#E34F26",
    description: "Markup Language",
  },
  {
    name: "CSS",
    icon: "C",
    color: "#1572B6",
    description: "Styling",
  },
  {
    name: "JavaScript",
    icon: "JS",
    color: "#F7DF1E",
    description: "Programming",
  },
  {
    name: "TypeScript",
    icon: "TS",
    color: "#3178C6",
    description: "Type Safety",
  },
  {
    name: "React",
    icon: "R",
    color: "#61DAFB",
    description: "UI Library",
  },
  {
    name: "Next.js",
    icon: "N",
    color: "#FFFFFF",
    description: "Framework",
  },
  {
    name: "Tailwind CSS",
    icon: "T",
    color: "#06B6D4",
    description: "CSS Framework",
  },
  {
    name: "GSAP",
    icon: "G",
    color: "#88CE02",
    description: "Animations",
  },
]

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tech-title",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".tech-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".tech-card",
        { opacity: 0, scale: 0.8, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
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
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Tech Stack
          </span>
          <h2 className="tech-title text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Teknologi yang{" "}
            <span className="text-primary text-glow">Saya Gunakan</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Menggunakan teknologi modern dan terbaik untuk membangun website
            yang cepat, aman, dan mudah dimaintain.
          </p>
        </div>

        {/* Tech Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6"
        >
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="tech-card group glass rounded-2xl p-6 border-gradient transition-all duration-500 hover:scale-105 hover:glow-blue-soft cursor-pointer"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center text-2xl md:text-3xl font-bold transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${tech.color}15`,
                    color: tech.color,
                    boxShadow: `0 0 30px ${tech.color}20`,
                  }}
                >
                  {tech.icon}
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
                    {tech.name}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {tech.description}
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
