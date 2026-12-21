function generaBreadcrumb() {
    if (window.location.pathname.endsWith('/') || window.location.pathname.endsWith('/index.html')) {
        return;
    }

    let container = document.getElementById('breadcrumb');
    if (!container) {
        container = document.createElement('nav');
        container.id = 'breadcrumb';
        container.className = 'breadcrumb';
        container.setAttribute('aria-label', 'Breadcrumb');

        const target = document.querySelector('.section-heading') || document.querySelector('main');
        if (target) {
            target.insertAdjacentElement('beforebegin', container);
        } else {
            document.body.insertBefore(container, document.body.firstChild);
        }
    }

    const pathArray = window.location.pathname.split('/').filter(Boolean);
    const articlesPathIndex = window.location.pathname.indexOf('/Articoli/');
    const homeUrl = articlesPathIndex >= 0
        ? `${window.location.pathname.slice(0, articlesPathIndex)}/index.html`
        : './index.html';
    let html = `<a href="${homeUrl}">Home</a>`;
    let fullPath = '';

    pathArray.forEach((segment, index) => {
        fullPath += '/' + segment;
        const label = decodeURIComponent(segment)
            .replace(/\.html$/i, '')
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/-/g, ' ');

        html += '<span class="breadcrumb-separator" aria-hidden="true">/</span>';
        if (index === pathArray.length - 1) {
            html += `<span aria-current="page">${label}</span>`;
        } else if (segment.toLowerCase() === 'articoli') {
            html += `<span>${label}</span>`;
        } else {
            const pageName = segment.charAt(0).toLowerCase() + segment.slice(1);
            html += `<a href="${fullPath}/${encodeURIComponent(pageName)}.html">${label}</a>`;
        }
    });

    container.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', generaBreadcrumb);
