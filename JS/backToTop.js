document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('back-to-top')) {
        return;
    }

    const link = document.createElement('a');
    link.id = 'back-to-top';
    link.className = 'back-to-top';
    link.href = '#home';
    link.title = 'Torna su';
    link.setAttribute('aria-label', 'Torna su');
    link.textContent = '\u2191';

    document.body.appendChild(link);
});
