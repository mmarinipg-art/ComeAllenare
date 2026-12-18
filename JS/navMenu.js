fetch(window.location.pathname.includes('/Articoli/')
    ? '../navMenu.html'
    : './navMenu.html')
    .then(response => response.text())
    .then(data => {
        const container = document.getElementById('nav-container');
        if (!container) {
            return;
        }

        container.innerHTML = data;

        const inArticles = window.location.pathname.includes('/Articoli/');
        const brandIcon = container.querySelector('.brand-icon');
        const brandLinks = container.querySelectorAll('.brand, nav.menu a');

        if (brandIcon) {
            brandIcon.src = inArticles ? '../favicon.ico' : './favicon.ico';
        }

        brandLinks.forEach(link => {
            link.href = inArticles ? '../index.html' : './index.html';
        });

        document.querySelectorAll('footer .brand').forEach(brand => {
            if (!brand.querySelector('.brand-icon')) {
                const icon = document.createElement('img');
                icon.className = 'brand-icon';
                icon.src = inArticles ? '../favicon.ico' : './favicon.ico';
                icon.alt = '';
                icon.setAttribute('aria-hidden', 'true');
                brand.prepend(icon);
            }
        });

        const hamburger = container.querySelector('#myHamburger');
        const menu = container.querySelector('#myHamburgerMenu');

        if (!hamburger || !menu) {
            return;
        }

        hamburger.addEventListener('click', event => {
            event.preventDefault();
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        });
    });
