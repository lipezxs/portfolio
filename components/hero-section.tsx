"use client"

import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SocialLinks } from "@/components/social-links"

export function HeroSection() {
  const scrollToNext = () => {
    const element = document.querySelector("#sobre")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const downloadCV = () => {
    // Aqui você pode colocar o link do seu CV hospedado
    const link = document.createElement("a")
    link.href = "/cv-felipe-alves.pdf" // Coloque seu CV na pasta public
    link.download = "CV-Felipe-Alves.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
          {/* Greeting */}
          <div className="animate-slide-up opacity-0" style={{ animationDelay: "0.1s" }}>
            <p className="text-base md:text-lg text-muted-foreground font-medium">Olá, eu sou</p>
          </div>

          {/* Name */}
          <div className="animate-slide-up opacity-0" style={{ animationDelay: "0.2s" }}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
              Felipe Alves
            </h1>
          </div>

          {/* Title */}
          <div className="animate-slide-up opacity-0" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground/90">
              Desenvolvedor Full Stack
            </h2>
          </div>

          {/* Description */}
          <div className="animate-slide-up opacity-0" style={{ animationDelay: "0.4s" }}>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Criando experiências digitais incríveis com código limpo e design moderno
            </p>
          </div>

          {/* Social Links */}
          <div className="animate-slide-up opacity-0" style={{ animationDelay: "0.5s" }}>
            <SocialLinks size="lg" />
          </div>

          <div
            className="animate-slide-up opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animationDelay: "0.6s" }}
          >
            <Button
              onClick={scrollToNext}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
            >
              Conheça meu trabalho
              <ArrowDown className="ml-2 h-5 w-5 animate-bounce group-hover:translate-y-1 transition-transform" />
            </Button>

            {/* Download CV button removed */}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
