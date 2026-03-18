import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Brain, Cog, Cloud, LineChart, FlaskConical, GraduationCap, CheckCircle2 } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Porulon Technologies' full range of AI, Machine Learning, automation, cloud, R&D consultancy, and technology training services designed to transform your business.",
  openGraph: {
    title: "Services | Porulon Technologies",
    description:
      "Explore Porulon Technologies' full range of AI, Machine Learning, automation, cloud, R&D consultancy, and technology training services.",
    url: "https://porulon.com/services",
    images: [{ url: "/images/service-ai-solutions.jpg", width: 1200, height: 630, alt: "Porulon Technologies Services" }],
  },
}

const services = [
  {
    id: "ai-solutions",
    icon: Brain,
    title: "AI-Powered Software Solutions",
    tagline: "Custom intelligence, built for your business",
    description:
      "We design and develop bespoke AI applications that solve your most complex business challenges. From intelligent document processing and natural language interfaces to predictive analytics and computer vision systems, our solutions are crafted to integrate seamlessly into your existing workflows.",
    features: [
      "Custom NLP and conversational AI systems",
      "Predictive analytics and forecasting models",
      "Computer vision for quality control and inspection",
      "Intelligent document processing and extraction",
      "AI-powered recommendation engines",
      "Anomaly detection and real-time alerting",
    ],
    image: "/images/service-ai-solutions.jpg",
    imageAlt: "AI neural network brain visualization",
  },
  {
    id: "ml-platforms",
    icon: LineChart,
    title: "Machine Learning Platforms",
    tagline: "From raw data to actionable intelligence",
    description:
      "Our end-to-end ML platforms empower your data science teams with robust pipelines for data ingestion, feature engineering, model training, deployment, and continuous monitoring. We build scalable infrastructure that turns your data into your most valuable strategic asset.",
    features: [
      "Automated ML pipeline orchestration",
      "Feature stores and data versioning",
      "Model registry and experiment tracking",
      "Real-time and batch inference engines",
      "Model monitoring and drift detection",
      "A/B testing and champion-challenger frameworks",
    ],
    image: "/images/service-ml.jpg",
    imageAlt: "Machine learning data analytics dashboard",
  },
  {
    id: "automation",
    icon: Cog,
    title: "Process Automation",
    tagline: "Eliminate bottlenecks, amplify efficiency",
    description:
      "We combine Robotic Process Automation (RPA) with AI-driven orchestration to automate complex business processes end-to-end. Our solutions reduce manual effort by up to 80%, minimize errors, and free your teams to focus on high-value strategic work.",
    features: [
      "Intelligent workflow orchestration",
      "RPA bot design and deployment",
      "Document-centric process automation",
      "AI-enhanced decision routing",
      "Integration with enterprise systems (ERP, CRM)",
      "Process mining and optimization analytics",
    ],
    image: "/images/service-automation.jpg",
    imageAlt: "Robotic process automation visualization",
  },
  {
    id: "cloud-systems",
    icon: Cloud,
    title: "Cloud-Based Systems",
    tagline: "Scalable infrastructure for AI workloads",
    description:
      "We architect and deploy cloud-native platforms purpose-built for high-performance AI and ML workloads. Our solutions leverage the best of AWS, Azure, and GCP to deliver elastic computing, secure data management, and seamless global deployment.",
    features: [
      "Multi-cloud and hybrid architecture design",
      "Kubernetes-orchestrated ML serving",
      "Data lake and warehouse engineering",
      "Serverless AI microservices",
      "CI/CD pipelines for ML model deployment",
      "Cost optimization and FinOps for AI workloads",
    ],
    image: "/images/service-cloud.jpg",
    imageAlt: "Cloud computing infrastructure visualization",
  },
  {
    id: "consultancy",
    icon: FlaskConical,
    title: "R&D and Consultancy",
    tagline: "Strategic guidance for your AI journey",
    description:
      "Our consultancy practice helps organizations navigate the AI landscape with confidence. From identifying high-impact opportunities and building technology roadmaps to conducting feasibility studies and prototype development, we guide you from vision to value.",
    features: [
      "AI opportunity assessment and roadmapping",
      "Feasibility studies and proof-of-concept builds",
      "Data strategy and governance consulting",
      "Technology stack selection and architecture review",
      "AI ethics and responsible AI frameworks",
      "Research partnerships and IP development",
    ],
    image: "/images/service-consulting.jpg",
    imageAlt: "Business consultants discussing strategy",
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "Technology Training",
    tagline: "Building the next generation of AI talent",
    description:
      "Our comprehensive training programs are designed to bridge the gap between academic knowledge and industry-ready AI skills. From bootcamps for beginners to advanced workshops for enterprise teams, we provide hands-on, mentor-led education that produces real-world results.",
    features: [
      "AI and ML fundamentals bootcamp (12 weeks)",
      "Full-stack AI development program (16 weeks)",
      "Enterprise AI adoption workshops (1-5 days)",
      "Research and innovation lab placements",
      "Certification-track programs",
      "Custom corporate training curriculum",
    ],
    image: "/images/training-academy.jpg",
    imageAlt: "Students in technology training classroom",
  },
]

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Our Services"
          title="End-to-end AI and automation solutions"
          description="From initial strategy through deployment and ongoing optimization, we deliver the full spectrum of AI, Machine Learning, and automation services your business needs to compete and thrive."
        />

        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-24 lg:gap-32">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24"
                >
                  <div className={`grid gap-12 lg:gap-16 lg:grid-cols-2 lg:items-center ${index % 2 !== 0 ? "lg:[direction:rtl]" : ""}`}>
                    {/* Image side */}
                    <div className={index % 2 !== 0 ? "lg:[direction:ltr]" : ""}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
                        <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-sm border border-primary/20">
                          <service.icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                    </div>

                    {/* Content side */}
                    <div className={index % 2 !== 0 ? "lg:[direction:ltr]" : ""}>
                      <p className="text-sm font-medium uppercase tracking-widest text-primary">
                        {service.tagline}
                      </p>
                      <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
                        {service.description}
                      </p>

                      <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8">
                        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                          <Link href="/contact">
                            Discuss This Service
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service process */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Our Process
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                How we deliver results
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                A proven methodology that ensures every project is delivered on time, on budget, and with measurable business impact.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "01", title: "Discovery", description: "We start by understanding your business objectives, data landscape, and technical environment to identify the highest-impact opportunities." },
                { step: "02", title: "Design", description: "Our architects craft a tailored solution blueprint, selecting the optimal algorithms, infrastructure, and integration approach." },
                { step: "03", title: "Build & Iterate", description: "Agile development with bi-weekly demos ensures the solution evolves with your feedback and real-world testing." },
                { step: "04", title: "Deploy & Scale", description: "Production deployment with monitoring, ongoing optimization, and dedicated support to ensure long-term success." },
              ].map((phase) => (
                <Card key={phase.step} className="border-border bg-card">
                  <CardContent className="p-6">
                    <span className="text-3xl font-bold text-primary/30">{phase.step}</span>
                    <h3 className="mt-3 text-lg font-semibold text-card-foreground">{phase.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{phase.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
