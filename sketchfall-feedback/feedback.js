/* Bug reports and reviews. Sent to João by email through Web3Forms.
   The key below is a public alias for his address: it can only send mail to him. */
(function () {
    'use strict';

    var KEY = '1fecde86-5f78-4b19-b09b-53904ed9af4d';
    var URL_SEND = 'https://api.web3forms.com/submit';

    var T = {
        en: {
            title: 'Sketchfall, bugs and reviews – João Noronha Barros',
            tabBug: 'Report a bug', tabReview: 'Write a review',
            introBug: 'Something broke, or looks wrong? Tell me what you were doing when it happened.',
            introReview: 'Did you like the game? What would you change? I read every review before it goes on the website.',
            stars: 'Your rating',
            textBug: 'What happened?', textReview: 'Your review',
            nameBug: 'Your name (optional)', nameReview: 'Name to show with the review',
            email: 'Your email, only if you want an answer (optional)',
            tech: 'Include my device, to help find the bug:',
            agree: 'João can show this review, with the name above, on his website.',
            sendBug: 'Send the bug', sendReview: 'Send the review', sending: 'Sending…',
            privacy: 'Your message goes to João by email, through Web3Forms, which also keeps a copy and may log your IP address. It is only used to improve the game and to show reviews. To have something deleted, just ask here.',
            chat: 'Rather talk, or have an idea for the game?', discord: 'Join the Discord',
            thanks: 'Thank you!',
            doneBug: 'The bug is on its way to João.', doneReview: 'João will read your review, and then it can go on the website.',
            play: 'Play the demo', again: 'Send another', reviews: 'Reviews',
            eStars: 'Choose from 1 to 5 stars.', eText: 'Write a few words first.', eName: 'Write a name. It can be a nickname.',
            eEmail: 'That email does not look right. You can also leave it empty.', eAgree: 'Tick the box so the review can be shown.',
            eSend: 'It was not sent. Check your internet and try again. Your text is still here.'
        },
        pt: {
            title: 'Sketchfall, erros e opiniões – João Noronha Barros',
            tabBug: 'Avisar de um erro', tabReview: 'Dar opinião',
            introBug: 'Alguma coisa falhou ou está estranha? Conta-me o que estavas a fazer quando aconteceu.',
            introReview: 'Gostaste do jogo? O que mudavas? Leio todas as opiniões antes de as pôr no site.',
            stars: 'A tua nota',
            textBug: 'O que aconteceu?', textReview: 'A tua opinião',
            nameBug: 'O teu nome (opcional)', nameReview: 'Nome que aparece com a opinião',
            email: 'O teu email, só se quiseres resposta (opcional)',
            tech: 'Incluir o meu aparelho, para ajudar a encontrar o erro:',
            agree: 'O João pode mostrar esta opinião, com o nome acima, no site dele.',
            sendBug: 'Enviar o erro', sendReview: 'Enviar a opinião', sending: 'A enviar…',
            privacy: 'A mensagem chega ao João por email, através do Web3Forms, que também guarda uma cópia e pode registar o teu endereço IP. Só serve para melhorar o jogo e mostrar opiniões. Para apagar alguma coisa, basta pedir aqui.',
            chat: 'Preferes conversar, ou tens uma ideia para o jogo?', discord: 'Entra no Discord',
            thanks: 'Obrigado!',
            doneBug: 'O erro já vai a caminho do João.', doneReview: 'O João vai ler a tua opinião, e depois ela pode aparecer no site.',
            play: 'Jogar a demo', again: 'Enviar outra', reviews: 'Opiniões',
            eStars: 'Escolhe de 1 a 5 estrelas.', eText: 'Escreve primeiro algumas palavras.', eName: 'Escreve um nome. Pode ser uma alcunha.',
            eEmail: 'Esse email não parece certo. Também o podes deixar vazio.', eAgree: 'Marca a caixa para a opinião poder aparecer.',
            eSend: 'Não foi enviado. Verifica a internet e tenta outra vez. O teu texto continua aqui.'
        }
    };

    var $ = function (id) { return document.getElementById(id); };
    var q = new URLSearchParams(location.search);
    var lang = q.get('lang') || (navigator.language || '').slice(0, 2);
    if (!T[lang]) lang = 'en';
    var kind = q.get('t') === 'review' ? 'review' : 'bug';
    var version = (q.get('v') || '').replace(/[^\w.-]/g, '').slice(0, 20);
    var opened = Date.now();
    var busy = false;

    function device() {
        var u = navigator.userAgent, m;
        var os = /iPhone|iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPhone/iPad'
            : (m = /Android [\d.]+/.exec(u)) ? m[0]
            : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : '?';
        var br = (m = /(Edg|OPR|SamsungBrowser|Firefox|FxiOS|CriOS|Chrome)\w*\/(\d+)/.exec(u.replace(/Chrome\/\d+(?=.*(Edg|OPR|SamsungBrowser))/, ''))) ? m[1] + ' ' + m[2]
            : (m = /Version\/([\d.]+).*Safari/.exec(u)) ? 'Safari ' + m[1] : '?';
        var s = window.screen;
        return os + ', ' + br + ', ' + s.width + '×' + s.height + (version ? ', demo ' + version : '');
    }

    function show() {
        var t = T[lang], K = kind === 'bug' ? 'Bug' : 'Review';
        document.documentElement.lang = lang;
        document.title = t.title;
        document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t[e.dataset.t]; });
        document.querySelectorAll('[data-lang]').forEach(function (e) { e.setAttribute('aria-pressed', e.dataset.lang === lang); });
        document.querySelectorAll('[data-only]').forEach(function (e) { e.hidden = e.dataset.only !== kind; });
        $('tab-bug').setAttribute('aria-pressed', kind === 'bug');
        $('tab-review').setAttribute('aria-pressed', kind === 'review');
        $('intro').textContent = t['intro' + K];
        $('textLabel').textContent = t['text' + K];
        $('nameLabel').textContent = t['name' + K];
        $('doneText').textContent = t['done' + K];
        $('send').textContent = busy ? t.sending : t['send' + K];
        $('send').disabled = busy;
        $('device').textContent = device();
    }

    function fail(key, field) {
        $('error').textContent = T[lang][key];
        if (field) field.focus();
    }

    function setKind(k) {
        if (busy) return;
        kind = k;
        $('error').textContent = '';
        $('form').hidden = false;
        $('done').hidden = true;
        show();
    }

    function submit(ev) {
        ev.preventDefault();
        if (busy) return;
        var text = $('text').value.trim(), name = $('name').value.trim(), email = $('email').value.trim();
        var star = document.querySelector('[name=stars]:checked');
        $('error').textContent = '';
        if (kind === 'review' && !star) return fail('eStars', $('s5'));
        if (text.length < 3) return fail('eText', $('text'));
        if (kind === 'review' && !name) return fail('eName', $('name'));
        if (kind === 'review' && !$('agree').checked) return fail('eAgree', $('agree'));
        if (kind === 'bug' && email && !$('email').checkValidity()) return fail('eEmail', $('email'));

        var data = { access_key: KEY, from_name: 'Sketchfall' };
        if (kind === 'bug') {
            data.subject = '[Sketchfall bug] ' + text.replace(/\s+/g, ' ').slice(0, 60);
            data.name = name || '-';
            if (email) data.email = email;
            data.message = text;
            if ($('tech').checked) data.device = device();
        } else {
            data.subject = '[Sketchfall review] ' + star.value + '/5, ' + name;
            data.name = name;
            data.stars = star.value;
            data.message = text;
            data.can_be_published = 'yes';
        }
        data.language = lang;

        /* Robots fill the hidden field or answer at once: say thanks and send nothing. */
        if ($('website').value || Date.now() - opened < 2500) return finish();

        busy = true;
        show();
        var stop = new AbortController();
        var timer = setTimeout(function () { stop.abort(); }, 20000);
        fetch(URL_SEND, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data),
            signal: stop.signal
        }).then(function (r) {
            return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || r.status); });
        }).then(function () {
            busy = false;
            finish();
        }).catch(function () {
            busy = false;
            show();
            fail('eSend');
        }).then(function () { clearTimeout(timer); });
    }

    function finish() {
        $('text').value = '';
        document.querySelectorAll('[name=stars]').forEach(function (e) { e.checked = false; });
        $('agree').checked = false;
        show();
        $('form').hidden = true;
        $('done').hidden = false;
        $('done').focus();
    }

    $('form').addEventListener('submit', submit);
    $('form').addEventListener('input', function () { $('error').textContent = ''; });
    $('tab-bug').addEventListener('click', function () { setKind('bug'); });
    $('tab-review').addEventListener('click', function () { setKind('review'); });
    $('again').addEventListener('click', function () { setKind(kind); $('text').focus(); });
    document.querySelectorAll('[data-lang]').forEach(function (e) {
        e.addEventListener('click', function () { lang = e.dataset.lang; $('error').textContent = ''; show(); });
    });
    show();
})();
