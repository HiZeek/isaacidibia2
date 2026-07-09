import { useEffect, useState } from "react"

const CODE_SNIPPET = `const developer = {
  name: "Isaac Idibia",
  role: "Frontend & React Native Engineer",
  location: "Abuja, Nigeria",
  experience: "5+ years",
  focus: [
    "React",
    "Next.js",
    "React Native",
    "TypeScript"
  ],
  openToWork: true,
};`

const TYPING_SPEED = 28
const PAUSE_AFTER_COMPLETE = 4000

function highlightCode(code) {
  return code
    .replace(/(".*?")/g, '<span class="text-accent-secondary">$1</span>')
    .replace(/\b(const|true)\b/g, '<span class="text-accent">$1</span>')
    .replace(
      /\b(developer|name|role|location|experience|focus|openToWork)\b/g,
      '<span class="text-text-primary">$1</span>',
    )
}

export function CodeEditor() {
  const [displayed, setDisplayed] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (prefersReducedMotion) {
      setDisplayed(CODE_SNIPPET)
      setDone(true)
      return
    }

    let index = 0
    let timeoutId

    const type = () => {
      if (index < CODE_SNIPPET.length) {
        index += 1
        setDisplayed(CODE_SNIPPET.slice(0, index))
        timeoutId = setTimeout(type, TYPING_SPEED)
      } else {
        setDone(true)
        timeoutId = setTimeout(() => {
          index = 0
          setDisplayed("")
          setDone(false)
          type()
        }, PAUSE_AFTER_COMPLETE)
      }
    }

    timeoutId = setTimeout(type, 600)

    return () => clearTimeout(timeoutId)
  }, [])

  const lines = displayed.split("\n")

  return (
    <div className="overflow-hidden rounded-lg border border-white/5 bg-bg-surface">
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-500/70" />
        <span className="size-2.5 rounded-full bg-yellow-500/70" />
        <span className="size-2.5 rounded-full bg-green-500/70" />
        <span className="ml-2 text-xs text-text-muted">developer.js</span>
      </div>
      <pre className="overflow-x-auto p-5 text-xs leading-relaxed text-text-code md:text-sm">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="mr-4 select-none text-text-muted/40">
                {String(i + 1).padStart(2, " ")}
              </span>
              <span
                dangerouslySetInnerHTML={{
                  __html:
                    highlightCode(line) +
                    (i === lines.length - 1 && !done
                      ? '<span class="animate-cursor text-accent">|</span>'
                      : ""),
                }}
              />
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
