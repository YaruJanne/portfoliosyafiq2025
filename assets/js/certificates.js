/* ==========================================================
   CERTIFICATES
   How to add one:
     1. Put the file (JPG, PNG, WEBP or PDF) in  assets/certificates/
     2. Copy one of the example lines below, remove the // at the
        start, and fill it in.
   - date:     'YYYY-MM' (newest show first). Can be left ''.
   - preview:  optional image (JPG/PNG) shown instead of the PDF icon.
   - verify / code: optional link and credential ID for checking it.
   - category: optional. Leave '' for now and sort later — once
               there are more than 3 certificates in two or more
               categories, filter buttons appear automatically.
   ========================================================== */

/* ---------- PROGRAMMES (several courses that lead to one certificate) ----------
   Each programme has its own folder:  assets/certificates/google-ai-essentials/
   Finished a course?     Add  file: '....pdf'  and  verify: '....'  to its line.
   Finished all of them?  Fill in the programme's own date, file, verify and
                          either preview (certificate image) or badge (PNG). The card then becomes the full certificate. */
var PROGRAMMES = [
  { title: 'Generative AI for Software Development', issuer: 'DeepLearning.AI · Coursera Professional Certificate',
    date: '2026-12', file: 'Generative AI for Software Development/Coursera ERNZ7JBW75AL.pdf', preview: 'Generative AI for Software Development/preview.jpg', verify: 'https://coursera.org/verify/professional-cert/ERNZ7JBW75AL', code: 'ERNZ7JBW75AL',
    courses: [
      { title: 'Introduction to Generative AI for Software Development', file: 'Generative AI for Software Development/Coursera 0RJ98BPBAKHJ.pdf', verify: 'https://coursera.org/verify/0RJ98BPBAKHJ' },
      { title: 'Team Software Engineering with AI', file: 'Generative AI for Software Development/Coursera BGB0UJYPOVJY.pdf', verify: 'https://coursera.org/verify/BGB0UJYPOVJY' },
      { title: 'AI-Powered Software and System Design', file: 'Generative AI for Software Development/Coursera 7PMDGCC7L0V6.pdf', verify: 'https://coursera.org/verify/7PMDGCC7L0V6' }
    ] },
  { title: 'Google AI Essentials', issuer: 'Google · Coursera Specialization',
    date: '2026-12', file: 'google-ai-essentials/Coursera ZDDMSCS1XHDW.pdf', preview: 'google-ai-essentials/preview.jpg', verify: 'https://coursera.org/verify/specialization/ZDDMSCS1XHDW', code: 'ZDDMSCS1XHDW',
    badgeLink: 'https://www.credly.com/go/3lQ8rPkM',
    courses: [
      { title: 'Introduction to AI', file: 'google-ai-essentials/1-introduction-to-ai.pdf', verify: 'https://coursera.org/verify/8FHB21ZB7D9Y' },
      { title: 'Maximize Productivity With AI Tools', file: 'google-ai-essentials/Coursera 6XGU3YDVP1KX.pdf', verify: 'https://coursera.org/verify/6XGU3YDVP1KX' },
      { title: 'Discover the Art of Prompting', file: 'google-ai-essentials/Coursera 830AJWSR20MK.pdf', verify: 'https://coursera.org/verify/830AJWSR20MK' },
      { title: 'Use AI Responsibly', file: 'google-ai-essentials/Coursera QAS2R6RRBWZF.pdf', verify: 'https://coursera.org/verify/QAS2R6RRBWZF' },
      { title: 'Stay Ahead of the AI Curve', file: 'google-ai-essentials/Coursera EFQ2GZTDB985.pdf', verify: 'https://coursera.org/verify/EFQ2GZTDB985' }
    ] }
];

/* ---------- SINGLE CERTIFICATES ---------- */
var CERTIFICATES = [
  // K-Youth: publish ONLY this copy. The original PDF shows the IC number and is blocked in .gitignore.
  { title: 'K-Youth Nurture Programme, with Distinction', issuer: 'Khazanah Nasional · with PERSOLKELLY', date: '2026-09', file: 'k-youth-nurture.pdf', preview: 'k-youth-nurture-preview.jpg', category: 'Professional Skills',
    note: 'Top scorer in professional writing, GenAI-enabled content, and persuasive communication.' },
  { title: 'Understanding Digital Transformation', issuer: 'MyDIGITAL Corporation · Coursera', date: '2026-12', file: 'Coursera JLTPBFHIBOI7.pdf', preview: 'coursera-digital-transformation-preview.jpg', category: 'Digital & Technology',
    verify: 'https://coursera.org/verify/JLTPBFHIBOI7', code: 'JLTPBFHIBOI7' },
  { title: 'Unity Certified User: Programmer', issuer: 'Unity Technologies', date: '2025-09', file: 'Unity Certified User.pdf', preview: 'unity-certified-user-preview.jpg', category: 'Game Development',
    verify: 'https://verify.certiport.com', code: 'caYB-uSJC' },
  // { title: 'Unity Certified User: Programmer', issuer: 'Unity Technologies', date: '2025-06', file: 'unity-programmer.pdf', category: 'Game Development' },
  // { title: 'Autodesk Fusion 360 Fundamentals', issuer: 'Autodesk', date: '2026-03', file: 'fusion360.jpg', category: '3D & Hardware' },
  // { title: 'Participation – SAMNOVA 2026', issuer: 'SAMNOVA', date: '2026-06', file: 'samnova.png', category: '' },
];

