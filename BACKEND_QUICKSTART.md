# Quick Start - Separate Backend Setup

## 🚀 First Time Setup (5 minutes)

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Backend Environment
Create `backend/.env`:
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and add:
```env
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_16_char_app_password
```

**Need Gmail App Password?** [Get it here](https://myaccount.google.com/apppasswords)

### 3. Run Local Development

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs at http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
# App runs at http://localhost:3000
```

### 4. Test the Contact Form
1. Go to `http://localhost:3000/contact`
2. Fill out the form
3. Click "Send Message"
4. You should see a success toast
5. Check emails - both company and user should receive emails

## 📦 Deploying to Render

### For Production Deployment:

1. **Commit and Push to GitHub**
   ```bash
   git add .
   git commit -m "Add standalone contact backend"
   git push origin main
   ```

2. **Go to Render Dashboard**
   - Create new → Blueprint
   - Select your GitHub repo
   - Render will automatically read `render.yaml`
   - Set these environment variables:
     - `SMTP_EMAIL`
     - `SMTP_PASSWORD`
     - `FRONTEND_URL` (your frontend domain)

3. **Get Your Backend URL**
   - After deployment, Render provides:
   ```
   https://porulon-contact-backend.onrender.com
   ```

4. **Update Frontend**
   - Update `frontend's .env.production`:
   ```env
   NEXT_PUBLIC_API_URL=https://porulon-contact-backend.onrender.com
   ```

## 📂 Project Structure After Changes

```
porulon-technologies/
├── backend/                          # NEW: Standalone backend
│   ├── src/
│   │   ├── server.ts
│   │   └── routes/contact.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   ├── .envREADME.md
│   └── ... (see backend/README.md)
│
├── app/                              # Frontend
│   ├── contact/page.tsx              # UPDATED: calls external API
│   └── ...
│
├── components/
│   ├── contact-section.tsx           # UPDATED: calls external API
│   └── ...
│
├── .env.example                      # UPDATED: has NEXT_PUBLIC_API_URL
├── .env.local                        # UPDATED: has NEXT_PUBLIC_API_URL
├── render.yaml                        # NEW: Render deployment config
├── DEPLOYMENT_GUIDE.md               # NEW: Complete deployment guide
└── ... other files
```

## 🔄 Key Differences from First Setup

### Before (Next.js Built-in API):
- API route was `app/api/contact/route.ts`
- Frontend called internal endpoint: `/api/contact`
- Deployed everything together as one service

### After (Separate Backend):
- Express server with separate `backend` folder
- Frontend calls external endpoint: `${NEXT_PUBLIC_API_URL}/api/contact`
- Deploy as two separate services on Render
- Better scalability and separation of concerns

## ⚡ Common Tasks

### Add Feature to Backend
```bash
cd backend
# Edit src/routes/contact.ts
npm run dev
```

### Update Frontend API Call
1. Edit `.env.local` to change `NEXT_PUBLIC_API_URL`
2. Restart `npm run dev`

### Deploy New Backend Version
```bash
git add backend/
git commit -m "Update backend feature"
git push origin main
# Render auto-deploys
```

### Deploy New Frontend Version
```bash
git add app/
git commit -m "Update frontend"
git push origin main
# Render auto-deploys
```

## 🐛 Troubleshooting

### Backend won't start locally
```bash
cd backend
npm install
npm run dev
```

### CORS error: "blocked by CORS"
- Check `FRONTEND_URL` in backend `.env` file
- Make sure it matches your frontend URL

### Emails not sending
- Verify SMTP_EMAIL and SMTP_PASSWORD in backend `.env`
- Check Gmail has 2-Step Verification enabled
- Use App Password, not regular password

### Form submits but gets 404
- Make sure backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`
- Should be `http://localhost:5000` for local dev

## 📖 Read Full Guides

- **Backend Details**: See [backend/README.md](./backend/README.md)
- **Deployment Steps**: See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- **Email Setup**: See [EMAIL_SETUP.md](./EMAIL_SETUP.md)

## 💡 Next Steps

1. ✅ Run `cd backend && npm install`
2. ✅ Add Gmail credentials to `backend/.env`
3. ✅ Run `npm run dev` (both backend and frontend)
4. ✅ Test contact form locally
5. ✅ When ready: Push to GitHub and deploy on Render

---

**Questions?** Check the detailed guides listed above!
