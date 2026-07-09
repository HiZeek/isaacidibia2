import { motion } from "framer-motion"
import { Section } from "./ui/Section"
import { values } from "../data/values"
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion"

export function Values() {
  return (
    <Section id="values" label="values" title="What I value">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={viewportOnce}
        className="grid gap-5 md:grid-cols-3"
      >
        {values.map((value) => (
          <motion.div
            key={value.title}
            variants={fadeUp}
            className="rounded-lg border border-white/5 bg-bg-surface p-6"
          >
            <h3 className="mb-2 text-sm font-medium text-text-primary">
              {value.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-muted">
              {value.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
