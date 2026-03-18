import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen, Code2, Cpu, Microscope } from "lucide-react"
import { Button } from "@/components/ui/button"

const programs = [
  {
    icon: Cpu,
    title: "AI & Machine Learning Fundamentals",
    duration: "12 Weeks",
    description:
      "From foundational concepts to building neural networks. Ideal for aspiring data scientists and ML engineers.",
  },
  {
    icon: Code2,
    title: "Full-Stack AI Development",
    duration: "16 Weeks",
    description:
      "Build production-grade AI applications from end to end, covering backends, APIs, model serving, and frontend integration.",
  },
  {
    icon: Microscope,
    title: "Research & Innovation Lab",
    duration: "Ongoing",
    description:
      "Work on real-world research projects in computer vision, NLP, and generative AI alongside our senior engineers.",
  },
  {
    icon: BookOpen,
    title: "Enterprise AI Workshops",
    duration: "1-5 Days",
    description:
      "Tailored workshops for corporate teams to accelerate AI adoption, covering strategy, tools, and implementation.",
  },
]

export function AcademySection() {
  return (
    <section id="academy" className="relative py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Content side */}
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Porulon Academy
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Training young minds for the technologies of tomorrow
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              Our academy programs are designed to bridge the gap between academic knowledge
              and industry-ready skills. From beginners exploring AI for the first time to
              enterprise teams looking to upskill, we provide hands-on, mentor-led training
              that produces real results.
            </p>

            <div className="mt-10 flex flex-col gap-5">
              {programs.map((program) => (
                <div
                  key={program.title}
                  className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                    <program.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-sm font-semibold text-card-foreground">{program.title}</h3>
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                        {program.duration}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {program.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Link href="#contact">
                  Enroll Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Image side */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/training-academy.jpg"
                alt="Students learning AI and technology in Porulon Academy"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-4 rounded-xl border border-border bg-card p-5 shadow-2xl sm:-left-8">
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="mt-1 text-sm text-muted-foreground">Students Trained</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
