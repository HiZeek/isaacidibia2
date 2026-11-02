import { motion } from "framer-motion"
import { Section } from "./ui/Section"
import { Avatar } from "./Avatar"
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion"

export function About() {
  return (
    <Section id="about" label="about" title="Building with intention">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={viewportOnce}
        className="grid gap-8 md:grid-cols-[1fr_2fr]"
      >
        <motion.div variants={fadeUp}>
          <Avatar />
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="space-y-4 text-sm leading-relaxed text-text-muted md:text-base"
        >
          <p>
            I enjoy building software that feels effortless to use. Whether
            it&apos;s a customer-facing website, an internal dashboard, or a
            mobile application, I focus on creating interfaces that are fast,
            accessible, and easy to understand.
          </p>
          <p>
            Over the past five years, I&apos;ve built and led production
            systems across fintech, healthcare, and Web3 — APIs, authentication,
            dashboards, and mobile wallets. I like owning delivery end to end:
            scoping the problem, setting the standard, and shipping reliable
            software.
          </p>
          <p className="text-text-code">
            <span className="text-accent">const</span> currently ={" "}
            <span className="text-accent-secondary">
              &quot;open to remote opportunities&quot;
            </span>
            ;
          </p>
        </motion.div>
      </motion.div>
    </Section>
  )
}
