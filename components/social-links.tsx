"use client"

import { Button } from "@/components/ui/button"
import { Github, Instagram, Linkedin } from "lucide-react"
import { cn } from "@/lib/utils"

interface SocialLinksProps {
  size?: "sm" | "md" | "lg"
  justify?: "start" | "center" | "end"
}

export function SocialLinks({ size = "md", justify = "center" }: SocialLinksProps) {
  const socials = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/lipezxs",
      color: "hover:text-[#333] dark:hover:text-white",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://www.linkedin.com/in/felipealvessousa",
      color: "hover:text-[#0077b5]",
    },
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://www.instagram.com/lipezxs",
      color: "hover:text-[#E4405F]",
    },
  ]

  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  }

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  }

  const justifyClasses = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
  }

  return (
    <div className={cn("flex items-center gap-3 md:gap-4", justifyClasses[justify])}>
      {socials.map((social) => (
        <Button
          key={social.name}
          variant="outline"
          size="icon"
          className={cn(
            sizeClasses[size],
            "rounded-full border-2 border-border hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-lg group",
          )}
          asChild
        >
          <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
            <social.icon className={cn(iconSizes[size], "transition-colors", social.color)} />
          </a>
        </Button>
      ))}
    </div>
  )
}
