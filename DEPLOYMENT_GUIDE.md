# TabuleApp Deployment Guide

## 📦 Deployment Files Ready

Your static export is ready in the `out` folder at:
`/Users/ariyadasbathushan/Downloads/tabule-app-dashboard-design/out`

## 🚀 How to Deploy with FileZilla

### Step 1: Prepare FileZilla
1. Open FileZilla
2. Connect to your server (app.tabuleapp.com)
3. Enable "Show hidden files" (Server → Force showing hidden files)

### Step 2: Upload Files
1. Navigate to your website's root directory (usually `public_html` or `www`)
2. Upload **ALL contents** from the `out` folder
3. Make sure these files are uploaded:
   - `.htaccess` (this is a hidden file)
   - `404.html`
   - `index.html`
   - All folders (`_next`, `auth`, `alerts`, `analytics`, etc.)
   - All images and assets

### Step 3: Verify Upload
Make sure the `.htaccess` file is in the root directory of your website.

## 🔧 What the .htaccess Does

The `.htaccess` file handles:
- **Clean URLs**: Serves `.html` files without the extension
- **Client-side routing**: Redirects all unknown routes to `index.html`
- **Error handling**: Shows custom 404 page

## ⚠️ Important Notes

### Current Configuration
- **Server**: LiteSpeed Web Server
- **Output**: Static HTML export
- **Routing**: Client-side (React Router)

### Known Limitations
Since this is a static export:
- Authentication is client-side only (not secure for production)
- No server-side API routes
- No server-side rendering

### If You Still Have Issues

If you're still seeing 403 or 404 errors after uploading:

1. **Check file permissions**: Make sure files are readable (644 for files, 755 for directories)
2. **Clear browser cache**: Hard refresh with Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
3. **Check .htaccess**: Verify it's in the root directory and not corrupted
4. **Contact hosting support**: Ask them to enable mod_rewrite if it's not working

## 📁 File Structure in `out` folder

```
out/
├── .htaccess              ← Important! Enable hidden files to see this
├── 404.html
├── index.html
├── Logo.svg
├── Fevicon.svg
├── _next/                 ← JavaScript and CSS files
├── auth/
│   ├── login.html
│   └── register.html
├── alerts.html
├── analytics.html
├── devices.html
├── reports.html
├── settings.html
└── automations.html
```

## ✅ Deployment Checklist

- [ ] FileZilla connected to server
- [ ] Hidden files enabled in FileZilla
- [ ] All files from `out` folder uploaded
- [ ] `.htaccess` file is in root directory
- [ ] Test homepage loads
- [ ] Test navigation between pages
- [ ] Test refresh on different pages
- [ ] Clear browser cache if issues persist

## 🎯 Success Criteria

After deployment, you should be able to:
1. ✅ Visit https://app.tabuleapp.com
2. ✅ Navigate to different pages (alerts, devices, etc.)
3. ✅ Refresh any page without getting 404 or 403 errors
4. ✅ See the login and register pages

---

**Last Build**: December 12, 2025
**Next.js Version**: 16.0.7
**Build Type**: Static Export
