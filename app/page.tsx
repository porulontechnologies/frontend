import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles, Brain, Cog, Cloud, LineChart, FlaskConical, GraduationCap, Star, CheckCircle2, Zap, Lock, RefreshCcw, Headphones, BarChart3, Building2, HeartPulse, Banknote, Factory, ShoppingCart, Smartphone, Shield } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CtaBanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://porulon.com/#organization",
      name: "Porulon Technologies",
      url: "https://porulon.com",
      logo: { "@type": "ImageObject", url: "https://porulon.com/icon.svg" },
      description:
        "Porulon Technologies develops cutting-edge AI, Machine Learning, and automation-based software solutions, cloud platforms, and consultancy services to optimize business processes and train the next generation of tech leaders.",
      foundingDate: "2020",
      address: { "@type": "PostalAddress", streetAddress: "7/42, Kumaran Nagar, Keeranatham", addressLocality: "Coimbatore", postalCode: "641035", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      contactPoint: { "@type": "ContactPoint", telephone: "+91-904-709-9277", contactType: "sales", email: "info@porulontech.com" },
      knowsAbout: ["Artificial Intelligence", "Machine Learning", "Process Automation", "Cloud Computing", "Data Science", "AI Training and Education", "IoT Solutions", "Cybersecurity", "Web Development", "Mobile App Development"],
    },
    {
      "@type": "WebSite",
      "@id": "https://porulon.com/#website",
      url: "https://porulon.com",
      name: "Porulon Technologies",
      publisher: { "@id": "https://porulon.com/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://porulon.com/#webpage",
      url: "https://porulon.com",
      name: "Porulon Technologies | AI, ML & Automation Solutions",
      description: "Developing cutting-edge AI, Machine Learning, and automation-based software solutions to optimize business processes across industries.",
      isPartOf: { "@id": "https://porulon.com/#website" },
      about: { "@id": "https://porulon.com/#organization" },
    },
    {
      "@type": "EducationalOrganization",
      name: "Porulon Academy",
      parentOrganization: { "@id": "https://porulon.com/#organization" },
      description: "Training programs in AI, ML, and emerging technologies designed to upskill professionals and inspire the next generation of tech innovators.",
      hasCourse: [
        { "@type": "Course", name: "AI & Machine Learning Fundamentals", description: "From foundational concepts to building neural networks.", timeRequired: "P12W" },
        { "@type": "Course", name: "Full-Stack AI Development", description: "Build production-grade AI applications from end to end.", timeRequired: "P16W" },
      ],
    },
    {
      "@type": "ItemList",
      name: "Services",
      itemListElement: [
        { "@type": "Service", position: 1, name: "AI-Powered Software Solutions", description: "Custom AI applications including predictive analytics, NLP, computer vision, and intelligent document processing for enterprise businesses.", url: "https://porulon.com/services#ai-solutions", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 2, name: "Machine Learning Platforms", description: "End-to-end ML pipelines for data ingestion, model training, deployment, and continuous monitoring.", url: "https://porulon.com/services#ml-platforms", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 3, name: "IoT Automation & Smart Solutions", description: "Industrial IoT solutions with edge computing, predictive maintenance, real-time monitoring, and intelligent device automation.", url: "https://porulon.com/services/iot-automation", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 4, name: "Full-Stack Web & Mobile App Development", description: "Scalable web applications and native/cross-platform mobile apps using React, Next.js, React Native, Flutter, and more.", url: "https://porulon.com/services/full-stack-development", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 5, name: "Cybersecurity Solutions", description: "Penetration testing, vulnerability assessments, compliance management (GDPR, HIPAA, PCI-DSS), threat detection, and incident response.", url: "https://porulon.com/services/cybersecurity", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 6, name: "Process Automation", description: "RPA and AI-driven workflow automation to reduce manual effort, minimize errors, and improve efficiency.", url: "https://porulon.com/services#automation", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 7, name: "Cloud-Based Systems", description: "Scalable cloud-native architectures on AWS, Azure, and GCP for high-performance AI/ML workloads.", url: "https://porulon.com/services#cloud-systems", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 8, name: "R&D and Consultancy", description: "AI strategy consulting, feasibility studies, technology roadmaps, and proof-of-concept development.", url: "https://porulon.com/services#consultancy", provider: { "@id": "https://porulon.com/#organization" } },
        { "@type": "Service", position: 9, name: "Technology Training & Courses", description: "Professional training programs in AI, machine learning, cybersecurity, IoT, and full-stack development for students and corporate teams.", url: "https://porulon.com/academy", provider: { "@id": "https://porulon.com/#organization" } },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What AI solutions does Porulon Technologies offer?",
          acceptedAnswer: { "@type": "Answer", text: "Porulon Technologies offers custom AI-powered software solutions including predictive analytics, natural language processing (NLP), computer vision, intelligent document processing, recommendation engines, and anomaly detection systems for enterprise businesses." },
        },
        {
          "@type": "Question",
          name: "Does Porulon offer IoT automation services?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, we provide end-to-end IoT automation solutions including edge computing, connected device management, predictive maintenance, real-time analytics dashboards, and intelligent workflow automation for smart manufacturing, supply chain, and connected healthcare." },
        },
        {
          "@type": "Question",
          name: "Can Porulon build web and mobile applications?",
          acceptedAnswer: { "@type": "Answer", text: "Absolutely. We offer full-stack web development using React, Next.js, Vue.js, and Angular, as well as native iOS/Android and cross-platform mobile app development using React Native and Flutter. We build e-commerce platforms, SaaS applications, and enterprise solutions." },
        },
        {
          "@type": "Question",
          name: "What cybersecurity services does Porulon provide?",
          acceptedAnswer: { "@type": "Answer", text: "Our cybersecurity services include penetration testing, vulnerability assessments, security compliance consulting (GDPR, HIPAA, PCI-DSS, SOC 2, ISO 27001), 24/7 threat detection and monitoring, incident response, security architecture design, and employee security awareness training." },
        },
        {
          "@type": "Question",
          name: "Does Porulon offer technology training courses?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, Porulon Academy offers hands-on training programs in AI & Machine Learning (12 weeks), Full-Stack AI Development (16 weeks), Research & Innovation Lab placements, and Enterprise AI Workshops. We also provide training in cybersecurity, IoT, and full-stack web development." },
        },
      ],
    },
  ],
}

