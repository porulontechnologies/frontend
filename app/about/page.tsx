import type { Metadata } from "next"
import Image from "next/image"
import { Target, Lightbulb, Users, ShieldCheck, Award, TrendingUp, Globe, Heart } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Porulon Technologies' mission, values, and team. We are a forward-thinking AI, ML, and automation company committed to shaping the future of intelligent technology.",
  openGraph: {
    title: "About | Porulon Technologies",
    description: "Learn about Porulon Technologies' mission, values, and team.",
    url: "https://porulon.com/about",
    images: [{ url: "/images/about-team.jpg", width: 1200, height: 630, alt: "Porulon Technologies Team" }],
  },
}

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We build technology that solves real problems and delivers measurable business outcomes for every client.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "Continuous R&D ensures our solutions leverage the latest advancements in AI, ML, and automation.",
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
  {
    icon: Heart,
    title: "Client Partnership",
    description: "We view every engagement as a long-term partnership, aligning our success with our clients' growth.",
  },
  {
    icon: Globe,
    title: "Global Perspective",
    description: "We serve diverse industries worldwide, bringing cross-sector insights to every solution we build.",
  },
]

const milestones = [
  { year: "2020", title: "Founded", description: "Porulon Technologies established with a vision to democratize AI for businesses of all sizes." },
  { year: "2021", title: "First Enterprise Client", description: "Deployed our first production ML platform for a Fortune 500 financial services firm." },
  { year: "2022", title: "Academy Launch", description: "Launched Porulon Academy, training over 200 students in AI/ML fundamentals in the first cohort." },
  { year: "2023", title: "Cloud Division", description: "Expanded cloud architecture services, partnering with AWS, Azure, and GCP for AI workload optimization." },
  { year: "2024", title: "100th Project", description: "Celebrated our 100th successful project delivery across 10 industries with zero critical failures." },
  { year: "2025", title: "R&D Lab", description: "Opened our dedicated Research & Innovation Lab focused on generative AI and autonomous systems." },
]

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Enterprise Clients" },
  { value: "12+", label: "Industries Served" },
  { value: "500+", label: "Students Trained" },
  { value: "99.9%", label: "System Uptime" },
  { value: "40+", label: "AI/ML Engineers" },
]

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="About Porulon Technologies"
          title="Where deep tech meets a human-centric mindset"
          description="We are a forward-thinking technology company specializing in AI, Machine Learning, and automation-based software solutions. Our mission is to optimize business processes, enhance efficiency, and train the next generation of technology leaders."
        />

        {/* Team image + company overview */}
        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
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
                <div className="absolute -bottom-6 -right-4 rounded-xl border border-border bg-card p-5 shadow-2xl sm:-right-8">
                  <p className="text-3xl font-bold text-primary">Since 2026</p>
                  <p className="mt-1 text-sm text-muted-foreground">Delivering intelligent solutions</p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
                  Our Story
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">
                  Porulon Technologies was founded with a clear conviction: that the transformative power of Artificial Intelligence and Machine Learning should be accessible to businesses of every size and across every industry. What started as a small team of passionate AI researchers and engineers has grown into a full-service technology company delivering end-to-end intelligent solutions.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
                  We specialize in developing, designing, and implementing AI, ML, and automation-based software solutions and cloud-based systems. Our work spans consultancy, research and development, licensing, and maintenance of cutting-edge technologies. We are equally passionate about training young minds for the technologies of tomorrow through our dedicated Academy programs.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
                  Today, with over 150 projects delivered, 50+ enterprise clients, and 500+ students trained, we continue to push the boundaries of what intelligent technology can achieve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-primary lg:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Our Values
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                The principles that guide everything we build
              </h2>
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Our Journey
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Key milestones in our growth
              </h2>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {milestones.map((milestone) => (
                <Card key={milestone.year} className="border-border bg-card">
                  <CardContent className="p-6">
                    <span className="text-2xl font-bold text-primary/40">{milestone.year}</span>
                    <h3 className="mt-2 text-lg font-semibold text-card-foreground">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{milestone.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Leadership
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Led by experts, driven by purpose
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                Our leadership team brings together decades of experience in AI research, enterprise software, and business strategy.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Aravind Reddy", role: "CEO & Co-Founder", bg: "from-primary/20 to-accent/20" },
                { name: "Sneha Iyer", role: "CTO & Co-Founder", bg: "from-accent/20 to-primary/20" },
                { name: "Michael Torres", role: "VP of Engineering", bg: "from-primary/15 to-accent/15" },
                { name: "Priya Nair", role: "Head of Academy", bg: "from-accent/15 to-primary/15" },
              ].map((leader) => (
                <Card key={leader.name} className="border-border bg-card overflow-hidden">
                  <div className={`h-48 bg-gradient-to-br ${leader.bg} flex items-center justify-center`}>
                    <div className="h-20 w-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">
                        {leader.name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-5 text-center">
                    <h3 className="text-base font-semibold text-card-foreground">{leader.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{leader.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title="Want to join our team?"
          description="We are always looking for talented engineers, researchers, and thinkers who are passionate about building the future of AI."
          primaryLabel="View Open Positions"
          primaryHref="/contact"
          secondaryLabel="Learn About Our Culture"
          secondaryHref="/about"
        />
      </main>
      <Footer />
    </>
  )
}
