/* Shows the approved reviews of reviews.json inside every [data-reviews] element.
   Each one: {"name": "Ana", "stars": 5, "text": "…", "date": "2026-12-29"} */
(function () {
    'use strict';

    function add(parent, tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text) e.textContent = text;
        parent.appendChild(e);
        return e;
    }

    function card(box, r) {
        var n = Math.max(1, Math.min(5, Math.round(r.stars)));
        var item = add(box, 'article', 'sf-review');
        var stars = add(item, 'div', 'sf-review__stars', '★'.repeat(n));
        stars.setAttribute('role', 'img');
        stars.setAttribute('aria-label', n + '/5');
        if (n < 5) add(stars, 'i', '', '★'.repeat(5 - n));
        add(item, 'p', '', r.text);
        var date = new Date(r.date + 'T12:00:00');
        add(item, 'small', '', r.name + (isNaN(date) ? '' : ', ' + date.toLocaleDateString(document.documentElement.lang || 'en', { day: 'numeric', month: 'long', year: 'numeric' })));
    }

    document.querySelectorAll('[data-reviews]').forEach(function (box) {
        var max = Number(box.dataset.max) || Infinity;
        fetch(box.dataset.reviews, { cache: 'no-cache' })
            .then(function (r) { return r.ok ? r.json() : []; })
            .then(function (list) {
                if (!list.length) return;
                list.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
                list.slice(0, max).forEach(function (r) { card(box, r); });
                var section = box.closest('[hidden]');
                if (section) section.hidden = false;
            })
            .catch(function () { /* no reviews to show */ });
    });
})();
