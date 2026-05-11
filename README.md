# 🚀 Frontend Portfolio

A clean, modern, and responsive portfolio website built for frontend beginners using **React**, **Tailwind CSS**, and **HTML**.

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── Navbar.js           # Navigation bar
│   │   ├── Hero.js             # Hero / Landing section
│   │   ├── About.js            # About me section
│   │   ├── Projects.js         # Projects showcase
│   │   ├── Skills.js           # Skills with progress bars
│   │   ├── Contact.js          # Contact form + info
│   │   └── Footer.js           # Footer
│   ├── App.js                  # Main app component
│   ├── index.js                # Entry point
│   └── index.css               # Tailwind directives + custom styles
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
└── postcss.config.js           # PostCSS configuration
```

---

## 🛠️ Technologies Used

| Technology     | Purpose                          |
|----------------|----------------------------------|
| **React**      | UI library for building components |
| **Tailwind CSS** | Utility-first CSS framework      |
| **HTML**       | Structure (via JSX in React)     |
| **JavaScript** | Logic and interactivity            |

---

## 🚀 Getting Started

### 1. Install Node.js
Make sure you have Node.js installed. Download from [nodejs.org](https://nodejs.org/)

### 2. Install Dependencies
```bash
cd portfolio
npm install
```

### 3. Start Development Server
```bash
npm start
```
Your portfolio will open at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```
This creates an optimized `build/` folder ready for deployment.

---

## 🎨 Customization Guide

### Change Your Name
Edit these files and replace "Your Name":
- `src/components/Hero.js` — Hero heading
- `src/components/About.js` — About section
- `src/components/Contact.js` — Email, location
- `src/components/Footer.js` — Copyright

### Add Your Photo
Replace the placeholder in `src/components/About.js` with your image:
```jsx
<img src="your-photo.jpg" alt="Your Name" className="w-64 h-64 rounded-2xl object-cover" />
```

### Update Projects
Edit the `projects` array in `src/components/Projects.js`:
```js
{
  title: 'Your Project Name',
  description: 'What it does...',
  tech: ['React', 'Tailwind'],
  github: 'https://github.com/you/repo',
  demo: 'https://your-demo-link.com',
}
```

### Update Skills
Edit the `skillCategories` array in `src/components/Skills.js`.

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#3B82F6',    // Change this
  secondary: '#1E293B',  // Change this
  accent: '#10B981',     // Change this
}
```

### Update Social Links
Edit the links in `src/components/Contact.js`:
```jsx
<a href="https://github.com/YOUR_USERNAME">...</a>
<a href="https://linkedin.com/in/YOUR_PROFILE">...</a>
```

---

## 📱 Features

✅ Fully Responsive (Mobile, Tablet, Desktop)
✅ Smooth Scroll Navigation
✅ Glassmorphism Design
✅ Animated Progress Bars
✅ Contact Form (frontend only — connect to EmailJS/Formspree for real submissions)
✅ Dark Theme
✅ Clean Component Structure

---

## 🌐 Deployment Options

| Platform | Steps |
|----------|-------|
| **Vercel** | `npm i -g vercel` → `vercel` |
| **Netlify** | Drag `build/` folder to Netlify drop zone |
| **GitHub Pages** | Use `gh-pages` package |
| **Firebase** | `npm i -g firebase-tools` → `firebase deploy` |

---

## 💡 Tips for Beginners

1. **Start Small**: Change text and colors first before adding new features
2. **Use DevTools**: Right-click → Inspect to see how styles work
3. **Read Tailwind Docs**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
4. **React Docs**: [react.dev](https://react.dev)
5. **Practice**: Try adding a new section like "Experience" or "Testimonials"

---

## 📝 License

This project is open source. Feel free to use it as a starting point for your own portfolio!

---

**Happy Coding!** 🎉
