# How to Add a New Post

This website uses a simple data-driven approach for blog posts. All posts are stored in `js/data.js`.

## Step 1: Open data.js

Open `js/data.js` in your text editor.

## Step 2: Find the POSTS array

Look for `window.POSTS = [` in the file.

## Step 3: Add your post

Add a new object to the array:

```javascript
{
  slug: "your-post-slug",           // URL-friendly identifier (lowercase, hyphens)
  title: "Your Post Title",
  excerpt: "A short excerpt shown on the card (1-2 sentences)",
  category: "Tutorial",             // Category name
  author: "Your Name",
  date: "2026-09-01",               // YYYY-MM-DD format
  readingTime: "5 min read",
  coverImage: "",                    // Optional image URL
  tags: ["Tag1", "Tag2"],
  content: `
    <h2>First Section</h2>
    <p>Your content here...</p>
    <h3>Subsection</h3>
    <p>More content...</p>
    <ul>
      <li>List item</li>
    </ul>
    <code>inline code</code>
    <pre><code>code block</code></pre>
    <blockquote>A quote</blockquote>
  `
}
```

## Step 4: Save and refresh

Save data.js and refresh your browser. The new post will appear on the main page and be accessible at `post.html?slug=your-post-slug`.

## Supported HTML in Content

- `<h2>`, `<h3>` - Section headings
- `<p>` - Paragraphs
- `<ul>`, `<ol>`, `<li>` - Lists
- `<code>` - Inline code
- `<pre><code>` - Code blocks
- `<blockquote>` - Quotes
- `<strong>`, `<em>` - Bold/italic
- `<a>` - Links
- `<img>` - Images

## Tips
- Keep slugs unique and URL-friendly
- Use template literals (backticks) for multi-line content
- Escape backticks in content with \`
- Test your post by navigating to post.html?slug=your-slug
