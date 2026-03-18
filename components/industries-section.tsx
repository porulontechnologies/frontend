import {
  Building2,
  HeartPulse,
  Banknote,
  Factory,
  ShoppingCart,
  Truck,
  Leaf,
  GraduationCap,
  Shield,
  Zap,
  BarChart3,
  Globe,
} from "lucide-react"

const industries = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    description: "AI diagnostics, patient analytics, and clinical workflow automation",
  },
  {
    icon: Banknote,
    name: "Finance & Banking",
    description: "Fraud detection, risk assessment, and algorithmic trading systems",
  },
  {
    icon: Factory,
    name: "Manufacturing",
    description: "Predictive maintenance, quality control, and supply chain optimization",
  },
  {
    icon: ShoppingCart,
    name: "Retail & E-Commerce",
    description: "Personalized recommendations, demand forecasting, and inventory management",
  },
  {
    icon: Truck,
    name: "Logistics",
    description: "Route optimization, warehouse automation, and real-time fleet tracking",
  },
  {
    icon: Building2,
    name: "Real Estate",
    description: "Property valuation models, market analysis, and smart building systems",
  },
  {
    icon: Leaf,
    name: "Agriculture",
    description: "Crop monitoring, yield prediction, and precision farming with AI",
  },
  {
    icon: GraduationCap,
    name: "Education",
    description: "Adaptive learning platforms, automated assessment, and student analytics",
  },
  {
    icon: Shield,
    name: "Cybersecurity",
    description: "Threat detection, vulnerability assessment, and automated incident response",
  },
  {
    icon: Zap,
    name: "Energy & Utilities",
    description: "Grid optimization, consumption forecasting, and renewable energy management",
  },
  {
    icon: BarChart3,
    name: "Media & Entertainment",
    description: "Content recommendation engines, audience analytics, and automated editing",
  },
  {
    icon: Globe,
    name: "Government",
    description: "Public service automation, citizen engagement, and policy analytics",
  },
]

export function IndustriesSection() {
  return (
    <section id="industries" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Industries We Serve
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Transforming every sector with intelligent technology
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Our AI and automation solutions adapt to the unique challenges and opportunities
            within each industry we serve.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:bg-card/80"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 transition-colors group-hover:bg-primary/15">
                <industry.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-base font-semibold text-card-foreground">{industry.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
