document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSmoothScroll();
  initSearch();
  initAnimations();
  
  // Initialize content (these functions are defined in other files)
  if (typeof renderCourses === 'function') renderCourses();
  if (typeof renderTimeline === 'function') renderTimeline();
  if (typeof renderEquipment === 'function') renderEquipment();
  if (typeof renderTopics === 'function') renderTopics();
  if (typeof renderPosts === 'function') renderPosts();
  if (typeof renderHardware === 'function') renderHardware();
  if (typeof initCourseFilters === 'function') initCourseFilters();
  if (typeof initEquipmentFilters === 'function') initEquipmentFilters();
});

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(section => observer.observe(section));

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navItems.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  document.addEventListener('click', (e) => {
    if (hamburger && navLinks && !navbar.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
}

function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const offset = 70; // navbar height
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        e.preventDefault();
        window.scrollTo({
          top: targetSection.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    });
  });
}

function initSearch() {
  const searchBtn = document.getElementById('nav-search-btn');
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const closeBtn = document.getElementById('search-close');
  
  if (!searchBtn || !searchModal || !searchInput || !searchResults) return;

  function closeModal() {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
  }

  searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    searchInput.focus();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal.classList.contains('active')) {
      closeModal();
    }
  });

  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const query = e.target.value.toLowerCase().trim();
    
    debounceTimer = setTimeout(() => {
      if (!query) {
        searchResults.innerHTML = '';
        return;
      }

      let results = [];

      if (window.COURSES) {
        window.COURSES.forEach(course => {
          if (course.title.toLowerCase().includes(query) || 
              course.description.toLowerCase().includes(query) ||
              course.category.toLowerCase().includes(query) ||
              course.instructor.toLowerCase().includes(query)) {
            results.push({ type: 'Course', item: course, targetId: 'courses', link: `#courses` });
          }
        });
      }

      if (window.EQUIPMENT) {
        window.EQUIPMENT.forEach(equip => {
          if (equip.name.toLowerCase().includes(query) ||
              equip.description.toLowerCase().includes(query) ||
              equip.category.toLowerCase().includes(query)) {
            results.push({ type: 'Equipment', item: equip, targetId: 'equipment', link: `#equipment` });
          }
        });
      }

      if (window.POSTS) {
        window.POSTS.forEach(post => {
          if (post.title.toLowerCase().includes(query) ||
              post.excerpt.toLowerCase().includes(query) ||
              post.category.toLowerCase().includes(query) ||
              post.tags.some(tag => tag.toLowerCase().includes(query))) {
            results.push({ type: 'Post', item: post, link: `post.html?slug=${post.slug}` });
          }
        });
      }

      if (results.length === 0) {
        searchResults.innerHTML = '<div class="empty-state">No results found.</div>';
      } else {
        searchResults.innerHTML = results.map(res => {
          const title = res.type === 'Equipment' ? res.item.name : res.item.title;
          return `
            <div class="search-modal__result" data-type="${res.type}" data-link="${res.link}" data-category="${res.item.category}">
              <span class="badge badge--category">${res.type}</span>
              <span style="color: var(--color-text-heading); font-weight: 500;">${title}</span>
            </div>
          `;
        }).join('');

        const resultItems = searchResults.querySelectorAll('.search-modal__result');
        resultItems.forEach(item => {
          item.addEventListener('click', () => {
            const link = item.getAttribute('data-link');
            const type = item.getAttribute('data-type');
            const category = item.getAttribute('data-category');
            
            closeModal();

            if (type === 'Course' && typeof renderCourses === 'function') {
              if (window.location.pathname.includes('post.html')) {
                  window.location.href = `index.html${link}`;
                  return;
              }
              renderCourses(category);
              const target = document.getElementById('courses');
              if(target) window.scrollTo({top: target.offsetTop - 70, behavior: 'smooth'});
            } else if (type === 'Equipment' && typeof renderEquipment === 'function') {
              if (window.location.pathname.includes('post.html')) {
                  window.location.href = `index.html${link}`;
                  return;
              }
              renderEquipment(category);
              const target = document.getElementById('equipment');
              if(target) window.scrollTo({top: target.offsetTop - 70, behavior: 'smooth'});
            } else {
              window.location.href = link;
            }
          });
        });
      }
    }, 300);
  });
}

function initAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Add stagger for grid items if needed based on index could be added here
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animatedElements.forEach((el, index) => {
    // Add staggered delay for grid children if parent is a grid
    if(el.parentElement && el.parentElement.classList.contains('grid')) {
        const i = Array.from(el.parentElement.children).indexOf(el);
        el.style.transitionDelay = `${i * 0.1}s`;
    }
    observer.observe(el);
  });
}
