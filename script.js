document.addEventListener('DOMContentLoaded', () => {
    // 导航栏滚动效果
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 移动端菜单切换 (由于 HTML 中已设置 ID 为 mobile-menu)
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(11, 11, 18, 0.95)';
            navLinks.style.padding = '20px';
        });
    }

    // 渐入动画执行器
    const faders = document.querySelectorAll('.fade-in');
    
    // 立即触发 Hero 区域动画
    setTimeout(() => {
        faders.forEach(fader => {
            if (fader.closest('.hero-section')) {
                fader.classList.add('appear');
            }
        });
    }, 100);

    // 观察其他部分滚动进入视图时触发动画
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 为 About 和 Service 卡片增加自动入场
    const cards = document.querySelectorAll('.card, .service-card');
    cards.forEach(card => {
        card.classList.add('fade-in');
        appearOnScroll.observe(card);
    });
});
