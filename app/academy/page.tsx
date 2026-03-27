import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen, Code2, Cpu, Microscope, CheckCircle2, Users, Award, Clock, Briefcase } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CtaBanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Technology Training & Courses | AI, Cybersecurity, IoT, Full-Stack Development",
  description:
    "Porulon Academy offers hands-on training courses in AI, Machine Learning, cybersecurity, IoT automation, and full-stack web & mobile development. Professional certification programs for students, developers, and corporate teams. Enroll today.",
  keywords: [
    "AI training courses",
    "machine learning training",
    "AI certification program",
    "cybersecurity training courses",
    "IoT training program",
    "full-stack development bootcamp",
    "web development training",
    "mobile app development course",
    "technology training programs",
    "corporate AI training",
    "enterprise AI workshops",
    "Python training course",
    "data science bootcamp",
    "deep learning course",
    "AI bootcamp India",
    "ML engineering course",
    "tech skills training Coimbatore",
    "professional development courses",
  ],
  openGraph: {
    title: "Porulon Academy | AI, Cybersecurity, IoT & Full-Stack Training Courses",
    description: "Hands-on training courses in AI, machine learning, cybersecurity, IoT, and full-stack web & mobile development. Professional certification programs for students, developers, and corporate teams.",
    url: "https://porulon.com/academy",
    images: [{ url: "/images/training-academy.jpg", width: 1200, height: 630, alt: "Porulon Academy - Technology Training Courses" }],
  },
}

const programs = [
  {
    icon: Cpu,
    title: "AI & Machine Learning Fundamentals",
    duration: "12 Weeks",
    mode: "On-site / Online",
    level: "Beginner to Intermediate",
    description:
      "A comprehensive bootcamp that takes you from foundational concepts to building and deploying neural networks. Ideal for aspiring data scientists and ML engineers.",
    curriculum: [
      "Python for Data Science and ML",
      "Statistics and Linear Algebra Foundations",
      "Supervised and Unsupervised Learning",
      "Deep Learning and Neural Networks",
      "Natural Language Processing Basics",
      "Model Deployment and MLOps",
    ],
  },
  {
    icon: Code2,
    title: "Full-Stack AI Development",
    duration: "16 Weeks",
    mode: "On-site / Online",
    level: "Intermediate to Advanced",
    description:
      "Build production-grade AI applications from end to end. Covers backend services, APIs, model serving infrastructure, frontend integration, and deployment best practices.",
    curriculum: [
      "Building AI-powered APIs with Python/Node",
      "Model Serving with TensorFlow Serving / TorchServe",
      "Real-time Inference and Streaming",
      "Frontend Integration with React/Next.js",
      "CI/CD Pipelines for ML Models",
      "Monitoring and Observability",
    ],
  },
  {
    icon: Microscope,
    title: "Research & Innovation Lab",
    duration: "Ongoing",
    mode: "On-site",
    level: "Advanced",
    description:
      "Work on real-world research projects in computer vision, NLP, and generative AI alongside our senior engineers. Publish papers and build cutting-edge prototypes.",
    curriculum: [
      "Generative AI and Large Language Models",
      "Computer Vision and Multi-modal Learning",
      "Reinforcement Learning",
      "Research Methodology and Paper Writing",
      "Prototype to Production Workflows",
      "Open Source Contribution",
    ],
  },
  {
    icon: BookOpen,
    title: "Enterprise AI Workshops",
    duration: "1-5 Days",
    mode: "On-site / Remote",
    level: "All Levels",
    description:
      "Tailored workshops for corporate teams to accelerate AI adoption. Covers strategy, tools, and hands-on implementation sessions customized to your industry and tech stack.",
    curriculum: [
      "AI Strategy for Business Leaders",
      "Hands-on ML with Your Data",
      "AI Ethics and Responsible Deployment",
      "Cloud AI Services (AWS/Azure/GCP)",
      "Automation and RPA Integration",
      "Custom Topic Sessions",
    ],
  },
]

