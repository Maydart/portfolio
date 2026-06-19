/* ===== SMOOTH SCROLL WITH LERP (inertia/deceleration) ===== */
(function () {
    let current = window.scrollY;
    let target = window.scrollY;
    const ease = 0.08;
    let rafId = null;

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function update() {
        current = lerp(current, target, ease);

        if (Math.abs(current - target) < 0.5) {
            current = target;
        }

        window.scrollTo(0, current);

        if (ScrollTrigger) ScrollTrigger.update();

        rafId = requestAnimationFrame(update);
    }

    window.addEventListener('wheel', function (e) {
        e.preventDefault();
        target = Math.max(0, Math.min(target + e.deltaY, document.body.scrollHeight - window.innerHeight));
    }, { passive: false });

    window.addEventListener('keydown', function (e) {
        const keys = { ArrowDown: 100, ArrowUp: -100, PageDown: 400, PageUp: -400, ' ': 400 };
        if (keys[e.key] !== undefined) {
            e.preventDefault();
            target = Math.max(0, Math.min(target + keys[e.key], document.body.scrollHeight - window.innerHeight));
        }
    });

    let touchStart = 0;
    window.addEventListener('touchstart', function (e) {
        touchStart = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchmove', function (e) {
        const delta = touchStart - e.touches[0].clientY;
        touchStart = e.touches[0].clientY;
        target = Math.max(0, Math.min(target + delta * 1.5, document.body.scrollHeight - window.innerHeight));
    }, { passive: true });

    rafId = requestAnimationFrame(update);
})();
