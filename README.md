# Kavindu Vasuka — portfolio
Static website, no dependencies or build step. Open index.html locally.

## Personalize before publishing
- Edit profile at the top of script.js: email, LinkedIn URL, GitHub URL and resume path (e.g. assets/cv.pdf). Empty fields are hidden.
- Add your CV and actual screenshots into assets/. Set each project's image property to its relative path (e.g. assets/fixflow.png). The current project covers are abstract typography, not actual screenshots.
- Verify project roles, technologies, descriptions, education, and the voting URL. Add public project links if available; avoid publishing private contestant data or credentials.
- Edit index.html to update biography and skills. No photo is required; the hero uses a monogram.

## GitHub Pages
1. Create a public GitHub repository named portfolio (or YOUR-USERNAME.github.io for a root website).
2. Upload the CONTENTS of this folder, not the folder itself, to the main branch.
3. In repository Settings > Pages, select Deploy from a branch, main, / (root), and Save.
4. After deployment, use the website URL shown in Settings > Pages. For portfolio it is usually https://YOUR-USERNAME.github.io/portfolio/.

Alternatively from PowerShell in this folder:
```
git init
git add .
git commit -m "Create portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```
Use an empty GitHub repository for these commands. GitHub authentication may be requested.
