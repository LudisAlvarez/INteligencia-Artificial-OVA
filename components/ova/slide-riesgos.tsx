"use client"

import { motion } from "framer-motion"
import { 
  AlertTriangle, 
  Link2, 
  Copy, 
  AlertCircle,
  BrainCog,
  ShieldAlert,
  XCircle
} from "lucide-react"
import Image from "next/image"

export function SlideRiesgos() {
  const riesgos = [
    {
      icon: Link2,
      title: "Dependencia tecnológica",
      description: "Reducción de habilidades propias",
    },
    {
      icon: Copy,
      title: "Plagio académico",
      description: "Copiar sin comprender",
    },
    {
      icon: AlertCircle,
      title: "Información incorrecta",
      description: "Datos no verificados",
    },
    {
      icon: BrainCog,
      title: "Pérdida del pensamiento crítico",
      description: "No cuestionar lo que se lee",
    },
    {
      icon: ShieldAlert,
      title: "Uso irresponsable",
      description: "Falta de ética digital",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/ai-risks.jpg"
          alt="Riesgos de la IA"
          fill
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>
      
      {/* Warning gradient */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-destructive/10 to-transparent rounded-full blur-3xl" />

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
          <div className="p-3 rounded-xl bg-destructive/20 border border-destructive/30">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          <span className="text-destructive font-medium tracking-wide uppercase text-sm">
            Riesgos y Desventajas
          </span>
        </motion.div>

        {/* Warning banner */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 p-4 rounded-xl bg-warning/10 border border-warning/30 flex items-center gap-4"
        >
          <AlertTriangle className="w-8 h-8 text-warning flex-shrink-0" />
          <p className="text-warning-foreground">
            Es importante conocer los riesgos para usar la IA de manera responsable
          </p>
        </motion.div>

        {/* Riesgos grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {riesgos.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 overflow-hidden"
            >
              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-destructive/20 border border-destructive/30 group-hover:bg-destructive/30 transition-colors">
                    <Icon className="w-6 h-6 text-destructive" />
                  </div>
                  <XCircle className="w-5 h-5 text-destructive/50 group-hover:text-destructive transition-colors ml-auto" />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Important note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 p-6 rounded-2xl bg-destructive/10 border border-destructive/20 text-center"
        >
          <p className="text-lg text-foreground/80">
            La clave está en usar la IA como <span className="text-destructive font-semibold">herramienta de apoyo</span>, no como sustituto del aprendizaje
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
