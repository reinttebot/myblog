document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'light';
  
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }
  
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  // 2. Year in Footer
  document.getElementById('current-year').textContent = new Date().getFullYear();

  // 3. Posts Loading & Filtering
  let postsData = [];
  const postsContainer = document.getElementById('posts-container');
  const tabButtons = document.querySelectorAll('.tab-btn');

  async function loadPosts() {
    try {
      const res = await fetch('content/posts.json');
      if (!res.ok) throw new Error('Failed to load posts');
      const data = await res.json();
      postsData = data.posts || [];
      // Sort newest first
      postsData.sort((a, b) => new Date(b.date) - new Date(a.date));
      renderPosts('all');
    } catch (err) {
      console.warn('Loading fallback or error fetching posts.json:', err);
      postsContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No posts found yet. Create your first post in the admin panel!</p>`;
    }
  }

  function renderPosts(filter = 'all') {
    postsContainer.innerHTML = '';

    const filtered = postsData.filter(post => {
      if (filter === 'all') return true;
      return post.type === filter;
    });

    if (filtered.length === 0) {
      postsContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No entries found in this category.</p>`;
      return;
    }

    filtered.forEach(post => {
      const card = document.createElement('article');
      card.className = 'post-card';

      const dateStr = post.date ? new Date(post.date).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }) : '';

      const badgeType = post.type === 'photo' ? 'Photo' : 'Writing';

      let renderedContent = '';
      if (post.content) {
        renderedContent = window.marked ? marked.parse(post.content) : escapeHTML(post.content);
      }

      card.innerHTML = `
        <div class="post-meta">
          <span class="post-type-badge">${badgeType}</span>
          <time datetime="${post.date || ''}">${dateStr}</time>
        </div>
        <h2 class="post-title">${post.title || ''}</h2>
        ${renderedContent ? `<div class="post-content">${renderedContent}</div>` : ''}
        ${mediaHtml}
      `;

      // Lightbox click event for images
      const img = card.querySelector('.post-image');
      if (img) {
        img.addEventListener('click', () => openLightbox(img.src));
      }

      postsContainer.appendChild(card);
    });
  }

  // Escape HTML helper
  function escapeHTML(str) {
    const p = document.createElement('p');
    p.appendChild(document.createTextNode(str));
    return p.innerHTML;
  }

  // Tab Filtering
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPosts(btn.dataset.filter);
    });
  });

  // 4. Lightbox logic
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('open');
  }

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  });

  // 5. Netlify Identity Redirect (if logging in from home page)
  if (window.netlifyIdentity) {
    window.netlifyIdentity.on('init', user => {
      if (!user) {
        window.netlifyIdentity.on('login', () => {
          document.location.href = '/admin/';
        });
      }
    });
  }

  loadPosts();
});
