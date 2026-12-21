/* Arti flotante: aparece al hacer scroll; abre WhatsApp, contacto y el aviso de cookies. */
(() => {
  const home = document.querySelector('#contacto') ? '' : 'index.html';
  const wa = 'https://wa.me/34694279410?text=' + encodeURIComponent('Hola, vengo de la web de Artículo 4 y quiero información.');
  const box = document.createElement('div');
  box.className = 'arti-dock';
  box.innerHTML = `
    <div class="arti-pop" id="arti-pop" role="dialog" aria-label="Habla con Artículo 4" hidden>
      <p class="arti-hi"><b>¿Hablamos?</b> Soy Arti. Elige cómo prefieres contactar.</p>
      <a class="arti-opt wa" href="${wa}" target="_blank" rel="noopener">WhatsApp<span>Para citas y dudas rápidas</span></a>
      <a class="arti-opt" href="${home}#contacto">Formulario<span>Te respondemos en 24 h laborables</span></a>
      <a class="arti-opt" href="tel:+34694279410">Llamar · 694 279 410<span>De lunes a viernes, de 19:00 a 21:00</span></a>
      <p class="arti-fine">No envíes documentos ni datos de terceros por WhatsApp.</p>
    </div>
    <div class="arti-cookie" id="arti-cookie" role="status" hidden>
      <p>Esta web no usa cookies de análisis ni de publicidad, así que no tienes que aceptar nada. <a href="cookies.html">Más información</a></p>
      <button type="button" class="arti-ok">Entendido</button>
    </div>
    <button type="button" class="arti-tip" id="arti-tip" hidden><b>¿Hablamos?</b> Pulsa y elige WhatsApp, formulario o llamada</button>
    <button type="button" class="arti-btn" aria-expanded="false" aria-controls="arti-pop" aria-label="Abrir opciones de contacto con Arti">
      <img src="img/arti-saluda.svg" width="330" height="375" alt="">
    </button>`;
  document.body.appendChild(box);
  const btn = box.querySelector('.arti-btn'), pop = box.querySelector('#arti-pop'), ck = box.querySelector('#arti-cookie'), tip = box.querySelector('#arti-tip');
  let tipDone = false;
  const showTip = () => { if (!tipDone && pop.hidden && ck.hidden && box.classList.contains('on')) { tip.hidden = false; if (matchMedia('(max-width: 600px)').matches) setTimeout(() => { tip.hidden = true; tipDone = true; }, 7000); } };
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (_) { return null; } };
  const show = on => { box.classList.toggle('on', on); if (on) setTimeout(showTip, 1200); };
  const hero = document.querySelector('.hero, .sub-hero, header.art');
  if (hero && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => show(!e.isIntersecting || window.scrollY > 300), { threshold: 0.15 });
    io.observe(hero);
  } else {
    addEventListener('scroll', () => show(window.scrollY > 300), { passive: true });
  }
  const open = o => { pop.hidden = !o; btn.setAttribute('aria-expanded', o); if (o) { ck.hidden = true; tip.hidden = true; tipDone = true; pop.querySelector('a').focus(); } };
  btn.addEventListener('click', () => open(pop.hidden));
  tip.addEventListener('click', () => open(true));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { open(false); btn.focus(); } });
  document.addEventListener('click', e => { if (!pop.hidden && !box.contains(e.target)) open(false); });
  pop.querySelectorAll('a[href*="#contacto"]').forEach(a => a.addEventListener('click', () => open(false)));
  if (!store('a4-cookies-info')) {
    const io2 = new MutationObserver(() => { if (box.classList.contains('on') && pop.hidden) { ck.hidden = false; io2.disconnect(); } });
    io2.observe(box, { attributes: true, attributeFilter: ['class'] });
  }
  ck.querySelector('.arti-ok').addEventListener('click', () => { ck.hidden = true; store('a4-cookies-info', '1'); setTimeout(showTip, 600); });
})();
