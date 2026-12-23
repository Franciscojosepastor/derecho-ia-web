/* Autodiagnóstico de IA (orientativo). No envía ni guarda nada: solo pasa el nivel al formulario si se pulsa «Revisarlo». */
(() => {
  const q = document.getElementById('quiz'); if (!q) return;
  const P = [
    ['¿Usáis herramientas de inteligencia artificial en la empresa?', [['No, ninguna', 0], ['Sí, asistentes para redactar o resumir (tipo ChatGPT)', 1], ['Sí, integradas en procesos (atención al cliente, análisis, decisiones)', 2]]],
    ['¿Usáis IA para decidir sobre personas: contratar, evaluar al equipo, conceder créditos…?', [['No', 0], ['No lo sé', 2], ['Sí', 4]]],
    ['¿La IA trata datos personales de clientes o empleados?', [['No', 0], ['No lo sé', 1], ['Sí', 2]]],
    ['¿Tenéis una política interna sobre qué se puede hacer con la IA?', [['Sí, por escrito', 0], ['Hay normas, pero no escritas', 1], ['No', 2]]],
    ['¿El equipo que usa IA ha recibido formación sobre su uso?', [['Sí', 0], ['Algo, sin plan', 1], ['No', 2]]]
  ];
  let r = [];
  const foco = () => { const h = q.querySelector('h2'); if (h) h.focus({ preventScroll: true }); };
  const pinta = () => {
    if (r.length === P.length || r[0] === 0) return fin();
    const i = r.length, p = P[i];
    q.innerHTML = `<p class="k">Pregunta ${i + 1} de ${P.length}</p><div class="bar"><i style="width:${(i + 1) / P.length * 100}%"></i></div><h2 tabindex="-1">${p[0]}</h2>`
      + p[1].map((o, k) => `<button type="button" class="op" data-k="${k}">${o[0]}</button>`).join('') + (i ? '<button type="button" class="atras">← Anterior</button>' : '');
  };
  const fin = () => {
    const pts = r.reduce((a, b) => a + b, 0), n = r[1] === 4 || pts >= 8 ? 'alto' : pts >= 4 ? 'medio' : 'bajo', li = [];
    if (r[0] > 0) li.push('Medidas para formar al personal que usa IA. Ya se exige (art. 4).');
    if (r[1] >= 2) li.push('Usar IA para decidir sobre personas puede ser «alto riesgo»: obligaciones específicas desde el 2 de diciembre de 2027.');
    if (r[2] >= 1) li.push('Revisar el tratamiento de datos personales (RGPD) y, si procede, una evaluación de impacto.');
    if (r[3] >= 1) li.push('Aprobar una política de uso de IA por escrito.');
    if (r[0] === 2) li.push('Comprobar si hay que avisar de que se habla con una IA (art. 50).');
    if (!li.length) li.push('Hoy no parece haber obligaciones por usar IA. Comprueba si algún empleado la usa por su cuenta.');
    q.innerHTML = `<p class="k">Resultado orientativo</p><h2 tabindex="-1"><mark>Riesgo ${n}</mark></h2><p><b>Lo que os toca revisar</b></p><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul><p><a class="btn" href="index.html?diag=${n}#contacto">Revisarlo conmigo</a> <button type="button" class="btn ghost otra">Repetir</button></p><p class="fine">Orientativo: no sustituye al análisis de vuestro caso.</p>`;
  };
  q.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('otra')) r = []; else if (b.classList.contains('atras')) r.pop(); else r.push(P[r.length][1][+b.dataset.k][1]);
    pinta(); foco();
  });
  pinta();
})();
