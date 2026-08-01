"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";

// ============================================
// 1. Hook personalizado para download do CV
// ============================================
const useDownloadCV = () => {
  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/cv-felipe-alves.pdf";
    link.download = "CV-Felipe-Alves.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return { downloadCV };
};

// ============================================
// 2. Subcomponentes
// ============================================

/** Título da seção com animação */
const SectionTitle = () => (
  <ScrollReveal direction="up">
    <div className="text-center mb-12 md:mb-16">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
        Sobre Mim
      </h2>
      <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
    </div>
  </ScrollReveal>
);

/** Bloco de texto descritivo */
const AboutText = () => (
  <div className="space-y-4 md:space-y-6">
    <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
      Sou <span className="text-primary font-semibold">Felipe Alves</span>, um
      desenvolvedor apaixonado por tecnologia e inovação. Especializado em criar
      soluções web modernas e eficientes.
    </p>
    <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
      Meu foco é transformar ideias em realidade através de código, sempre
      buscando a excelência em cada projeto e mantendo-me atualizado com as
      últimas tendências do desenvolvimento web.
    </p>
    <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
      Trabalho com tecnologias modernas como React, TypeScript, Next.js, JAVA,
      Docker, MySQL e muito mais, sempre priorizando a experiência do usuário e
      a qualidade do código.
    </p>
  </div>
);

/** Botão de download do CV */
const DownloadButton = ({ onClick }: { onClick: () => void }) => (
  <div className="pt-4">
    <Button
      onClick={onClick}
      size="lg"
      className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
    >
      <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
      Download CV
    </Button>
  </div>
);

/** Card com a foto de perfil e animação 3D */
const ProfileCard = () => (
  <motion.div
    className="relative"
    whileHover={{ rotateY: 8, rotateX: -4 }}
    style={{ perspective: 1000 }}
    transition={{ type: "spring", stiffness: 200, damping: 15 }}
  >
    <div className="relative w-full max-w-sm mx-auto aspect-[3/4] overflow-hidden rounded-2xl border border-border/50 shadow-2xl hover:shadow-primary/20 transition-all duration-500">
      <Image
        src="/Foto felipe terno preto.jpeg"
        alt="Felipe Alves"
        fill
        priority
        className="object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6">
        <h3 className="text-2xl font-bold text-white">Felipe Alves</h3>
        <p className="text-white/80">Desenvolvedor Full Stack</p>
      </div>
    </div>
  </motion.div>
);

// ============================================
// 3. Componente principal
// ============================================
export function AboutSection() {
  const { downloadCV } = useDownloadCV();

  return (
    <section id="sobre" className="py-20 md:py-32 relative overflow-hidden">
      {/* Fundo decorativo */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionTitle />

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <ScrollReveal direction="left" delay={0.1}>
              <div>
                <AboutText />
                <DownloadButton onClick={downloadCV} />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <ProfileCard />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}