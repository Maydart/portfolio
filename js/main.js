const isMobile = window.innerWidth <= 768;

/* ===== LOADER ===== */
const loader = document.getElementById('loader');
if (loader) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('done');
            setTimeout(() => loader.remove(), 900);
        }, 1200);
    });
}

/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('[data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ===== HERO PARALLAX (video vs title) ===== */
if (!isMobile) {
    const heroVideo = document.getElementById('hero-video-wrap');
    const heroTitleWrap = document.getElementById('hero-title-wrapper');

    if (heroVideo && heroTitleWrap) {
        ScrollTrigger.create({
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
                const p = self.progress;
                heroVideo.style.transform = `scale(${1 + p * 0.1})`;
                heroTitleWrap.style.opacity = 1 - p * 1.5;
                heroTitleWrap.style.transform = `translateY(${p * -15}%)`;
            }
        });
    }
}

/* ===== MAGNETIC ELEMENTS ===== */
document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
    });
    el.addEventListener('mouseleave', () => {
        el.style.transform = '';
    });
});

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });
}

/* ===== GSAP ANIMATIONS ===== */
gsap.registerPlugin(ScrollTrigger);

// Section labels reveal
gsap.utils.toArray('.label-text').forEach(label => {
    gsap.to(label, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: label,
            start: 'top 90%',
            end: 'top 20%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Parallax on project cards and background waves (desktop only)
if (isMobile) { document.querySelectorAll('[data-parallax-speed]').forEach(el => el.removeAttribute('data-parallax-speed')); }
gsap.utils.toArray('[data-parallax-speed]').forEach(card => {
    const speed = parseFloat(card.dataset.parallaxSpeed);
    gsap.to(card, {
        y: () => speed * ScrollTrigger.maxScroll(window) * 0.05,
        ease: 'none',
        scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        }
    });
});

// Project cards reveal
gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.from(card, {
        opacity: 0,
        y: 80,
        rotation: (i % 2 === 0) ? -2 : 2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Storyteller text reveal
const revealText = document.querySelector('.reveal-text');
if (revealText) {
    gsap.from(revealText, {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: revealText,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });
}

// CTA button
const ctaBtn = document.querySelector('.cta-button');
if (ctaBtn) {
    gsap.from(ctaBtn, {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: ctaBtn,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        }
    });
}

// Marquee speed on scroll
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
    ScrollTrigger.create({
        trigger: '.marquee-divider',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
            const speed = 20 - self.progress * 10;
            marqueeTrack.style.animationDuration = speed + 's';
        }
    });
}

/* ===== VIDEO PLAY BEHAVIOR ===== */
document.querySelectorAll('.card-media video').forEach(video => {
    video.addEventListener('loadeddata', () => video.classList.add('loaded'));

    if (isMobile) {
        video.removeAttribute('autoplay');
        video.pause();
        video.parentElement.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        });
    } else {
        video.pause();
        const card = video.closest('.project-card');
        if (card) {
            card.addEventListener('mouseenter', () => video.play());
            card.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
        }
    }
});

/* ===== TILT ON PROJECT CARDS ===== */
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

/* ===== HERO WAVE COVER ANIMATION ===== */
if (!isMobile) {
    const heroCover = document.getElementById('hero-cover');
    if (heroCover) {
        gsap.timeline({
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: '+=30%',
                scrub: 0.8,
                pin: true,
                pinSpacing: false,
            }
        })
        .fromTo(heroCover, { yPercent: 100 }, { yPercent: 0, ease: 'none' });
    }
}

/* ===== SMOOTH SCROLL INDICATOR FADE ===== */
const scrollHint = document.querySelector('.hero-scroll-hint');
if (scrollHint) {
    window.addEventListener('scroll', () => {
        const opacity = 1 - (window.scrollY / 400);
        scrollHint.style.opacity = Math.max(0, opacity);
    });
}
