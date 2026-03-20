"use client"

import { motion } from "framer-motion"
import { Terminal } from "lucide-react"

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-border py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Side - Logo */}
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm text-primary">
            davi<span className="text-muted-foreground">@dev</span>:~$
          </span>
        </div>

        {/* Right Side - Copyright */}
        <p className="text-muted-foreground text-sm text-center sm:text-right">
          © 2025 Davi dos Santos Andrade — em construção 🚀
        </p>
      </div>
    </motion.footer>
  )
}
