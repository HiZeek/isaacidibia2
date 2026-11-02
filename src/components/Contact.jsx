import { motion } from "framer-motion"
import { Mail, Phone } from "lucide-react"
import { IconGithub, IconLinkedin, IconTwitter } from "./icons/SocialIcons"
import { Section } from "./ui/Section"
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion"

const socials = [
  { href: "mailto:idibiaisaac3@gmail.com", icon: Mail, label: "Email" },
  { href: "https://github.com/HiZeek", icon: IconGithub, label: "GitHub" },
  { href: "https://www.linkedin.com/in/isaac-idibia/", icon: IconLinkedin, label: "LinkedIn" },
  { href: "https://x.com/IsaacIdibia", icon: IconTwitter, label: "Twitter" },
]

export function Contact() {
  return (
    <Section id="contact" label="contact" title="Let's build something meaningful">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={viewportOnce}
        className="max-w-xl"
      >
        <motion.p
          variants={fadeUp}
          className="mb-8 text-sm leading-relaxed text-text-muted md:text-base"
        >
          Whether you&apos;re hiring for a frontend role, building a product,
          or looking for a technical partner, I&apos;d love to hear about it.
          I&apos;m always interested in thoughtful products and ambitious
          teams.
        </motion.p>

        <motion.div variants={fadeUp} className="mb-8 space-y-3">
          <a
            href="mailto:idibiaisaac3@gmail.com"
            className="inline-flex items-center gap-2 text-lg text-accent transition-colors hover:text-accent-muted"
          >
            <Mail size={18} />
            idibiaisaac3@gmail.com
          </a>
          <a
            href="tel:+2348122129831"
            className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-accent"
          >
            <Phone size={16} />
            +234 812 212 9831
          </a>
        </motion.div>

        <motion.div variants={fadeUp} className="flex gap-4">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={
                href.startsWith("mailto") ? undefined : "noopener noreferrer"
              }
              className="rounded border border-white/5 p-3 text-text-muted transition-all duration-300 hover:border-accent/30 hover:text-accent"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  )
}
