# R. Rajkumar — Portfolio Website

A professional, fully responsive personal portfolio built with **HTML5, CSS3 and Vanilla JavaScript only** — no frameworks or libraries. Designed for a fresher Java Full Stack Developer applying to Java Developer / Java Full Stack Developer / Software Developer roles.

## ✨ Features

- Sticky, responsive navbar with active-link highlighting and a mobile hamburger menu
- Hero section with a typing animation and a CSS/HTML "code editor" visual
- About section with an animated statistics counter
- Skills section with category cards and animated progress bars
- Filterable project cards (Food Delivery App, Hotel Booking System)
- Timeline-style education section
- Services ("What I Can Do") section
- Resume section with a download button
- Contact form with client-side validation and a success message (no backend, no emails sent)
- Dark / light theme toggle, persisted with `localStorage`
- Scroll-reveal animations, scroll-to-top button, auto-updating footer year
- Semantic HTML, labeled form fields, visible focus states, and `prefers-reduced-motion` support
- SEO meta tags (title, description, keywords, Open Graph)

## 📁 Folder Structure

```
portfolio/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/        (place your profile photo / OG image here)
│   ├── icons/          (optional — extra icons if you add any)
│   └── resume.pdf      (replace with your real resume)
└── README.md
```

## ▶️ How to Run

No build tools or servers are required.

1. Download / clone the `portfolio` folder.
2. Open `index.html` directly in your browser, **or**
3. In VS Code, install the "Live Server" extension, right-click `index.html` → **Open with Live Server** for auto-reload while editing.

## ✏️ How to Replace Placeholder Information

All personal details live in `index.html`. Use your editor's Find & Replace (Ctrl/Cmd + F) to update:

| What | Where to look in `index.html` |
|---|---|
| Email address | Search for `your.email@example.com` (appears in Hero, Contact, Footer) |
| Phone number | Search for `+91 00000 00000` and `tel:+910000000000` in the Contact section |
| Location | Search for `Salem, Tamil Nadu, India` in the Contact section |
| College / university name, CGPA | Search for `Your College / University Name` and `CGPA / Percentage: XX.X` in the Education section |
| School name, percentage | Search for `Your School Name` in the Education section |

## 🔗 How to Add Your GitHub URL

Search `index.html` for:
```
https://github.com/your-username
```
This appears in the Hero social icons, the Contact section, and the Footer. Replace all three occurrences with your actual GitHub profile URL.

## 🔗 How to Add Your LinkedIn URL

Search `index.html` for:
```
https://linkedin.com/in/your-username
```
This appears in the Hero social icons, the Contact section, and the Footer. Replace all occurrences with your actual LinkedIn profile URL.

## 🖼️ How to Replace the Profile Photo

The hero section shows a circular avatar (`assets/images/profile.jpg`) overlapping the code-editor visual. It currently contains a simple placeholder illustration — swap in your own photo:

1. Save your photo as `assets/images/profile.jpg` (same filename, replacing the placeholder). A square photo works best since it's cropped into a circle.
2. No HTML or CSS changes are needed — the `<img>` tag in the Hero section already points to this file.

If you'd rather use a different filename or format (e.g. `.png`), update the `src` in `index.html`:
```html
<img src="assets/images/your-photo.png" alt="Photo of R. Rajkumar" class="hero__avatar" />
```

## 📄 How to Add Your Resume (resume.pdf)

1. Export your resume as a PDF.
2. Name it exactly `resume.pdf`.
3. Replace the placeholder file at `assets/resume.pdf` with your file (same name, same location).

Both "Download Resume" buttons already point to `assets/resume.pdf` — no HTML changes needed.

## 🚀 How to Deploy with GitHub Pages

1. Create a new GitHub repository (e.g. `portfolio`).
2. Push the contents of the `portfolio` folder to the repository:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/your-username/portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to your repository → **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. After a minute, your site will be live at:
   ```
   https://your-username.github.io/portfolio/
   ```
7. Use that link as your **Live Demo** URL in your resume and project links.

## 🎨 Customizing the Design

All colors, fonts, spacing, and radii are defined as CSS variables at the top of `css/style.css` under `:root` (light theme) and `[data-theme="dark"]` (dark theme). Changing a variable there updates it across the whole site.

## 🛠️ Built With

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid, animations)
- Vanilla JavaScript (ES5-compatible, no dependencies)
