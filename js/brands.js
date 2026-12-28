(() => {
    const carousel = document.querySelector('[data-brand-carousel]');
    const controls = carousel.querySelector('[data-brand-controls]');
    const slides = carousel.querySelector('[data-brand-slides]');
    const tabs = [...controls.querySelectorAll('[role="tab"]')];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    let active = 0;

    function select(index, focus = false) {
        active = (index + tabs.length) % tabs.length;
        tabs.forEach((tab, position) => {
            const selected = position === active;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panels[position].hidden = !selected;
        });
        if (focus) tabs[active].focus();
    }

    tabs.forEach((tab, index) => {
        panels[index].setAttribute('role', 'tabpanel');
        panels[index].setAttribute('aria-labelledby', tab.id);
        panels[index].tabIndex = 0;
        tab.addEventListener('click', () => select(index));
        tab.addEventListener('keydown', event => {
            const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 }[event.key];
            if (typeof target !== 'number') return;
            event.preventDefault();
            select(target, true);
        });
    });

    controls.querySelector('[data-brand-prev]').addEventListener('click', () => select(active - 1));
    controls.querySelector('[data-brand-next]').addEventListener('click', () => select(active + 1));
    select(0);
    slides.setAttribute('aria-live', 'polite');
    controls.hidden = false;
})();
