let currentEquipmentCategory = 'All';
let currentEquipmentDifficulty = 'All';

function renderEquipment(category = currentEquipmentCategory, difficulty = currentEquipmentDifficulty) {
  const grid = document.getElementById('equipment-grid');
  if (!grid || !window.EQUIPMENT) return;

  currentEquipmentCategory = category;
  currentEquipmentDifficulty = difficulty;

  let filtered = window.EQUIPMENT;
  
  if (category !== 'All') {
    filtered = filtered.filter(c => c.category === category);
  }
  
  if (difficulty !== 'All') {
    filtered = filtered.filter(c => c.difficulty === difficulty);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--color-text-secondary);">No equipment found matching the criteria.</div>';
    return;
  }

  grid.innerHTML = filtered.map(item => createEquipmentCard(item)).join('');
  
  if (typeof initAnimations === 'function') {
      setTimeout(() => initAnimations(), 50);
  }
}

function createEquipmentCard(item) {
  return `
    <div class="equipment-card fade-in">
      <div class="equipment-card__image" style="background: ${item.image ? `url('${item.image}') center/cover` : 'linear-gradient(45deg, var(--color-bg-section-alt), var(--color-primary-dark))'}; min-height: 150px; position: relative; border-radius: var(--radius-md) var(--radius-md) 0 0;">
        <span class="equipment-card__badge badge badge--${item.difficulty.toLowerCase()}" style="position: absolute; top: 10px; right: 10px;">${item.difficulty}</span>
      </div>
      <div class="equipment-card__content" style="padding: 20px;">
        <h3 class="equipment-card__title" style="margin-bottom: 10px; color: var(--color-text-heading);">${item.name}</h3>
        <p class="equipment-card__description" style="color: var(--color-text-secondary); margin-bottom: 15px; font-size: 0.95rem;">${item.description}</p>
        <ul class="equipment-card__specs" style="margin-bottom: 15px; list-style-type: none; padding: 0;">
          ${item.specs.map(s => `<li class="equipment-card__spec" style="font-size: 0.85rem; color: var(--color-text); margin-bottom: 5px; position: relative; padding-left: 12px;"><span style="position: absolute; left: 0; color: var(--color-primary);">•</span> ${s}</li>`).join('')}
        </ul>
        <div class="equipment-card__applications" style="display: flex; flex-wrap: wrap; gap: 8px;">
          ${item.applications.map(a => `<span class="equipment-card__tag" style="background: rgba(255,255,255,0.05); padding: 4px 10px; border-radius: 4px; font-size: 0.75rem; color: var(--color-text-secondary); border: 1px solid var(--color-border);">${a}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function initEquipmentFilters() {
  const filterContainer = document.getElementById('equipment-filter');
  const difficultyContainer = document.getElementById('equipment-difficulty');

  if (filterContainer && window.EQUIPMENT_CATEGORIES) {
    filterContainer.innerHTML = window.EQUIPMENT_CATEGORIES.map(cat => 
      `<button class="filter-tab ${cat === currentEquipmentCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>`
    ).join('');

    filterContainer.querySelectorAll('.filter-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterContainer.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderEquipment(e.target.getAttribute('data-category'), currentEquipmentDifficulty);
      });
    });
  }

  if (difficultyContainer) {
    const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];
    difficultyContainer.innerHTML = difficulties.map(diff => 
      `<button class="difficulty-filter ${diff === currentEquipmentDifficulty ? 'active' : ''}" data-difficulty="${diff}">${diff}</button>`
    ).join('');

    difficultyContainer.querySelectorAll('.difficulty-filter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        difficultyContainer.querySelectorAll('.difficulty-filter').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderEquipment(currentEquipmentCategory, e.target.getAttribute('data-difficulty'));
      });
    });
  }
}
