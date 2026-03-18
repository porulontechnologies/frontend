import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CtaBannerProps {
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}

export function CtaBanner({
  title = "Ready to transform your business with AI?",
  description = "Whether you are just starting your AI journey or scaling an existing platform, our team of experts is ready to architect the intelligent solutions your business needs to thrive.",
  primaryLabel = "Start Your Project",
  primaryHref = "/contact",
  secondaryLabel = "View Our Services",
  secondaryHref = "/services",
}: CtaBannerProps) {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-secondary/30">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/6 rounded-full blur-[150px]" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
          {title}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 gap-2">
            <Link href={primaryHref}>
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary px-8">
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
