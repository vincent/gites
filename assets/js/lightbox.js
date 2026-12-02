(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox]'));
  if (!links.length) return;
  var lab = document.getElementById('lb-labels');
  var L = lab ? lab.dataset : { close: 'Close', prev: 'Previous', next: 'Next' };
  var box = document.createElement('div');
  box.className = 'lb';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lb-close" type="button"></button><button class="lb-prev" type="button">‹</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" type="button">›</button>';
  document.body.appendChild(box);
  var img = box.querySelector('img'), cap = box.querySelector('figcaption');
  box.querySelector('.lb-close').textContent = '×';
  box.querySelector('.lb-close').setAttribute('aria-label', L.close);
  box.querySelector('.lb-prev').setAttribute('aria-label', L.prev);
  box.querySelector('.lb-next').setAttribute('aria-label', L.next);
  var i = 0, opener = null;
  function show(n) {
    i = (n + links.length) % links.length;
    img.src = links[i].href;
    img.alt = links[i].dataset.caption || '';
    cap.textContent = links[i].dataset.caption || '';
  }
  function open(n, from) { opener = from; show(n); box.hidden = false; document.body.classList.add('lb-open'); box.querySelector('.lb-close').focus(); }
  function close() { box.hidden = true; document.body.classList.remove('lb-open'); img.removeAttribute('src'); if (opener) opener.focus(); }
  links.forEach(function (a, n) { a.addEventListener('click', function (e) { e.preventDefault(); open(n, a); }); });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(i - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(i + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
  });
})();
