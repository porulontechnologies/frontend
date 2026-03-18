import { CheckCircle2, Zap, Lock, RefreshCcw, Headphones, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Rapid Deployment",
    description: "From proof-of-concept to production in weeks, not months. Our agile methodology accelerates time to value.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "SOC 2 compliant infrastructure, end-to-end encryption, and rigorous access controls protect your data.",
  },
  {
    icon: RefreshCcw,
    title: "Continuous Improvement",
    description: "Our ML models learn and improve over time, ensuring your solutions get smarter with every interaction.",
  },
  {
    icon: CheckCircle2,
    title: "Proven Track Record",
    description: "150+ successful deployments across 12 industries, with measurable ROI delivered on every project.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "24/7 technical support, proactive monitoring, and a dedicated account team for every enterprise client.",
  },
  {
    icon: BarChart3,
    title: "Scalable Architecture",
    description: "Cloud-native solutions designed to scale seamlessly from pilot to enterprise-wide deployment.",
  },
]

export function WhyChooseSection() {
  return (
    <section className="relative py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Why Porulon
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Built different. Built to deliver.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            What sets Porulon Technologies apart is our relentless focus on outcomes,
            technical depth, and long-term partnership.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
