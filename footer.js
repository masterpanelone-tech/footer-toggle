
(function () {
    function init() {
        const canonical = document.querySelector(
            'link[rel="canonical"]'
        );

        const canonicalURL = canonical
            ? canonical.href
            : window.location.href;

        const footer = document.querySelector(
            '[class^="footer-floating-"], [class*=" footer-floating-"]'
        );

        if (!footer || document.getElementById('footerToggle')) return;

        const style = document.createElement('style');

        style.textContent = `
            #footerToggle {
                position: fixed;
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 60px;
                height: 18px;
                background: transparent;
                border: none;
                cursor: pointer;
                z-index: 2147483647;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 3px;
                padding: 0;
            }

            #footerToggle span {
                width: 14px;
                height: 1px;
                background: #b9a47c;
                border-radius: 10px;
            }

            .footer-toggle-hidden {
                display: none !important;
            }
        `;

        document.head.appendChild(style);

        footer.style.setProperty(
            'bottom', '18px', 'important'
        );

        const toggle = document.createElement('button');

        toggle.id = 'footerToggle';
        toggle.type = 'button';
        toggle.dataset.canonical = canonicalURL;
        toggle.setAttribute('aria-label', 'Buka atau tutup menu');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.innerHTML = '<span></span><span></span>';

        document.body.appendChild(toggle);

        toggle.addEventListener('click', function () {
            const hidden = footer.classList.toggle(
                'footer-toggle-hidden'
            );

            toggle.setAttribute(
                'aria-expanded', String(!hidden)
            );
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
