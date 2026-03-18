# Contact Form Email Setup Guide

This guide explains how to configure the contact form to send emails to porulontechnologies@gmail.com.

## What's Been Set Up

- **API Route**: `app/api/contact/route.ts` - Handles form submissions and sends emails
- **Email Service**: Nodemailer with Gmail SMTP
- **Forms Updated**: Both contact page and contact section now send to the API
- **Email Templates**: Includes messages to both company and users with professional HTML templates

## Configuration Steps

### 1. Generate Gmail App Password

Since Gmail blocks direct password access from third-party apps, you need to use an **App Password**:

1. Go to your Google Account: https://myaccount.google.com
2. Click **Security** in the left sidebar
3. Enable **2-Step Verification** (if not already enabled)
4. After enabling 2-Step Verification, go back to Security settings
5. Scroll to **App passwords** (only visible if 2-Step Verification is enabled)
6. Select **Mail** and **Windows** from the dropdowns
7. Click **Generate**
8. Copy the 16-character password shown

### 2. Update Environment Variables

Edit the `.env.local` file in your project root:

```env
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_specific_password
RECIPIENT_EMAIL=porulontechnologies@gmail.com
```

Replace:
- `your_email@gmail.com` - The Gmail account that will send the emails
- `your_app_specific_password` - The 16-character app password from step 1

### 3. Restart the Development Server

After updating `.env.local`, restart your Next.js development server:

```bash
npm run dev
```

## How It Works

When a visitor submits the contact form:

1. The form data is sent to `/api/contact` via POST request
2. The API validates the form data
3. Two emails are sent:
   - **To Company**: Full details of the inquiry to porulontechnologies@gmail.com
   - **To Visitor**: Confirmation email acknowledging receipt of their message
4. A success message is displayed to the user
5. The form field data is extracted from form inputs: firstName, lastName, email, company (optional), message

## Form Fields

The contact form collects:
- **First Name** (required)
- **Last Name** (required)
- **Email** (required)
- **Company** (optional)
- **Message** (required)

## Error Handling

- If email sending fails, users see an error toast notification
- Network errors are gracefully handled with user-friendly messages
- The form button shows "Sending..." state during submission

## Testing

1. Open the contact page (`/contact` route)
2. Fill in the form with test data
3. Click "Send Message"
4. You should see a success toast notification
5. Check both porulontechnologies@gmail.com and the user's email inbox for received messages

## Troubleshooting

### "Failed to send email" error
- Verify SMTP_EMAIL and SMTP_PASSWORD are correctly set in .env.local
- Check that you generated an App Password (not your regular Gmail password)
- Ensure 2-Step Verification is enabled on your Google Account
- Restart the development server after updating .env.local

### Emails not received
- Check spam/junk folders in Gmail
- Verify RECIPIENT_EMAIL is set to porulontechnologies@gmail.com
- Check browser console for actual error messages

### localhost references
- The form works on both localhost and production
- Make sure the environment variables are set in production as well (through your hosting platform's environment variable settings)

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
