import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "CTO, Meridian Finance",
    initials: "RK",
    content:
      "Porulon Technologies transformed our fraud detection pipeline. Their ML models reduced false positives by 78% and saved us millions in the first year. A world-class team with deep technical expertise.",
    rating: 5,
  },
  {
    name: "Sarah Mitchell",
    role: "VP Engineering, HealthSync",
    initials: "SM",
    content:
      "The AI-powered diagnostics platform Porulon built for us has dramatically improved patient outcomes. Their approach to healthcare AI is both innovative and responsible. Truly a partner, not a vendor.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Director of Operations, NexLogistics",
    initials: "DC",
    content:
      "Our warehouse automation project with Porulon exceeded every benchmark. 40% faster processing, 60% fewer errors. Their team understood our challenges from day one and delivered on every promise.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Academy Graduate, Now ML Engineer",
    initials: "PS",
    content:
      "The Porulon Academy program changed my career. Going from a computer science student to a working ML engineer in under a year, with mentorship from actual industry practitioners, was incredible.",
    rating: 5,
  },
  {
    name: "Michael Okonkwo",
    role: "CEO, AgriSmart Solutions",
    initials: "MO",
    content:
      "Porulon's precision agriculture platform helped our farmers increase yields by 35%. Their AI models for crop prediction and pest detection are remarkably accurate and easy to use in the field.",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Head of Digital, RetailNova",
    initials: "ER",
    content:
      "The recommendation engine Porulon built for our e-commerce platform drove a 52% increase in average order value. Their cloud architecture handles our peak loads effortlessly. Outstanding work.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Trusted by leaders across industries
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Our clients and academy graduates share their experiences working with Porulon Technologies.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="border-border bg-card transition-all duration-300 hover:border-primary/20"
            >
              <CardContent className="p-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {`"${testimonial.content}"`}
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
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
  )
}
