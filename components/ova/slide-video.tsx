"use client"

import { motion } from "framer-motion"
import { Play, Video, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SlideVideo() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 right-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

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
            <Video className="w-6 h-6 text-primary" />
          </div>
          <span className="text-primary font-medium tracking-wide uppercase text-sm">
            Recurso Audiovisual
          </span>
        </motion.div>

        {/* Video container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative aspect-video rounded-2xl overflow-hidden bg-card border border-border"
        >
          {/* YouTube embed - Educational video about AI */}
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/GX79smagB2Y?rel=0"
            title="Inteligencia Artificial en la Educación"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </motion.div>

        {/* Video description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 space-y-4"
        >
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Inteligencia Artificial en la Educación
            </h3>
            <p className="text-muted-foreground">
              Video educativo que explica cómo la inteligencia artificial está transformando la educación y cómo podemos aprovecharla de manera responsable en nuestro aprendizaje.
            </p>
          </div>

          {/* Additional resources */}
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="gap-2" asChild>
              <a 
                href="https://www.youtube.com/results?search_query=inteligencia+artificial+educacion" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Play className="w-4 h-4" />
                Más videos sobre IA
                <ExternalLink className="w-3 h-3" />
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Learning objectives from video */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6 p-6 rounded-2xl bg-primary/10 border border-primary/20"
        >
          <h4 className="font-semibold text-foreground mb-3">Después de ver el video, reflexiona:</h4>
          <ul className="space-y-2 text-foreground/80">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              ¿Cómo puede la IA ayudar en tu proceso de aprendizaje?
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              ¿Qué límites deberías establecer al usar herramientas de IA?
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  )
}
