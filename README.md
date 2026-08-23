# Robotics Education Platform

A modern, responsive static website about robotics for students, beginners, hobbyists, and enthusiasts.

## 🚀 Quick Start

1. Download or clone the project
2. Open `index.html` directly in your browser
3. **No build step or server required** — it's pure HTML + CSS + JavaScript

## 📁 Project Structure

```
robotics-website/
├── index.html          ← Main page (all 9 sections)
├── post.html           ← Blog post detail template
├── css/
│   ├── style.css       ← Core styles, typography, layout, navbar, hero
│   ├── components.css  ← Cards, timeline, filters, search modal
│   └── responsive.css  ← Media queries (1200px, 992px, 768px, 480px)
├── js/
│   ├── data.js         ← All content data (edit this to add content)
│   ├── app.js          ← Navbar, search, animations, smooth scroll
│   ├── courses.js      ← Course rendering & filtering + timeline & topics
│   ├── equipment.js    ← Equipment rendering & filtering
│   └── posts.js        ← Post cards + post detail page loading
├── images/             ← Add real images here (referenced from data.js)
├── posts/
│   └── HOW_TO_ADD_POSTS.md  ← Guide to adding new blog posts
└── README.md           ← This file
```

## ✏️ Adding Content

All content lives in `js/data.js`. Edit this file to add, update, or remove content.
No need to touch HTML or JavaScript files.

### ➕ Add a New Course

Open `js/data.js` and add an entry to `window.COURSES`:

```javascript
{
  id: "course-21",                        // Unique ID
  title: "Your Course Title",
  description: "2–3 sentence description.",
  difficulty: "Beginner",                 // Beginner | Intermediate | Advanced
  category: "Arduino",                    // Must match a COURSE_CATEGORIES entry
  instructor: "Instructor Name",
  channel: "YouTube Channel Name",
  videoCount: 30,
  duration: "15 hours",
  youtubeUrl: "https://youtube.com/playlist?list=...",
  thumbnail: ""                           // Optional: image URL
}
```

### ➕ Add New Equipment

Add to `window.EQUIPMENT` in `js/data.js`:

```javascript
{
  id: "equip-26",
  name: "Component Name",
  category: "Sensors",                    // Must match EQUIPMENT_CATEGORIES
  description: "What it does.",
  specs: ["Spec 1", "Spec 2", "Spec 3"],
  applications: ["Use case 1", "Use case 2"],
  difficulty: "Beginner",
  image: ""
}
```

### ➕ Add a New Blog Post

See [`posts/HOW_TO_ADD_POSTS.md`](posts/HOW_TO_ADD_POSTS.md) for detailed instructions.

Quick summary — add to `window.POSTS` in `js/data.js`:

```javascript
{
  slug: "your-post-url-slug",
  title: "Your Post Title",
  excerpt: "One or two sentence preview.",
  category: "Tutorial",
  author: "Your Name",
  date: "2026-09-01",           // YYYY-MM-DD
  readingTime: "7 min read",
  coverImage: "",               // Optional image URL
  tags: ["Tag1", "Tag2"],
  content: `
    <h2>Section Title</h2>
    <p>Your HTML content here...</p>
  `
}
```

Access the post at: `post.html?slug=your-post-url-slug`

### ➕ Add a Timeline Entry

Add to `window.TIMELINE` in `js/data.js`:

```javascript
{
  year: "2026",
  title: "Event Title",
  description: "What happened and why it matters."
}
```

### ➕ Add a Topic

Add to `window.TOPICS` in `js/data.js`:

```javascript
{
  id: "topic-14",
  title: "Topic Name",
  icon: `<svg ...>...</svg>`,   // 28×28 stroke SVG
  description: "Short description for card.",
  details: "Longer explanation."
}
```

## 🖼️ Using Real Images

1. Place image files in the `images/` directory
2. Reference them in `data.js`:
   - Course thumbnail: `thumbnail: "images/your-image.jpg"`
   - Equipment image: `image: "images/component.jpg"`
   - Post cover: `coverImage: "images/post-cover.jpg"`

## 🔍 Search

Global search is available via the magnifying glass icon in the navbar.
It searches across courses, equipment, and posts simultaneously.
Press **Escape** to close the search modal.

## 🎨 Customizing the Design

All design tokens are CSS custom properties in `css/style.css` under `:root`.
Change `--color-primary` and `--color-accent` to restyle the entire site.

```css
:root {
  --color-primary: #00d4ff;   /* Cyan accent */
  --color-accent:  #0066ff;   /* Blue accent */
}
```

## 🌐 Browser Support

Modern browsers: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 📄 License

MIT — free to use, modify, and distribute.