const services = [
  { icon: Brain, title: "AI-Powered Software Solutions", description: "Custom AI applications from intelligent document processing to predictive analytics.", href: "/services#ai-solutions", image: "/images/service-ai-solutions.jpg", imageAlt: "AI neural network visualization" },
  { icon: LineChart, title: "Machine Learning Platforms", description: "End-to-end ML pipelines for data-driven decision-making and continuous improvement.", href: "/services#ml-platforms", image: "/images/service-ml.jpg", imageAlt: "ML analytics dashboard" },
  { icon: Cog, title: "IoT Automation & Smart Solutions", description: "Connected devices and intelligent automation for manufacturing and enterprise systems.", href: "/services#iot-automation", image: "/images/service-iot.jpg", imageAlt: "IoT smart devices visualization" },
  { icon: Smartphone, title: "Full-Stack Web & Mobile Apps", description: "Scalable, secure web applications and native/cross-platform mobile apps tailored to your needs.", href: "/services#full-stack-development", image: "/images/service-web-mobile.jpg", imageAlt: "Web and mobile app development" },
  { icon: Shield, title: "Cybersecurity Solutions", description: "End-to-end security strategies, compliance, vulnerability assessments, and threat mitigation.", href: "/services#cybersecurity", image: "/images/service-cybersecurity.jpg", imageAlt: "Cybersecurity protection" },
  { icon: Cloud, title: "Cloud-Based Systems", description: "Scalable, secure cloud architectures for high-performance AI/ML workloads.", href: "/services#cloud-systems", image: "/images/service-cloud.jpg", imageAlt: "Cloud infrastructure" },
]

const industries = [
  { icon: HeartPulse, name: "Healthcare" },
  { icon: Banknote, name: "Finance" },
  { icon: Factory, name: "Manufacturing" },
  { icon: ShoppingCart, name: "Retail" },
  { icon: Building2, name: "Real Estate" },
]

const testimonials = [
  { name: "Rajesh Kumar", role: "CTO, Meridian Finance", initials: "RK", content: "Their ML models reduced false positives by 78% and saved us millions in the first year. A world-class team.", rating: 5 },
  { name: "Sarah Mitchell", role: "VP Engineering, HealthSync", initials: "SM", content: "The AI-powered diagnostics platform has dramatically improved patient outcomes. Truly a partner, not a vendor.", rating: 5 },
  { name: "David Chen", role: "Director, NexLogistics", initials: "DC", content: "40% faster processing, 60% fewer errors. Their team understood our challenges from day one.", rating: 5 },
]

