/* ===== SMOOTH SCROLL WITH LERP (desktop only) ===== */
(function () {
    const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isMobile) return;

    let current = window.scrollY;
    let target = window.scrollY;
    const ease = 0.08;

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

        requestAnimationFrame(update);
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

    requestAnimationFrame(update);
})();
