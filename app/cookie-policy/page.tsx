import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Learn how Porulon Technologies Pvt. Ltd. uses cookies and similar technologies on our website.",
}

export default function CookiePolicyPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Legal"
          title="Cookie Policy"
          description="This Cookie Policy explains how Porulon Technologies Pvt. Ltd. uses cookies and similar tracking technologies when you visit our website."
        />

        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-4xl px-6">
            <p className="text-sm text-muted-foreground mb-12">
              Last updated: March 25, 2026
            </p>

            <div className="prose prose-neutral dark:prose-invert max-w-none space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-foreground">1. What Are Cookies?</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when you visit a website. They are widely used to make websites function properly, improve user experience, and provide analytical information to website owners.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">2. Types of Cookies We Use</h2>
                <div className="mt-4 space-y-6 text-sm leading-relaxed text-muted-foreground">
                  <div>
                    <h3 className="text-base font-medium text-foreground">2.1 Strictly Necessary Cookies</h3>
                    <p className="mt-2">
                      These cookies are essential for the website to function properly. They enable core features such as page navigation, secure areas, and form submissions. The website cannot function properly without these cookies, and they cannot be disabled.
                    </p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="py-2 pr-4 font-medium text-foreground">Cookie</th>
                            <th className="py-2 pr-4 font-medium text-foreground">Purpose</th>
                            <th className="py-2 font-medium text-foreground">Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">session_id</td>
                            <td className="py-2 pr-4">Maintains your session state</td>
                            <td className="py-2">Session</td>
                          </tr>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">csrf_token</td>
                            <td className="py-2 pr-4">Prevents cross-site request forgery</td>
                            <td className="py-2">Session</td>
                          </tr>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">cookie_consent</td>
                            <td className="py-2 pr-4">Stores your cookie preferences</td>
                            <td className="py-2">1 year</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-medium text-foreground">2.2 Analytics Cookies</h3>
                    <p className="mt-2">
                      These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This data helps us improve our website and services.
                    </p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="py-2 pr-4 font-medium text-foreground">Cookie</th>
                            <th className="py-2 pr-4 font-medium text-foreground">Purpose</th>
                            <th className="py-2 font-medium text-foreground">Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">_ga</td>
                            <td className="py-2 pr-4">Google Analytics — distinguishes unique users</td>
                            <td className="py-2">2 years</td>
                          </tr>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">_ga_*</td>
                            <td className="py-2 pr-4">Google Analytics — maintains session state</td>
                            <td className="py-2">2 years</td>
                          </tr>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">_gid</td>
                            <td className="py-2 pr-4">Google Analytics — distinguishes users</td>
                            <td className="py-2">24 hours</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-medium text-foreground">2.3 Functional Cookies</h3>
                    <p className="mt-2">
                      These cookies enable enhanced functionality and personalisation, such as remembering your preferences (e.g., language or region). They may be set by us or by third-party providers whose services we use on our pages.
                    </p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="py-2 pr-4 font-medium text-foreground">Cookie</th>
                            <th className="py-2 pr-4 font-medium text-foreground">Purpose</th>
                            <th className="py-2 font-medium text-foreground">Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">theme</td>
                            <td className="py-2 pr-4">Stores your dark/light mode preference</td>
                            <td className="py-2">1 year</td>
                          </tr>
                          <tr className="border-b border-border/50">
                            <td className="py-2 pr-4">locale</td>
                            <td className="py-2 pr-4">Stores your language preference</td>
                            <td className="py-2">1 year</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-medium text-foreground">2.4 Marketing Cookies</h3>
                    <p className="mt-2">
                      These cookies may be set through our site by advertising partners. They may be used to build a profile of your interests and show you relevant advertisements on other sites. They do not directly store personal information but are based on uniquely identifying your browser and device.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">3. Third-Party Cookies</h2>
                <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <p>Some cookies are placed by third-party services that appear on our pages. We use the following third-party services:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Google Analytics:</strong> For website traffic analysis and usage reporting.</li>
                    <li><strong>Google Maps:</strong> For displaying our office location on the contact page.</li>
                  </ul>
                  <p>
                    These third parties may use cookies, web beacons, and similar technologies to collect information about your use of our website and other websites. We do not control these third-party cookies and recommend reviewing their respective privacy policies.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">4. How to Manage Cookies</h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    You can control and manage cookies in several ways. Please note that removing or blocking cookies may impact your user experience and parts of our website may no longer be fully accessible.
                  </p>
                  <h3 className="text-base font-medium text-foreground">Browser Settings</h3>
                  <p>Most browsers allow you to control cookies through their settings. You can typically:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>View what cookies are stored and delete them individually.</li>
                    <li>Block third-party cookies.</li>
                    <li>Block cookies from specific sites.</li>
                    <li>Block all cookies from being set.</li>
                    <li>Delete all cookies when you close your browser.</li>
                  </ul>
                  <h3 className="text-base font-medium text-foreground">Opt-Out Links</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Google Analytics: Install the <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">5. Do Not Track Signals</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Some browsers offer a &quot;Do Not Track&quot; (DNT) signal. Currently, there is no universally accepted standard for how websites should respond to DNT signals. We do not currently respond to DNT signals but will update this policy if a standard is established.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">6. Changes to This Cookie Policy</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our data practices. Any changes will be posted on this page with an updated &quot;Last updated&quot; date.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground">7. Contact Us</h2>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  <p>If you have any questions about our use of cookies, please contact us at:</p>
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
