import { motion } from "framer-motion"
import { ArrowDown, FileText } from "lucide-react"
import { IconGithub } from "./icons/SocialIcons"
import { CodeEditor } from "./CodeEditor"
import { fadeUp, staggerContainer } from "../lib/motion"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center px-6 pt-20">
      <div className="mx-auto grid w-full max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="space-y-6"
        >
          <motion.p variants={fadeUp} className="text-sm text-accent">
            // frontend.engineer
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl md:text-5xl"
          >
            Building products
            <br />
            people enjoy using
            <span className="animate-cursor text-accent">.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-md text-sm leading-relaxed text-text-muted md:text-base"
          >
            I&apos;m a Frontend and React Native Engineer with over five years
            of experience building fast, accessible, and scalable digital
            products. From fintech dashboards to mobile applications, I enjoy
            turning complex ideas into intuitive user experiences.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded border border-accent/30 bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition-all duration-300 hover:border-accent/60 hover:bg-accent/20"
            >
              view_projects()
            </a>
            <a
              href="https://github.com/HiZeek"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-white/10 px-5 py-2.5 text-sm text-text-muted transition-all duration-300 hover:border-white/20 hover:text-text-primary"
            >
              <IconGithub size={16} />
              github
            </a>
            <a
              href="https://drive.google.com/file/d/1JKG9Dpp9NmgSFChRwlDjMxq7Sz7fnvFu/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-white/10 px-5 py-2.5 text-sm text-text-muted transition-all duration-300 hover:border-white/20 hover:text-text-primary"
            >
              <FileText size={16} />
              resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block"
        >
          <CodeEditor />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted transition-colors hover:text-accent"
        aria-label="Scroll to about"
      >
        <ArrowDown
          size={20}
          className="animate-bounce"
          style={{ animationDuration: "2s" }}
        />
      </motion.a>
    </section>
  )
}
