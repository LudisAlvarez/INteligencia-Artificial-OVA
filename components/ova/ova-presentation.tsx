"use client"

import { useState, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SlideNavigation } from "./slide-navigation"
import { SlidePortada } from "./slide-portada"
import { SlideIntroduccion } from "./slide-introduccion"
import { SlideQueEsIA } from "./slide-que-es-ia"
import { SlideVentajas } from "./slide-ventajas"
import { SlideRiesgos } from "./slide-riesgos"
import { SlideVideo } from "./slide-video"
import { SlideActividad } from "./slide-actividad"
import { SlideConclusion } from "./slide-conclusion"

const slides = [
  { component: SlidePortada, name: "Portada" },
  { component: SlideIntroduccion, name: "Introducción" },
  { component: SlideQueEsIA, name: "¿Qué es la IA?" },
  { component: SlideVentajas, name: "Ventajas" },
  { component: SlideRiesgos, name: "Riesgos" },
  { component: SlideVideo, name: "Video" },
  { component: SlideActividad, name: "Actividad" },
  { component: SlideConclusion, name: "Conclusión" },
]

export function OVAPresentation() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
      setDirection(index > currentSlide ? 1 : -1)
      setCurrentSlide(index)
    }
  }, [currentSlide])

  const goToPrevious = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1)
      setCurrentSlide(currentSlide - 1)
    }
  }, [currentSlide])

  const goToNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1)
      setCurrentSlide(currentSlide + 1)
    }
  }, [currentSlide])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault()
        goToNext()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goToPrevious()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [goToNext, goToPrevious])

  const CurrentSlideComponent = slides[currentSlide].component

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Slide counter */}
      <div className="fixed top-4 right-4 z-50 px-3 py-1.5 rounded-full bg-card/80 backdrop-blur-sm border border-border text-sm text-muted-foreground">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Slide title */}
      <motion.div
        key={slides[currentSlide].name}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 left-4 z-50 px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-border text-sm font-medium text-foreground"
      >
        {slides[currentSlide].name}
      </motion.div>

      {/* Main slide content */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="pb-20"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onGoToSlide={goToSlide}
      />
    </div>
  )
}
