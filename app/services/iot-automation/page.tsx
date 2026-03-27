import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Zap, Cpu, Radio, Bell, BarChart3, Lock, CheckCircle2 } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "IoT Automation & Smart Solutions | Porulon Technologies",
  description:
    "Transform your business with Industrial IoT solutions, smart device automation, real-time monitoring, and intelligent edge computing. Build connected ecosystems with Porulon.",
  keywords: [
    "IoT solutions",
    "IoT solutions provider",
    "Industrial IoT services",
    "IoT automation company",
    "smart automation solutions",
    "connected devices platform",
    "edge computing solutions",
    "IoT platforms",
    "real-time monitoring systems",
    "sensor networks",
    "IoT device management",
    "predictive maintenance IoT",
    "smart manufacturing solutions",
    "IoT training courses",
    "IoT consulting services",
    "supply chain IoT",
  ],
  openGraph: {
    title: "IoT Automation & Smart Solutions | Porulon Technologies",
    description:
      "Industrial IoT solutions and smart automation systems for connected enterprises. Real-time monitoring, predictive maintenance, and intelligent device orchestration.",
    url: "https://porulon.com/services/iot-automation",
    images: [{ url: "/images/service-iot.jpg", width: 1200, height: 630, alt: "IoT Automation Solutions" }],
  },
}

const features = [
  {
    icon: Cpu,
    title: "Edge Computing & Orchestration",
    description: "Deploy AI models at the edge for real-time processing, reduced latency, and autonomous decision-making on IoT devices.",
  },
  {
    icon: Radio,
    title: "Connected Device Networks",
    description: "Design and manage scalable networks of sensors and devices with advanced connectivity protocols and reliable data transmission.",
  },
  {
    icon: Bell,
    title: "Predictive Maintenance",
    description: "Prevent equipment failures with ML-powered predictive models that identify anomalies and schedule maintenance before issues occur.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics & Dashboards",
    description: "Visualize streaming data across your IoT ecosystem with responsive dashboards and real-time insights for immediate action.",
  },
  {
    icon: Zap,
    title: "Autonomous Workflows",
    description: "Implement intelligent automation that responds to IoT events with minimal human intervention using rules-based and AI-driven logic.",
  },
  {
    icon: Lock,
    title: "Secure Device Management",
    description: "Enterprise-grade security for device provisioning, authentication, firmware updates, and end-to-end data encryption.",
  },
]

const useCases = [
  {
    title: "Smart Manufacturing",
    icon: Cpu,
    description:
      "Real-time production monitoring, equipment health tracking, and predictive maintenance to maximize uptime and optimize output.",
  },
  {
    title: "Supply Chain Optimization",
    icon: Radio,
    description:
      "Track assets and inventory in real-time, detect delays, and automate logistics decisions with intelligent routing and anomaly detection.",
  },
  {
    title: "Sustainable Operations",
    icon: Zap,
    description:
      "Monitor energy consumption, track emissions, and optimize resource utilization across facilities with IoT sensors and AI analytics.",
  },
  {
    title: "Connected Healthcare",
    icon: CheckCircle2,
    description:
      "Deploy remote patient monitoring devices, real-time alerts for critical conditions, and seamless integration with healthcare systems.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "IoT Automation & Smart Solutions",
      description: "Industrial IoT solutions with edge computing, connected device management, predictive maintenance, real-time analytics, and intelligent workflow automation for smart manufacturing, supply chain, and connected healthcare.",
      url: "https://porulon.com/services/iot-automation",
      provider: { "@type": "Organization", name: "Porulon Technologies", url: "https://porulon.com" },
      serviceType: "IoT Automation Services",
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IoT Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Edge Computing & Intelligent Orchestration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Connected Device Network Design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Predictive Maintenance with ML" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Real-Time IoT Analytics & Dashboards" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Autonomous Workflow Automation" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Enterprise IoT Security & Compliance" } },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://porulon.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://porulon.com/services" },
        { "@type": "ListItem", position: 3, name: "IoT Automation", item: "https://porulon.com/services/iot-automation" },
      ],
    },
  ],
}

export default function IoTAutomationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main>
        <PageHeader
          title="IoT Automation & Smart Solutions"
          description="Transform your enterprise with intelligent IoT systems that enable real-time visibility, predictive insights, and autonomous operations at scale."
        />

        {/* Overview */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Industrial IoT Excellence</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Connected Systems, Intelligent Decisions
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                  The future of enterprise operations is connected, intelligent, and autonomous. Our IoT platform empowers you to deploy thousands of devices, collect real-time data, and automate complex workflows with confidence.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  From smart manufacturing floors to connected supply chains, we help you harness the power of IoT to drive efficiency, reduce costs, and unlock new revenue opportunities.
                </p>
                <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Link href="/contact">
                    Start Your IoT Transformation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-96 lg:h-full">
                <Image
                  src="/images/service-iot.jpg"
                  alt="IoT Automation Network Visualization"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16">
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Capabilities</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Comprehensive IoT Features
                </h2>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16">
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Real-World Applications</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  IoT Use Cases Across Industries
                </h2>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {useCases.map((useCase) => (
                <Card key={useCase.title} className="border-border bg-gradient-to-br from-card to-card/80">
                  <CardContent className="p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <useCase.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">{useCase.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">{useCase.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">What Powers Our Platform</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Best-in-Class IoT & Edge Technology
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: "MQTT & CoAP", description: "Lightweight protocols for efficient device communication and data transmission." },
                { name: "Edge Computing", description: "Run AI models locally on devices for real-time processing and reduced latency." },
                { name: "Cloud Integration", description: "Seamless integration with AWS IoT, Azure IoT Hub, and Google Cloud for scalability." },
                { name: "Time-Series Databases", description: "High-performance databases optimized for streaming IoT sensor data." },
                { name: "Real-Time Dashboards", description: "Live visualization of IoT data with responsive, interactive visualizations." },
                { name: "Device Management", description: "Centralized provisioning, monitoring, and lifecycle management of all devices." },
              ].map((tech) => (
                <Card key={tech.name} className="border-border bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-card-foreground mb-2">{tech.name}</h3>
                    <p className="text-sm text-muted-foreground">{tech.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title="Ready to Transform with IoT?"
          description="Let's discuss how intelligent IoT automation can unlock new revenue and operational efficiency for your business."
          buttonText="Schedule Consultation"
          buttonHref="/contact"
        />

        <Footer />
      </main>
    </>
  )
}
