document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.getElementById('scrollProgress');
    const topbar = document.getElementById('topbar');
    window.addEventListener('scroll', () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        if (progressBar) progressBar.style.width = `${pct}%`;
        topbar?.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });

    const canvas = document.getElementById('bgCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w = (canvas.width = window.innerWidth);
        let h = (canvas.height = window.innerHeight);
        const mouse = { x: -9999, y: -9999 };

        window.addEventListener('resize', () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        });
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        }, { passive: true });

        const count = Math.min(48, Math.floor((w * h) / 26000));
        const pts = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
        }));

        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;

                ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
                ctx.beginPath();
                ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
                ctx.fill();

                const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (dm < 160) {
                    ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dm / 160) * 0.35})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }

                for (let j = i + 1; j < pts.length; j++) {
                    const q = pts[j];
                    const d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d < 120) {
                        ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - d / 120) * 0.14})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(draw);
        };
        draw();
    }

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

    const cursorGlow = document.getElementById('cursorGlow');
    const liquidCore = document.querySelector('.liquid-core');
    window.addEventListener('mousemove', (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        }
        if (liquidCore) {
            const ox = ((e.clientX / window.innerWidth) - 0.5) * 18;
            const oy = ((e.clientY / window.innerHeight) - 0.5) * 18;
            liquidCore.style.transform = `translate(${ox}px, ${oy}px)`;
        }
    }, { passive: true });

    document.querySelectorAll('.magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const r = btn.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
            btn.style.transform = `translate(${dx}px, ${dy}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    document.querySelectorAll('.tilt-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotX = ((y / rect.height) - 0.5) * -7;
            const rotY = ((x / rect.width) - 0.5) * 7;
            card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    const filterContainer = document.getElementById('projectFilters');
    const cards = document.querySelectorAll('.project-card');
    if (filterContainer) {
        const seen = new Set();
        cards.forEach((card) => {
            const sw = card.dataset.software;
            const label = card.dataset.tag;
            if (sw && !seen.has(sw)) {
                seen.add(sw);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'filter-btn';
                btn.dataset.filter = sw;
                btn.textContent = label || sw;
                filterContainer.appendChild(btn);
            }
        });

        filterContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            filterContainer.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            cards.forEach((card) => {
                const match = filter === 'all' || card.dataset.software === filter;
                card.classList.toggle('hidden', !match);
                if (match) {
                    card.classList.remove('visible');
                    requestAnimationFrame(() => card.classList.add('visible'));
                }
            });
        });
    }

    const modal = document.getElementById('projectModal');
    const modalTag = document.getElementById('modalTag');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalUrl = document.getElementById('modalUrl');
    const modalClose = document.getElementById('modalClose');

    document.querySelectorAll('.card-preview-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.project-card');
            if (!card || !modal) return;
            modalTag.textContent = card.dataset.tag || '';
            modalTitle.textContent = card.dataset.title || '';
            modalDesc.textContent = card.dataset.desc || '';
            modalUrl.href = card.dataset.url || '#';
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    const closeModal = () => {
        modal?.classList.remove('open');
        modal?.setAttribute('aria-hidden', 'true');
    };
    modalClose?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    const toast = document.getElementById('copyToast');
    let toastTimer = null;
    const showToast = (msg) => {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
    };

    document.querySelectorAll('.copy-discord').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const id = btn.dataset.discord || 'darkflux0979';
            try {
                await navigator.clipboard.writeText(id);
                showToast('Identifiant Discord copié dans le presse-papiers');
            } catch {
                showToast('Impossible de copier automatiquement');
            }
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
