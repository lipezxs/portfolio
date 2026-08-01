"use client"

import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/scroll-reveal"
import { ProjectCard } from "@/components/project-card"

export function ProjectsSection() {
  const projects = [
    {
      title: "E-commerce Moderno",
      description: "Plataforma completa de vendas online com carrinho, pagamentos e painel admin.",
      tags: ["React", "Next.js", "Stripe"],
      image: "/modern-ecommerce-website.png",
      github: "#",
      demo: "#",
    },
    {
      title: "Dashboard Analytics",
      description: "Painel de controle com gráficos interativos e análise de dados em tempo real.",
      tags: ["TypeScript", "Chart.js", "Tailwind"],
      image: "/analytics-dashboard.png",
      github: "#",
      demo: "#",
    },
    {
      title: "App de Tarefas",
      description: "Aplicativo de gerenciamento de tarefas com drag & drop e notificações.",
      tags: ["React", "Node.js", "MongoDB"],
      image: "/task-management-app-interface.png",
      github: "#",
      demo: "#",
    },
  ]

  return (
    <section id="projetos" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <ScrollReveal direction="up">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Projetos</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              <p className="text-base md:text-lg text-muted-foreground mt-4 md:mt-6 max-w-2xl mx-auto">
                Alguns dos meus trabalhos recentes
              </p>
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <StaggerGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project) => (
              <StaggerItem key={project.title}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}
