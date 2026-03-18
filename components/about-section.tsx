import Image from "next/image"
import { Target, Lightbulb, Users, ShieldCheck } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We build technology that solves real problems and delivers measurable business outcomes.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "Continuous R&D ensures our solutions leverage the latest advancements in AI and ML.",
  },
  {
    icon: Users,
    title: "People-Centric",
    description: "From training young minds to empowering enterprise teams, people are at the heart of everything we do.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Secure",
    description: "Enterprise-grade security and compliance standards protect your data and operations at every layer.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-team.jpg"
                alt="Porulon Technologies team collaborating in a modern office"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 rounded-xl border border-border bg-card p-5 shadow-2xl sm:-right-8">
              <p className="text-3xl font-bold text-primary">Since 2026</p>
              <p className="mt-1 text-sm text-muted-foreground">Delivering intelligent solutions</p>
            </div>
          </div>

          {/* Content side */}
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              About Porulon Technologies
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Where deep tech meets a human-centric mindset
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">
              Porulon Technologies is a forward-thinking technology company specializing in
              developing, designing, and implementing Artificial Intelligence, Machine
              Learning, and automation-based software solutions. We build cloud-based
              systems and platforms that optimize business processes, enhance operational
              efficiency, and support decision-making across diverse industries.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              Beyond software development, we are committed to shaping the future through
              consultancy, research, licensing, and maintenance of cutting-edge
              technologies. Our dedicated training programs prepare young minds for the
              careers and challenges of tomorrow.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
