import Link from "next/link"
import Image from "next/image"

const footerLinks = {
  services: [
    { label: "AI Software Solutions", href: "/services#ai-solutions" },
    { label: "ML Platforms", href: "/services#ml-platforms" },
    { label: "Process Automation", href: "/services#automation" },
    { label: "Cloud Systems", href: "/services#cloud-systems" },
    { label: "R&D Consultancy", href: "/services#consultancy" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Industries", href: "/industries" },
    { label: "Academy", href: "/academy" },
    // { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
  // resources: [
  //   { label: "Documentation", href: "#" },
  //   { label: "Case Studies", href: "#" },
  //   { label: "Blog", href: "#" },
  //   { label: "API Reference", href: "#" },
  //   { label: "Support", href: "/contact" },
  // ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Porulon Technologies home">
              <div className="flex items-center justify-center overflow-hidden">
                <Image src="/images/logo.jpeg" alt="Porulon Technologies Logo" width={75} height={75} className="object-cover" style={{ width: '75px', height: 'auto' }} />
              </div>
              
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Developing AI, ML, and automation-based software solutions that optimize
              business processes and train the next generation of technology leaders.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Services</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources - currently disabled
          <div>
            <h3 className="text-sm font-semibold text-foreground">Resources</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerLinks.resources?.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          */}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            {`\u00A9 ${new Date().getFullYear()} Porulon Technologies Pvt. Ltd. All rights reserved.`}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
