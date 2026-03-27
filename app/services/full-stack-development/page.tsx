import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Code2, Smartphone, Zap, Lock, BarChart3, CheckCircle2 } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Full-Stack Web & Mobile App Development | Porulon Technologies",
  description:
    "Build scalable web applications and native mobile apps with cutting-edge technology. Expert full-stack development for iOS, Android, and cross-platform solutions.",
  keywords: [
    "web app development company",
    "mobile app development company",
    "full-stack development services",
    "iOS app development",
    "Android app development",
    "cross-platform mobile apps",
    "React Native app development",
    "Flutter app development",
    "responsive web design",
    "React development company",
    "Next.js development",
    "Node.js development",
    "REST API development",
    "e-commerce development",
    "SaaS development company",
    "enterprise web applications",
    "progressive web apps",
    "custom software development",
    "web and mobile app training",
  ],
  openGraph: {
    title: "Full-Stack Web & Mobile App Development | Porulon Technologies",
    description:
      "Expert full-stack development services for web and mobile applications. From concept to deployment, we build scalable, secure, and user-centric solutions.",
    url: "https://porulon.com/services/full-stack-development",
    images: [{ url: "/images/service-web-mobile.jpg", width: 1200, height: 630, alt: "Web and Mobile App Development" }],
  },
}

const features = [
  {
    icon: Code2,
    title: "Full-Stack Web Development",
    description: "Modern, scalable web applications using React, Vue, Angular, and robust backend frameworks for exceptional user experiences.",
  },
  {
    icon: Smartphone,
    title: "Native & Cross-Platform Mobile Apps",
    description: "Native iOS and Android apps with Swift and Kotlin, plus cross-platform solutions with React Native and Flutter for maximum reach.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast applications through code optimization, caching strategies, CDN integration, and advanced performance monitoring.",
  },
  {
    icon: Lock,
    title: "Security & Compliance",
    description: "Enterprise-grade security with OAuth 2.0, encryption, HIPAA/GDPR compliance, secure API design, and threat assessments.",
  },
  {
    icon: BarChart3,
    title: "Analytics & User Insights",
    description: "Integrated analytics, user behavior tracking, and data-driven feature optimization to maximize engagement and conversion.",
  },
  {
    icon: CheckCircle2,
    title: "CI/CD & DevOps",
    description: "Automated testing, continuous integration, and seamless deployment pipelines for faster releases and higher reliability.",
  },
]

const serviceTypes = [
  {
    title: "E-commerce Platforms",
    icon: Code2,
    description:
      "End-to-end e-commerce solutions with payment integration, inventory management, personalized recommendations, and mobile-first design.",
  },
  {
    title: "Enterprise Applications",
    icon: Smartphone,
    description:
      "Complex business applications with real-time collaboration, workflow automation, advanced reporting, and seamless integrations.",
  },
  {
    title: "SaaS Platforms",
    icon: Zap,
    description:
      "Multi-tenant SaaS applications with subscription management, feature licensing, audit logs, and white-label customization.",
  },
  {
    title: "Real-Time Communication Apps",
    icon: Lock,
    description:
      "Messaging, chat, and collaboration apps with WebSocket infrastructure, end-to-end encryption, and scalable real-time updates.",
  },
]

const techStack = [
  { category: "Frontend", technologies: "React, Vue.js, Next.js, Angular, TypeScript, Tailwind CSS, Storybook" },
  { category: "Backend", technologies: "Node.js, Python (Django, FastAPI), Java, C#, GraphQL, REST APIs, microservices" },
  { category: "Mobile", technologies: "React Native, Flutter, Swift, Kotlin, Expo" },
  { category: "Databases", technologies: "PostgreSQL, MongoDB, Firebase, Redis, Elasticsearch" },
  { category: "Cloud", technologies: "AWS, Azure, Google Cloud, Docker, Kubernetes" },
  { category: "Tools", technologies: "Git, GitHub, CI/CD pipelines, Jest, Cypress, Selenium" },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Full-Stack Web & Mobile App Development",
      description: "Scalable web applications and native/cross-platform mobile apps using React, Next.js, Vue.js, Angular, React Native, Flutter, Swift, and Kotlin. E-commerce, SaaS, and enterprise application development.",
      url: "https://porulon.com/services/full-stack-development",
      provider: { "@type": "Organization", name: "Porulon Technologies", url: "https://porulon.com" },
      serviceType: "Software Development Services",
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Development Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full-Stack Web Development (React, Next.js, Vue, Angular)" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Native iOS & Android App Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cross-Platform Mobile Apps (React Native, Flutter)" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce & SaaS Platform Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Enterprise Application Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "CI/CD & DevOps" } },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://porulon.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://porulon.com/services" },
        { "@type": "ListItem", position: 3, name: "Full-Stack Development", item: "https://porulon.com/services/full-stack-development" },
      ],
    },
  ],
}

export default function FullStackDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main>
        <PageHeader
          title="Full-Stack Web & Mobile App Development"
          description="Build powerful, scalable applications that delight users and drive business growth. From concept to deployment, we have you covered."
        />

        {/* Overview */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Application Development</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Custom Web & Mobile Solutions
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                  We build stunning, high-performance web and mobile applications tailored to your business needs. Our team of expert developers uses the latest technologies and best practices to deliver solutions that scale.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  Whether you need a responsive web application, a native mobile app for iOS and Android, or a comprehensive full-stack solution, we have the expertise to bring your vision to life.
                </p>
                <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Link href="/contact">
                    Start Your Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-96 lg:h-full">
                <Image
                  src="/images/service-web-mobile.jpg"
                  alt="Web and Mobile App Development"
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
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Development Capabilities</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Everything You Need for Modern Apps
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

        {/* Service Types */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16">
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">What We Build</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Specialized Solutions for Every Need
                </h2>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {serviceTypes.map((service) => (
                <Card key={service.title} className="border-border bg-gradient-to-br from-card to-card/80">
                  <CardContent className="p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">{service.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">{service.description}</p>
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
              <p className="text-sm font-medium uppercase tracking-widest text-primary">Our Arsenal</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Modern Tech Stack
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              {techStack.map((tech) => (
                <Card key={tech.category} className="border-border bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-card-foreground mb-3">{tech.category}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tech.technologies}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Development Process */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">Our Methodology</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Agile Development Process
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { number: "1", title: "Discovery & Planning", description: "Understand your vision, define requirements, and create a detailed roadmap." },
                { number: "2", title: "Design & Prototyping", description: "Create mockups and prototypes to validate UX/UI before development." },
                { number: "3", title: "Development & Testing", description: "Build with agile sprints, rigorous testing, and continuous integration." },
                { number: "4", title: "Deployment & Support", description: "Launch with confidence and provide ongoing maintenance and support." },
              ].map((step) => (
                <Card key={step.number} className="border-border bg-card relative">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">{step.number}</div>
                    <h3 className="font-semibold text-card-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title="Ready to Build Something Amazing?"
          description="Let's discuss your project and create a web or mobile application that exceeds expectations."
          buttonText="Schedule Discovery Call"
          buttonHref="/contact"
        />

        <Footer />
      </main>
    </>
  )
}
