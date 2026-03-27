import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Shield, AlertCircle, Lock, Eye, CheckCircle2, Zap } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Cybersecurity Solutions | Porulon Technologies",
  description:
    "Enterprise cybersecurity services including penetration testing, vulnerability assessments, compliance management, and threat detection. Protect your business data.",
  keywords: [
    "cybersecurity solutions",
    "cybersecurity services company",
    "penetration testing services",
    "vulnerability assessment company",
    "security compliance consulting",
    "GDPR compliance services",
    "HIPAA compliance consulting",
    "threat detection and monitoring",
    "security audit services",
    "incident response services",
    "enterprise security solutions",
    "data protection services",
    "cybersecurity training",
    "security awareness training",
    "network security services",
    "cloud security solutions",
    "managed security services",
  ],
  openGraph: {
    title: "Cybersecurity Solutions | Porulon Technologies",
    description:
      "Comprehensive cybersecurity services to protect your enterprise. Compliance, threat detection, vulnerability management, and strategic security consulting.",
    url: "https://porulon.com/services/cybersecurity",
    images: [{ url: "/images/service-cybersecurity.jpg", width: 1200, height: 630, alt: "Cybersecurity Solutions" }],
  },
}

const services = [
  {
    icon: AlertCircle,
    title: "Vulnerability Assessment & Penetration Testing",
    description:
      "Identify and prioritize security weaknesses through comprehensive assessments and ethical hacking to ensure your systems are resilient against attacks.",
  },
  {
    icon: Lock,
    title: "Security Compliance & Audit",
    description:
      "Achieve and maintain compliance with GDPR, HIPAA, PCI-DSS, SOC 2, and other regulatory frameworks with strategic guidance and continuous monitoring.",
  },
  {
    icon: Eye,
    title: "Threat Detection & Monitoring",
    description:
      "24/7 monitoring with advanced threat detection systems, SIEM integration, and rapid incident response to minimize damage from cyber threats.",
  },
  {
    icon: Shield,
    title: "Security Architecture & Design",
    description:
      "Design secure systems from the ground up with defense-in-depth strategies, zero-trust architecture, and best practice implementations.",
  },
  {
    icon: CheckCircle2,
    title: "Incident Response & Recovery",
    description:
      "Rapid response to security incidents with containment, investigation, remediation, and comprehensive recovery plans to restore operations.",
  },
  {
    icon: Zap,
    title: "Employee Security Training",
    description:
      "Educate your team on cybersecurity best practices, phishing awareness, password management, and secure development to strengthen your human firewall.",
  },
]

const solutions = [
  {
    title: "Cloud Security",
    icon: Shield,
    description:
      "Secure your cloud infrastructure across AWS, Azure, and GCP with identity management, encryption, network security, and compliance automation.",
  },
  {
    title: "Data Protection & Privacy",
    icon: Lock,
    description:
      "Implement encryption, data classification, DLP solutions, and privacy controls to protect sensitive information from unauthorized access.",
  },
  {
    title: "API & Application Security",
    icon: Eye,
    description:
      "Secure your APIs and applications with authentication, authorization, rate limiting, and protection against OWASP Top 10 vulnerabilities.",
  },
  {
    title: "Network Security",
    icon: AlertCircle,
    description:
      "Protect your network with firewalls, intrusion detection systems, VPN security, and network segmentation for defense against advanced threats.",
  },
]

const complianceFrameworks = [
  "GDPR - General Data Protection Regulation",
  "HIPAA - Health Insurance Portability and Accountability Act",
  "PCI-DSS - Payment Card Industry Data Security Standard",
  "SOC 2 - Service Organization Control Framework",
  "ISO 27001 - Information Security Management",
  "NIST Cybersecurity Framework",
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Cybersecurity Solutions",
      description: "Comprehensive cybersecurity services including penetration testing, vulnerability assessments, compliance management (GDPR, HIPAA, PCI-DSS, SOC 2), 24/7 threat detection, incident response, and security awareness training.",
      url: "https://porulon.com/services/cybersecurity",
      provider: { "@type": "Organization", name: "Porulon Technologies", url: "https://porulon.com" },
      serviceType: "Cybersecurity Services",
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cybersecurity Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vulnerability Assessment & Penetration Testing" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Security Compliance & Audit (GDPR, HIPAA, PCI-DSS, SOC 2)" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "24/7 Threat Detection & Monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Security Architecture & Zero-Trust Design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Incident Response & Recovery" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Employee Security Awareness Training" } },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://porulon.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://porulon.com/services" },
        { "@type": "ListItem", position: 3, name: "Cybersecurity Solutions", item: "https://porulon.com/services/cybersecurity" },
      ],
    },
  ],
}

export default function CybersecurityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main>
        <PageHeader
          title="Cybersecurity Solutions"
          description="Protect your enterprise with comprehensive security strategies, threat detection, compliance management, and incident response services."
        />

        {/* Overview */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Enterprise Protection</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Security That Goes Beyond Firewalls
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                  In today's threat landscape, security is not a one-time implementation—it's an ongoing commitment. We provide comprehensive, proactive cybersecurity solutions that protect your data, systems, and reputation.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  From vulnerability detection and compliance management to 24/7 threat monitoring and incident response, we ensure your enterprise stays ahead of threats and meets regulatory requirements.
                </p>
                <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Link href="/contact">
                    Schedule Security Assessment
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-96 lg:h-full">
                <Image
                  src="/images/service-cybersecurity.jpg"
                  alt="Cybersecurity Protection and Threat Detection"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16">
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Security Services</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Comprehensive Security Solutions
                </h2>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card key={service.title} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-16">
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Security Domains</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Specialized Security Expertise
                </h2>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {solutions.map((solution) => (
                <Card key={solution.title} className="border-border bg-gradient-to-br from-card to-card/80">
                  <CardContent className="p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <solution.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">{solution.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">{solution.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Compliance Frameworks */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">Regulatory Expertise</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Compliance Frameworks We Support
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {complianceFrameworks.map((framework) => (
                <Card key={framework} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <p className="font-medium text-card-foreground">{framework}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Security Assessment Process */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">Our Approach</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Security Assessment & Remediation
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { number: "1", title: "Assessment", description: "Comprehensive evaluation of your security posture and vulnerabilities." },
                { number: "2", title: "Analysis", description: "Detailed analysis of findings with risk prioritization and impact assessment." },
                { number: "3", title: "Remediation", description: "Strategic recommendations and implementation support for fixes." },
                { number: "4", title: "Monitoring", description: "Continuous monitoring and periodic reassessment to maintain security." },
              ].map((step) => (
                <Card key={step.number} className="border-border bg-card">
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
          title="Secure Your Enterprise Today"
          description="Don't wait for a breach. Let's conduct a security assessment and protect your most valuable assets."
          buttonText="Get Started with Security"
          buttonHref="/contact"
        />

        <Footer />
      </main>
    </>
  )
}
