/* joao-noronha.com: menu, project filters, project window, showreel */
(function () {
    'use strict';

    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* mobile menu */
    const toggle = $('.header__toggle');
    function setMenu(open) {
        document.body.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', open);
        toggle.textContent = open ? 'Close' : 'Menu';
    }
    toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    $('.header__menu').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', e => {
        if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
    });
    matchMedia('(min-width: 1001px)').addEventListener('change', () => setMenu(false));

    /* highlight the section on screen in the menu */
    const links = $$('.header nav a[href^="#"]');
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
        const link = links.find(a => a.hash === '#' + e.target.id);
        if (e.isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
    }), { rootMargin: '-45% 0px -54% 0px' });
    links.forEach(a => spy.observe($(a.hash)));

    /* project filters */
    const list = $('#works-list');
    const filters = $$('[data-filter]');
    const all = $('#show-all');
    function showAll() {
        list.classList.remove('is-short');
        all.hidden = true;
    }
    all.addEventListener('click', () => {
        showAll();
        $('.work--more .work__card', list).focus({ preventScroll: true });
    });
    filters.forEach(button => button.addEventListener('click', () => {
        const tag = button.dataset.filter;
        filters.forEach(b => b.setAttribute('aria-pressed', b === button));
        list.classList.toggle('is-filtered', tag !== 'all');
        showAll();
        $$('.work', list).forEach(w => { w.hidden = tag !== 'all' && !w.dataset.tags.split(' ').includes(tag); });
    }));

    /* videos in cards only load and play while they are on screen */
    if (!calm) {
        const play = new IntersectionObserver(entries => entries.forEach(e => {
            if (e.isIntersecting) e.target.play().catch(() => {});
            else e.target.pause();
        }), { threshold: 0.25 });
        $$('.work video').forEach(v => play.observe(v));
    }

    /* project window. Every project has its own address, such as /#robot-expert */
    const box = $('#case');
    const body = $('.case__body', box);
    const home = location.pathname + location.search;
    const works = () => $$('.work').filter(w => !w.hidden);
    const fromHash = () => $$('.work').find(w => '#' + w.id === location.hash);
    let current = null;

    function show(work) {
        current = work;
        body.replaceChildren(...[...$('.work__details', work).children].map(n => n.cloneNode(true)));
        box.setAttribute('aria-label', $('.work__title', work).textContent);
        if (!box.open) { box.showModal(); document.documentElement.classList.add('is-locked'); }
        body.scrollTop = 0;
        body.focus({ preventScroll: true });
    }
    function step(by) {
        const all = works();
        const next = all[(all.indexOf(current) + by + all.length) % all.length];
        history.replaceState(history.state, '', '#' + next.id);
        show(next);
    }
    document.addEventListener('click', e => {
        const card = e.target.closest('.work__card');
        if (!card || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        const work = card.closest('.work');
        history.pushState({ project: true }, '', '#' + work.id);
        show(work);
    });
    $('[data-case=prev]').addEventListener('click', () => step(-1));
    $('[data-case=next]').addEventListener('click', () => step(1));
    $('[data-case=close]').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    });
    box.addEventListener('close', () => {
        document.documentElement.classList.remove('is-locked');
        if (fromHash()) {
            if (history.state && history.state.project) history.back();
            else history.replaceState(null, '', home);
        }
        if (current.matches('.work--more')) showAll();
        const card = $('.work__card', current);
        card.focus({ preventScroll: true });
        const r = card.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) card.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    addEventListener('popstate', () => {
        const work = fromHash();
        if (work) show(work);
        else if (box.open) box.close();
    });
    if (fromHash()) show(fromHash());

    /* showreel */
    const video = $('#video');
    $$('[data-video]').forEach(link => link.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        const frame = document.createElement('iframe');
        frame.src = 'https://www.youtube.com/embed/' + e.currentTarget.dataset.video + '?autoplay=1&rel=0';
        frame.title = 'Showreel';
        frame.allow = 'autoplay; fullscreen';
        frame.allowFullscreen = true;
        $('div', video).replaceChildren(frame);
        video.showModal();
    }));
    $('button', video).addEventListener('click', () => video.close());
    video.addEventListener('click', e => { if (e.target === video) video.close(); });
    video.addEventListener('close', () => $('div', video).replaceChildren());

    /* recommendations slide sideways on phones and tablets: arrows and "1 of 3" */
    const quotes = $('#quotes');
    const quoteNav = $('.quotes__nav');
    const quoteButtons = $$('button', quoteNav);
    const quoteStep = () => quotes.children[1].offsetLeft - quotes.children[0].offsetLeft;
    function quoteAt() {
        const end = quotes.scrollLeft + quotes.clientWidth >= quotes.scrollWidth - 4;
        return end ? quotes.children.length - 1 : Math.round(quotes.scrollLeft / quoteStep());
    }
    function quoteUpdate() {
        const text = quoteAt() + 1 + ' of ' + quotes.children.length;
        const label = $('span', quoteNav);
        if (label.textContent !== text) label.textContent = text;
        quoteButtons[0].disabled = quotes.scrollLeft < 4;
        quoteButtons[1].disabled = quoteAt() === quotes.children.length - 1;
    }
    quoteNav.hidden = false;
    quoteButtons.forEach(b => b.addEventListener('click', () => {
        quotes.scrollTo({ left: (quoteAt() + Number(b.dataset.quote)) * quoteStep(), behavior: calm ? 'auto' : 'smooth' });
    }));
    quotes.addEventListener('scroll', quoteUpdate, { passive: true });
    addEventListener('resize', quoteUpdate);
    quoteUpdate();

    /* copy the email address */
    const copy = $('[data-copy]');
    if (navigator.clipboard) {
        copy.hidden = false;
        copy.addEventListener('click', () => navigator.clipboard.writeText(copy.dataset.copy).then(() => {
            copy.textContent = 'Copied';
            setTimeout(() => { copy.textContent = 'Copy email'; }, 2000);
        }));
    }
})();
