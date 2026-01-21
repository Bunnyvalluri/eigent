# 🚀 How to Deploy Eigent to Vercel (Web Preview)

We have created a special "Web Mode" that allows the frontend to run on Vercel!

⚠️ **Note:** This is a **Preview Only**. Desktop features like window controls, local files, and python backend will **NOT** work on Vercel.

---

## 1. Push Changes to GitHub

Run these commands in your terminal:

```bash
git add .
git commit -m "Add Vercel web deployment support"
git push origin main
```

## 2. Go to Vercel

1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New..."** -> **"Project"**.
3. Import your repository: `Bunnyvalluri/eigent`.

## 3. ⚠️ CRITICAL: Configure Project Settings

You **MUST** change these settings or the deployment will fail!

- **Framework Preset:** `Vite`
- **Root Directory:** `./` (default)

**Build & Development Settings:**

1. **Build Command:**  
   Overrides: `checked`  
   Command: `npm run build:web`

2. **Output Directory:**  
   Overrides: `checked`  
   Command: `dist-web`

3. **Install Command:**  
   Overrides: `checked`  
   Command: `npm install`

## 4. Deploy!

Click **"Deploy"**.

---

## ✅ What to Expect

- The site **WILL** load! 
- You will see the UI.
- You might see logs in the console saying `[Mock IPC] ...`.
- The "Backend" connection will fail (it will look for localhost).
- This serves as a great **Demo / Landing Page**.
