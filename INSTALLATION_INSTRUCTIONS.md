# SEO AI Pro - Installation & Testing Guide

## 📦 Package Files

### Chrome Extension
- **File**: `seo-ai-pro-chrome-extension.tar.gz`
- **Size**: Complete Chrome extension package
- **Format**: TAR.GZ (can be extracted to ZIP)

### WordPress Plugin  
- **File**: `seo-ai-pro-wordpress-plugin.tar.gz`
- **Size**: Complete WordPress plugin package
- **Format**: TAR.GZ (can be extracted to ZIP)

---

## 🚀 Chrome Extension Installation

### Method 1: Developer Mode Installation (Recommended for Testing)

1. **Extract the Extension Package**
   ```bash
   # Extract the TAR.GZ file
   tar -xzf seo-ai-pro-chrome-extension.tar.gz
   
   # Or if you prefer ZIP format, create it:
   # cd chrome-extension && zip -r ../seo-ai-pro-chrome-extension.zip .
   ```

2. **Open Chrome Extension Management**
   - Open Chrome browser
   - Navigate to `chrome://extensions/`
   - Enable **Developer mode** toggle (top right)

3. **Load the Extension**
   - Click **Load unpacked** button
   - Select the extracted `chrome-extension` folder
   - Extension will be installed and appear in your toolbar

4. **Verify Installation**
   - Look for the SEO AI Pro icon in your toolbar
   - Click the icon to open the popup
   - You should see the main interface with "Analyze" button

### Method 2: Packed Extension (CRX)

1. **Create CRX File** (if needed)
   ```bash
   # You'll need Chrome's CRX packaging tool or use the Chrome Web Store
   # For testing, Method 1 is recommended
   ```

---

## 🚀 WordPress Plugin Installation

### Method 1: WordPress Admin Upload (Recommended)

1. **Extract the Plugin Package**
   ```bash
   # Extract the TAR.GZ file
   tar -xzf seo-ai-pro-wordpress-plugin.tar.gz
   
   # Create ZIP for WordPress upload
   cd wordpress-plugin && zip -r ../seo-ai-pro-wordpress-plugin.zip .
   ```

2. **Upload via WordPress Admin**
   - Log in to your WordPress admin dashboard
   - Navigate to **Plugins → Add New**
   - Click **Upload Plugin** button
   - Choose the `seo-ai-pro-wordpress-plugin.zip` file
   - Click **Install Now**
   - After installation, click **Activate Plugin**

3. **Configure the Plugin**
   - Navigate to **SEO AI Pro → Settings**
   - Enter your license key (if you have one)
   - Configure analysis preferences
   - Save settings

### Method 2: FTP/SFTP Upload

1. **Extract and Upload Files**
   ```bash
   # Extract the package
   tar -xzf seo-ai-pro-wordpress-plugin.tar.gz
   
   # Upload via FTP/SFTP to your WordPress site
   # Destination: /wp-content/plugins/seo-ai-pro/
   ```

2. **Activate in WordPress Admin**
   - Go to **Plugins → Installed Plugins**
   - Find "SEO AI Pro" in the list
   - Click **Activate**

---

## 🔧 Configuration & Testing

### Chrome Extension Testing

1. **Basic Functionality Test**
   - Navigate to any webpage
   - Click the SEO AI Pro extension icon
   - Click "Analyze" button
   - Wait for analysis to complete (should be <2 seconds)
   - Review the SEO score and recommendations

2. **License Integration Test**
   - Go to extension options (right-click icon → Options)
   - Enter a test license key
   - Verify license validation works

3. **Feature Testing**
   - Test issue highlighting on pages
   - Export analysis results
   - Check analysis history
   - Test settings configuration

### WordPress Plugin Testing

1. **Admin Interface Test**
   - Navigate to **SEO AI Pro** in WordPress admin
   - Test all menu items: Dashboard, Analysis, Keywords, Competitors, Settings
   - Verify all pages load correctly

