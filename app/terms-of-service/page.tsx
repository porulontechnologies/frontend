import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms and conditions governing your use of Porulon Technologies Pvt. Ltd. website and services.",
}

export default function TermsOfServicePage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Legal"
          title="Terms of Service"
          description="Please read these Terms of Service carefully before using the Porulon Technologies website or engaging our services."
        />

        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-4xl px-6">
            <p className="text-sm text-muted-foreground mb-12">
              Last updated: March 25, 2026
            </p>

            <div className="prose prose-neutral dark:prose-invert max-w-none space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-foreground">1. Acceptance of Terms</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    By accessing or using the website and services of Porulon Technologies Pvt. Ltd. (&quot;Porulon&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use our website or services.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">2. Services</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Porulon Technologies provides AI, Machine Learning, automation software solutions, cloud systems, R&D consultancy, and technology training services (&quot;Services&quot;). The specific scope, deliverables, timelines, and fees for any engagement will be defined in a separate Statement of Work (SOW) or service agreement between you and Porulon.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">3. User Accounts</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>If you create an account or submit information through our website, you agree to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide accurate, current, and complete information.</li>
                    <li>Maintain the security and confidentiality of your account credentials.</li>
                    <li>Notify us immediately of any unauthorised use of your account.</li>
                    <li>Accept responsibility for all activities that occur under your account.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">4. Intellectual Property</h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <h3 className="text-base font-medium text-foreground">4.1 Our Intellectual Property</h3>
                  <p>
                    All content on this website — including text, graphics, logos, icons, images, software, and source code — is the property of Porulon Technologies Pvt. Ltd. or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent.
                  </p>
                  <h3 className="text-base font-medium text-foreground">4.2 Client Work Product</h3>
                  <p>
                    Ownership of deliverables created during client engagements will be governed by the terms of the applicable SOW or service agreement. Unless otherwise agreed in writing, Porulon retains ownership of all proprietary tools, frameworks, libraries, and methodologies developed independently of any client engagement.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">5. Acceptable Use</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>You agree not to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Use our website or services for any unlawful purpose or in violation of any applicable law or regulation.</li>
                    <li>Attempt to gain unauthorised access to any part of our website, servers, or systems.</li>
                    <li>Interfere with or disrupt the integrity or performance of our website or services.</li>
                    <li>Transmit any malware, viruses, or other malicious code.</li>
                    <li>Scrape, crawl, or use automated tools to access our website without our written permission.</li>
                    <li>Impersonate any person or entity, or falsely state or misrepresent your affiliation with any person or entity.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">6. Confidentiality</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Both parties agree to maintain the confidentiality of any proprietary or confidential information exchanged during the course of business. Confidential information shall not be disclosed to third parties without prior written consent, except as required by law. This obligation survives the termination of any engagement.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">7. Payment Terms</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Fees for services will be outlined in the applicable SOW or service agreement.</li>
                    <li>Invoices are due within 30 days of issue unless otherwise agreed.</li>
                    <li>Late payments may incur interest at a rate of 1.5% per month or the maximum rate permitted by law, whichever is lower.</li>
                    <li>All fees are exclusive of applicable taxes unless stated otherwise.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">8. Warranties and Disclaimers</h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Our website and its content are provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the fullest extent permitted by law, Porulon disclaims all warranties, express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
                  </p>
                  <p>
                    We do not warrant that our website will be uninterrupted, error-free, or free of viruses or other harmful components.
                  </p>
                  <p>
                    For paid services, warranties (if any) will be specified in the applicable SOW or service agreement.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">9. Limitation of Liability</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    To the maximum extent permitted by applicable law, Porulon Technologies Pvt. Ltd. and its directors, officers, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising out of or in connection with your use of our website or services.
                  </p>
                  <p>
                    Our total aggregate liability for any claim arising out of or relating to these Terms or our services shall not exceed the total fees paid by you to Porulon in the twelve (12) months preceding the claim.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">10. Indemnification</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    You agree to indemnify, defend, and hold harmless Porulon Technologies Pvt. Ltd. and its affiliates, officers, directors, employees, and agents from and against any claims, damages, losses, liabilities, costs, and expenses (including reasonable legal fees) arising from your use of our website or services, your violation of these Terms, or your violation of any rights of a third party.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">11. Termination</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    We reserve the right to suspend or terminate your access to our website or services at any time, with or without cause and with or without notice. Upon termination, all provisions of these Terms that by their nature should survive will remain in effect, including intellectual property, confidentiality, disclaimers, and limitation of liability.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">12. Governing Law and Dispute Resolution</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these Terms or your use of our services shall be subject to the exclusive jurisdiction of the courts in Coimbatore, Tamil Nadu, India.
                  </p>
                  <p>
                    Before initiating any legal proceedings, both parties agree to attempt to resolve disputes through good-faith negotiation for a period of at least thirty (30) days.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">13. Force Majeure</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Neither party shall be liable for any failure or delay in performing obligations due to causes beyond its reasonable control, including but not limited to natural disasters, war, terrorism, pandemics, government actions, power failures, internet disruptions, or other force majeure events.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">14. Changes to These Terms</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on this page. Your continued use of our website or services following the posting of changes constitutes acceptance of those changes.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">15. Severability</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">16. Contact Us</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>If you have any questions about these Terms of Service, please contact us at:</p>
                  <div className="mt-4 rounded-lg border border-border bg-card p-5 space-y-1">
                    <p className="font-medium text-foreground">Porulon Technologies Pvt. Ltd.</p>
                    <p>7/42, Kumaran Nagar, Keeranatham, Coimbatore - 641035</p>
                    <p>Email: <a href="mailto:info@porulon.com" className="text-primary hover:underline">info@porulon.com</a></p>
                    <p>Phone: +91 90470 99277</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
