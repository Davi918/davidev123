"use client"

import { motion } from "framer-motion"
import { Zap, Gamepad2, Bot, Code2, Target } from "lucide-react"

const milestones = [
  {
    status: "done" as const,
    icon: Zap,
    title: "O Início",
    period: "2024",
    description: "Descobri a programação e comecei a explorar o mundo do código.",
  },
  {
    status: "done" as const,
    icon: Gamepad2,
    title: "Primeiros Scripts",
    period: "2024/2025",
    description: "Mergulhei no FiveM e comecei a desenvolver scripts em Lua.",
  },
  {
    status: "current" as const,
    icon: Bot,
    title: "Bots para Discord",
    period: "2025",
    description: "Bots com Discord.js, automatizando tarefas e criando experiências interativas.",
  },
  {
    status: "current" as const,
    icon: Code2,
    title: "Backend e APIs",
    period: "Em andamento",
    description: "Aprendendo backend, estruturas de dados e integração com bancos de dados.",
  },
  {
    status: "future" as const,
    icon: Target,
    title: "Onde Quero Chegar",
    period: "Futuro",
    description: "Trabalhar com projetos profissionais, dominar Java e construir soluções robustas.",
  },
]

export function JourneySection() {
  return (
    <section id="jornada" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-muted-foreground text-sm mb-2">$ git log --oneline</p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            <span className="text-muted-foreground">Minha</span>{" "}
            <span className="text-primary neon-text">jornada</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line - Desktop: center, Mobile: left */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

          {/* Milestones */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0
              
              return (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-start gap-6 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Point */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-3 h-3 rounded-full border-2 border-primary ${
                        milestone.status === "done"
                          ? "bg-primary"
                          : milestone.status === "current"
                          ? "bg-primary animate-pulse"
                          : "bg-background"
                      }`}
                    />
                  </div>

                  {/* Content Card */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8" : "md:pl-8"}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`bg-card border rounded-lg p-5 neon-card transition-all ${
                        milestone.status === "current" ? "border-primary" : "border-border"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <milestone.icon className="w-5 h-5 text-primary" />
                        <span className="text-xs text-muted-foreground font-mono bg-secondary px-2 py-1 rounded">
                          {milestone.period}
                        </span>
                        {milestone.status === "current" && (
                          <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                            atual
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Spacer for the other side on desktop */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
