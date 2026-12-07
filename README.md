# Aster POS - Official Product & Download Landing Page

A modern, responsive, high-converting product landing page built with React 19, Tailwind CSS v4, and Lucide Icons. Ready for 1-click deployment on [Vercel](https://vercel.com).

## 🚀 Quick Setup & Local Development

From this directory:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

---

## 🔗 Adding Your Hosted APK Download Link

Once you host your APK file (e.g. on Google Drive, GitHub Releases, Firebase Hosting, AWS S3, or Supabase Storage):

1. Open `src/App.jsx`.
2. Locate line 28:
   ```javascript
   export const ANDROID_APK_DOWNLOAD_URL = '#download-apk-placeholder';
   ```
3. Replace the placeholder string with your direct download link:
   ```javascript
   export const ANDROID_APK_DOWNLOAD_URL = 'https://your-domain.com/downloads/aster-pos-v2.4.apk';
   ```
4. Save and deploy!

---

## 🌐 Deploying to Vercel

### Option 1: Via Vercel Web Dashboard (Recommended)
1. Push this project to GitHub / GitLab.
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Import the repository.
4. Set **Root Directory** to `landing-page`.
5. Keep default Framework Preset as **Vite**.
6. Click **Deploy**!

### Option 2: Via Vercel CLI
```bash
cd landing-page
npx vercel
```