const whyChoose = [
  { icon: Zap, title: "Rapid Deployment", description: "From proof-of-concept to production in weeks, not months." },
  { icon: Lock, title: "Enterprise Security", description: "SOC 2 compliant infrastructure and end-to-end encryption." },
  { icon: RefreshCcw, title: "Continuous Improvement", description: "ML models that learn and improve over time." },
  { icon: CheckCircle2, title: "Proven Track Record", description: "15+ successful deployments across 3 industries." },
  { icon: Headphones, title: "Dedicated Support", description: "24/7 technical support and proactive monitoring." },
  { icon: BarChart3, title: "Scalable Architecture", description: "Cloud-native solutions that scale seamlessly." },
]

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main>
        {/* Hero */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero-ai.jpg"
              alt="Abstract AI neural network visualization"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
          </div>
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-accent/8 rounded-full blur-[100px] animate-pulse-glow" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:py-40">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary animate-fade-in">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Pioneering the Future of Intelligent Technology</span>
              </div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl animate-fade-in-up text-balance">
                Intelligent Solutions for a{" "}
                <span className="text-primary">Smarter Tomorrow</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl animate-fade-in-up text-pretty" style={{ animationDelay: "0.15s" }}>
                We design, develop, and deploy AI-powered solutions, IoT automation systems, full-stack web and mobile applications, advanced cybersecurity frameworks, and intelligent automation platforms that optimize business processes and empower decision-making across every industry.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 gap-2">
                  <Link href="/contact">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary px-8">
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
              <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
                {[
                  { value: "15+", label: "Projects Delivered" },
                  { value: "10+", label: "Enterprise Clients" },
                  { value: "99.9%", label: "System Uptime" },
                  { value: "3+", label: "Industries Served" },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className="text-2xl font-bold text-primary lg:text-3xl">{stat.value}</span>
                    <span className="mt-1 text-sm text-muted-foreground">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services overview */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">What We Do</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
                  Our collection of tech services
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  End-to-end solutions designed for measurable impact across every stage of digital transformation.
                </p>
              </div>
              <Button asChild variant="outline" className="border-border text-foreground hover:bg-secondary gap-2 self-start sm:self-auto">
                <Link href="/services">
                  View All Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Link key={service.title} href={service.href} className="group">
                  <Card className="h-full overflow-hidden border-border bg-card transition-all duration-300 group-hover:border-primary/30 group-hover:bg-card/80">
                    <div className="relative h-48 overflow-hidden">
                      <Image src={service.image} alt={service.imageAlt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 backdrop-blur-sm border border-primary/20">
                        <service.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-card-foreground">{service.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        Learn More <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* About preview */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src="/images/about-team.jpg" alt="Porulon Technologies team collaborating" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -right-4 rounded-xl border border-border bg-card p-5 shadow-2xl sm:-right-8">
                  <p className="text-3xl font-bold text-primary">Since 2026</p>
                  <p className="mt-1 text-sm text-muted-foreground">Delivering intelligent solutions</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-primary">About Us</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Where deep tech meets a human-centric mindset
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">
                  Porulon Technologies is a forward-thinking technology company specializing in developing, designing, and implementing AI, ML, and automation-based software solutions. We build cloud-based systems that optimize business processes and support decision-making across diverse industries.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
                  Beyond software, we are committed to shaping the future through consultancy, research, and training programs that prepare young minds for the careers of tomorrow.
                </p>
                <div className="mt-8">
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                    <Link href="/about">
                      Learn More About Us
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries preview */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">Industries We Serve</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
                Transforming every sector
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                Our solutions adapt to the unique challenges within each industry.
              </p>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              {industries.map((industry) => (
                <div key={industry.name} className="flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5">
                  <industry.icon className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-card-foreground">{industry.name}</span>
                </div>
              ))}
              <Link href="/industries" className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                +7 More Industries
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">Why Porulon</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
                Built different. Built to deliver.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                Relentless focus on outcomes, technical depth, and long-term partnership.
              </p>
            </div>
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {whyChoose.map((feature) => (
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

        {/* Testimonials preview */}
      {/*   <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-widest text-primary">Testimonials</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Trusted by leaders across industries
                </h2>
              </div>
              <Button asChild variant="outline" className="border-border text-foreground hover:bg-secondary gap-2 self-start sm:self-auto">
                <Link href="/testimonials">
                  View All Testimonials
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.name} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{`"${t.content}"`}</p>
                    <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                      <Avatar className="h-9 w-9 bg-primary/10 border border-primary/20">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">{t.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
 */}
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
