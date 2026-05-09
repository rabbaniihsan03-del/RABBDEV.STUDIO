"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    question: "Berapa lama pengerjaan website?",
    answer:
      "Waktu pengerjaan bervariasi tergantung kompleksitas project. Landing page sederhana bisa selesai dalam 3-5 hari kerja, sedangkan website dengan fitur kompleks membutuhkan 1-3 minggu. Kami akan memberikan estimasi waktu yang lebih akurat setelah diskusi kebutuhan Anda.",
  },
  {
    question: "Apakah website mobile friendly?",
    answer:
      "Ya, semua website yang kami buat 100% responsive dan mobile friendly. Website akan tampil sempurna di semua perangkat mulai dari smartphone, tablet, hingga desktop dengan berbagai ukuran layar.",
  },
  {
    question: "Bisa revisi berapa kali?",
    answer:
      "Jumlah revisi tergantung paket yang Anda pilih. Paket Basic mendapat 2x revisi, Paket Standard 5x revisi, dan Paket Premium unlimited revisi. Revisi mencakup perubahan minor pada desain dan konten.",
  },
  {
    question: "Apakah dapat domain dan hosting?",
    answer:
      "Ya, semua paket sudah termasuk domain .com dan hosting selama 1 tahun. Untuk tahun berikutnya, Anda bisa perpanjang sendiri atau kami bantu dengan biaya tambahan sesuai harga pasar.",
  },
  {
    question: "Bisa request design custom?",
    answer:
      "Tentu! Kami sangat terbuka dengan request custom design. Silakan sampaikan referensi atau konsep yang Anda inginkan, dan kami akan buatkan desain sesuai kebutuhan Anda. Paket Premium sangat cocok untuk custom design.",
  },
  {
    question: "Bagaimana sistem pembayarannya?",
    answer:
      "Sistem pembayaran kami adalah 50% DP di awal untuk memulai project, dan 50% sisanya setelah website selesai dan sesuai dengan kesepakatan. Kami menerima transfer bank dan e-wallet.",
  },
]

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-title",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".faq-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".faq-accordion",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".faq-accordion",
            start: "top 85%",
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
      id="faq"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            FAQ
          </span>
          <h2 className="faq-title text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            Pertanyaan yang{" "}
            <span className="text-primary text-glow">Sering Ditanyakan</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Temukan jawaban untuk pertanyaan umum seputar layanan pembuatan
            website kami.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion
            type="single"
            collapsible
            className="faq-accordion space-y-4"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass rounded-xl border-none px-6 data-[state=open]:glow-blue-soft transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary py-5 text-base md:text-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 text-sm md:text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
