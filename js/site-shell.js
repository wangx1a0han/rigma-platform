// Component URLs are rooted at the domain, including on deeply nested product pages.
export async function mount(id) {
    const target = document.getElementById(id);
    if (!target) return;
    try {
        const response = await fetch('/components/' + id + '.html', { cache: 'no-cache' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const html = await response.text();
        if (!html.trim() || /<!doctype/i.test(html)) throw new Error('Invalid component');
        target.innerHTML = html;
    } catch (error) {
        // Keep the static fallback links available if a component cannot be loaded.
        console.error('Cannot load ' + id, error);
    }
}

function initMenu() {
    const header = document.querySelector('.header');
    if (!header) return;
    const mobile = header.querySelector('.menu-toggle');
    const products = header.querySelector('.product-toggle');
    const item = header.querySelector('.dropdown');
    const small = matchMedia('(max-width: 900px)');
    const expanded = button => button.getAttribute('aria-expanded') === 'true';
    const set = (button, open) => button.setAttribute('aria-expanded', String(open));
    function close() {
        set(mobile, false);
        set(products, false);
    }
    mobile.addEventListener('click', () => {
        if (expanded(mobile)) close();
        else set(mobile, true);
    });
    products.addEventListener('click', () => set(products, !expanded(products)));
    item.querySelector('a').addEventListener('pointerenter', event => {
        if (!small.matches && event.pointerType === 'mouse') set(products, true);
    });
    item.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !small.matches && !item.contains(document.activeElement)) set(products, false);
    });
    header.addEventListener('focusout', event => {
        if (!item.contains(event.relatedTarget)) set(products, false);
        if (!header.contains(event.relatedTarget)) close();
    });
    document.addEventListener('click', event => {
        if (!header.contains(event.target) || event.target.closest('a')) close();
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (expanded(products)) {
            set(products, false);
            products.focus();
        } else if (expanded(mobile)) {
            close();
            mobile.focus();
        }
    });
    small.addEventListener('change', close);
    window.addEventListener('pageshow', close);
}

mount('header').then(initMenu);
mount('footer');
