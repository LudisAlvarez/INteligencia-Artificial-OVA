"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  RotateCcw,
  Trophy,
  Target,
  ArrowLeft,
  BookOpen,
  Brain
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

interface Question {
  id: number
  question: string
  options: { text: string; correct: boolean }[]
  image: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "¿La IA puede ayudar en la educación?",
    options: [
      { text: "Sí, como herramienta de apoyo", correct: true },
      { text: "No, nunca es útil", correct: false },
    ],
    image: "/images/ai-tutor-1.jpg",
  },
  {
    id: 2,
    question: "¿Es correcto copiar tareas hechas por IA sin leerlas ni comprenderlas?",
    options: [
      { text: "Sí, es más rápido", correct: false },
      { text: "No, es deshonesto y no aprendes", correct: true },
    ],
    image: "/images/ai-tutor-2.jpg",
  },
  {
    id: 3,
    question: "¿Qué debe acompañar siempre el uso de IA en tus estudios?",
    options: [
      { text: "Pensamiento crítico y verificación", correct: true },
      { text: "Copiar y pegar sin revisar", correct: false },
    ],
    image: "/images/ai-tutor-3.jpg",
  },
  {
    id: 4,
    question: "¿Cuál es una ventaja de los tutores de IA en la educación?",
    options: [
      { text: "Aprendizaje personalizado 24/7", correct: true },
      { text: "Reemplazan completamente a los profesores", correct: false },
    ],
    image: "/images/ai-tutor-4.jpg",
  },
  {
    id: 5,
    question: "¿Qué riesgo existe al depender demasiado de la IA para estudiar?",
    options: [
      { text: "No desarrollas tu propio pensamiento", correct: true },
      { text: "Aprendes más rápido siempre", correct: false },
    ],
    image: "/images/ai-tutor-5.jpg",
  },
]

export default function InfografiaPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)
  const [answers, setAnswers] = useState<boolean[]>([])

  const handleAnswer = (optionIndex: number) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(optionIndex)
    setShowResult(true)
    
    const isCorrect = questions[currentQuestion].options[optionIndex].correct
    if (isCorrect) {
      setScore(score + 1)
    }
    setAnswers([...answers, isCorrect])

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        setQuizComplete(true)
      }
    }, 1500)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setQuizComplete(false)
    setAnswers([])
  }

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100
    if (percentage === 100) return "¡Excelente! Dominas el tema de IA en educación"
    if (percentage >= 70) return "¡Muy bien! Tienes buen conocimiento sobre IA"
    if (percentage >= 50) return "¡Bien! Pero puedes mejorar tu conocimiento"
    return "Necesitas repasar el tema. ¡Vuelve a intentarlo!"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Volver al OVA</span>
          </Link>
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" />
            <span className="font-semibold text-foreground">Material Complementario</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Infografías y Quiz Complementario
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explora las infografías sobre Inteligencia Artificial en la Educación y pon a prueba tus conocimientos con el quiz de 7 preguntas.
          </p>
        </motion.div>

        {/* Infografias Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2 rounded-lg bg-primary/20">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Infografías Educativas</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-lg hover:shadow-xl transition-shadow"
            >
              <Image
                src="/images/infografia-ia-1.jpeg"
                alt="Infografía: IA en la Educación - Definición, ventajas, aplicaciones y riesgos"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-lg hover:shadow-xl transition-shadow"
            >
              <Image
                src="/images/infografia-ia-2.jpeg"
                alt="Infografía: Inteligencia Artificial en la Educación - Innovación, Apoyo, Responsabilidad y Futuro"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </section>

        {/* Quiz Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2 rounded-lg bg-accent/20">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Quiz Complementario - Tutores de IA</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
              <AnimatePresence mode="wait">
                {!quizComplete ? (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Progress */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <span>Pregunta {currentQuestion + 1} de {questions.length}</span>
                        <span>Puntaje: {score}/{questions.length}</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Question */}
                    <motion.div
                      key={currentQuestion}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      {/* Question Image */}
                      <div className="relative w-full h-40 md:h-48 rounded-xl overflow-hidden mb-6">
                        <Image
                          src={questions[currentQuestion].image}
                          alt={`Ilustración pregunta ${currentQuestion + 1}`}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                      </div>

                      <div className="flex items-start gap-4 mb-6">
                        <div className="p-3 rounded-xl bg-primary/20 shrink-0">
                          <HelpCircle className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-lg md:text-xl font-semibold text-foreground pt-2">
                          {questions[currentQuestion].question}
                        </h3>
                      </div>

                      {/* Options */}
                      <div className="space-y-3">
                        {questions[currentQuestion].options.map((option, index) => {
                          const isSelected = selectedAnswer === index
                          const isCorrect = option.correct
                          
                          let buttonClass = "w-full p-4 text-left rounded-xl border-2 transition-all flex items-center justify-between "
                          
                          if (showResult) {
                            if (isCorrect) {
                              buttonClass += "border-green-500 bg-green-500/10 text-green-400"
                            } else if (isSelected && !isCorrect) {
                              buttonClass += "border-red-500 bg-red-500/10 text-red-400"
                            } else {
                              buttonClass += "border-border bg-card/50 text-muted-foreground opacity-50"
                            }
                          } else {
                            buttonClass += "border-border bg-card/50 text-foreground hover:border-primary hover:bg-primary/5"
                          }

                          return (
                            <motion.button
                              key={index}
                              onClick={() => handleAnswer(index)}
                              disabled={selectedAnswer !== null}
                              className={buttonClass}
                              whileHover={!showResult ? { scale: 1.01 } : {}}
                              whileTap={!showResult ? { scale: 0.99 } : {}}
                            >
                              <span className="text-lg">{option.text}</span>
                              {showResult && isCorrect && (
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                              )}
                              {showResult && isSelected && !isCorrect && (
                                <XCircle className="w-5 h-5 text-red-500" />
                              )}
                            </motion.button>
                          )
                        })}
                      </div>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="inline-flex p-4 rounded-full bg-primary/20 mb-6"
                    >
                      <Trophy className="w-12 h-12 text-primary" />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      ¡Quiz Completado!
                    </h3>
                    
                    <div className="text-5xl font-bold text-primary mb-4">
                      {score}/{questions.length}
                    </div>
                    
                    <p className="text-muted-foreground mb-6">
                      {getScoreMessage()}
                    </p>

                    {/* Answer summary */}
                    <div className="flex justify-center gap-2 mb-8">
                      {answers.map((correct, index) => (
                        <div
                          key={index}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                            correct ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {index + 1}
                        </div>
                      ))}
                    </div>

                    <Button onClick={resetQuiz} className="gap-2">
                      <RotateCcw className="w-4 h-4" />
                      Intentar de nuevo
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>Pedro Luis Romero Márquez - Grado 9no - 2025</p>
        </div>
      </footer>
    </div>
  )
}
