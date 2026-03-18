# Deployment Guide - Frontend & Backend on Render

This guide explains how to deploy both the Porulon Technologies frontend (Next.js) and backend (Express) on Render.

## 📦 Architecture

```
┌─────────────────────────────────────┐
│   Frontend (Next.js)                │
│   Deployed on Render                │
│   → Calls https://backend-api.com   │
└─────────────────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│   Backend (Express)                 │
│   Deployed on Render                │
│   → Sends emails via Gmail          │
└─────────────────────────────────────┘
```

## ✅ Prerequisites

1. **GitHub Account** - Code must be in a GitHub repository
2. **Render Account** - Sign up at [render.com](https://render.com)
3. **Gmail Account** - With App Password configured
4. **Environment Variables** - Ready to set on Render

## 🚀 Step 1: Deploy Backend First

### 1.1 Prepare Backend Repository

Ensure your GitHub repo has:
```
your-repo/
├── backend/
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── README.md
├── render.yaml
└── ...frontend files
```

### 1.2 Create Backend Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **New +** → **Web Service**
3. Select **Connect a repository** → Choose your GitHub repo
4. Configure:
   - **Name**: `porulon-contact-backend`
   - **Runtime**: `Node`
   - **Build Command**: `cd backend && npm install && npm run build`
   - **Start Command**: `cd backend && npm start`
   - **Plan**: Free (or Paid for production)

5. Add Environment Variables:
   ```
   FRONTEND_URL=http://localhost:3000
   NODE_ENV=production
   PORT=5000
   RECIPIENT_EMAIL=porulontechnologies@gmail.com
   SMTP_EMAIL=your_email@gmail.com
   SMTP_PASSWORD=your_app_password
   ```

   ⚠️ **Important**: 
   - Get Gmail App Password from [Google Account Security](https://myaccount.google.com/apppasswords)
   - Use App Password, **NOT** your regular Gmail password

6. Click **Create Web Service**

### 1.3 Get Backend URL

Once deployed, Render will give you a URL like:
```
https://porulon-contact-backend.onrender.com
```

**Save this URL** - you'll need it for the frontend.

## 🎨 Step 2: Deploy Frontend

### 2.1 Prepare Frontend Repository

Update `.env.production` in your root directory:
```env
NEXT_PUBLIC_API_URL=https://porulon-contact-backend.onrender.com
```

Replace with your actual backend URL from Step 1.3.

### 2.2 Create Frontend Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **New +** → **Web Service**
3. Select **Connect a repository** → Choose your GitHub repo
4. Configure:
   - **Name**: `porulon-frontend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or Paid for production)

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=https://porulon-contact-backend.onrender.com
   ```

6. Click **Create Web Service**

### 2.3 Get Frontend URL

Render will provide a URL like:
```
https://porulon-frontend.onrender.com
```

## 🔗 Step 3: Update Backend CORS

Now that you have the frontend URL, update the backend configuration:

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Select **porulon-contact-backend** service
3. Go to **Environment**
4. Update `FRONTEND_URL`:
   ```
   FRONTEND_URL=https://porulon-frontend.onrender.com
   ```
5. Click **Save**

The service will automatically redeploy.

## 📋 Step 4: Update Domain (Optional)

If using custom domains:

### Add Domain to Frontend

1. In Render, go to **porulon-frontend** → **Settings**
2. Add custom domain under **Custom Domain**
3. Follow DNS setup instructions

### Add Domain to Backend

1. In Render, go to **porulon-contact-backend** → **Settings**
2. Add custom domain under **Custom Domain**
3. Update `FRONTEND_URL` in environment variables to match

## ✅ Testing

### Test Backend Health

```bash
curl https://porulon-contact-backend.onrender.com/health
```

Should return:
```json
{"status":"ok","timestamp":"2024-03-12T10:30:00.000Z"}
```

### Test Contact Form

1. Visit your frontend: `https://porulon-frontend.onrender.com`
2. Go to `/contact` page
3. Fill out the form
4. Submit
5. Check emails:
   - Check `porulontechnologies@gmail.com` for the inquiry
   - Check your test email for the confirmation

## 🔄 Deployment Updates

### Automatic Deployment

Render watches your GitHub repository:
- Push changes to `main` branch
- Render automatically redeploys
- Changes appear within 2-5 minutes

### Manual Redeploy

If needed:
1. Go to Render Dashboard
2. Select the service
3. Click **Manual Deploy** → **Deploy latest commit**

## 📊 Monitoring

### View Logs

1. Go to Render Dashboard
2. Select service
3. Click **Logs**
4. View real-time server logs

### Health Checks

Backend has a `/health` endpoint for monitoring:
```
https://porulon-contact-backend.onrender.com/health
```

You can set up monitoring services to ping this regularly.

## 🚨 Troubleshooting

### CORS Errors

**Error**: "Access to XMLHttpRequest blocked by CORS policy"

**Solution**:
1. Check `FRONTEND_URL` in backend environment variables
2. Ensure it matches your frontend domain exactly
3. Redeploy backend

### Backend Not Responding

**Error**: 502 Bad Gateway

**Solution**:
1. Check Render logs: Dashboard → Service → Logs
2. Verify all environment variables are set
3. Check that `PORT=5000` is configured
4. Try manual redeploy

### Emails Not Sending

**Error**: Server returns 500

**Solution**:
1. Verify SMTP credentials in environment variables
2. Ensure Gmail App Password is correct (not regular password)
3. Check that 2-Step Verification is enabled on Gmail
4. Review server logs for detailed error

### Status Shows "Problem"

**Solution**:
1. Click on service
2. Check "Logs" tab for error details
3. Common issues:
   - Build failed: Check build command syntax
   - Memory exceeded: Might need paid plan
   - Port already in use: Check `PORT` environment variable

## 💰 Pricing

**Free Plan** includes:
- 750 hours/month of service runtime
- Perfect for development/testing
- May have cold starts (delay on first request)

**Paid Plans**:
- Guaranteed runtime
- Instant starts
- Recommended for production

## 🔐 Security Best Practices

1. **Never commit `.env` files** to GitHub
2. **Use Render's environment variables** for secrets
3. **Enable 2-Step Verification** on Gmail
4. **Use App Passwords** (not regular Gmail passwords)
5. **Keep SMTP_PASSWORD secure**
6. **Use HTTPS** (Render provides SSL/TLS automatically)
7. **Regularly update dependencies**: `npm update`

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [Express.js Guide](https://expressjs.com/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)

## 📞 Support

For issues:
1. Check Render logs for errors
2. Review this guide's troubleshooting section
3. Check individual service READMEs:
   - Frontend: See [app README](./README.md)
   - Backend: See [backend README](./backend/README.md)

---

**Last Updated**: March 12, 2024