/* ---------- Rendering (no need to edit below) ---------- */
(function () {
  var grid = document.getElementById('cert-grid');
  if (!grid) return;
  var bar = document.getElementById('cert-filters'), count = document.getElementById('cert-count');
  var DIR = 'assets/certificates/';
  var DOC = '<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
  var MEDAL = '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/></svg>';
  function esc(t) { var d = document.createElement('div'); d.textContent = t || ''; return d.innerHTML; }
  function fmt(d) {
    if (!d) return '';
    var m = d.split('-'), names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return m[1] ? names[+m[1] - 1] + ' ' + m[0] : m[0];
  }

  var list = CERTIFICATES.slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });

  if (!list.length) {
    grid.innerHTML = '<div class="card card-soon"><div class="soon-thumb">' + MEDAL + '<span>CERTIFICATES COMING SOON</span></div><p>New certificates are being added. Check back soon.</p></div>';
    return;
  }
  var total = list.length, courses = 0;

  /* programmes */
  if (PROGRAMMES.length) {
    var wrap = document.createElement('div');
    wrap.className = 'stack'; wrap.style.gap = '16px';
    wrap.innerHTML = '<h2 class="cert-label">Certificate programmes</h2>' + PROGRAMMES.map(function (p) {
      var n = p.courses.length, done = p.courses.filter(function (c) { return c.file; }).length, full = !!p.file;
      total += full ? 1 : done; if (full) courses += done;
      var ext = ' target="_blank" rel="noopener"';
      var rows = '<ol class="prog-list">' + p.courses.map(function (c, i) {
        return '<li class="' + (c.file ? 'done' : '') + '"><i aria-hidden="true">' + (c.file ? '✓' : i + 1) + '</i><span>' + esc(c.title) + '</span>' +
          (c.file ? '<span class="prog-links"><a class="link-accent" href="' + encodeURI(DIR + c.file) + '"' + ext + ' aria-label="View ' + esc(c.title) + ' certificate">View</a>' +
            (c.verify ? '<a class="link-accent" href="' + c.verify + '"' + ext + ' aria-label="Verify ' + esc(c.title) + '">Verify ↗</a>' : '') + '</span>' : full ? '' : '<small>Upcoming</small>') + '</li>';
      }).join('') + '</ol>';
      var info = '<div class="prog-info"><div class="chips"><span class="chip">' + (full ? 'Completed' : 'In progress') + '</span>' + (p.date ? '<span class="chip">' + fmt(p.date) + '</span>' : '') + '</div>' +
        '<h3>' + esc(p.title) + '</h3><p class="muted">' + esc(p.issuer) + (p.code ? '<br>Credential ID ' + esc(p.code) : '') + '</p>' +
        (full ? '<div class="btn-row"><a class="btn btn-primary" href="' + encodeURI(DIR + p.file) + '"' + ext + '>View certificate</a>' + (p.verify ? '<a class="btn" href="' + p.verify + '"' + ext + '>Verify ↗</a>' : '') + (p.badgeLink ? '<a class="btn" href="' + p.badgeLink + '"' + ext + '>Credly badge ↗</a>' : '') + '</div>' +
            '<details><summary>' + n + ' courses included</summary>' + rows + '</details>'
          : '<div class="prog-bar" role="progressbar" aria-label="Courses completed" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + done + '"><span style="width:' + (done / n * 100) + '%"></span></div><p class="muted">' + done + ' of ' + n + ' courses completed</p>') + '</div>';
      var side = full ? (p.badge ? '<a class="prog-badge" href="' + (p.verify || encodeURI(DIR + p.file)) + '"' + ext + ' style="flex:0 1 280px;margin:0 auto"><img src="' + encodeURI(DIR + p.badge) + '" alt="' + esc(p.title) + ' badge: certificate of completion" style="width:100%;display:block"></a>' : p.preview ? '<a class="cert-feature-img" href="' + encodeURI(DIR + p.file) + '"' + ext + '><img src="' + encodeURI(DIR + p.preview) + '" alt="' + esc(p.title) + ' certificate"></a>' : '') : '';
      return '<div class="prog">' + side + info + (full ? '' : rows) + '</div>';
    }).join('');
    bar.parentNode.insertBefore(wrap, bar);
    var lab = document.createElement('h2'); lab.className = 'cert-label'; lab.textContent = 'Single certificates';
    lab.style.marginTop = '12px'; bar.parentNode.insertBefore(lab, bar);
  }
  count.textContent = total + (total === 1 ? ' certificate' : ' certificates') + (courses ? ' · ' + courses + ' courses' : '');

  if (list.length === 1) {   // a single certificate gets a featured layout
    var c1 = list[0], f1 = DIR + c1.file;
    grid.className = 'cert-feature';
    grid.innerHTML = '<a class="cert-feature-img" href="' + encodeURI(f1) + '" target="_blank" rel="noopener"><img src="' + encodeURI(DIR + (c1.preview || c1.file)) + '" alt="' + esc(c1.title) + ' certificate"></a>' +
      '<div class="cert-feature-txt"><div class="chips">' + (c1.category ? '<span class="chip">' + esc(c1.category) + '</span>' : '') + (c1.date ? '<span class="chip">' + fmt(c1.date) + '</span>' : '') + '</div>' +
      '<h3>' + esc(c1.title) + '</h3><p class="muted">' + esc(c1.issuer) + (c1.code ? ' · Credential ID <code>' + esc(c1.code) + '</code>' : '') + '</p>' +
      '<div class="btn-row"><a class="btn btn-primary" href="' + encodeURI(f1) + '" target="_blank" rel="noopener">View certificate</a>' +
      (c1.verify ? '<a class="btn" href="' + c1.verify + '" target="_blank" rel="noopener">Verify on Certiport ↗</a>' : '') + '</div></div>';
    return;
  }

  if (list.length === 2) grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))';
  grid.innerHTML = list.map(function (c) {
    var file = DIR + c.file, isPdf = /\.pdf$/i.test(c.file), cat = c.category || 'Other';
    var thumb = c.preview
      ? '<div class="card-thumb"><img src="' + encodeURI(DIR + c.preview) + '" alt="' + esc(c.title) + ' certificate" loading="lazy"></div>'
      : isPdf
      ? '<div class="card-thumb cert-pdf">' + DOC + '<span>PDF</span></div>'
      : '<div class="card-thumb"><img src="' + encodeURI(file) + '" alt="' + esc(c.title) + ' certificate" loading="lazy"></div>';
    var link = '<a href="' + encodeURI(file) + '" target="_blank" rel="noopener" ';
    return '<div class="card cert" data-cert-cat="' + esc(cat) + '">' + link + 'aria-label="View ' + esc(c.title) + ' certificate">' + thumb + '</a>' +
      '<div class="chips">' + (c.category ? '<span class="chip">' + esc(c.category) + '</span>' : '') + (c.date ? '<span class="chip">' + fmt(c.date) + '</span>' : '') + '</div>' +
      '<h3>' + esc(c.title) + '</h3><p>' + esc(c.issuer) + (c.code ? '<br>Credential ID ' + esc(c.code) : '') + (c.note ? '<br>' + esc(c.note) : '') + '</p>' +
      '<div class="btn-row" style="margin-top:auto;padding-top:6px;gap:20px;font-weight:600;font-size:15px">' + link + 'class="link-accent">View certificate</a>' +
      (c.verify ? '<a class="link-accent" href="' + c.verify + '" target="_blank" rel="noopener">Verify ↗</a>' : '') + '</div></div>';
  }).join('');

  var cats = [];
  list.forEach(function (c) { var k = c.category || 'Other'; if (cats.indexOf(k) < 0) cats.push(k); });
  if (cats.length < 2 || list.length < 4) return;
  bar.hidden = false;
  bar.innerHTML = ['All'].concat(cats).map(function (k, i) {
    return '<button type="button" class="filter-btn" aria-pressed="' + (i ? 'false' : 'true') + '" data-k="' + esc(k) + '">' + esc(k) + '</button>';
  }).join('');
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k');
    Array.prototype.forEach.call(bar.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    Array.prototype.forEach.call(grid.children, function (card) { card.hidden = !(k === 'All' || card.getAttribute('data-cert-cat') === k); if (!card.hidden) card.classList.add('in'); });
  });
})();
