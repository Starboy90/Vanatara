/* ===== Navbar scroll ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
    const btt = document.getElementById('back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

/* ===== Active nav link (multi-page) ===== */
const currentFile = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('?')[0];
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
        if (!a.classList.contains('nav-book')) a.classList.add('active');
    }
});

/* ===== Mobile Menu ===== */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const navOverlay = document.getElementById('navOverlay');
const mobileClose = document.getElementById('mobileClose');

function openMenu() { if (mobileNav) mobileNav.classList.add('open'); if (navOverlay) navOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeMenu() { if (mobileNav) mobileNav.classList.remove('open'); if (navOverlay) navOverlay.classList.remove('open'); document.body.style.overflow = ''; }

if (hamburger) hamburger.addEventListener('click', openMenu);
if (mobileClose) mobileClose.addEventListener('click', closeMenu);
if (navOverlay) navOverlay.addEventListener('click', closeMenu);
document.querySelectorAll('.nav-mobile a').forEach(a => a.addEventListener('click', closeMenu));

/* ===== Smooth Scroll ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});

/* ===== Scroll Reveal ===== */
if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => ro.observe(el));
}

/* ===== Testimonials Slider ===== */
const track = document.getElementById('testimonialsTrack');
if (track) {
    const dots = document.querySelectorAll('.t-dot');
    let cur = 0;
    const total = track.querySelectorAll('.testimonial-slide').length;
    function goTo(n) {
        cur = (n + total) % total;
        track.style.transform = `translateX(-${cur * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === cur));
    }
    const prev = document.getElementById('tPrev');
    const next = document.getElementById('tNext');
    if (prev) prev.addEventListener('click', () => goTo(cur - 1));
    if (next) next.addEventListener('click', () => goTo(cur + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    let auto = setInterval(() => goTo(cur + 1), 5500);
    track.addEventListener('mouseenter', () => clearInterval(auto));
    track.addEventListener('mouseleave', () => { auto = setInterval(() => goTo(cur + 1), 5500); });
    let ts = 0;
    track.addEventListener('touchstart', e => { ts = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => { const d = ts - e.changedTouches[0].clientX; if (Math.abs(d) > 50) d > 0 ? goTo(cur + 1) : goTo(cur - 1); });
}

/* ===== Gallery Lightbox ===== */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCounter = document.getElementById('lbCounter');
let galImages = [];
let lbCur = 0;

document.querySelectorAll('.gallery-item, .gal-item').forEach((item, i) => {
    const img = item.querySelector('img');
    if (img) galImages.push(img.src);
    item.addEventListener('click', () => openLB(i));
});

function openLB(i) {
    lbCur = i;
    if (lbImg) lbImg.src = galImages[lbCur];
    if (lbCounter) lbCounter.textContent = `${lbCur + 1} / ${galImages.length}`;
    if (lightbox) { lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeLB() { if (lightbox) { lightbox.classList.remove('open'); document.body.style.overflow = ''; } }
function lbNext() { lbCur = (lbCur + 1) % galImages.length; if (lbImg) lbImg.src = galImages[lbCur]; if (lbCounter) lbCounter.textContent = `${lbCur + 1} / ${galImages.length}`; }
function lbPrev() { lbCur = (lbCur - 1 + galImages.length) % galImages.length; if (lbImg) lbImg.src = galImages[lbCur]; if (lbCounter) lbCounter.textContent = `${lbCur + 1} / ${galImages.length}`; }

const lbClose = document.getElementById('lbClose');
const lbPrevBtn = document.getElementById('lbPrev');
const lbNextBtn = document.getElementById('lbNext');
if (lbClose) lbClose.addEventListener('click', closeLB);
if (lbPrevBtn) lbPrevBtn.addEventListener('click', lbPrev);
if (lbNextBtn) lbNextBtn.addEventListener('click', lbNext);
if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLB(); });
document.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowRight') lbNext();
    if (e.key === 'ArrowLeft') lbPrev();
});
if (lightbox) {
    let ts2 = 0;
    lightbox.addEventListener('touchstart', e => { ts2 = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', e => { const d = ts2 - e.changedTouches[0].clientX; if (Math.abs(d) > 50) d > 0 ? lbNext() : lbPrev(); });
}

/* ===== Gallery Filter ===== */
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        document.querySelectorAll('.gal-item').forEach(item => {
            item.style.display = (cat === 'all' || item.dataset.cat === cat) ? 'block' : 'none';
        });
    });
});




/* ===== Toast notification ===== */
function showToast(msg) {
    let toast = document.getElementById('toast-notif');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notif';
        toast.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--green-dark);color:#fff;padding:14px 28px;border-radius:4px;font-size:0.875rem;z-index:9999;box-shadow:0 4px 20px rgba(0,0,0,0.2);transition:opacity 0.4s ease;max-width:90vw;text-align:center;';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 4000);
}

/* ===== Back to top ===== */
const btt = document.getElementById('back-to-top');
if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
/* PREMIUM LUXURY GALLERY */
document.addEventListener('DOMContentLoaded', function () {
    const mainLuxuryImage = document.getElementById('mainLuxuryImage');
    const luxuryThumbs = document.querySelectorAll('.luxury-thumb');

    if (!mainLuxuryImage || !luxuryThumbs.length) return;

    let currentLuxuryIndex = 0;

    function showLuxuryImage(index) {
        luxuryThumbs.forEach((thumb) => {
            thumb.classList.remove('active');
        });

        const selectedThumb = luxuryThumbs[index];
        const selectedImg = selectedThumb.querySelector('img');

        if (selectedImg) {
            mainLuxuryImage.style.opacity = '0';

            setTimeout(() => {
                mainLuxuryImage.src = selectedImg.src;
                mainLuxuryImage.style.opacity = '1';
            }, 250);

            selectedThumb.classList.add('active');
            currentLuxuryIndex = index;
        }
    }

    luxuryThumbs.forEach((thumb, index) => {
        thumb.addEventListener('click', function () {
            showLuxuryImage(index);
        });
    });

    function autoLuxurySlide() {
        currentLuxuryIndex++;
        if (currentLuxuryIndex >= luxuryThumbs.length) {
            currentLuxuryIndex = 0;
        }
        showLuxuryImage(currentLuxuryIndex);
    }

    setInterval(autoLuxurySlide, 5000);
});

//=========image index room =========
/* ROOM IMAGE AUTO SLIDER */
document.addEventListener("DOMContentLoaded", function () {
  const roomSliders = document.querySelectorAll(".room-slides");

  roomSliders.forEach((slider) => {
    const slides = slider.querySelectorAll("img");
    let current = 0;

    if (slides.length <= 1) return;

    setInterval(() => {
      slides[current].classList.remove("active");

      current++;
      if (current >= slides.length) {
        current = 0;
      }

      slides[current].classList.add("active");
    }, 3500);
  });
});


//==========about page slider=====================
const girSlides = document.querySelector('.gir-slides');
const girImages = document.querySelectorAll('.gir-slides img');
const girPrev = document.querySelector('.gir-prev');
const girNext = document.querySelector('.gir-next');
const girDots = document.querySelectorAll('.gir-dots span');

let girIndex = 0;

function updateGirSlider(){
  girSlides.style.transform = `translateX(-${girIndex * 100}%)`;

  girDots.forEach(dot => dot.classList.remove('active'));
  girDots[girIndex].classList.add('active');
}

girNext.addEventListener('click', () => {
  girIndex = (girIndex + 1) % girImages.length;
  updateGirSlider();
});

girPrev.addEventListener('click', () => {
  girIndex = (girIndex - 1 + girImages.length) % girImages.length;
  updateGirSlider();
});

girDots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    girIndex = i;
    updateGirSlider();
  });
});

setInterval(() => {
  girIndex = (girIndex + 1) % girImages.length;
  updateGirSlider();
}, 5000);


