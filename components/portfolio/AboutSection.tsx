"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Coffee, User } from "lucide-react"

const infoCards = [
  { icon: Calendar, label: "Idade", value: "14 anos" },
  { icon: MapPin, label: "Foco", value: "Backend" },
  { icon: Coffee, label: "Início", value: "2024" },
  { icon: User, label: "Status", value: "Aprendendo" },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-muted-foreground text-sm mb-2">$ cat about.txt</p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            <span className="text-muted-foreground">Sobre</span>{" "}
            <span className="text-primary neon-text">mim</span>
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              Me chamo <span className="text-primary font-semibold">Davi dos Santos Andrade</span>, 
              tenho 14 anos e sou apaixonado por programação desde cedo.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Meu foco principal é <span className="text-primary">backend</span>, 
              especialmente com <span className="text-primary">Lua</span> para FiveM, 
              <span className="text-primary"> bots para Discord</span> e criação de sites. 
              Meu próximo grande objetivo é aprender <span className="text-primary">Java</span>.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Atualmente estou finalizando uma base completa para FiveM, 
              desenvolvendo bots para Discord e criando sites com tecnologias modernas.
            </p>

            {/* Quote */}
            <div className="border-l-2 border-primary pl-4 py-2">
              <p className="text-primary italic">
                &quot;Cada projeto finalizado é prova de que estou evoluindo.&quot;
              </p>
            </div>
          </motion.div>

          {/* Info Cards Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {infoCards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02, borderColor: "hsl(0, 0%, 100%)" }}
                className="bg-card border border-border rounded-lg p-4 neon-card transition-all"
              >
                <card.icon className="w-6 h-6 text-primary mb-3" />
                <p className="text-muted-foreground text-sm mb-1">{card.label}</p>
                <p className="text-primary font-semibold">{card.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
