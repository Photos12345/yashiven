# Deployment Guide

This guide will help you deploy Yashiven's Story website to Vercel or Netlify.

## Prerequisites

1. A GitHub account
2. Node.js installed on your computer (for local testing)

## Option 1: Deploy to Vercel (Recommended)

### Steps:

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Yashiven's Story Website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect Next.js
   - Click "Deploy"
   - Your site will be live in minutes!

3. **Custom Domain (Optional):**
   - In your Vercel project settings, go to "Domains"
   - Add your custom domain

## Option 2: Deploy to Netlify

### Steps:

1. **Push your code to GitHub** (same as above)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign in with your GitHub account
   - Click "New site from Git"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

3. **Install Netlify Plugin (if needed):**
   - The `netlify.toml` file is already configured
   - Netlify should auto-detect Next.js

## Local Development

To test locally before deploying:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```

## Adding Your Content

1. **Photos:**
   - Create a `public/images/` folder
   - Add your photos there
   - Update the photo placeholders in each page:
     ```tsx
     <img src="/images/nov-8-photo.jpg" alt="HackCBS" />
     ```

2. **Written Content:**
   - Open each page file (e.g., `app/nov-8/page.tsx`)
   - Replace the placeholder text inside the `<p>` tags
   - Add your personal messages and memories

## Tips

- Test locally first before deploying
- Make sure all photos are optimized (use tools like TinyPNG)
- Keep the romantic theme consistent
- Add more decorative elements if you want!

## Support

If you encounter any issues:
- Check the Next.js documentation: https://nextjs.org/docs
- Check Vercel/Netlify deployment logs
- Make sure all dependencies are installed

Happy deploying! 💕

