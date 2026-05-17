gsap.registerPlugin(ScrollTrigger);

// Menu Toggle
function toggleMenu() {
    const menu    = document.getElementById('menu-overlay');
    const toggle  = document.getElementById('menu-toggle');
    const logoBar = document.getElementById('logo-bar');
    const isActive = menu.classList.contains('active');
    if (!isActive) {
        const sw = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = sw + 'px';
        logoBar.style.paddingRight = sw + 'px';
        menu.classList.add('active');
        toggle.classList.add('hidden');
    } else {
        document.body.style.overflow = 'auto';
        document.body.style.paddingRight = '';
        logoBar.style.paddingRight = '';
        menu.classList.remove('active');
        toggle.classList.remove('hidden');
    }
}

// 1. Hero Split Animation
const heroTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#hero-pin-container",
        start: "top top",
        end: "+=2500",
        scrub: 1.2,
        pin: true,
        anticipatePin: 1
    }
});

heroTl.to("#wide-bg", { opacity: 0, scale: 1.1, duration: 1 }, 0);
heroTl.to("#split-wrap", { opacity: 1, duration: 0.5 }, 0.2);
heroTl.to("#left-inner", { y: "-100vh", ease: "power1.inOut" }, 0.3);
heroTl.to("#right-inner", { y: "100vh", ease: "power1.inOut" }, 0.3);
// First title slides up and hides
heroTl.to("#hero-title-1", { opacity: 0, y: -60, duration: 0.5, ease: "power2.inOut" }, 0.4);
// Second title rises in from below
heroTl.fromTo("#hero-title-2", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.65);

// 2. Video Zoom — centered box expands to full screen
gsap.set("#zoom-video-box", { xPercent: -50, yPercent: -50 });

const videoTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#video-section-pin",
        start: "top top",
        end: "+=2000",
        scrub: 1.5,
        pin: true,
        anticipatePin: 1
    }
});

videoTl.to("#zoom-video-box", {
    width: "100vw",
    height: "100vh",
    duration: 1.5,
    ease: "power2.inOut"
}, 0);

videoTl.to("#video-inner", {
    scale: 1.1,
    duration: 1.5,
    ease: "power2.inOut"
}, 0);

// Text drifts left during zoom
videoTl.to("#video-text-inner", {
    x: -45,
    ease: "none",
    duration: 1.5
}, 0);

// Top border reveals after zoom completes
videoTl.to("#video-text-border", {
    width: "100%",
    ease: "power2.out",
    duration: 0.5
}, 1.1);


// Cursor follow play button
const videoSection = document.getElementById('video-section-pin');
const videoCursor = document.getElementById('video-cursor');
let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;

function animateVideoCursor() {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    videoCursor.style.left = currentX + 'px';
    videoCursor.style.top = currentY + 'px';
    requestAnimationFrame(animateVideoCursor);
}
animateVideoCursor();

videoSection.addEventListener('mouseenter', () => videoCursor.classList.add('visible'));
videoSection.addEventListener('mouseleave', () => videoCursor.classList.remove('visible'));
document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});
videoSection.addEventListener('click', () => {
    window.open('https://www.youtube.com/watch?v=-rAQAR4VQL0', '_blank');
});

// Mosaic card cursor
const mosaicCursor = document.getElementById('mosaic-cursor');
let mosaicX = window.innerWidth / 2;
let mosaicY = window.innerHeight / 2;

function animateMosaicCursor() {
    mosaicX += (targetX - mosaicX) * 0.12;
    mosaicY += (targetY - mosaicY) * 0.12;
    mosaicCursor.style.left = mosaicX + 'px';
    mosaicCursor.style.top = mosaicY + 'px';
    requestAnimationFrame(animateMosaicCursor);
}
animateMosaicCursor();

document.querySelectorAll('.mosaic-card').forEach(card => {
    card.addEventListener('mouseenter', () => mosaicCursor.classList.add('visible'));
    card.addEventListener('mouseleave', () => mosaicCursor.classList.remove('visible'));
});

// 3. Reveal on Scroll
document.querySelectorAll('.reveal-section').forEach(section => {
    gsap.to(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 88%",
            onEnter: () => section.classList.add('visible')
        }
    });
});

// Parallax for reveal-section images (excludes product collection and mosaic cards)
gsap.utils.toArray(".reveal-section img").forEach(img => {
    if (img.id === 'product-collection-img') return;
    if (img.closest('.mosaic-card')) return;
    gsap.to(img, {
        y: -50,
        ease: "none",
        scrollTrigger: {
            trigger: img,
            scrub: true
        }
    });
});

// Logo hide on scroll + auto-open menu at page bottom
const logoBar = document.getElementById('logo-bar');
let menuAutoOpened = false;

window.addEventListener('scroll', function () {
    logoBar.style.top = window.scrollY > 60 ? '-80px' : '0';

    const isAtBottom = (window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 100);
    const menu = document.getElementById('menu-overlay');
    const toggle = document.getElementById('menu-toggle');

    if (isAtBottom && !menu.classList.contains('active')) {
        menu.classList.add('active', 'auto-open');
        toggle.classList.add('hidden');
        menuAutoOpened = true;
    } else if (!isAtBottom && menuAutoOpened) {
        menu.classList.remove('active', 'auto-open');
        toggle.classList.remove('hidden');
        menuAutoOpened = false;
    }
});

window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

// 3D Carousel
(function () {
    const items = document.querySelectorAll('.carousel .item');
    if (!items.length) return;
    let active = 0;

    function render() {
        items.forEach((item, i) => {
            let offset = i - active;
            if (offset > items.length / 2) offset -= items.length;
            if (offset < -items.length / 2) offset += items.length;

            let scale = 1 - Math.abs(offset) * 0.2;
            if (scale < 0.4) scale = 0.4;

            const x = offset * 220;
            const z = -Math.abs(offset) * 120;

            item.style.transform = `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) scale(${scale})`;
            item.style.opacity = scale;
            item.style.zIndex = 100 - Math.abs(offset);
        });
    }

    function next() {
        active = (active + 1) % items.length;
        render();
    }

    render();
    setInterval(next, 2500);

    items.forEach((item, i) => {
        item.addEventListener('click', () => { active = i; render(); });
    });
})();

// Show footer icon when footer is 50% visible
const footerIcon = document.getElementById('footer-icon');
new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        footerIcon.classList.toggle('visible', entry.isIntersecting);
    });
}, { threshold: 0.7 }).observe(document.getElementById('page-footer'));
