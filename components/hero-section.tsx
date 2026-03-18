import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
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

      {/* Decorative glow */}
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
            We design, develop, and deploy AI, Machine Learning, and automation-powered
            platforms that optimize business processes, enhance operational efficiency, and
            empower decision-making across every industry.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 gap-2">
              <Link href="#contact">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary px-8">
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>

          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
            {[
              { value: "150+", label: "Projects Delivered" },
              { value: "50+", label: "Enterprise Clients" },
              { value: "99.9%", label: "System Uptime" },
              { value: "12+", label: "Industries Served" },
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
  )
}
