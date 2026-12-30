# Kavindu Vasuka — Portfolio

A responsive personal portfolio built with HTML, CSS and vanilla JavaScript. Designed for GitHub Pages with no build step or package installation required.

## Sections
- Hero and personal introduction
- About
- Education and qualifications
- Filterable technical project case studies
- Creative studio / graphic design gallery
- Technical and professional skills
- Experience and leadership
- Contact and social links

## Add your content

### Project screenshots
1. Put screenshots in `assets/projects/`.
2. Open `script.js`.
3. Find the matching project object in the `projects` array.
4. Set its `image` property, for example: `image: "assets/projects/fixflow-dashboard.png"`.
5. Add the exact project role, technologies, source repository and live demo links.

### Graphic designs
Add original design images under `assets/designs/`. Replace the placeholder elements in the Creative Studio section of `index.html` with image cards and descriptive alt text. Keep high-resolution originals locally and use optimized web images for the site.

### Profile links and CV
Edit the `profile` object at the top of `script.js`:
- `email`
- `linkedin`
- `github`
- `resume` (for example `assets/Kavindu-Vasuka-CV.pdf`)

### Certificates
Add certificate previews to `assets/certificates/` when ready. Include only qualifications that can be accurately represented and verified.

## Run locally
Open `index.html` in a browser. No build command is required.

## Deploy with GitHub Pages
The repository is configured for a static GitHub Pages workflow:
1. Open repository Settings → Pages.
2. Select **Deploy from a branch**.
3. Select **main** and **/(root)**.
4. Save and wait for deployment.

Website: https://kavinduvasuka.github.io/portfolio/

## Notes
- Do not publish passwords, API secrets, private member data or confidential project material.
- Replace placeholder descriptions and project images with verified project information before using the site as a formal job application portfolio.
- Check mobile layout, keyboard navigation, links and image loading after adding content.