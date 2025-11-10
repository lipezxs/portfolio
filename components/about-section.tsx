"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export function AboutSection() {
  const downloadCV = () => {
    const link = document.createElement("a")
    link.href = "/cv-felipe-alves.pdf"
    link.download = "CV-Felipe-Alves.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="sobre" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Sobre Mim</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6">
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
                Sou <span className="text-primary font-semibold">Felipe Alves</span>, um desenvolvedor apaixonado por
                tecnologia e inovação. Especializado em criar soluções web modernas e eficientes.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
                Meu foco é transformar ideias em realidade através de código, sempre buscando a excelência em cada
                projeto e mantendo-me atualizado com as últimas tendências do desenvolvimento web.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
                Trabalho com tecnologias modernas como React, TypeScript, Next.js, JAVA, Docker, MySQL e muito mais, sempre priorizando a
                experiência do usuário e a qualidade do código.
              </p>

              <div className="pt-4">
                <Button
                  onClick={downloadCV}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
                >
                  <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Download CV
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center backdrop-blur-sm border border-border/50 shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:scale-105">
                <div className="text-center p-8">
                  <div className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-4">
                    FA
                  </div>
                  <p className="text-lg md:text-xl text-foreground/70">Felipe Alves</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
