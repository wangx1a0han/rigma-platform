import { mount } from './site-shell.js?v=4';

// The sections above a deep link are populated asynchronously.
const sections = ['hero', 'product-collection', 'why-rigma', 'video', 'insights'];
Promise.all(sections.map(mount)).then(() => {
    const id = location.hash.slice(1);
    if (sections.includes(id)) document.getElementById(id).scrollIntoView({ behavior: 'instant' });
});
