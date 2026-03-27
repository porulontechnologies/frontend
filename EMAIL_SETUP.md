# Contact Form Email Setup Guide

This guide explains how to configure the contact form to send emails using **Resend** to info@porulontech.com.

## What's Been Set Up

- **Frontend API Route**: `app/api/contact/route.ts` - Handles form submissions using Resend
- **Backend Route**: `backend/src/routes/contact.ts` - Alternative backend endpoint (also uses Resend)
- **Email Service**: Resend (modern, reliable email service)
- **Email Templates**: Professional HTML templates for both company and user confirmation emails

## Configuration Steps

### 1. Create Resend Account and Get API Key

1. Go to [Resend.com](https://resend.com) and sign up for a free account
2. Navigate to **API Keys** in the dashboard
3. Click **Create API Key** or copy your existing API key
4. Keep this key safe - you'll need it for the next step

### 2. Update Environment Variables

Create or edit `.env.local` in your project root:

```env
RESEND_API_KEY=your_actual_resend_api_key_here
RESEND_FROM_EMAIL=onboarding@resend.dev
RECIPIENT_EMAIL=info@porulontech.com
```

**Important**: 
- Replace `your_actual_resend_api_key_here` with your actual Resend API key
- `RESEND_FROM_EMAIL` defaults to `onboarding@resend.dev` (free sandbox domain)
- To use a custom domain, configure it in Resend dashboard and update this value

### 3. Install Resend Package (if not already installed)

```bash
npm install resend
```

### 4. Restart the Development Server

After updating `.env.local`, restart your Next.js server:

```bash
npm run dev
```

## How It Works

When a visitor submits the contact form:

1. Form data is sent to `/api/contact` via POST request
2. The API validates the form data  
3. Two emails are sent via Resend:
   - **To Company**: Full details of the inquiry to info@porulontech.com
   - **To Visitor**: Confirmation email acknowledging receipt
4. Success message is displayed to the user
5. Form is reset

## Form Fields

The contact form collects:
- **First Name** (required)
- **Last Name** (required)
- **Email** (required)
- **Company** (optional)
- **Message** (required)

## Error Handling

- If Resend API key is missing or invalid: "Failed to send email" message
- If validation fails: Specific error message about missing fields
- If email sending fails: User-friendly error with retry option
- Both errors are logged to console for debugging

## Testing

1. Open the contact page (`/contact` route)
2. Fill in the form with test data
3. Click "Send Message"
4. You should see a success notification
5. Check both info@porulontech.com and the user's email inbox

### Test Email Address
- During development, you can use the Resend testing addresses
- In production, emails will be sent to your configured RECIPIENT_EMAIL

## Troubleshooting

### "Failed to send email" error

**Check these things:**
- [ ] `RESEND_API_KEY` is set correctly in `.env.local`
- [ ] API key is active in your Resend dashboard
- [ ] Restart the development server after updating `.env.local`
- [ ] Check browser console for detailed error messages

### Emails not received

- [ ] Verify RECIPIENT_EMAIL in .env.local is correct
- [ ] Check spam/junk folders
- [ ] Ensure the from email matches Resend configuration
- [ ] Check Resend dashboard for sent emails log

### Using Custom Domain Email

To send from a custom domain:
1. Add domain to Resend dashboard
2. Verify DNS records with Resend
3. Update `RESEND_FROM_EMAIL` in `.env.local` to your custom domain email
4. Example: `noreply@your-company.com`

## Production Deployment

When deploying to production:

1. **Render/Vercel/Other hosting**: Add environment variables through their dashboard:
   - `RESEND_API_KEY`: Your Resend API key
   - `RESEND_FROM_EMAIL`: Your sending email
   - `RECIPIENT_EMAIL`: Where to receive submissions

2. **Important**: Never commit `.env.local` to version control. Use `.env.local.example` for reference.

## Switching from Gmail to Resend

If you were using Gmail/Nodemailer before, the migration is complete:
- Frontend now uses Resend (matching backend)
- No more Gmail app password or SMTP configuration needed
- Better reliability and deliverability with Resend

## Security Notes

- Never commit `.env.local` to version control (it's in .gitignore)
- Never share your App Password - it's equivalent to your password
- The API validates all inputs before processing
- Email addresses are validated with regex

## Alternative Email Services

If you prefer not to use Gmail, you can update `app/api/contact/route.ts` to use other services:

- **SendGrid**: Update the transporter configuration
- **Mailgun**: Requires API key configuration
- **AWS SES**: Requires AWS credentials
- **Custom SMTP Server**: Provide the host, port, and authentication details

Contact Porulon Technologies if you need help setting up an alternative email service.
