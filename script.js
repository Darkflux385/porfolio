document.addEventListener('DOMContentLoaded', () => {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add('show');
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    const statNums = document.querySelectorAll('.stat-val');
    let animated = false;
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsIo = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animated) {
                animated = true;
                statNums.forEach((el) => {
                    const target = Number(el.dataset.target || 0);
                    let cur = 0;
                    const step = Math.max(1, Math.ceil(target / 45));
                    const t = setInterval(() => {
                        cur += step;
                        if (cur >= target) {
                            el.textContent = target;
                            clearInterval(t);
                        } else {
                            el.textContent = cur;
                        }
                    }, 24);
                });
            }
        }, { threshold: 0.3 });
        statsIo.observe(statsSection);
    }

    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;
            cards.forEach((c) => {
                c.classList.toggle('hidden', f !== 'all' && c.dataset.category !== f);
            });
        });
    });

    const glassBtn = document.getElementById('glassToggle');
    let glassOn = true;
    glassBtn?.addEventListener('click', () => {
        glassOn = !glassOn;
        document.documentElement.style.setProperty('--blur', glassOn ? 'blur(18px)' : 'blur(0px)');
        glassBtn.textContent = glassOn ? '✨ Liquid Glass : ON' : '✨ Liquid Glass : OFF';
    });
});