2. **Post Editor Integration**
   - Create or edit a post/page
   - Look for "SEO AI Pro Analysis" meta box
   - Test SEO analysis functionality
   - Verify SEO settings save correctly

3. **Frontend Features Test**
   - View a post/page on the frontend
   - Check source code for generated meta tags
   - Verify Open Graph tags are present
   - Check schema markup generation

4. **License Management**
   - Go to **SEO AI Pro → Settings**
   - Test license activation/deactivation
   - Verify license status display

---

## 🔗 Backend Integration

### API Configuration

Both the Chrome extension and WordPress plugin need to connect to the Next.js backend:

1. **Backend URL Configuration**
   - **Default**: `http://localhost:3000/api`
   - **Chrome Extension**: Configured in `background.js`
   - **WordPress Plugin**: Configured in `seo-ai-pro.php` (line 26)

2. **Testing API Connection**
   - Ensure your Next.js backend is running on `http://localhost:3000`
   - Test API endpoints are accessible:
     - `http://localhost:3000/api/seo-analysis`
     - `http://localhost:3000/api/auth/validate-license`

### License System

1. **License Validation Endpoint**
   - URL: `/api/auth/validate-license`
   - Method: POST
   - Required fields: `licenseKey`, `platform`

2. **SEO Analysis Endpoint**
   - URL: `/api/seo-analysis`
   - Method: POST
   - Required fields: `content`, `url`, `context`

---

## 🐛 Troubleshooting

### Chrome Extension Issues

**Extension won't load:**
- Ensure Developer mode is enabled
- Check for file permission issues
- Verify all files are in the correct folder structure

**Analysis fails:**
- Check if backend API is running
- Verify network connectivity to `localhost:3000`
- Check browser console for errors

**License validation fails:**
- Verify backend API is accessible
- Check license key format
- Review API response in network tab

### WordPress Plugin Issues

**Plugin won't activate:**
- Check PHP version (requires 7.4+)
- Verify WordPress version (requires 6.0+)
- Check file permissions on server

**Admin pages not loading:**
- Check for JavaScript errors in browser console
- Verify admin assets are loading correctly
- Check for plugin conflicts

**API connection fails:**
- Verify backend API is running
- Check server firewall settings
- Verify API URL configuration

---

## 📋 Test Checklist

### Chrome Extension
- [ ] Extension installs successfully
- [ ] Popup interface loads correctly
- [ ] SEO analysis works on test pages
- [ ] Score calculation is accurate
- [ ] Recommendations display properly
- [ ] License validation works
- [ ] Export functionality works
- [ ] Settings save correctly
- [ ] History tracking works
- [ ] Issue highlighting functions

### WordPress Plugin
- [ ] Plugin activates successfully
- [ ] Admin menu items appear
- [ ] Dashboard loads correctly
- [ ] Analysis page works
- [ ] Keywords page functions
- [ ] Competitors page loads
- [ ] Settings page works
- [ ] Post editor meta box appears
- [ ] SEO analysis works in editor
- [ ] Frontend meta tags generate
- [ ] License management works
- [ ] API integration functions

---

## 📞 Support

If you encounter any issues during testing:

1. **Check the logs:**
   - Chrome: Developer tools console
   - WordPress: Debug log (`wp-content/debug.log`)
   - Backend: Server console output

2. **Verify requirements:**
   - Chrome: Version 88+ (Manifest V3 support)
   - WordPress: Version 6.0+
   - PHP: Version 7.4+
   - Backend: Node.js running on localhost:3000

3. **Common fixes:**
   - Clear browser cache
   - Restart backend server
   - Deactivate/reactivate WordPress plugin
   - Reload Chrome extension

---

## 🎯 Next Steps

After successful testing:

1. **Production Deployment**
   - Update API URLs to production endpoints
   - Create production builds
   - Test with production backend

2. **Distribution**
   - Chrome Web Store submission
   - WordPress.org plugin submission
   - Documentation updates

3. **Monitoring**
   - Set up error tracking
   - Monitor API usage
   - Track license validations

Both packages are ready for testing and contain all the functionality described in the Phase 5 completion report.