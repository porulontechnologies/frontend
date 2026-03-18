import type { Metadata } from "next"
import { Star } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what our clients and academy graduates say about working with Porulon Technologies. Real stories from leaders in healthcare, finance, logistics, retail, and more.",
  openGraph: {
    title: "Testimonials | Porulon Technologies",
    description: "Real stories from clients and graduates who have worked with Porulon Technologies.",
    url: "https://porulon.com/testimonials",
  },
}

const clientTestimonials = [
  {
    name: "Rajesh Kumar",
    role: "CTO, Meridian Finance",
    initials: "RK",
    content:
      "Porulon Technologies transformed our fraud detection pipeline. Their ML models reduced false positives by 78% and saved us millions in the first year. A world-class team with deep technical expertise.",
    rating: 5,
    industry: "Finance",
  },
  {
    name: "Sarah Mitchell",
    role: "VP Engineering, HealthSync",
    initials: "SM",
    content:
      "The AI-powered diagnostics platform Porulon built for us has dramatically improved patient outcomes. Their approach to healthcare AI is both innovative and responsible. Truly a partner, not a vendor.",
    rating: 5,
    industry: "Healthcare",
  },
  {
    name: "David Chen",
    role: "Director of Operations, NexLogistics",
    initials: "DC",
    content:
      "Our warehouse automation project with Porulon exceeded every benchmark. 40% faster processing, 60% fewer errors. Their team understood our challenges from day one and delivered on every promise.",
    rating: 5,
    industry: "Logistics",
  },
  {
    name: "Michael Okonkwo",
    role: "CEO, AgriSmart Solutions",
    initials: "MO",
    content:
      "Porulon's precision agriculture platform helped our farmers increase yields by 35%. Their AI models for crop prediction and pest detection are remarkably accurate and easy to use in the field.",
    rating: 5,
    industry: "Agriculture",
  },
  {
    name: "Emma Rodriguez",
    role: "Head of Digital, RetailNova",
    initials: "ER",
    content:
      "The recommendation engine Porulon built for our e-commerce platform drove a 52% increase in average order value. Their cloud architecture handles our peak loads effortlessly. Outstanding work.",
    rating: 5,
    industry: "Retail",
  },
  {
    name: "James Wright",
    role: "CISO, SecureNet Corp",
    initials: "JW",
    content:
      "Porulon's threat detection system processes 10 million events per second and catches anomalies our previous system completely missed. Their ML models have reduced our incident response time by 70%.",
    rating: 5,
    industry: "Cybersecurity",
  },
  {
    name: "Anita Desai",
    role: "Dean of Engineering, Turing University",
    initials: "AD",
    content:
      "We partnered with Porulon to redesign our AI curriculum. Their industry insights ensured our students graduate with skills that are immediately relevant. The collaboration has been outstanding.",
    rating: 5,
    industry: "Education",
  },
  {
    name: "Carlos Mendes",
    role: "COO, Voltaic Energy",
    initials: "CM",
    content:
      "The grid optimization platform Porulon developed for us has reduced energy waste by 22% and improved renewable integration by 35%. Their deep understanding of energy systems is remarkable.",
    rating: 5,
    industry: "Energy",
  },
]

const graduateTestimonials = [
  {
    name: "Priya Sharma",
    role: "Now ML Engineer at TechCorp",
    initials: "PS",
    content:
      "The Porulon Academy program changed my career. Going from a computer science student to a working ML engineer in under a year, with mentorship from actual industry practitioners, was incredible.",
    program: "AI & ML Fundamentals",
  },
  {
    name: "Kevin Osei",
    role: "Now Data Scientist at AnalytIQ",
    initials: "KO",
    content:
      "The hands-on approach at Porulon Academy is what sets it apart. We worked on real datasets, deployed real models, and built a portfolio that got me interviews at top companies within weeks of graduating.",
    program: "Full-Stack AI Development",
  },
  {
    name: "Aisha Begum",
    role: "Now AI Researcher at DeepMind",
    initials: "AB",
    content:
      "The Research & Innovation Lab at Porulon gave me the opportunity to work on cutting-edge generative AI projects. The guidance from senior engineers helped me publish my first paper and land my dream job.",
    program: "Research & Innovation Lab",
  },
  {
    name: "Thomas Park",
    role: "Now Senior Engineer at CloudAI",
    initials: "TP",
    content:
      "As a mid-career professional, I was skeptical about bootcamps. Porulon Academy exceeded my expectations. The curriculum was rigorous, the mentors were world-class, and the career support was genuinely helpful.",
    program: "Full-Stack AI Development",
  },
]

export default function TestimonialsPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Testimonials"
          title="Trusted by leaders across industries"
          description="Our clients and academy graduates share their experiences working with Porulon Technologies. These are real stories from real people who have partnered with us to build transformative AI solutions."
        />

        {/* Client Testimonials */}
        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl mb-12">
              Client Stories
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {clientTestimonials.map((testimonial) => (
                <Card
                  key={testimonial.name}
                  className="border-border bg-card transition-all duration-300 hover:border-primary/20"
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-0.5">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                        {testimonial.industry}
                      </span>
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                      {`"${testimonial.content}"`}
                    </p>
                    <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                      <Avatar className="h-9 w-9 bg-primary/10 border border-primary/20">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Graduate Testimonials */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Academy Graduates
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance">
                Stories from our Academy alumni
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
                Our training programs have launched hundreds of careers in AI and data science. Here is what our graduates have to say.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {graduateTestimonials.map((testimonial) => (
                <Card
                  key={testimonial.name}
                  className="border-border bg-card transition-all duration-300 hover:border-primary/20"
                >
                  <CardContent className="p-6 lg:p-8">
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {testimonial.program}
                    </span>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {`"${testimonial.content}"`}
                    </p>
                    <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                      <Avatar className="h-9 w-9 bg-accent/10 border border-accent/20">
                        <AvatarFallback className="bg-accent/10 text-accent text-xs font-medium">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title="Ready to become our next success story?"
          description="Whether you need AI solutions for your business or want to launch a career in technology, we are here to help you succeed."
          primaryLabel="Get in Touch"
          primaryHref="/contact"
          secondaryLabel="Explore Services"
          secondaryHref="/services"
        />
      </main>
      <Footer />
    </>
  )
}
