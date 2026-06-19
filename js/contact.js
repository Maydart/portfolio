// Chip selection
document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => chip.classList.toggle('selected'));
});

// Form submit animation
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-btn');
        btn.innerHTML = '<span>Sent! ✦</span>';
        btn.style.pointerEvents = 'none';

        gsap.to(btn, {
            scale: 1.1,
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });

        gsap.to(btn, {
            boxShadow: '0 0 60px rgba(174, 54, 255, 0.6)',
            duration: 0.5,
            yoyo: true,
            repeat: 1
        });
    });
}

// Animate form groups on scroll
gsap.utils.toArray('.form-group').forEach((group, i) => {
    gsap.from(group, {
        opacity: 0,
        x: -40,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Animate side cards
gsap.utils.toArray('.contact-info-card, .contact-availability').forEach((card, i) => {
    gsap.from(card, {
        opacity: 0,
        x: 40,
        duration: 0.7,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
});
