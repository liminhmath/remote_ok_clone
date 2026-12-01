 const input = document.getElementById('tag-keywords');
  const dropdown = document.getElementById('tag-dropdown');
  const tagsContainer = document.getElementById('tags-container');
  const allItems = document.querySelectorAll('.dropdown-item');

  // Open dropdown on focus
  input.addEventListener('focus', () => dropdown.classList.add('open'));

  // Close dropdown on blur (delay to allow click)
  input.addEventListener('blur', () => {
    setTimeout(() => dropdown.classList.remove('open'), 150);
  });

  // Filter items on typing
  input.addEventListener('input', () => {
    const val = input.value.toLowerCase();
    allItems.forEach(item => {
      item.classList.toggle('hidden', !item.dataset.label.toLowerCase().includes(val));
    });
    dropdown.classList.add('open');
  });

  // Add tag on item click
  allItems.forEach(item => {
    item.addEventListener('click', () => {
      addTag(item.dataset.icon, item.dataset.label);
      input.value = '';
      allItems.forEach(i => i.classList.remove('hidden'));
      dropdown.classList.remove('open');
      input.focus();
    });
  });

  function addTag(icon, label) {
    // Prevent duplicates
    const exists = [...tagsContainer.querySelectorAll('.tag')].some(t => t.dataset.label === label);
    if (exists) return;

    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.dataset.label = label;
    tag.innerHTML = `${icon} ${label} <span class="remove">×</span>`;
    tag.querySelector('.remove').addEventListener('click', () => tag.remove());
    tagsContainer.appendChild(tag);
  }