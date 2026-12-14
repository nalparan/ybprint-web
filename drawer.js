const RENDER_BACKEND_URL = "https://ybprint-backend.onrender.com";
let isWarmingUp = false;
function wakeUpBackend() {
  if (isWarmingUp) return;
  isWarmingUp = true;
  fetch(`${RENDER_BACKEND_URL}/`, { method: 'GET', mode: 'cors' }).catch(() => {}).finally(() => { isWarmingUp = false; });
}
window.addEventListener('DOMContentLoaded', wakeUpBackend);

function toggleDrawer(open) {
  const notice = document.getElementById('quote-maintenance');
  if (open && !notice.open) notice.showModal();
  if (!open && notice.open) notice.close();
}
window.addEventListener('dragover', e => e.preventDefault());
window.addEventListener('drop', e => e.preventDefault());
window.lucide?.createIcons();
// 헤더 스크롤 효과
function updateHeaderOnScroll() {
  const mainHeader = document.getElementById('mainHeader');
  if (!mainHeader) return;
  if (window.scrollY > 30) mainHeader.classList.add('is-scrolled');
  else mainHeader.classList.remove('is-scrolled');
}
window.addEventListener('scroll', updateHeaderOnScroll);

// FAQ 아코디언 토글
function toggleFaq(el) {
  const active = document.querySelector('.faq-item.active');
  if (active && active !== el) active.classList.remove('active');
  el.classList.toggle('active');
}

// 히어로 슬라이더
const heroImgs = ['hero_black_01.png', 'hero_black_02.png', 'hero_black_03.png', 'hero_black_04.png', 'hero_black_05.png'];
const slides = document.querySelectorAll('.slide');
slides.forEach((s, i) => { if(heroImgs[i]) s.style.backgroundImage = `url("${heroImgs[i]}")`; });
let curIdx = 0;
setInterval(() => {
  if (slides.length > 0) {
    slides[curIdx].classList.remove('active');
    curIdx = (curIdx + 1) % slides.length;
    slides[curIdx].classList.add('active');
  }
}, 5000);

