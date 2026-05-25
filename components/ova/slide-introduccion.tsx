"use client"

import { motion } from "framer-motion"
import { Lightbulb, Monitor, Cpu, GraduationCap } from "lucide-react"

export function SlideIntroduccion() {
  const icons = [
    { Icon: Monitor, delay: 0.3 },
    { Icon: Cpu, delay: 0.4 },
    { Icon: GraduationCap, delay: 0.5 },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      
      {/* Floating icons */}
      <div className="absolute inset-0 overflow-hidden">
        {icons.map(({ Icon, delay }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ delay }}
            className={`absolute ${
              index === 0 ? "top-1/4 left-10" : index === 1 ? "top-1/3 right-16" : "bottom-1/3 left-20"
            }`}
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3 + index, repeat: Infinity }}
            >
              <Icon className="w-16 h-16 text-primary/30" />
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto z-10"
      >
        {/* Section badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
            <Lightbulb className="w-6 h-6 text-primary" />
          </div>
          <span className="text-primary font-medium tracking-wide uppercase text-sm">
            Introducción
          </span>
        </motion.div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12"
        >
          <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground/90">
            La inteligencia artificial está{" "}
            <span className="text-primary font-semibold">transformando la educación</span>{" "}
            mediante herramientas tecnológicas que facilitan el{" "}
            <span className="text-accent font-semibold">aprendizaje</span>, la{" "}
            <span className="text-secondary font-semibold">investigación</span> y la creación de{" "}
            <span className="text-primary font-semibold">contenidos digitales</span>.
          </p>
        </motion.div>

        {/* Visual elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-3 gap-4"
        >
          {[
            { icon: Monitor, label: "Tecnología", color: "from-primary to-primary/50" },
            { icon: Cpu, label: "Innovación", color: "from-accent to-accent/50" },
            { icon: GraduationCap, label: "Educación", color: "from-secondary to-secondary/50" },
          ].map(({ icon: Icon, label, color }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-card/30 border border-border/50"
            >
              <div className={`p-3 rounded-lg bg-gradient-to-br ${color}`}>
                <Icon className="w-6 h-6 text-foreground" />
              </div>
              <span className="text-sm text-muted-foreground font-medium">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
