"use client"

import { Card } from "@/components/ui/card"
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/scroll-reveal"
import {
  Atom,
  FileType,
  Boxes,
  Braces,
  CodeXml,
  Box,
  Coffee,
  Leaf,
  Database,
  GitBranch,
  Github,
} from "lucide-react"

export function SkillsSection() {
  const skills = [
    { name: "React", icon: <Atom className="w-12 h-12 text-primary" /> },
    { name: "TypeScript", icon: <FileType className="w-12 h-12 text-primary" /> },
    { name: "Next.js", icon: <Boxes className="w-12 h-12 text-primary" /> },
    { name: "Node.js", icon: <Braces className="w-12 h-12 text-primary" /> },
    { name: "Tailwind CSS", icon: <CodeXml className="w-12 h-12 text-primary" /> },
    { name: "JavaScript", icon: <Braces className="w-12 h-12 text-primary" /> },
    { name: "Docker", icon: <Box className="w-12 h-12 text-primary" /> },
    { name: "Java", icon: <Coffee className="w-12 h-12 text-primary" /> },
    { name: "Spring Boot", icon: <Leaf className="w-12 h-12 text-primary" /> },
    { name: "MySQL", icon: <Database className="w-12 h-12 text-primary" /> },
    { name: "Git", icon: <GitBranch className="w-12 h-12 text-primary" /> },
    { name: "GitHub", icon: <Github className="w-12 h-12 text-primary" /> },
  ]

  return (
    <section id="conhecimentos" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <ScrollReveal direction="up">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Conhecimentos</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
              <p className="text-base md:text-lg text-muted-foreground mt-4 md:mt-6 max-w-2xl mx-auto">
                Tecnologias e ferramentas que domino para criar soluções incríveis
              </p>
            </div>
          </ScrollReveal>

          {/* Grid */}
          <StaggerGroup className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {skills.map((skill) => (
              <StaggerItem key={skill.name}>
                <Card className="p-6 md:p-8 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm group flex flex-col items-center justify-center text-center min-h-[140px] md:min-h-[160px] cursor-default">
                  <div className="mb-4 transform group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
                    {skill.icon}
                  </div>
                  <h3 className="text-base md:text-lg font-semibold">{skill.name}</h3>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}
