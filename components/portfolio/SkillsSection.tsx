"use client"

import { motion } from "framer-motion"

const languages = [
  { name: "Lua", percentage: 55, note: "FiveM" },
  { name: "Python", percentage: 40, note: "Bots" },
  { name: "JavaScript", percentage: 35, note: "Bots" },
  { name: "HTML/CSS", percentage: 30, note: "Noções" },
]

const tools = [
  { name: "FiveM", percentage: 50, note: "Scripts" },
  { name: "Discord.js", percentage: 40, note: "Bots" },
  { name: "Git", percentage: 30, note: "Versionamento" },
  { name: "MySQL", percentage: 25, note: "Banco" },
]

function SkillBar({ name, percentage, note, delay }: { name: string; percentage: number; note: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-foreground font-medium">{name}</span>
          <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">{note}</span>
        </div>
        <span className="text-muted-foreground text-sm">{percentage}%</span>
      </div>
      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.2, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary to-muted-foreground rounded-full"
        />
      </div>
    </motion.div>
  )
}

export function SkillsSection() {
  return (
    <section id="habilidades" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-muted-foreground text-sm mb-2">$ ls skills/</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-muted-foreground">Minhas</span>{" "}
            <span className="text-primary neon-text">habilidades</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Já tenho uma boa base — não sou iniciante total. As porcentagens refletem meu nível real, com honestidade.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Languages */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lg font-semibold text-primary mb-6"
            >
              Linguagens
            </motion.h3>
            {languages.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 0.1} />
            ))}
          </div>

          {/* Tools */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lg font-semibold text-primary mb-6"
            >
              Ferramentas e Plataformas
            </motion.h3>
            {tools.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 0.1} />
            ))}
          </div>
        </div>

        {/* Footer Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 border-l-2 border-primary bg-card rounded-lg p-6 neon-card"
        >
          <p className="font-mono text-muted-foreground text-sm mb-2">
            {"// projetos atuais & próximos passos"}
          </p>
          <p className="text-foreground">
            Finalizando base FiveM, bots Discord, sites → próximo grande passo: <span className="text-primary font-semibold">aprendendo Java</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
