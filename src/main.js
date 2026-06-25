import './styles/main.scss';

console.log('Netflix Clone initialized.');

document.addEventListener('DOMContentLoaded', () => {
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const hiddenRows = document.querySelectorAll('.extra-row.hidden');
  const navLinks = document.querySelectorAll('.nav-link');
  const filterableRows = document.querySelectorAll('.filterable-row');
  const header = document.querySelector('.header');

  // Randomly assign cover images
  const covers = [
    '/Untitled.jpg',
    '/Wedsday.jpg',
    '/shadow of rose.jpg',
    '/cover_fantasy_1782381883004.png',
    '/cover_heist_1782381872075.png',
    '/cover_sci_fi_1782381860720.png',
    '/cover_thriller_1782381893648.png',
    '/cover_anime_1782382821873.png',
    'https://picsum.photos/400/600?random=11',
    'https://picsum.photos/400/600?random=12',
    'https://picsum.photos/400/600?random=13',
    'https://picsum.photos/400/600?random=14',
    'https://picsum.photos/400/600?random=15',
    'https://picsum.photos/400/600?random=16',
    'https://picsum.photos/400/600?random=17',
    'https://picsum.photos/400/600?random=18'
  ];
  const posters = document.querySelectorAll('.poster');
  posters.forEach(poster => {
    const randomCover = covers[Math.floor(Math.random() * covers.length)];
    poster.style.backgroundImage = `url("${randomCover}")`;
  });

  // Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  });

  // Load More Button
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      hiddenRows.forEach(row => {
        row.classList.remove('hidden');
      });
      loadMoreBtn.style.display = 'none'; // Hide button after clicking
    });
  }

  // Navigation Filtering
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active class
      navLinks.forEach(nav => nav.classList.remove('active'));
      link.classList.add('active');

      const filterType = link.getAttribute('data-filter');

      // Filter rows
      filterableRows.forEach(row => {
        if (filterType === 'all') {
          // Reset view
          row.style.display = '';
          // Re-apply hidden logic if it's an extra row and button wasn't clicked
          if (row.classList.contains('extra-row') && loadMoreBtn && loadMoreBtn.style.display !== 'none') {
            row.classList.add('hidden');
          } else {
            row.classList.remove('hidden');
          }
        } else {
          // Specialized view -> show if matches category, else hide
          if (row.getAttribute('data-category') === filterType) {
            row.style.display = '';
            row.classList.remove('hidden');
          } else {
            row.style.display = 'none';
          }
        }
      });

      // Special handling for load more button
      if (loadMoreBtn) {
        if (filterType === 'all') {
           // Decide if load more should be visible. We just keep it based on its inline display style.
           if (document.querySelectorAll('.extra-row.hidden').length > 0) {
             loadMoreBtn.style.display = 'flex';
           }
        } else {
           // Hide load more in filtered views
           loadMoreBtn.style.display = 'none';
        }
      }

      // Smooth scroll down to the content area
      if (filterType !== 'all') {
        const rowsSection = document.getElementById('mainRows');
        if (rowsSection) {
          rowsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});
