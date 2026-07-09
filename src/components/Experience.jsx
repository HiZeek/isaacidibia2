import { motion } from "framer-motion"
import { Section } from "./ui/Section"
import { experience } from "../data/experience"
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion"

export function Experience() {
  return (
    <Section id="experience" label="experience" title="Where I've worked">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={viewportOnce}
        className="relative"
      >
        <div className="absolute top-3 bottom-3 left-[11px] hidden w-px bg-white/10 md:block" />

        <div className="space-y-0">
          {experience.map((job) => (
            <motion.article
              key={job.id}
              variants={fadeUp}
              className="flex flex-col gap-4 border-b border-white/5 py-8 last:border-b-0 md:flex-row md:gap-8"
            >
              <div className="hidden w-6 shrink-0 justify-center pt-1 md:flex">
                <span className="relative z-10 size-3.5 rounded-full border-2 border-bg-base bg-accent" />
              </div>

              <div className="w-full shrink-0 md:w-40">
                <p className="text-xs text-accent">{job.period}</p>
              </div>

              <div className="flex-1">
                <h3 className="text-base font-semibold text-text-primary">
                  {job.role}
                </h3>
                <p
                  className={`text-sm text-text-code ${job.context ? "mb-1" : "mb-4"}`}
                >
                  {job.company}
                </p>
                {job.context && (
                  <p className="mb-4 text-xs text-text-muted">
                    {typeof job.context === "string" ? (
                      job.context
                    ) : (
                      <>
                        {job.context.before}
                        <a
                          href={job.context.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent transition-colors hover:text-accent-muted"
                        >
                          {job.context.link.label}
                        </a>
                        {job.context.after}
                      </>
                    )}
                  </p>
                )}
                <ul className="space-y-2">
                  {job.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm leading-relaxed text-text-muted"
                    >
                      <span className="text-accent">—</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
