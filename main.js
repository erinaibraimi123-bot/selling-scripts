/* ══════════════════════════════════════════
   SCRIPTFORGE — main.js
══════════════════════════════════════════ */

/* ─── Theme Toggle ─── */
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.querySelector('.theme-toggle').textContent = isDark ? '🌙' : '☀';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
}

// Load saved theme
(function() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.querySelector('.theme-toggle');
  if (btn) btn.textContent = saved === 'dark' ? '☀' : '🌙';
})();

/* ─── Mobile Menu ─── */
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const actions = document.querySelector('.nav-actions');
  const isOpen = links.style.display === 'flex';
  links.style.display = isOpen ? '' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '68px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = 'var(--nav-bg)';
  links.style.padding = '20px';
  links.style.borderBottom = '1px solid var(--border)';
  links.style.backdropFilter = 'blur(20px)';
  if (isOpen) {
    links.style.display = '';
    actions && (actions.style.display = '');
  }
}

/* ─── Sticky Navbar ─── */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top
  const btn = document.getElementById('backTop');
  if (window.scrollY > 400) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
});

/* ─── Animated Grid Canvas ─── */
(function initCanvas() {
  const canvas = document.getElementById('gridCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const color = isDark() ? 'rgba(0,229,255,0.08)' : 'rgba(14,165,233,0.07)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    const spacing = 60;

    for (let x = 0; x <= canvas.width; x += spacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += spacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Dots at intersections
    ctx.fillStyle = isDark() ? 'rgba(0,229,255,0.15)' : 'rgba(14,165,233,0.12)';
    for (let x = 0; x <= canvas.width; x += spacing) {
      for (let y = 0; y <= canvas.height; y += spacing) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  draw();
  window.addEventListener('resize', draw);
  // Redraw on theme change
  const observer = new MutationObserver(draw);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();

/* ─── Counter Animation ─── */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// Trigger counters when hero is visible
const heroObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateCounters();
    heroObs.disconnect();
  }
}, { threshold: 0.3 });
const hero = document.querySelector('.hero-stats');
if (hero) heroObs.observe(hero);

/* ─── Scroll Reveal ─── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      revealObs.unobserve(el.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll(
    '.cat-card, .product-card, .step-card, .review-card, .blog-card, .price-card'
  ).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    revealObs.observe(el);
  });
});

/* ─── Filter Products ─── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.getAttribute('data-filter');
    document.querySelectorAll('.product-card').forEach(card => {
      const tags = card.getAttribute('data-tags') || '';
      if (filter === 'all' || tags.includes(filter)) {
        card.style.display = '';
        card.style.animation = 'fadeUp 0.4s ease forwards';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ─── Live Search ─── */
const searchData = [
  { name: 'Discord Moderation Bot Pro', cat: 'Discord Bots', price: '$24.99' },
  { name: 'FiveM Advanced HUD v3', cat: 'FiveM Scripts', price: '$29.99' },
  { name: 'SaaS Starter Kit Pro', cat: 'SaaS Templates', price: '$79.99' },
  { name: 'Python Web Scraper Suite', cat: 'Python Scripts', price: '$19.99' },
  { name: 'Node.js REST API Template', cat: 'Node.js', price: 'Free' },
  { name: 'AI Chatbot Integration Kit', cat: 'AI Tools', price: '$44.99' },
  { name: 'React Admin Dashboard', cat: 'React Projects', price: '$34.99' },
  { name: 'Minecraft PvP Plugin', cat: 'Minecraft Plugins', price: '$14.99' },
  { name: 'Roblox RPG Game Script', cat: 'Roblox Scripts', price: '$9.99' },
  { name: 'Ecommerce Platform Starter', cat: 'Web Applications', price: '$89.99' },
  { name: 'Discord Leveling Bot', cat: 'Discord Bots', price: '$12.99' },
  { name: 'Python Telegram Bot', cat: 'Python Scripts', price: '$17.99' },
  { name: 'Stripe Payment Integration', cat: 'APIs', price: '$29.99' },
  { name: 'Security Audit Toolkit', cat: 'Security Tools', price: '$39.99' },
  { name: 'Mobile App Template (React Native)', cat: 'Mobile Apps', price: '$54.99' },
];

function liveSearch(query) {
  const container = document.getElementById('liveResults');
  if (!query.trim()) { container.innerHTML = ''; return; }

  const results = searchData.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.cat.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);

  if (!results.length) {
    container.innerHTML = `<div class="live-result-item">No results found for "<em>${query}</em>"</div>`;
    return;
  }

  container.innerHTML = results.map(r =>
    `<div class="live-result-item" onclick="alert('Opening: ${r.name}')">
      <span style="color:var(--text)">${r.name}</span>
      <div style="display:flex;gap:12px;align-items:center">
        <span style="color:var(--text2);font-size:0.75rem">${r.cat}</span>
        <span style="color:var(--accent);font-family:'Syne',sans-serif;font-weight:700">${r.price}</span>
      </div>
    </div>`
  ).join('');
}

/* ─── Quick View Modal ─── */
function openModal(title, price, rating, desc) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalPrice').textContent = price;
  document.getElementById('modalRating').textContent = rating;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ─── Add to Cart Toast ─── */
document.addEventListener('click', e => {
  if (e.target.classList.contains('add-cart')) {
    const toast = document.getElementById('cartToast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }
});

/* ─── Newsletter Form ─── */
document.querySelectorAll('.newsletter').forEach(form => {
  const btn = form.querySelector('button');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const input = form.querySelector('input');
    if (input && input.value.includes('@')) {
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#10b981';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    } else {
      input && input.focus();
    }
  });
});

/* ─── Category Card Hover Pulse ─── */
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    card.style.transform = 'scale(0.97)';
    setTimeout(() => { card.style.transform = ''; }, 150);
  });
});

/* ─── Smooth section scroll for nav ─── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── Bar chart animation in seller mockup ─── */
const dashObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.bar').forEach((bar, i) => {
      bar.style.opacity = '0';
      setTimeout(() => {
        bar.style.transition = 'opacity 0.4s ease, height 0.6s ease';
        bar.style.opacity = bar.classList.contains('active') ? '1' : '0.3';
      }, i * 100);
    });
    dashObs.disconnect();
  }
}, { threshold: 0.3 });
const dashChart = document.querySelector('.dash-chart');
if (dashChart) dashObs.observe(dashChart);

/* ─── Trust bar duplication for infinite scroll ─── */
(function() {
  const inner = document.querySelector('.trust-inner');
  if (!inner) return;
  const clone = inner.cloneNode(true);
  inner.parentNode.appendChild(clone);
})();

console.log('%c⬡ ScriptForge', 'color:#00e5ff;font-size:20px;font-weight:bold;font-family:Syne,sans-serif;');
console.log('%cPremium Script Marketplace — Built for Developers', 'color:#8a9bb8;font-size:12px;');