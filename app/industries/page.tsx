import type { Metadata } from "next"
import Link from "next/link"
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
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Porulon Technologies delivers AI, ML, and automation solutions across 12+ industries including healthcare, finance, manufacturing, retail, logistics, and more.",
  openGraph: {
    title: "Industries We Serve | Porulon Technologies",
    description: "AI and automation solutions tailored for healthcare, finance, manufacturing, retail, and more.",
    url: "https://porulon.com/industries",
  },
}

const industries = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    description: "AI diagnostics, patient analytics, and clinical workflow automation",
    details: "From medical imaging analysis to drug discovery and patient outcome prediction, our healthcare AI solutions improve clinical accuracy, reduce costs, and enable personalized medicine at scale.",
    useCases: ["Medical image analysis", "Clinical decision support", "Patient risk stratification", "Drug interaction prediction"],
  },
  {
    icon: Banknote,
    name: "Finance & Banking",
    description: "Fraud detection, risk assessment, and algorithmic trading systems",
    details: "Our financial AI platforms process millions of transactions in real-time, identifying patterns invisible to human analysts while ensuring compliance with evolving regulations.",
    useCases: ["Real-time fraud detection", "Credit risk modeling", "Algorithmic trading", "Regulatory compliance automation"],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    description: "Predictive maintenance, quality control, and supply chain optimization",
    details: "Smart manufacturing solutions that leverage IoT sensors and ML models to predict equipment failures, optimize production lines, and reduce waste by up to 40%.",
    useCases: ["Predictive maintenance", "Visual quality inspection", "Demand forecasting", "Production scheduling"],
  },
  {
    icon: ShoppingCart,
    name: "Retail & E-Commerce",
    description: "Personalized recommendations, demand forecasting, and inventory management",
    details: "AI-powered retail platforms that drive personalized customer experiences, optimize pricing strategies, and automate supply chain decisions for maximum profitability.",
    useCases: ["Product recommendations", "Dynamic pricing", "Inventory optimization", "Customer segmentation"],
  },
  {
    icon: Truck,
    name: "Logistics",
    description: "Route optimization, warehouse automation, and real-time fleet tracking",
    details: "Intelligent logistics solutions that reduce delivery times by 25% and operational costs by 30% through AI-driven route planning, warehouse robotics, and predictive scheduling.",
    useCases: ["Route optimization", "Warehouse automation", "Fleet management", "Last-mile delivery optimization"],
  },
  {
    icon: Building2,
    name: "Real Estate",
    description: "Property valuation models, market analysis, and smart building systems",
    details: "ML-powered property platforms that provide accurate valuations, predict market trends, and enable smart building management through IoT and AI integration.",
    useCases: ["Automated property valuation", "Market trend prediction", "Smart building management", "Tenant analytics"],
  },
  {
    icon: Leaf,
    name: "Agriculture",
    description: "Crop monitoring, yield prediction, and precision farming with AI",
    details: "Precision agriculture solutions combining satellite imagery, drone data, and ground sensors with ML models to optimize irrigation, fertilization, and harvest timing.",
    useCases: ["Crop health monitoring", "Yield prediction", "Pest detection", "Water management"],
  },
  {
    icon: GraduationCap,
    name: "Education",
    description: "Adaptive learning platforms, automated assessment, and student analytics",
    details: "AI-enhanced education platforms that adapt to individual learning styles, automate grading, and provide actionable insights for educators to improve student outcomes.",
    useCases: ["Adaptive learning paths", "Automated grading", "Student engagement analytics", "Content recommendation"],
  },
  {
    icon: Shield,
    name: "Cybersecurity",
    description: "Threat detection, vulnerability assessment, and automated incident response",
    details: "ML-driven security platforms that detect threats in milliseconds, automate incident response, and continuously learn from new attack vectors to stay ahead of adversaries.",
    useCases: ["Anomaly detection", "Automated threat response", "Vulnerability scanning", "Behavior analytics"],
  },
  {
    icon: Zap,
    name: "Energy & Utilities",
    description: "Grid optimization, consumption forecasting, and renewable energy management",
    details: "AI platforms for energy companies that optimize grid operations, predict consumption patterns, and maximize the integration of renewable energy sources.",
    useCases: ["Grid load balancing", "Consumption forecasting", "Renewable integration", "Asset monitoring"],
  },
  {
    icon: BarChart3,
    name: "Media & Entertainment",
    description: "Content recommendation engines, audience analytics, and automated editing",
    details: "Intelligent media platforms that personalize content delivery, automate video and audio production workflows, and provide deep audience engagement analytics.",
    useCases: ["Content personalization", "Audience segmentation", "Automated editing", "Engagement prediction"],
  },
  {
    icon: Globe,
    name: "Government",
    description: "Public service automation, citizen engagement, and policy analytics",
    details: "AI solutions for government agencies that streamline public service delivery, improve citizen engagement through intelligent chatbots, and support data-driven policy decisions.",
    useCases: ["Service automation", "Citizen chatbots", "Policy impact analysis", "Smart city solutions"],
  },
]

export default function IndustriesPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Industries We Serve"
          title="Transforming every sector with intelligent technology"
          description="Our AI and automation solutions are purpose-built to address the unique challenges, regulations, and opportunities within each industry. We bring deep domain expertise paired with cutting-edge technology to deliver measurable results."
        />

        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 lg:grid-cols-2">
              {industries.map((industry) => (
                <Card key={industry.name} className="border-border bg-card overflow-hidden transition-all duration-300 hover:border-primary/30">
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                        <industry.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold text-card-foreground">{industry.name}</h2>
                        <p className="mt-1 text-sm font-medium text-primary">{industry.description}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {industry.details}
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      {industry.useCases.map((useCase) => (
                        <div key={useCase} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                          <span className="text-xs text-muted-foreground">{useCase}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5">
                      <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 gap-1 px-0">
                        <Link href="/contact">
                          Discuss Your Industry
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title="Don't see your industry?"
          description="Our AI and automation expertise extends far beyond the industries listed above. Contact us to discuss how we can tailor a solution for your specific sector and business needs."
          primaryLabel="Talk to Our Team"
          primaryHref="/contact"
          secondaryLabel="View Our Services"
          secondaryHref="/services"
        />
      </main>
      <Footer />
    </>
  )
}
