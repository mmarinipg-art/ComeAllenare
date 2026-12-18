const sottocategoriePerPagina = {
    '/EssereAttivi/essereAttivi.html': [
        { label: 'Muoversi', href: '/EssereAttivi/Muoversi/muoversi.html' },
        { label: 'Giocare', href: '/EssereAttivi/Giocare/giocare.html' },
        { label: 'Produrre', href: '/EssereAttivi/Produrre/produrre.html' }
    ],
    '/EssereAttivi/Giocare/giocare.html': [
        { label: 'Calcio', href: '/EssereAttivi/Giocare/Calcio/calcio.html' }
    ],
    '/Riposare/riposare.html': [
        { label: 'Dormire', href: '/Riposare/Dormire/dormire.html' },
        { label: 'Meditare', href: '/Riposare/Meditare/meditare.html' }
    ],
    '/Mangiare/mangiare.html': [
        { label: 'Cibo', href: '/Mangiare/Cibo/cibo.html' },
        { label: 'Cucinare', href: '/Mangiare/Cucinare/cucinare.html' },
        { label: 'Coltivare, allevare', href: '/Mangiare/ColtivareAllevare/coltivareAllevare.html' }
    ],
    '/Relazionarsi/relazionarsi.html': [
        { label: 'Amicizia', href: '/Relazionarsi/Amicizia/amicizia.html' },
        { label: 'Politica', href: '/Relazionarsi/Politica/politica.html' }
    ],
    '/Educare/educare.html': [
        { label: 'Istruire', href: '/Educare/Istruire/istruire.html' },
        { label: 'Formare', href: '/Educare/Formare/formare.html' },
        { label: 'Allenare', href: '/Educare/Allenare/allenare.html' }
    ],
    '/StareInSalute/stareInSalute.html': [
        { label: 'Guarire da una malattia', href: '/StareInSalute/GuarireDaUnaMalattia/guarireDaUnaMalattia.html' },
        { label: 'Mantenersi in forma', href: '/StareInSalute/MantenersiInForma/mantenersiInForma.html' }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const sottocategorie = sottocategoriePerPagina[window.location.pathname];
    if (!sottocategorie) {
        return;
    }

    const menu = document.createElement('nav');
    menu.className = 'category-submenu wrap';
    menu.setAttribute('aria-label', 'Sottocategorie');

    const titolo = document.createElement('h2');
    titolo.textContent = 'Sottocategorie';
    menu.appendChild(titolo);

    const lista = document.createElement('ul');
    sottocategorie.forEach(sottocategoria => {
        const elemento = document.createElement('li');
        const link = document.createElement('a');
        link.href = sottocategoria.href;
        link.textContent = sottocategoria.label;
        elemento.appendChild(link);
        lista.appendChild(elemento);
    });
    menu.appendChild(lista);

    const footer = document.querySelector('footer');
    if (footer) {
        footer.insertAdjacentElement('beforebegin', menu);
    } else {
        document.body.appendChild(menu);
    }
});
