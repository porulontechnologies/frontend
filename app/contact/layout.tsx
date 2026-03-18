import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Porulon Technologies. Contact us for AI consulting, ML platform development, automation solutions, or to enroll in Porulon Academy training programs.",
  openGraph: {
    title: "Contact | Porulon Technologies",
    description: "Get in touch for AI consulting, ML development, automation solutions, or Academy enrollment.",
    url: "https://porulon.com/contact",
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
