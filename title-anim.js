/* Page heading animation Splits the accent word */
(function () {
    var START = 0.45;   // seconds before the first letter appears
    var STEP = 0.07;    // seconds between letters

    document.addEventListener('DOMContentLoaded', function () {
        var head = document.querySelector('.page-head');
        if (!head) return;

        var h1 = head.querySelector('h1');
        var accent = h1 && h1.querySelector('.accent-text');
        if (!accent) return;

        // 1) Wrap the leading word(s) before the accent span so they can fade up.
        var leadText = '';
        while (h1.firstChild && h1.firstChild !== accent) {
            leadText += h1.firstChild.textContent;
            h1.removeChild(h1.firstChild);
        }
        leadText = leadText.trim();
        if (leadText) {
            var lead = document.createElement('span');
            lead.className = 'head-lead';
            lead.textContent = leadText;
            h1.insertBefore(lead, accent);
            h1.insertBefore(document.createTextNode(' '), accent);
        }

        // 2) Split the accent word into one span per letter.
        var text = accent.textContent;
        accent.textContent = '';
        for (var i = 0; i < text.length; i++) {
            var ch = text[i];
            if (ch === ' ') {
                accent.appendChild(document.createTextNode(' '));
                continue;
            }
            var span = document.createElement('span');
            span.className = 'ltr';
            span.textContent = ch;
            span.style.animationDelay = (START + i * STEP).toFixed(2) + 's';
            accent.appendChild(span);
        }

        // 3) The sub-line fades in once the last letter has landed.
        var sub = head.querySelector('p');
        if (sub) {
            sub.classList.add('head-sub');
            sub.style.animationDelay = (START + text.length * STEP + 0.1).toFixed(2) + 's';
        }
    });
})();
