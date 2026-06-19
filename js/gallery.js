const filterBtns = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        items.forEach((item, i) => {
            const tags = item.dataset.tags;
            const show = filter === 'all' || tags.includes(filter);

            if (show) {
                item.classList.remove('hidden');
                gsap.fromTo(item,
                    { opacity: 0, y: 40, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.5, delay: i * 0.05, ease: 'power3.out' }
                );
            } else {
                item.classList.add('hidden');
            }
        });
    });
});
