"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone } from "lucide-react"
import { SocialLinks } from "@/components/social-links"

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "felipealvescode@gmail.com",
      href: "mailto:felipealvescode@gmail.com",
    },
    {
      icon: Phone,
      label: "Telefone",
      value: "+55 (61) 6199289-1610",
      href: "tel:+556161992891610",
    },
    {
      icon: MapPin,
      label: "Localização",
      value: "Brasília DF, Brasil",
      href: "#",
    },
  ]

  return (
    <section id="contato" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Fale Comigo</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-base md:text-lg text-muted-foreground mt-4 md:mt-6 max-w-2xl mx-auto">
              Vamos conversar sobre seu próximo projeto
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <Card className="p-6 md:p-8 border-border/50 bg-card/80 backdrop-blur-sm">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm md:text-base font-medium mb-2">
                    Nome
                  </label>
                  <Input id="name" placeholder="Seu nome" className="h-12 text-base" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm md:text-base font-medium mb-2">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="seu@email.com" className="h-12 text-base" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm md:text-base font-medium mb-2">
                    Mensagem
                  </label>
                  <Textarea id="message" placeholder="Sua mensagem..." rows={6} className="resize-none text-base" />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 h-12 text-base"
                >
                  Enviar Mensagem
                </Button>
              </form>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6 md:space-y-8">
              {contactInfo.map((info, index) => (
                <Card
                  key={info.label}
                  className="p-6 md:p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/80 backdrop-blur-sm group"
                  style={{
                    animation: `slide-in-left 0.5s ease-out ${index * 0.1}s forwards`,
                    opacity: 0,
                  }}
                >
                  <a href={info.href} className="flex items-start gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 flex-shrink-0">
                      <info.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">{info.label}</h3>
                      <p className="text-sm md:text-base text-muted-foreground group-hover:text-primary transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                </Card>
              ))}

              {/* Social Links */}
              <Card className="p-6 md:p-8 border-border/50 bg-card/80 backdrop-blur-sm">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-center">Redes Sociais</h3>
                <SocialLinks size="md" justify="center" />
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
