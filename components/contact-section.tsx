"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react"
import { SocialLinks } from "@/components/social-links"
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/scroll-reveal"
import { contactFormSchema, type ContactFormValues } from "@/lib/contact-schema"
import { sendContactMessage, ApiError } from "@/lib/api"

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const result = await sendContactMessage(data)
      toast.success("Mensagem enviada!", {
        description: result.message,
      })
      reset()
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Erro inesperado. Tente novamente."
      toast.error("Não foi possível enviar", { description: message })
    }
  }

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
      href: "",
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
          <ScrollReveal direction="up">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Fale Comigo</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              <p className="text-base md:text-lg text-muted-foreground mt-4 md:mt-6 max-w-2xl mx-auto">
                Vamos conversar sobre seu próximo projeto
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <ScrollReveal direction="left">
              <Card className="p-6 md:p-8 border-border/50 bg-card/80 backdrop-blur-sm relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {isSubmitSuccessful ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center justify-center text-center py-10 md:py-16 gap-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                      >
                        <CheckCircle2 className="w-16 h-16 text-primary" />
                      </motion.div>
                      <h3 className="text-xl md:text-2xl font-bold">Mensagem enviada!</h3>
                      <p className="text-muted-foreground max-w-sm">
                        Obrigado pelo contato. Vou responder assim que possível.
                      </p>
                      <Button variant="outline" className="mt-2 rounded-full bg-transparent" onClick={() => reset()}>
                        Enviar outra mensagem
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-6"
                      noValidate
                    >
                      <div>
                        <label htmlFor="name" className="block text-sm md:text-base font-medium mb-2">
                          Nome
                        </label>
                        <Input
                          id="name"
                          placeholder="Seu nome"
                          className="h-12 text-base"
                          aria-invalid={!!errors.name}
                          {...register("name")}
                        />
                        {errors.name && <p className="text-sm text-destructive mt-1.5">{errors.name.message}</p>}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm md:text-base font-medium mb-2">
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="seu@email.com"
                          className="h-12 text-base"
                          aria-invalid={!!errors.email}
                          {...register("email")}
                        />
                        {errors.email && <p className="text-sm text-destructive mt-1.5">{errors.email.message}</p>}
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm md:text-base font-medium mb-2">
                          Mensagem
                        </label>
                        <Textarea
                          id="message"
                          placeholder="Sua mensagem..."
                          rows={6}
                          className="resize-none text-base"
                          aria-invalid={!!errors.message}
                          {...register("message")}
                        />
                        {errors.message && (
                          <p className="text-sm text-destructive mt-1.5">{errors.message.message}</p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 disabled:hover:scale-100 h-12 text-base group"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 0.8, ease: "linear" }}
                              className="mr-2 h-4 w-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full inline-block"
                            />
                            Enviando...
                          </>
                        ) : (
                          <>
                            Enviar Mensagem
                            <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </Card>
            </ScrollReveal>

            {/* Contact Info */}
            <StaggerGroup className="space-y-6 md:space-y-8">
              {contactInfo.map((info) => (
                <StaggerItem key={info.label}>
                  <Card className="p-6 md:p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/80 backdrop-blur-sm group">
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
                </StaggerItem>
              ))}

              {/* Social Links */}
              <StaggerItem>
                <Card className="p-6 md:p-8 border-border/50 bg-card/80 backdrop-blur-sm">
                  <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-center">Redes Sociais</h3>
                  <SocialLinks size="md" justify="center" />
                </Card>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
