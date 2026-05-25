"use client"

import { motion } from "framer-motion"
import { 
  Award, 
  Heart, 
  Lightbulb, 
  Shield, 
  Sparkles,
  GraduationCap,
  BookOpen,
  ArrowRight
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SlideConclusion() {
  const principles = [
    { icon: Shield, text: "Ética", color: "from-primary to-primary/50" },
    { icon: Heart, text: "Responsabilidad", color: "from-accent to-accent/50" },
    { icon: Lightbulb, text: "Pensamiento crítico", color: "from-secondary to-secondary/50" },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/ai-conclusion.jpg"
          alt="Colaboración humano e IA"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/70" />
      </div>
      
      {/* Decorative gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/20 to-transparent rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto z-10 w-full"
      >
        {/* Section header */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
            <Award className="w-6 h-6 text-primary" />
          </div>
          <span className="text-primary font-medium tracking-wide uppercase text-sm">
            Conclusión
          </span>
        </motion.div>

        {/* Main conclusion card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center"
          >
            <GraduationCap className="w-10 h-10 text-foreground" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground/90"
          >
            La inteligencia artificial puede{" "}
            <span className="text-primary font-semibold">fortalecer el aprendizaje</span>{" "}
            cuando se utiliza de forma{" "}
            <span className="text-accent font-semibold">ética</span>,{" "}
            <span className="text-secondary font-semibold">responsable</span> y{" "}
            <span className="text-success font-semibold">crítica</span>.
          </motion.p>
        </motion.div>

        {/* Key principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid md:grid-cols-3 gap-4 mb-8"
        >
          {principles.map(({ icon: Icon, text, color }, index) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-card/30 border border-border rounded-xl p-6 text-center"
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
                <Icon className="w-7 h-7 text-foreground" />
              </div>
              <span className="font-semibold text-foreground">{text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-foreground font-medium">
              ¡Gracias por participar en este OVA!
            </span>
            <Sparkles className="w-5 h-5 text-accent" />
          </div>

          <div>
            <Link href="/infografia">
              <Button size="lg" className="gap-2 mt-4">
                <BookOpen className="w-5 h-5" />
                Ver Infografías y Quiz Complementario
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Author credit */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-12 text-center text-muted-foreground text-sm"
        >
          <p>Creado por Pedro Luis Romero Márquez</p>
          <p className="mt-1">Didáctica de los Medios Audiovisuales</p>
        </motion.div>
      </motion.div>
    </div>
  )
}
