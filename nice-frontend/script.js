// 设置年份
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// 处理平滑滚动（用于不支持原生 scroll-behavior 的浏览器）
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function smoothScrollTo(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const absoluteY = window.scrollY + rect.top - 76; // 预留导航栏高度

  if (prefersReducedMotion.matches || typeof window.scrollTo !== 'function') {
    window.scrollTo(0, absoluteY);
  } else {
    window.scrollTo({
      top: absoluteY,
      behavior: 'smooth'
    });
  }
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const link = target.closest('a[href^="#"]');
  if (!link) return;

  const hash = link.getAttribute('href');
  if (!hash || hash === '#') return;

  const targetId = hash.slice(1);
  if (!targetId) return;

  event.preventDefault();
  smoothScrollTo(targetId);
});
