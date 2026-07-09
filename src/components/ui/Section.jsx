import { motion } from "framer-motion"
import { viewportOnce } from "../../lib/motion"

export function Section({ id, label, title, children, className = "" }) {
  return (
    <section id={id} className={`px-6 py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="mb-3 text-sm text-accent">// {label}</p>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  )
}
