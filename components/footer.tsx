"use client"

import { SocialLinks } from "@/components/social-links"

export function Footer() {
  return (
    <footer className="py-8 md:py-12 border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="text-center md:text-left">
              <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                Felipe Alves
              </div>
              <p className="text-sm md:text-base text-muted-foreground">Desenvolvedor Full Stack</p>
            </div>

            {/* Social Links */}
            <SocialLinks size="sm" justify="center" />

            {/* Copyright */}
            <div className="text-sm md:text-base text-muted-foreground text-center md:text-right">
              © {new Date().getFullYear()} Felipe Alves
              <br />
              Todos os direitos reservados
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
