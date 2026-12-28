// Intro carousel: one game in front, the two others behind it.
(function () {
    const hero = document.querySelector('#sectionhero');
    if (!hero) return;
    const cards = [...hero.querySelectorAll('.pick__card')];
    const backdrops = [...hero.querySelectorAll('.hero__backdrop span')];
    const captions = [...hero.querySelectorAll('.pick__caption')];
    const tabs = [...hero.querySelectorAll('.pick__tab')];
    const pick = hero.querySelector('.pick');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = cards.length;
    let current = 0;

    function show(i) {
        current = (i + n) % n;
        cards.forEach((card, k) => {
            card.dataset.place = ['front', 'right', 'left'][(k - current + n) % n];
        });
        [backdrops, captions].forEach(list => list.forEach((el, k) => el.classList.toggle('is-active', k === current)));
        // Dark text when the art behind it is light.
        pick.classList.toggle('is-light', 'light' in cards[current].dataset);
        tabs.forEach((tab, k) => tab.setAttribute('aria-pressed', k === current));
    }

    cards.forEach((card, k) => {
        // A card at the back comes to the front first; the one in front follows its link.
        card.addEventListener('click', e => {
            if (k !== current) {
                e.preventDefault();
                show(k);
            }
        });
    });
    tabs.forEach((tab, k) => {
        tab.addEventListener('click', () => show(k));
        // The active tab fills up, then the next game comes: hovering the carousel pauses both.
        tab.addEventListener('animationend', () => show(current + 1));
    });

    pick.classList.toggle('is-playing', !calm);
    show(0);
})();
