document.addEventListener('DOMContentLoaded', () => {
    // Apparition au scroll avec léger décalage entre cartes
    const scrollEls = document.querySelectorAll('.anim-scroll');
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const idx = Array.from(scrollEls).indexOf(entry.target);
                entry.target.style.transitionDelay = `${(idx % 3) * 80}ms`;
                entry.target.classList.add('visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    scrollEls.forEach((el) => io.observe(el));

    // Lueur qui suit le curseur
    const cursorGlow = document.getElementById('cursorGlow');
    window.addEventListener('mousemove', (e) => {
        if (!cursorGlow) return;
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });

    // Inclinaison 3D douce + reflet lumineux sur les cartes projets
    document.querySelectorAll('.tilt-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotX = ((y / rect.height) - 0.5) * -8;
            const rotY = ((x / rect.width) - 0.5) * 8;

            card.style.setProperty('--mx', `${x}px`);
            card.style.setProperty('--my', `${y}px`);
            card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // Filtres par catégorie
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            cards.forEach((card) => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !match);
                if (match) {
                    card.classList.remove('visible');
                    requestAnimationFrame(() => card.classList.add('visible'));
                }
            });
        });
    });

    // Toggle Liquid Glass
    const glassBtn = document.getElementById('glassToggle');
    let glassOn = true;
    glassBtn?.addEventListener('click', () => {
        glassOn = !glassOn;
        document.documentElement.style.setProperty('--blur', glassOn ? 'blur(18px)' : 'blur(0px)');
        glassBtn.textContent = glassOn ? '✨ Liquid Glass : ON' : '✨ Liquid Glass : OFF';
    });
});
