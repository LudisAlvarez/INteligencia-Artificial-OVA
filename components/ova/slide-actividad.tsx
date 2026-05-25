"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  RotateCcw,
  Trophy,
  Target
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface Question {
  id: number
  question: string
  options: { text: string; correct: boolean }[]
}

const questions: Question[] = [
  {
    id: 1,
    question: "¿La IA puede ayudar en la educación?",
    options: [
      { text: "Sí", correct: true },
      { text: "No", correct: false },
    ],
  },
  {
    id: 2,
    question: "¿Es correcto copiar tareas hechas por IA sin leerlas?",
    options: [
      { text: "Sí", correct: false },
      { text: "No", correct: true },
    ],
  },
  {
    id: 3,
    question: "¿Qué debe acompañar el uso de IA?",
    options: [
      { text: "Pensamiento crítico", correct: true },
      { text: "Copiar y pegar", correct: false },
    ],
  },
]

export function SlideActividad() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(boolean | null)[]>(
    new Array(questions.length).fill(null)
  )
  const [showResults, setShowResults] = useState(false)
  const [answered, setAnswered] = useState(false)

  const handleAnswer = (isCorrect: boolean) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = isCorrect
    setSelectedAnswers(newAnswers)
    setAnswered(true)

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setAnswered(false)
      } else {
        setShowResults(true)
      }
    }, 1500)
  }

  const correctCount = selectedAnswers.filter((a) => a === true).length

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(questions.length).fill(null))
    setShowResults(false)
    setAnswered(false)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto z-10 w-full"
      >
        {/* Section header */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="p-3 rounded-xl bg-accent/20 border border-accent/30">
            <Target className="w-6 h-6 text-accent" />
          </div>
          <span className="text-accent font-medium tracking-wide uppercase text-sm">
            Actividad Interactiva
          </span>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8"
            >
              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    Pregunta {currentQuestion + 1} de {questions.length}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-start gap-4 mb-8">
                  <div className="p-3 rounded-xl bg-primary/20">
                    <HelpCircle className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold text-foreground pt-2">
                    {questions[currentQuestion].question}
                  </h3>
                </div>

                {/* Options */}
                <div className="space-y-4">
                  {questions[currentQuestion].options.map((option, index) => {
                    const isSelected = selectedAnswers[currentQuestion] !== null
                    const isThisOptionCorrect = option.correct

                    return (
                      <motion.button
                        key={index}
                        onClick={() => !answered && handleAnswer(option.correct)}
                        disabled={answered}
                        whileHover={!answered ? { scale: 1.02 } : {}}
                        whileTap={!answered ? { scale: 0.98 } : {}}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between ${
                          answered
                            ? isThisOptionCorrect
                              ? "bg-success/20 border-success text-foreground"
                              : "bg-destructive/20 border-destructive/50 text-foreground/50"
                            : "bg-card border-border hover:border-primary/50 text-foreground"
                        }`}
                      >
                        <span className="text-lg">{option.text}</span>
                        {answered && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            {isThisOptionCorrect ? (
                              <CheckCircle2 className="w-6 h-6 text-success" />
                            ) : (
                              <XCircle className="w-6 h-6 text-destructive" />
                            )}
                          </motion.div>
                        )}
                      </motion.button>
                    )
                  })}
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {answered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-6 p-4 rounded-xl ${
                        selectedAnswers[currentQuestion]
                          ? "bg-success/20 border border-success/30"
                          : "bg-destructive/20 border border-destructive/30"
                      }`}
                    >
                      <p className={selectedAnswers[currentQuestion] ? "text-success" : "text-destructive"}>
                        {selectedAnswers[currentQuestion]
                          ? "¡Correcto! Muy bien."
                          : "Incorrecto. Sigue aprendiendo."}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 text-center"
            >
              {/* Trophy animation */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
              >
                <Trophy className="w-12 h-12 text-foreground" />
              </motion.div>

              <h3 className="text-2xl font-bold text-foreground mb-2">
                ¡Has completado el quiz!
              </h3>

              <p className="text-xl text-muted-foreground mb-6">
                Obtuviste{" "}
                <span className={`font-bold ${
                  correctCount === questions.length ? "text-success" : 
                  correctCount >= questions.length / 2 ? "text-warning" : "text-destructive"
                }`}>
                  {correctCount} de {questions.length}
                </span>{" "}
                respuestas correctas
              </p>

              {/* Score visual */}
              <div className="flex justify-center gap-2 mb-8">
                {selectedAnswers.map((answer, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      answer ? "bg-success/20" : "bg-destructive/20"
                    }`}
                  >
                    {answer ? (
                      <CheckCircle2 className="w-6 h-6 text-success" />
                    ) : (
                      <XCircle className="w-6 h-6 text-destructive" />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Message based on score */}
              <div className={`p-4 rounded-xl mb-6 ${
                correctCount === questions.length 
                  ? "bg-success/20 border border-success/30" 
                  : correctCount >= questions.length / 2
                  ? "bg-warning/20 border border-warning/30"
                  : "bg-primary/20 border border-primary/30"
              }`}>
                <p className="text-foreground">
                  {correctCount === questions.length
                    ? "¡Excelente! Dominas el tema de IA en la educación."
                    : correctCount >= questions.length / 2
                    ? "¡Buen trabajo! Sigue aprendiendo sobre el uso responsable de la IA."
                    : "Te invitamos a revisar nuevamente el contenido para fortalecer tus conocimientos."}
                </p>
              </div>

              <Button onClick={resetQuiz} className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Intentar de nuevo
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
