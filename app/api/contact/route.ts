import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  company?: string
  message: string
  _honey?: string
  _timestamp?: number
}

// Rate limiting: track submissions per IP
const rateLimitMap = new Map<string, number[]>()
const RATE_LIMIT_WINDOW = 15 * 60 * 1000 // 15 minutes
const RATE_LIMIT_MAX = 3 // max 3 submissions per window

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = rateLimitMap.get(ip) || []
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW)
  rateLimitMap.set(ip, recent)
  if (recent.length >= RATE_LIMIT_MAX) return true
  recent.push(now)
  rateLimitMap.set(ip, recent)
  return false
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' },
        { status: 429 }
      )
    }

    if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'your_actual_resend_api_key_here' || process.env.RESEND_API_KEY === 'your_resend_api_key_here') {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service is not configured. Please contact us directly at info@porulontech.com' },
        { status: 500 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const body: ContactFormData = await request.json()

    // Honeypot check — bots fill hidden fields, humans don't
    if (body._honey) {
      // Silently accept to not tip off the bot, but don't send any email
      return NextResponse.json(
        { message: 'Emails sent successfully' },
        { status: 200 }
      )
    }

    // Time-based check — reject submissions faster than 3 seconds
    if (body._timestamp) {
      const elapsed = Date.now() - body._timestamp
      if (elapsed < 3000) {
        return NextResponse.json(
          { message: 'Emails sent successfully' },
          { status: 200 }
        )
      }
    }

    // Validate required fields
    if (!body.firstName || !body.lastName || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    const recipientEmail = process.env.RECIPIENT_EMAIL || 'info@porulontech.com'
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Porulon Technologies <info@porulontech.com>'

    // Email to the company
    const companyEmailResponse = await resend.emails.send({
      from: fromEmail,
      to: recipientEmail,
      subject: `New Contact Form Submission from ${body.firstName} ${body.lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${body.firstName} ${body.lastName}</p>
            <p><strong>Email:</strong> ${body.email}</p>
            <p><strong>Company:</strong> ${body.company || 'Not provided'}</p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #333;">Message:</h3>
            <p style="color: #666; line-height: 1.6; white-space: pre-wrap;">${body.message}</p>
          </div>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">
            This email was sent from your website contact form.
          </p>
        </div>
      `,
    })

    if (companyEmailResponse.error) {
      console.error('Error sending company email:', JSON.stringify(companyEmailResponse.error))
      return NextResponse.json(
        { error: `Failed to send email: ${companyEmailResponse.error.message}` },
        { status: 500 }
      )
    }

    // Confirmation email to the user
    const userEmailResponse = await resend.emails.send({
      from: fromEmail,
      to: body.email,
      subject: 'We received your message - Porulon Technologies',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Thank You for Reaching Out!</h2>
          
          <p style="color: #666; line-height: 1.6;">
            Hi ${body.firstName},
          </p>

          <p style="color: #666; line-height: 1.6;">
            We have received your message and appreciate you taking the time to contact us. 
            Our team will review your inquiry and get back to you within 24 hours.
          </p>

          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Here's what we received:</h3>
            <p><strong>Name:</strong> ${body.firstName} ${body.lastName}</p>
            <p><strong>Email:</strong> ${body.email}</p>
            ${body.company ? `<p><strong>Company:</strong> ${body.company}</p>` : ''}
          </div>

          <p style="color: #666; line-height: 1.6;">
            If you have any urgent matters, you can also reach us at +91 904 709 9277.
          </p>

          <p style="color: #666; line-height: 1.6;">
            Best regards,<br>
            <strong>Porulon Technologies Team</strong>
          </p>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #999; font-size: 12px; text-align: center;">
            © 2024 Porulon Technologies. All rights reserved.
          </p>
        </div>
      `,
    })

    if (userEmailResponse.error) {
      console.error('Error sending user confirmation email:', userEmailResponse.error)
      // Still return success since the company email was sent
      return NextResponse.json(
        { message: 'Email sent to company successfully' },
        { status: 200 }
      )
    }

    return NextResponse.json(
      { message: 'Emails sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    )
  }
}
