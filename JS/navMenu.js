const siteRoot = new URL('../', document.currentScript.src);

fetch(new URL('navMenu.html', siteRoot))
    .then(response => response.text())
    .then(data => {
        const container = document.getElementById('nav-container');
        if (!container) {
            return;
        }

        container.innerHTML = data;

        const brandIcon = container.querySelector('.brand-icon');
        const brandLinks = container.querySelectorAll('.brand, nav.menu a');

        if (brandIcon) {
            brandIcon.src = new URL('favicon.ico', siteRoot).href;
        }

        brandLinks.forEach(link => {
            link.href = new URL('index.html', siteRoot).href;
        });

        document.querySelectorAll('footer .brand').forEach(brand => {
            if (!brand.querySelector('.brand-icon')) {
                const icon = document.createElement('img');
                icon.className = 'brand-icon';
                icon.src = new URL('favicon.ico', siteRoot).href;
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
