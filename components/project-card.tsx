"use client"

import type { MouseEvent } from "react"
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

interface Project {
  title: string
  description: string
  tags: string[]
  image: string
  github: string
  demo: string
}

export function ProjectCard({ project }: { project: Project }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })

  const glowX = useMotionTemplate`${x}px`
  const glowY = useMotionTemplate`${y}px`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const offsetX = e.clientX - rect.left
    const offsetY = e.clientY - rect.top

    x.set(offsetX)
    y.set(offsetY)

    const percentX = (offsetX / rect.width - 0.5) * 2
    const percentY = (offsetY / rect.height - 0.5) * 2

    rotateY.set(percentX * 6)
    rotateX.set(-percentY * 6)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="h-full"
    >
      <Card className="relative overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-shadow duration-500 border-border/50 bg-card/50 backdrop-blur-sm group h-full">
        {/* Glow que segue o cursor dentro do card */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useMotionTemplate`radial-gradient(200px circle at ${glowX} ${glowY}, var(--color-primary) 0%, transparent 70%)`,
            opacity: 0.12,
          }}
        />

        {/* Project Image */}
        <div className="relative h-48 md:h-52 overflow-hidden">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Project Info */}
        <div className="p-6 relative z-20">
          <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs md:text-sm bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary/20 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 bg-transparent"
              asChild
            >
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                Código
              </a>
            </Button>
            <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 transition-all duration-300" asChild>
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Demo
              </a>
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
