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
