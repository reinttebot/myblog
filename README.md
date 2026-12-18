# Minimalist Personal Blog & Photo Stream

A sleek, responsive personal blog and photography gallery built using vanilla **HTML**, **CSS**, and **JavaScript**, powered by **Decap CMS** and hosted 100% free on **GitHub Pages**.

---

## 📁 Project Structure

```text
├── index.html            # Main site interface (profile, socials, tabs, feed, lightbox)
├── css/
│   └── style.css         # Modern styling, theme variables, light/dark mode
├── js/
│   └── app.js            # Dynamic feed rendering, filter tabs, lightbox, theme toggle
├── content/
│   └── posts.json        # Posts and photos data source
├── images/
│   └── uploads/          # Uploaded photos from the admin panel
├── admin/
│   ├── index.html        # Decap CMS Admin interface
│   └── config.yml        # CMS configuration
└── README.md
```

---

## 🚀 100% Free Hosting on GitHub Pages

### 1. Update your CMS config (`admin/config.yml`)
Open `admin/config.yml` and replace `YOUR_GITHUB_USERNAME/YOUR_REPO_NAME` with your actual GitHub username and repository name:
```yaml
backend:
  name: github
  repo: your-github-username/your-repo-name
  branch: main
```

### 2. Push code to GitHub
1. Create a new public repository on [GitHub](https://github.com).
2. Initialize and push your files:
   ```bash
   git init
   git add .
   git commit -m "Initial blog setup"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### 3. Enable GitHub Pages
1. Go to your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, select **Source: Deploy from a branch**.
3. Choose `main` branch and `/ (root)` folder, then click **Save**.
4. Your site will be live at `https://your-username.github.io/your-repo-name/`.

### 4. Set up GitHub Authentication for Decap CMS
Because you are using the GitHub backend for publishing via buttons:
1. When you visit `https://your-username.github.io/your-repo-name/admin/`, clicking **"Login with GitHub"** will prompt you to authorize the CMS.
2. Decap CMS will securely connect to your GitHub repository so that when you click "Publish", it writes directly to your GitHub repo and updates your site automatically!
