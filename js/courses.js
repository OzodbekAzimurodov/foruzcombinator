let currentCourseCategory = 'All';
let currentCourseDifficulty = 'All';

function renderCourses(category = currentCourseCategory, difficulty = currentCourseDifficulty) {
  const grid = document.getElementById('courses-grid');
  if (!grid || !window.COURSES) return;

  currentCourseCategory = category;
  currentCourseDifficulty = difficulty;

  let filtered = window.COURSES;
  
  if (category !== 'All') {
    filtered = filtered.filter(c => c.category === category);
  }
  
  if (difficulty !== 'All') {
    filtered = filtered.filter(c => c.difficulty === difficulty);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--color-text-secondary);">No courses found matching the criteria.</div>';
    return;
  }

  grid.innerHTML = filtered.map(course => createCourseCard(course)).join('');
  
  if (typeof initAnimations === 'function') {
      setTimeout(() => initAnimations(), 50);
  }
}

function createCourseCard(course) {
  const userIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
  const videoIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`;
  const clockIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
  const playIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;

  return `
    <div class="course-card fade-in">
      <div class="course-card__image" style="background: ${course.thumbnail ? `url('${course.thumbnail}') center/cover` : 'linear-gradient(45deg, var(--color-bg-section-alt), var(--color-primary-dark))'};">
        <span class="course-card__badge badge badge--${course.difficulty.toLowerCase()}">${course.difficulty}</span>
      </div>
      <div class="course-card__content">
        <span class="badge badge--category">${course.category}</span>
        <h3 class="course-card__title">${course.title}</h3>
        <p class="course-card__description">${course.description}</p>
        <div class="course-card__meta">
          <span class="course-card__meta-item">
            ${userIcon} ${course.instructor}
          </span>
          <span class="course-card__meta-item">
            ${videoIcon} ${course.videoCount} videos
          </span>
          <span class="course-card__meta-item">
            ${clockIcon} ${course.duration}
          </span>
        </div>
        <div class="course-card__footer">
          <a href="${course.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm course-card__btn">
            ${playIcon} Watch Course
          </a>
        </div>
      </div>
    </div>
  `;
}

function initCourseFilters() {
  const filterContainer = document.getElementById('courses-filter');
  const difficultyContainer = document.getElementById('courses-difficulty');

  if (filterContainer && window.COURSE_CATEGORIES) {
    filterContainer.innerHTML = window.COURSE_CATEGORIES.map(cat => 
      `<button class="filter-tab ${cat === currentCourseCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>`
    ).join('');

    filterContainer.querySelectorAll('.filter-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterContainer.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderCourses(e.target.getAttribute('data-category'), currentCourseDifficulty);
      });
    });
  }

  if (difficultyContainer) {
    const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];
    difficultyContainer.innerHTML = difficulties.map(diff => 
      `<button class="difficulty-filter ${diff === currentCourseDifficulty ? 'active' : ''}" data-difficulty="${diff}">${diff}</button>`
    ).join('');

    difficultyContainer.querySelectorAll('.difficulty-filter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        difficultyContainer.querySelectorAll('.difficulty-filter').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderCourses(currentCourseCategory, e.target.getAttribute('data-difficulty'));
      });
    });
  }
}

function renderTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container || !window.TIMELINE) return;

  let html = '';
  window.TIMELINE.forEach((item, index) => {
    const side = index % 2 === 0 ? 'left' : 'right';
    html += `
      <div class="timeline-item timeline-item--${side} fade-in">
        <div class="timeline-item__marker"></div>
        <div class="timeline-item__content">
          <span class="timeline-item__year">${item.year}</span>
          <h3 class="timeline-item__title">${item.title}</h3>
          <p class="timeline-item__description">${item.description}</p>
        </div>
      </div>
    `;
  });
  
  // Insert after the timeline-line if it exists
  const line = container.querySelector('.timeline-line');
  if (line) {
      line.insertAdjacentHTML('afterend', html);
  } else {
      container.innerHTML = html;
  }
}

function renderTopics() {
  const grid = document.getElementById('topics-grid');
  if (!grid || !window.TOPICS) return;

  grid.innerHTML = window.TOPICS.map(topic => `
    <div class="topic-card fade-in">
      <div class="topic-card__icon">${topic.icon}</div>
      <h3 class="topic-card__title">${topic.title}</h3>
      <p class="topic-card__description">${topic.description}</p>
    </div>
  `).join('');
}

function renderHardware() {
  const pipelineContainer = document.getElementById('hardware-pipeline');
  const grid = document.getElementById('hardware-grid');

  if (pipelineContainer && window.SYSTEM_PIPELINES) {
    pipelineContainer.innerHTML = window.SYSTEM_PIPELINES.map(pipeline => `
      <div class="system-pipeline">
        <div class="pipeline-title" style="margin-bottom: 20px; font-weight: bold; color: var(--color-primary);">${pipeline.title}</div>
        <div style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;">
          ${pipeline.steps.map((step, i) => `
            <div class="pipeline-step" style="background: rgba(0,212,255,0.1); padding: 10px 20px; border-radius: var(--radius-sm); border: 1px solid var(--color-border);">${step}</div>
            ${i < pipeline.steps.length - 1 ? '<div class="pipeline-arrow" style="color: var(--color-text-secondary);">→</div>' : ''}
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  if (grid && window.HARDWARE_SYSTEMS) {
    grid.innerHTML = window.HARDWARE_SYSTEMS.map(system => `
      <div class="system-card fade-in">
        <div class="system-card__icon">${system.icon}</div>
        <h3 class="system-card__title">${system.title}</h3>
        <p class="system-card__description">${system.description}</p>
        <ul class="system-card__components" style="list-style-type: disc; margin-left: 20px; margin-top: 15px; color: var(--color-text-secondary);">
          ${system.components.map(c => `<li class="system-card__component">${c}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }
}
