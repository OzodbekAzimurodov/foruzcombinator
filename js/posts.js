function renderPosts() {
  const grid = document.getElementById('posts-grid');
  if (!grid || !window.POSTS) return;

  if (window.POSTS.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--color-text-secondary);">No posts available yet.</div>';
    return;
  }

  grid.innerHTML = window.POSTS.map(post => createPostCard(post)).join('');
}

function createPostCard(post) {
  const userIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
  const calendarIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
  const clockIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;

  return `
    <div class="post-card fade-in">
      <div class="post-card__image" style="background: ${post.coverImage ? `url('${post.coverImage}') center/cover` : 'linear-gradient(45deg, var(--color-bg-section-alt), var(--color-accent))'}; min-height: 180px; position: relative; border-radius: var(--radius-md) var(--radius-md) 0 0;">
        <span class="post-card__category badge badge--category" style="position: absolute; top: 15px; left: 15px;">${post.category}</span>
      </div>
      <div class="post-card__content" style="padding: 25px;">
        <h3 class="post-card__title" style="margin-bottom: 12px; color: var(--color-text-heading); font-size: 1.25rem;">${post.title}</h3>
        <p class="post-card__excerpt" style="color: var(--color-text-secondary); margin-bottom: 20px; font-size: 0.95rem; line-height: 1.5;">${post.excerpt}</p>
        <div class="post-card__meta" style="display: flex; gap: 15px; flex-wrap: wrap; margin-bottom: 25px; font-size: 0.85rem; color: var(--color-text-secondary);">
          <span class="post-card__meta-item" style="display: flex; align-items: center; gap: 5px;">
            ${userIcon} ${post.author}
          </span>
          <span class="post-card__meta-item" style="display: flex; align-items: center; gap: 5px;">
            ${calendarIcon} ${formatDate(post.date)}
          </span>
          <span class="post-card__meta-item" style="display: flex; align-items: center; gap: 5px;">
            ${clockIcon} ${post.readingTime}
          </span>
        </div>
        <div class="post-card__footer">
          <a href="post.html?slug=${post.slug}" class="btn btn--secondary btn--sm post-card__btn">Read More</a>
        </div>
      </div>
    </div>
  `;
}

function loadPost(slug) {
  const container = document.getElementById('post-detail');
  if (!container || !window.POSTS) return;

  const post = window.POSTS.find(p => p.slug === slug);
  
  const backIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 8px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`;

  if (!post) {
    container.innerHTML = `
      <div style="text-align: center; padding: 100px 20px;">
        <h1 style="margin-bottom: 20px; color: var(--color-text-heading);">Post not found</h1>
        <a href="index.html#posts" class="btn btn--primary">${backIcon} Back to Posts</a>
      </div>
    `;
    document.title = 'Post Not Found | Robotics';
    return;
  }

  document.title = `${post.title} | Robotics`;

  const userIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
  const calendarIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
  const clockIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;

  container.innerHTML = `
    <a href="index.html#posts" class="post-detail__back" style="display: inline-flex; align-items: center; color: var(--color-text-secondary); text-decoration: none; margin-bottom: 30px; transition: var(--transition);">
      ${backIcon} Back to Posts
    </a>
    <div class="post-detail__header" style="margin-bottom: 40px;">
      <span class="post-detail__category badge badge--category" style="margin-bottom: 20px; display: inline-block;">${post.category}</span>
      <h1 class="post-detail__title" style="font-size: 2.5rem; margin-bottom: 20px; color: var(--color-text-heading);">${post.title}</h1>
      <div class="post-detail__meta" style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 25px; color: var(--color-text-secondary);">
        <span class="post-card__meta-item" style="display: flex; align-items: center; gap: 6px;">${userIcon} ${post.author}</span>
        <span class="post-card__meta-item" style="display: flex; align-items: center; gap: 6px;">${calendarIcon} ${formatDate(post.date)}</span>
        <span class="post-card__meta-item" style="display: flex; align-items: center; gap: 6px;">${clockIcon} ${post.readingTime}</span>
      </div>
      <div class="post-detail__tags" style="display: flex; gap: 10px; flex-wrap: wrap;">
        ${post.tags.map(t => `<span class="post-detail__tag" style="background: rgba(255,255,255,0.05); padding: 4px 12px; border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--color-text);">${t}</span>`).join('')}
      </div>
    </div>
    ${post.coverImage ? `<div class="post-detail__cover" style="width: 100%; height: 400px; background: url('${post.coverImage}') center/cover; border-radius: var(--radius-lg); margin-bottom: 40px;"></div>` : ''}
    <div class="post-detail__content" style="line-height: 1.7; color: var(--color-text); font-size: 1.1rem; max-width: 800px; margin: 0 auto;">
      ${post.content}
    </div>
  `;
}

function formatDate(dateStr) {
  try {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  } catch(e) {
    return dateStr;
  }
}

// Auto-load post on post.html
if (document.getElementById('post-detail')) {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  if (slug) {
    loadPost(slug);
  }
}