const outcomes = [
  { icon: Users, value: "500+", label: "Students Trained" },
  { icon: Briefcase, value: "92%", label: "Placement Rate" },
  { icon: Award, value: "4.9/5", label: "Student Rating" },
  { icon: Clock, value: "50+", label: "Cohorts Completed" },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      name: "Porulon Academy",
      url: "https://porulon.com/academy",
      description: "Professional technology training academy offering hands-on courses in AI, Machine Learning, cybersecurity, IoT automation, and full-stack web & mobile development.",
      parentOrganization: { "@type": "Organization", name: "Porulon Technologies", url: "https://porulon.com" },
      hasCourse: [
        {
          "@type": "Course",
          name: "AI & Machine Learning Fundamentals",
          description: "Comprehensive bootcamp covering Python for Data Science, supervised and unsupervised learning, deep learning, NLP, and model deployment. Ideal for aspiring data scientists and ML engineers.",
          timeRequired: "P12W",
          provider: { "@type": "Organization", name: "Porulon Academy" },
          educationalLevel: "Beginner to Intermediate",
          courseMode: ["onsite", "online"],
        },
        {
          "@type": "Course",
          name: "Full-Stack AI Development",
          description: "Build production-grade AI applications from end to end. Covers AI-powered APIs, model serving, real-time inference, frontend integration with React/Next.js, and CI/CD pipelines for ML models.",
          timeRequired: "P16W",
          provider: { "@type": "Organization", name: "Porulon Academy" },
          educationalLevel: "Intermediate to Advanced",
          courseMode: ["onsite", "online"],
        },
        {
          "@type": "Course",
          name: "Enterprise AI Workshops",
          description: "Tailored workshops for corporate teams covering AI strategy, hands-on ML, AI ethics, cloud AI services, and automation integration. Customized to your industry and tech stack.",
          timeRequired: "P5D",
          provider: { "@type": "Organization", name: "Porulon Academy" },
          educationalLevel: "All Levels",
          courseMode: ["onsite", "online"],
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://porulon.com" },
        { "@type": "ListItem", position: 2, name: "Academy", item: "https://porulon.com/academy" },
      ],
    },
  ],
}

export default function AcademyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main>
        <PageHeader
          label="Porulon Academy"
          title="Training young minds for the technologies of tomorrow"
          description="Our academy programs bridge the gap between academic knowledge and industry-ready AI skills. From beginners exploring AI for the first time to enterprise teams looking to upskill, we provide hands-on, mentor-led training that produces real results."
        />

        {/* Hero image + outcomes */}
        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative aspect-[21/9] overflow-hidden rounded-2xl">
              <Image
                src="/images/training-academy.jpg"
                alt="Students learning AI and technology in Porulon Academy"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {outcomes.map((outcome) => (
                <div key={outcome.label} className="flex flex-col items-center text-center rounded-xl border border-border bg-card p-5">
                  <outcome.icon className="h-6 w-6 text-primary mb-2" />
                  <p className="text-2xl font-bold text-primary lg:text-3xl">{outcome.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{outcome.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs */}
        <section className="py-24 lg:py-32 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Training Programs
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Choose the program that fits your goals
              </h2>
            </div>

            <div className="mt-16 flex flex-col gap-8">
              {programs.map((program) => (
                <Card key={program.title} className="border-border bg-card overflow-hidden">
                  <CardContent className="p-6 lg:p-8">
                    <div className="grid gap-8 lg:grid-cols-2">
                      <div>
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                            <program.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-card-foreground">{program.title}</h3>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{program.duration}</span>
                              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">{program.mode}</span>
                              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">{program.level}</span>
                            </div>
                          </div>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{program.description}</p>
                        <div className="mt-6">
                          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                            <Link href="/contact">
                              Enroll Now
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-4">Curriculum Highlights</h4>
                        <div className="grid gap-3">
                          {program.curriculum.map((item) => (
                            <div key={item} className="flex items-start gap-2.5">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              <span className="text-sm text-muted-foreground">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Porulon Academy */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Why Porulon Academy
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                More than a classroom
              </h2>
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Industry Practitioners", description: "Learn from engineers and researchers who build production AI systems, not just academics who study them." },
                { title: "Hands-on Projects", description: "Every program includes real-world projects with actual datasets, deployed models, and portfolio-ready work." },
                { title: "Career Support", description: "Dedicated placement assistance, resume reviews, mock interviews, and direct introductions to our hiring partners." },
                { title: "Small Cohorts", description: "Maximum 30 students per cohort ensures personalized attention and meaningful mentor-student interaction." },
                { title: "Cutting-Edge Stack", description: "Train on the same tools and frameworks used by leading tech companies: PyTorch, TensorFlow, Kubernetes, and more." },
                { title: "Community Access", description: "Join our alumni network of 500+ AI professionals for ongoing learning, collaboration, and career opportunities." },
              ].map((feature) => (
                <Card key={feature.title} className="border-border bg-card">
                  <CardContent className="p-6">
                    <h3 className="text-base font-semibold text-card-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner
          title="Ready to start your AI career?"
          description="Enroll in one of our training programs and join 500+ graduates who have launched successful careers in AI, ML, and data science."
          primaryLabel="Apply Now"
          primaryHref="/contact"
          secondaryLabel="View All Programs"
          secondaryHref="/academy"
        />
      </main>
      <Footer />
    </>
  )
}
