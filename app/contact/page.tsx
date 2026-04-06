"use client"

import { useState } from "react"
import { Mail, MapPin, Phone, Send, Clock, Globe } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    detail: "info@porulontech.com",
    description: "For general inquiries and partnership opportunities",
  },
  {
    icon: Phone,
    title: "Phone",
    detail: "+91 904 709 9277",
    description: "Monday to Friday, 9 AM - 6 PM IST",
  },
  {
    icon: MapPin,
    title: "Office",
    detail: "Porulon Technologies Pvt. Ltd.",
    description: "7/42, Kumaran Nagar,Keeranatham,Coimbatore,641035",
  },
  {
    icon: Clock,
    title: "Response Time",
    detail: "Within 24 hours",
    description: "We typically respond to all inquiries within one business day",
  },
  {
    icon: Globe,
    title: "Global Reach",
    detail: "Serving clients worldwide",
    description: "Remote collaboration with teams across time zones",
  },
]

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  company?: string
  message: string
}

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formLoadTime] = useState(() => Date.now())
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      const data = {
        firstName: formData.get("firstName") as string,
        lastName: formData.get("lastName") as string,
        email: formData.get("email") as string,
        company: formData.get("company") as string || undefined,
        message: formData.get("message") as string,
        _honey: formData.get("_honey") as string,
        _timestamp: formLoadTime,
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to send message")
      }

      setIsSubmitted(true)
      toast({
        title: "Success!",
        description: "Your message has been sent. We'll get back to you within 24 hours.",
      })
    } catch (error) {
      console.error("Error sending message:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Navigation />
      <main>
        {/* Header */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/6 rounded-full blur-[120px]" />
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Contact Us
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                {"Let's talk about your next project"}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
                Whether you need an AI-powered platform, want to automate your operations, are looking for strategic consultancy, or want to enroll in our Academy, we are ready to help. Reach out and let us build something remarkable together.
              </p>
            </div>
          </div>
        </section>

        {/* Form + Info */}
        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-5">
              {/* Contact Info */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{info.title}</p>
                      <p className="mt-0.5 text-sm font-medium text-primary">{info.detail}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{info.description}</p>
                    </div>
                  </div>
                ))}

                {/* Office Location Map */}
                <Card className="border-border bg-card mt-4 overflow-hidden">
                  <CardContent className="p-0">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.0397397115257!2d76.99902397479613!3d11.110416252944882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7541fa58c0d%3A0x3ee79f1864250ea9!2sKumaran%20Nagar%20Keeranatham!5e0!3m2!1sen!2sin!4v1774456441458!5m2!1sen!2sin"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Porulon Technologies Office Location - 7/42, Kumaran Nagar, Keeranatham, Coimbatore"
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Form */}
              <div className="lg:col-span-3">
                <Card className="border-border bg-card">
                  <CardContent className="p-6 lg:p-8">
                    {isSubmitted ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
                          <Send className="h-7 w-7 text-primary" />
                        </div>
                        <h3 className="mt-5 text-2xl font-semibold text-foreground">Message Sent</h3>
                        <p className="mt-3 text-sm text-muted-foreground max-w-sm">
                          Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
                        </p>
                        <Button
                          onClick={() => setIsSubmitted(false)}
                          variant="outline"
                          className="mt-8 border-border text-foreground hover:bg-secondary"
                        >
                          Send Another Message
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <h2 className="text-xl font-semibold text-foreground mb-2">Send Us a Message</h2>
                        {/* Honeypot — invisible to humans, bots auto-fill it */}
                        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }}>
                          <label htmlFor="_honey">Do not fill this</label>
                          <input type="text" id="_honey" name="_honey" tabIndex={-1} autoComplete="off" />
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="firstName" className="text-sm text-foreground">
                              First Name
                            </Label>
                            <Input
                              id="firstName"
                              name="firstName"
                              placeholder="John"
                              required
                              className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="lastName" className="text-sm text-foreground">
                              Last Name
                            </Label>
                            <Input
                              id="lastName"
                              name="lastName"
                              placeholder="Doe"
                              required
                              className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="email" className="text-sm text-foreground">
                            Work Email
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="john@company.com"
                            required
                            className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="company" className="text-sm text-foreground">
                              Company
                            </Label>
                            <Input
                              id="company"
                              name="company"
                              placeholder="Your Company"
                              className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="subject" className="text-sm text-foreground">
                              Subject
                            </Label>
                            <Input
                              id="subject"
                              name="subject"
                              placeholder="e.g., AI Consulting, Academy Enrollment"
                              className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="message" className="text-sm text-foreground">
                            Message
                          </Label>
                          <Textarea
                            id="message"
                            name="message"
                            placeholder="Tell us about your project, requirements, or any questions you have..."
                            rows={6}
                            required
                            className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground resize-none"
                          />
                        </div>
                        <Button
                          type="submit"
                          size="lg"
                          disabled={isLoading}
                          className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isLoading ? "Sending..." : "Send Message"}
                          <Send className="h-4 w-4" />
                        </Button>
                        <p className="text-xs text-muted-foreground">
                          By submitting this form, you agree to our Privacy Policy and Terms of Service.
                        </p>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
