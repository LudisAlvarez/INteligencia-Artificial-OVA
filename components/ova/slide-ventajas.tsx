"use client"

import { motion } from "framer-motion"
import { 
  ThumbsUp, 
  User, 
  Zap, 
  Search, 
  BookOpen, 
  Sparkles,
  CheckCircle2
} from "lucide-react"
import Image from "next/image"

export function SlideVentajas() {
  const ventajas = [
    {
      icon: User,
      title: "Aprendizaje personalizado",
      description: "Contenido adaptado a tu ritmo",
    },
    {
      icon: Zap,
      title: "Acceso rápido a información",
      description: "Respuestas instantáneas",
    },
    {
      icon: Search,
      title: "Apoyo en investigación",
      description: "Análisis de datos eficiente",
    },
    {
      icon: BookOpen,
      title: "Mayor interacción digital",
      description: "Experiencias inmersivas",
    },
    {
      icon: Sparkles,
      title: "Recursos innovadores",
      description: "Herramientas creativas",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/ai-benefits.jpg"
          alt="Beneficios de la IA en educación"
          fill
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-success/10 to-transparent rounded-full blur-3xl" />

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
          <div className="p-3 rounded-xl bg-success/20 border border-success/30">
            <ThumbsUp className="w-6 h-6 text-success" />
          </div>
          <span className="text-success font-medium tracking-wide uppercase text-sm">
            Ventajas de la IA en la Educación
          </span>
        </motion.div>

        {/* Ventajas grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ventajas.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-success/20 border border-success/30 group-hover:bg-success/30 transition-colors">
                    <Icon className="w-6 h-6 text-success" />
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-success/50 group-hover:text-success transition-colors ml-auto" />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 p-6 rounded-2xl bg-success/10 border border-success/20 text-center"
        >
          <p className="text-lg text-foreground/80">
            La IA puede ser una <span className="text-success font-semibold">aliada poderosa</span> para potenciar tu aprendizaje
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
