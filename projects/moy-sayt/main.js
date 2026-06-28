// Staggered entrance animation for role tags
document.addEventListener('DOMContentLoaded', () => {
  const roles = document.querySelectorAll('.role');
  roles.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.style.transition = `opacity .4s ease ${0.3 + i * 0.1}s, transform .4s ease ${0.3 + i * 0.1}s, box-shadow .2s, transform .2s`;
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  });
});
