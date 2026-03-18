import Image from "next/image"
import { Brain, Cog, Cloud, LineChart, FlaskConical, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Brain,
    title: "AI-Powered Software Solutions",
    description:
      "Custom AI applications tailored to your business needs, from intelligent document processing to predictive analytics and natural language interfaces.",
    image: "/images/service-ai-solutions.jpg",
    imageAlt: "AI neural network brain visualization",
  },
  {
    icon: LineChart,
    title: "Machine Learning Platforms",
    description:
      "End-to-end ML pipelines and platforms for data-driven decision-making, including model training, deployment, monitoring, and continuous improvement.",
    image: "/images/service-ml.jpg",
    imageAlt: "Machine learning data analytics dashboard",
  },
  {
    icon: Cog,
    title: "Process Automation",
    description:
      "Intelligent automation solutions that streamline workflows, reduce manual effort, and eliminate operational bottlenecks through RPA and AI-driven orchestration.",
    image: "/images/service-automation.jpg",
    imageAlt: "Robotic process automation visualization",
  },
  {
    icon: Cloud,
    title: "Cloud-Based Systems",
    description:
      "Scalable, secure cloud architectures designed for high-performance AI/ML workloads, enabling elastic computing and seamless global deployment.",
    image: "/images/service-cloud.jpg",
    imageAlt: "Cloud computing infrastructure visualization",
  },
  {
    icon: FlaskConical,
    title: "R&D and Consultancy",
    description:
      "Strategic technology consulting and research services to help organizations identify AI opportunities, build roadmaps, and stay ahead of the innovation curve.",
    image: "/images/service-consulting.jpg",
    imageAlt: "Business consultants discussing strategy",
  },
  {
    icon: GraduationCap,
    title: "Technology Training",
    description:
      "Comprehensive training programs in AI, ML, and emerging technologies designed to upskill professionals and inspire the next generation of tech innovators.",
    image: "/images/training-academy.jpg",
    imageAlt: "Students in technology training classroom",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Our collection of tech services spans every stage of transformation
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Explore how we help businesses transform through intelligent technology solutions
            designed for measurable impact.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/30 hover:bg-card/80"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 backdrop-blur-sm border border-primary/20">
                  <service.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
