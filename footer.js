(function () {
    function init() {
        const canonical = document.querySelector(
            'link[rel="canonical"]'
        );

        if (!canonical) return;

        const original = new URL(canonical.href);

        if (!['https:', 'http:'].includes(original.protocol)) return;

        const normalize = host =>
            host.toLowerCase().replace(/^www\./, '');

        const currentHost = normalize(location.hostname);
        const originalHost = normalize(original.hostname);

        if (currentHost === originalHost) return;

        if (document.getElementById('templateSource')) return;

        const link = document.createElement('a');

        link.id = 'templateSource';
        link.href = original.href;
        link.textContent = 'Sumber template asli';
        link.rel = 'nofollow noopener';
        link.target = '_blank';

        link.style.cssText = `
            position: fixed;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            padding: 5px 12px;
            background: #111;
            color: #fff;
            font-size: 12px;
            border-radius: 5px;
            z-index: 99999;
            text-decoration: none;
        `;

        document.body.appendChild(link);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
