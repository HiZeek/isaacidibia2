import { motion } from "framer-motion"
import { Section } from "./ui/Section"
import { skillGroups } from "../data/skills"
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion"

export function Skills() {
  return (
    <Section id="skills" label="skills" title="Tech stack">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={viewportOnce}
        className="grid gap-6 md:grid-cols-3"
      >
        {skillGroups.map((group) => (
          <motion.div
            key={group.category}
            variants={fadeUp}
            className="rounded-lg border border-white/5 bg-bg-surface p-6"
          >
            <h3 className="mb-4 text-sm font-medium text-accent">
              {group.category}()
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded border border-white/5 px-3 py-1.5 text-xs text-text-muted transition-colors duration-300 hover:border-accent/30 hover:text-text-primary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
