import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { IconGithub } from "./icons/SocialIcons"
import { Section } from "./ui/Section"
import { projects } from "../data/projects"
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion"

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const more = projects.filter((p) => !p.featured)

  return (
    <>
      <Section id="projects" label="projects" title="Featured projects">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </Section>

      <section id="more-projects" className="px-6 pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <p className="mb-3 text-sm text-accent">// more</p>
            <h2 className="text-xl font-semibold tracking-tight text-text-primary md:text-2xl">
              More projects
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportOnce}
            className="flex flex-wrap gap-3"
          >
            {more.map((project) => (
              <MoreProjectLink key={project.id} project={project} />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}

function ProjectCard({ project }) {
  const hasLinks = project.live || project.github

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className="group flex flex-col rounded-lg border border-white/5 bg-bg-surface p-6 transition-colors duration-300 hover:border-accent/20"
    >
      <h3 className="mb-4 text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
        {project.title}
      </h3>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-text-muted">
        {project.description}
      </p>

      <ul className="mb-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-white/5 bg-bg-elevated px-2.5 py-1 text-xs text-text-code"
          >
            {tag}
          </li>
        ))}
      </ul>

      {hasLinks ? (
        <div className="flex flex-wrap gap-3 border-t border-white/5 pt-4">
          {project.live && (
            <ProjectLink
              href={project.live}
              icon={ArrowUpRight}
              label={project.liveLabel ?? "live"}
            />
          )}
          {project.github && (
            <ProjectLink
              href={project.github}
              icon={IconGithub}
              label="code"
            />
          )}
        </div>
      ) : (
        <p className="border-t border-white/5 pt-4 text-xs text-text-muted">
          {project.status ?? "Private / client work"}
        </p>
      )}
    </motion.article>
  )
}

function ProjectLink({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-xs text-text-muted transition-colors hover:text-accent"
    >
      <Icon size={14} />
      {label}()
    </a>
  )
}

function MoreProjectLink({ project }) {
  const href = project.live || project.github
  const className =
    "rounded border border-white/5 bg-bg-surface px-4 py-2.5 text-sm text-text-muted transition-colors duration-300 hover:border-accent/30 hover:text-text-primary"

  if (!href) {
    return (
      <motion.span variants={fadeUp} className={className}>
        {project.title}
      </motion.span>
    )
  }

  return (
    <motion.a
      variants={fadeUp}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {project.title}
    </motion.a>
  )
}
