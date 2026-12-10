(function () {
  var FILTER = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>';

  var HEADER = FILTER +
    '<header class="site-header"><div class="wrap">' +
    '<a class="wordmark" href="index.html">Madalitso Schools</a>' +
    '<button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">' +
    '<svg viewBox="0 0 24 24"><path d="M3 6.5 C8 5.8, 15 6.6, 21 6.2 M3 12 C9 11.4, 15 12.4, 21 11.9 M3 17.5 C8 16.9, 15 17.8, 21 17.3"/></svg>' +
    '</button></div></header>';

  var DRAWER =
    '<div class="scrim" id="scrim"></div>' +
    '<aside class="drawer" id="drawer" aria-label="Site menu">' +
    '<div class="drawer-top"><span class="wordmark">Menu</span>' +
    '<button class="menu-btn" id="closeBtn" aria-label="Close menu"><svg viewBox="0 0 24 24"><path d="M5 5 C9 9, 14 14, 19 19 M19 5 C15 9, 10 14, 5 19"/></svg></button></div>' +

    '<h2>Students</h2>' +
    '<details><summary>Sign in</summary><div class="panel">' +
    '<form class="form" data-msg="This sign-in is not connected to a database yet, so nothing was checked.">' +
    '<label>Student ID<input name="studentId" required></label>' +
    '<label>Username<input name="username" required></label>' +
    '<label>Password<input type="password" name="password" required></label>' +
    '<button type="submit">Sign in</button><p class="form-msg" aria-live="polite"></p></form>' +
    '</div></details>' +
    '<details><summary>Create account</summary><div class="panel">' +
    '<form class="form" data-msg="This form is not connected to a database yet, so nothing was saved.">' +
    '<label>Full name<input name="fullName" required></label>' +
    '<label>Student ID<input name="studentId" required></label>' +
    '<label>Username<input name="username" required></label>' +
    '<label>Password<input type="password" name="password" required></label>' +
    '<button type="submit">Create account</button><p class="form-msg" aria-live="polite"></p></form>' +
    '</div></details>' +

    '<h2>Teachers</h2>' +
    '<details><summary>Sign in</summary><div class="panel">' +
    '<form class="form" data-msg="This sign-in is not connected to a database yet, so nothing was checked.">' +
    '<label>Email<input type="email" name="email" required></label>' +
    '<label>Password<input type="password" name="password" required></label>' +
    '<button type="submit">Sign in</button><p class="form-msg" aria-live="polite"></p></form>' +
    '<p class="note"><a class="navlink" href="school-management.html">School management</a></p>' +
    '</div></details>' +
    '<details><summary>Create account</summary><div class="panel">' +
    '<form class="form" data-msg="Thank you. Your account will be reviewed by school management before you can sign in. This form is not connected to a database yet, so nothing has been saved.">' +
    '<label>Full name<input name="fullName" required></label>' +
    '<label>Email<input type="email" name="email" required></label>' +
    '<label>Subject taught<input name="subject"></label>' +
    '<label>Password<input type="password" name="password" required></label>' +
    '<button type="submit">Create account</button><p class="form-msg" aria-live="polite"></p></form>' +
    '<p class="note">All teacher accounts are reviewed by school management before access is given.</p>' +
    '</div></details>' +

    '<h2>Explore</h2>' +
    '<a class="navlink" href="index.html">Home</a>' +
    '<a class="navlink" href="high-school.html">Madalitso High Schools</a>' +
    '<a class="navlink" href="primary-school.html">Madalitso Private Primary School</a>' +
    '<a class="navlink" href="campus-3d.html">3D campus tour</a>' +
    '<a class="navlink" href="photos.html">Photos</a>' +
    '<a class="navlink" href="contact.html">Contact</a>' +
    '</aside>';

  var FOOTER =
    '<footer class="site-footer"><svg class="grass" viewBox="0 0 1200 34" preserveAspectRatio="none" aria-hidden="true">' +
    '<defs><pattern id="blades" width="30" height="34" patternUnits="userSpaceOnUse">' +
    '<path d="M0 34 Q7 10 14 34 Q18 16 22 34 Z" fill="#4E7A3F"/>' +
    '<path d="M10 34 Q16 6 24 34 Z" fill="#8FB07A"/></pattern></defs>' +
    '<rect width="1200" height="34" fill="url(#blades)"/></svg>' +
    '<p>&copy; 2026 Madalitso Schools</p></footer>';

  function openDrawer() {
    document.getElementById('drawer').classList.add('open');
    document.getElementById('scrim').classList.add('open');
    document.body.classList.add('drawer-open');
    document.getElementById('menuBtn').setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    document.getElementById('drawer').classList.remove('open');
    document.getElementById('scrim').classList.remove('open');
    document.body.classList.remove('drawer-open');
    document.getElementById('menuBtn').setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var h = document.getElementById('site-header');
    var f = document.getElementById('site-footer');
    if (h) h.innerHTML = HEADER + DRAWER;
    if (f) f.innerHTML = FOOTER;

    document.getElementById('menuBtn').addEventListener('click', openDrawer);
    document.getElementById('closeBtn').addEventListener('click', closeDrawer);
    document.getElementById('scrim').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

    document.querySelectorAll('form.form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        form.querySelector('.form-msg').textContent = form.getAttribute('data-msg');
      });
    });

    var items = document.querySelectorAll('.cards > *, .reveal-target');
    items.forEach(function (el) { el.classList.add('reveal'); });
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      items.forEach(function (el) { observer.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }

    document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || link.target === '_blank') return;
        e.preventDefault();
        var href = link.getAttribute('href');
        document.body.classList.add('leaving');
        setTimeout(function () { window.location.href = href; }, 260);
      });
    });
  });
})();
