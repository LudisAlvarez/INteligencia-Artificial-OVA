"use client"

import { motion } from "framer-motion"
import { Brain, MessageSquare, Cog, HelpCircle, FileText, Zap } from "lucide-react"
import Image from "next/image"

export function SlideQueEsIA() {
  const capabilities = [
    { icon: HelpCircle, text: "Responder preguntas" },
    { icon: FileText, text: "Analizar información" },
    { icon: Zap, text: "Generar contenido" },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/ai-brain-network.jpg"
          alt="Red neuronal de IA"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/70" />
      </div>

      {/* Animated brain in background */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <Brain className="w-96 h-96 text-primary" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto z-10 w-full"
      >
        {/* Section header */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="p-3 rounded-xl bg-accent/20 border border-accent/30">
            <Brain className="w-6 h-6 text-accent" />
          </div>
          <span className="text-accent font-medium tracking-wide uppercase text-sm">
            ¿Qué es la IA?
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Definition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8">
              <p className="text-xl md:text-2xl leading-relaxed text-foreground/90">
                La inteligencia artificial es una{" "}
                <span className="text-accent font-semibold">tecnología</span> capaz de realizar
                tareas que normalmente requieren{" "}
                <span className="text-primary font-semibold">inteligencia humana</span>, como
                responder preguntas, analizar información y generar contenido.
              </p>
            </div>
          </motion.div>

          {/* Right side - Visual representation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-6"
          >
            {/* AI Brain visualization */}
            <div className="relative mx-auto">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center"
              >
                <Brain className="w-16 h-16 text-foreground" />
              </motion.div>
              
              {/* Orbiting icons */}
              {[MessageSquare, Cog, Zap].map((Icon, index) => (
                <motion.div
                  key={index}
                  className="absolute"
                  style={{
                    top: "50%",
                    left: "50%",
                  }}
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    delay: index * 0.5,
                    ease: "linear",
                  }}
                >
                  <div
                    style={{
                      transform: `translateX(${70}px) translateY(-50%)`,
                    }}
                  >
                    <div className="p-2 rounded-lg bg-card border border-border">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Capabilities */}
            <div className="space-y-3">
              {capabilities.map(({ icon: Icon, text }, index) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-card/30 border border-border/50"
                >
                  <div className="p-2 rounded-lg bg-accent/20">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-foreground/80">{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
