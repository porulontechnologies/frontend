import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Porulon Technologies Pvt. Ltd. collects, uses, and protects your personal information.",
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Legal"
          title="Privacy Policy"
          description="This Privacy Policy explains how Porulon Technologies Pvt. Ltd. collects, uses, discloses, and safeguards your information when you visit our website or use our services."
        />

        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-4xl px-6">
            <p className="text-sm text-muted-foreground mb-12">
              Last updated: March 25, 2026
            </p>

            <div className="prose prose-neutral dark:prose-invert max-w-none space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-foreground">1. Information We Collect</h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>We may collect the following types of information:</p>
                  <h3 className="text-base font-medium text-foreground">1.1 Personal Information</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Name, email address, phone number, and company name when you fill out contact forms, subscribe to newsletters, or request a demo.</li>
                    <li>Billing information (processed securely through third-party payment processors) when you purchase our services.</li>
                    <li>Professional details such as job title and industry when voluntarily provided.</li>
                  </ul>
                  <h3 className="text-base font-medium text-foreground">1.2 Automatically Collected Information</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Device information (browser type, operating system, device identifiers).</li>
                    <li>Log data (IP address, access times, pages viewed, referring URL).</li>
                    <li>Cookies and similar tracking technologies (see our Cookie Policy for details).</li>
                  </ul>
                  <h3 className="text-base font-medium text-foreground">1.3 Information from Third Parties</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Analytics providers such as Google Analytics.</li>
                    <li>Business partners and publicly available sources.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">2. How We Use Your Information</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide, operate, and maintain our website and services.</li>
                    <li>Respond to your inquiries, support requests, and demo bookings.</li>
                    <li>Send administrative information, project updates, and service-related communications.</li>
                    <li>Send marketing and promotional communications (with your consent, where required by law).</li>
                    <li>Analyse usage trends to improve our website, services, and user experience.</li>
                    <li>Detect, prevent, and address security issues, fraud, and technical problems.</li>
                    <li>Comply with legal obligations and enforce our terms.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">3. How We Share Your Information</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>We do not sell your personal information. We may share your information with:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Service providers:</strong> Trusted third parties who assist us in operating our website, conducting our business, or servicing you (e.g., hosting providers, email services, analytics tools), subject to confidentiality obligations.</li>
                    <li><strong>Legal requirements:</strong> When required by law, regulation, legal process, or governmental request.</li>
                    <li><strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of all or a portion of our assets.</li>
                    <li><strong>With your consent:</strong> When you have given us explicit permission to share your information.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">4. Data Security</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    We implement industry-standard technical and organisational security measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These include encryption in transit (TLS/SSL), access controls, regular security audits, and secure data storage practices.
                  </p>
                  <p>
                    However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">5. Data Retention</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce our agreements. When data is no longer required, it is securely deleted or anonymised.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">6. Your Rights</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>Depending on your jurisdiction, you may have the following rights:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
                    <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
                    <li><strong>Deletion:</strong> Request deletion of your personal data, subject to legal obligations.</li>
                    <li><strong>Objection:</strong> Object to processing of your data for direct marketing purposes.</li>
                    <li><strong>Portability:</strong> Request transfer of your data in a structured, machine-readable format.</li>
                    <li><strong>Withdraw consent:</strong> Where processing is based on consent, you may withdraw it at any time.</li>
                  </ul>
                  <p className="mt-4">
                    To exercise any of these rights, please contact us at <a href="mailto:info@porulon.com" className="text-primary hover:underline">info@porulon.com</a>.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">7. Third-Party Links</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">8. Children&apos;s Privacy</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child without parental consent, we will take steps to delete it promptly.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">9. Changes to This Policy</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated &quot;Last updated&quot; date. We encourage you to review this policy periodically.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">10. Contact Us</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>If you have any questions about this Privacy Policy, please contact us at:</p>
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
