// Sorteo de Navidad de Fersaman (diciembre de 2026). Se pinta solo entre «desde» y «hasta»; después desaparece sin tocar nada.
// Para cambiar cómo se participa o poner quién ha ganado, editar SOLO este bloque.
(function () {
  const SORTEO = {
    desde: '2026-12-01', hasta: '2027-01-07', dia: '2026-12-31',
    participar: 'Pásate por la tienda o escríbenos y te contamos cómo participar.',
    ganador: '' // p. ej. 'Enhorabuena a María G., de Tudela.' Al rellenarlo sale en grande.
  };
  const sec = document.getElementById('sorteo'), cinta = document.getElementById('cintaSorteo');
  if (!sec) return;

  // ?dia=AAAA-MM-DD sirve para ver cómo quedará otro día
  const forzado = (location.search.match(/[?&]dia=(\d{4}-\d\d-\d\d)/) || [])[1];
  const hoyISO = () => {
    if (forzado) return forzado;
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const v = t => p.find(x => x.type === t).value;
    return `${v('year')}-${v('month')}-${v('day')}`;
  };
  const hoy = hoyISO();
  if (hoy < SORTEO.desde || hoy > SORTEO.hasta) return;
  const faltan = Math.round((Date.parse(SORTEO.dia) - Date.parse(hoy)) / 864e5);
  const diaHoy = hoy > SORTEO.dia ? 32 : +hoy.slice(8);
  const limpio = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- dibujos ----------
  const DENTRO = [
    '<circle cx="8" cy="16" r="4"/><path d="m11 13 9-9M17 7l3 3"/>',                          // llave
    '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5V15h8v-1.5A6 6 0 0 0 12 3z"/>',             // bombilla
    '<path d="M12 2 7 9h3l-4 6h4l-4 5h12l-4-5h4l-4-6h3zM12 20v2"/>',                           // abeto
    '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.300l6-.7z"/>',    // estrella
    '<path d="M8 4h8l-1 4H9zM10 8v10l2 3 2-3V8M10 12h4M10 15h4"/>',                            // tornillo
    '<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 3l3 3 3-3M9 21l3-3 3 3"/>',             // copo
    '<path d="M4 9h16v4H4zM6 13h12v8H6zM12 9v12M12 9C9 9 7 7 8 5s4 0 4 4c0-4 3-6 4-4s-1 4-4 4z"/>', // regalo
    '<path d="M6 17c0-7 1-12 6-12s6 5 6 12zM4 17h16M12 5V3M10.5 20a1.5 1.5 0 0 0 3 0"/>', // campana
    '<path d="M4 4h10v5H4zM14 5c4 0 6 2 6 5M8 9h3v12H8z"/>',                                   // martillo
    '<path d="M10 8h4v13h-4zM12 8V6M12 2c2 2 2 4 0 4s-2-2 0-4z"/>'                              // vela
  ];
  const reloj = (color, id) => `<svg class="pr reloj" viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="56" fill="${color}"/><circle cx="60" cy="60" r="56" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/>
    <circle cx="60" cy="60" r="46" fill="#FFFDF4"/>
    ${[...Array(12)].map((_, i) => `<line x1="60" y1="${i % 3 ? 20 : 18}" x2="60" y2="${i % 3 ? 25 : 30}" stroke="#15163A" stroke-width="${i % 3 ? 2.5 : 4.5}" stroke-linecap="round" transform="rotate(${i * 30} 60 60)"/>`).join('')}
    <line class="m-h" x1="60" y1="64" x2="60" y2="38" stroke="#15163A" stroke-width="6" stroke-linecap="round"/>
    <line class="m-m" x1="60" y1="66" x2="60" y2="26" stroke="#15163A" stroke-width="4" stroke-linecap="round"/>
    <line class="m-s" x1="60" y1="70" x2="60" y2="23" stroke="#EE8F2E" stroke-width="2" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="4.5" fill="#EE8F2E"/></svg>`;
  const fondue = `<svg class="pr fondue" viewBox="0 0 150 150" aria-hidden="true">
    <g class="vapor" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M62 40c-7-8 7-13 0-22"/><path d="M78 36c-7-8 7-13 0-22"/><path d="M94 40c-7-8 7-13 0-22"/></g>
    <g stroke-linecap="round"><path d="M50 72 24 36" stroke="#B9BEC9" stroke-width="3"/><path d="m34 50-12-17" stroke="#22232E" stroke-width="8"/><path d="m24 36-2-3" stroke="#1E8E4E" stroke-width="8"/>
      <path d="m100 72 26-36" stroke="#B9BEC9" stroke-width="3"/><path d="m116 50 12-17" stroke="#22232E" stroke-width="8"/><path d="m126 36 2-3" stroke="#F4E31A" stroke-width="8"/>
      <path d="M66 72 54 44" stroke="#B9BEC9" stroke-width="3"/><path d="m58 54-5-12" stroke="#22232E" stroke-width="7"/><path d="m54 44-1-2" stroke="#D3222A" stroke-width="7"/></g>
    <ellipse cx="75" cy="76" rx="48" ry="13" fill="#D9DCE3"/><ellipse cx="75" cy="76" rx="40" ry="9" fill="#F3C652"/><ellipse cx="66" cy="74" rx="16" ry="3" fill="#FBE39A"/>
    <path d="M27 77c0 26 4 38 12 42h72c8-4 12-16 12-42-6 9-24 13-48 13s-42-4-48-13z" fill="#2B2C38"/>
    <path d="M33 104c2 9 4 13 6 15h72c2-2 4-6 6-15-8 5-24 7-42 7s-34-2-42-7z" fill="#F7F7F4"/>
    <path d="M40 119h70l5 15H35z" fill="#22232E"/><circle cx="75" cy="127" r="5" fill="#D9DCE3"/><circle cx="90" cy="127" r="2.5" fill="#D3222A"/></svg>`;

  // ---------- estilos (mismos colores, letra y madera que la portada) ----------
  const css = document.createElement('style');
  css.textContent = `
  .sorteo { position: relative; background: radial-gradient(120% 90% at 75% 10%, #1B5B45 0, #0E3B2D 55%, #082A20 100%); color: #fff; padding: 92px 0 130px; overflow: hidden; }
  .sorteo[hidden], .cinta-sorteo[hidden] { display: none; }
  .sorteo canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .sorteo .luces { position: absolute; top: 0; left: 0; width: 100%; height: 74px; pointer-events: none; }
  .sorteo .luces .b { animation: s-luz 1.8s infinite alternate; }
  .sorteo .luces .b:nth-of-type(3n) { animation-delay: -.6s; } .sorteo .luces .b:nth-of-type(3n+1) { animation-delay: -1.2s; }
  @keyframes s-luz { from { opacity: .35; } to { opacity: 1; } }
  .sorteo .nieve-pie { position: absolute; left: 0; bottom: -1px; width: 100%; height: 70px; display: block; }
  .s-grid { position: relative; display: grid; grid-template-columns: 1fr 1.08fr; gap: 54px; align-items: center; }
  .s-grid > * { min-width: 0; }
  .s-eye { display: inline-flex; align-items: center; gap: 8px; background: #D3222A; color: #fff; font: 700 .82rem Inter, sans-serif; letter-spacing: .06em; text-transform: uppercase; padding: 6px 12px; border-radius: 999px; }
  .s-eye svg { width: 16px; height: 16px; }
  .sorteo h2 { font-size: clamp(2rem, 4.3vw, 3.05rem); margin: 18px 0 16px; text-wrap: balance; }
  .sorteo h2 .l { display: block; overflow: hidden; padding-bottom: .08em; } .sorteo h2 .l > span { display: inline-block; }
  .sorteo h2 em { font-style: normal; color: var(--yellow); }
  .sorteo .s-lead { font-size: 1.13rem; color: #D3E6DC; max-width: 30em; }
  .s-cuenta { display: flex; align-items: center; gap: 16px; margin: 24px 0; }
  .s-num { min-width: 112px; text-align: center; background: linear-gradient(180deg, #F3D97A, var(--brass) 60%, #A9862A); color: var(--navy-2); font: 900 3.700rem/1 Archivo, sans-serif; padding: 14px 18px 12px; border-radius: 12px; box-shadow: 0 6px 0 #6E5413, inset 0 2px 0 rgba(255,255,255,.55); position: relative; font-variant-numeric: tabular-nums; }
  .s-num::before, .s-num::after { content: ""; position: absolute; top: 9px; width: 7px; height: 7px; border-radius: 50%; background: #6E5413; } .s-num::before { left: 9px; } .s-num::after { right: 9px; }
  .s-num.txt { font-size: 1.7rem !important; padding: 20px 14px; }
  .s-cuenta p { margin: 0; font: 800 1.15rem/1.25 Archivo, sans-serif; } .s-cuenta small { display: block; font: 500 .95rem Inter, sans-serif; color: #D3E6DC; margin-top: 4px; }
  .s-como { background: rgba(255,255,255,.1); border-left: 5px solid var(--yellow); border-radius: 4px 14px 14px 4px; padding: 14px 18px; margin: 0 0 22px; max-width: 32em; }
  .s-como b { display: block; font: 800 1.05rem Archivo, sans-serif; }
  .s-acc { display: flex; flex-wrap: wrap; gap: 12px; }
  .s-gana { background: var(--yellow); color: var(--navy-2); font: 900 1.35rem/1.25 Archivo, sans-serif; border-radius: 14px; padding: 18px 20px; margin: 22px 0; box-shadow: 0 5px 0 #BFAF0C; }

  .s-mueble { position: relative; background: linear-gradient(180deg, #A9713C, #8C5A2B); padding: 18px 14px 14px; border-radius: 14px; box-shadow: 0 30px 60px -18px rgba(0,0,0,.7), inset 0 0 0 3px rgba(255,255,255,.08); perspective: 900px; }
  .s-mueble .placa { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); background: var(--yellow); color: var(--navy-2); font: 900 .74rem Archivo, sans-serif; letter-spacing: .14em; padding: 6px 13px; border-radius: 5px; white-space: nowrap; }
  .s-dias { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
  .s-dia { position: relative; aspect-ratio: 1.3; border: 0; padding: 0; background: none; cursor: pointer; font: inherit; }
  .s-dia .in { position: absolute; inset: 2px; border-radius: 6px; background: radial-gradient(circle at 50% 30%, #6B4220, #2E1B0C); display: grid; justify-items: center; align-items: start; padding-top: 5%; color: var(--yellow); }
  .s-dia .in svg { height: 38%; width: auto; }
  .s-dia .fr { position: absolute; left: 0; right: 0; top: 0; height: 100%; border-radius: 6px; background: linear-gradient(180deg, #EBD9BC, #D8BF97); box-shadow: inset 0 -4px 0 rgba(0,0,0,.13), inset 0 2px 0 rgba(255,255,255,.5), 0 2px 3px rgba(0,0,0,.25); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10%; transition: top .5s cubic-bezier(.3,1.5,.5,1), height .5s cubic-bezier(.3,1.5,.5,1), left .5s, right .5s, box-shadow .3s; }
  .s-dia .fr b { font: 900 clamp(.85rem, 1.8vw, 1.25rem)/1 Archivo, sans-serif; color: var(--ink); }
  .s-dia .fr i { width: 34%; height: 6px; border-radius: 6px; background: linear-gradient(180deg, #F3D97A, var(--brass) 55%, #8E6F1A); box-shadow: 0 2px 2px rgba(0,0,0,.3); }
  .s-dia.ab { z-index: 1; } .s-dia.ab .fr { top: 47%; height: 62%; left: -2px; right: -2px; gap: 6%; box-shadow: 0 10px 14px -4px rgba(0,0,0,.5), inset 0 -4px 0 rgba(0,0,0,.13); }
  .s-dia.hoy { z-index: 2; } .s-dia.hoy .fr { background: linear-gradient(180deg, #FFF27A, var(--yellow)); animation: s-hoy 1.6s infinite alternate; }
  .s-dia.hoy .fr b::after { content: "HOY"; display: block; font: 800 .55em Inter, sans-serif; letter-spacing: .08em; text-align: center; margin-top: 2px; }
  @keyframes s-hoy { from { box-shadow: 0 0 0 0 rgba(244,227,26,.1), 0 10px 14px -4px rgba(0,0,0,.5); } to { box-shadow: 0 0 22px 5px rgba(244,227,26,.6), 0 10px 14px -4px rgba(0,0,0,.5); } }
  .s-no { animation: s-no .4s; } @keyframes s-no { 25% { transform: translateX(-4px); } 50% { transform: translateX(4px); } 75% { transform: translateX(-2px); } }

  .s-gran { position: relative; display: block; width: 100%; height: clamp(190px, 21vw, 246px); margin: 22px 0 10px; border: 0; padding: 0; background: none; cursor: pointer; font: inherit; color: inherit; }
  .s-gran .in { position: absolute; inset: 2px; border-radius: 9px; overflow: hidden; background: radial-gradient(circle at 50% 35%, #8A5A22, #24140A 78%); }
  .s-gran .rayos { position: absolute; left: 50%; top: 34%; width: 900px; height: 900px; margin: -450px; background: repeating-conic-gradient(rgba(255,236,120,.26) 0 9deg, transparent 9deg 22deg); -webkit-mask: radial-gradient(circle, #000, transparent 62%); mask: radial-gradient(circle, #000, transparent 62%); animation: s-gira 40s linear infinite; }
  @keyframes s-gira { to { transform: rotate(360deg); } }
  .s-premios { position: absolute; left: 0; right: 0; top: 0; height: 68%; display: flex; justify-content: center; align-items: center; gap: clamp(12px, 3vw, 34px); }
  .s-premios .pr { height: 80%; width: auto; filter: drop-shadow(0 6px 8px rgba(0,0,0,.45)); overflow: visible; } .s-premios .fondue { height: 96%; }
  .s-gran .m-h, .s-gran .m-m, .s-gran .m-s { transform-origin: 60px 60px; }
  .vapor path { animation: s-vapor 2.4s infinite ease-in-out; } .vapor path:nth-child(2) { animation-delay: -.8s; } .vapor path:nth-child(3) { animation-delay: -1.6s; }
  @keyframes s-vapor { 0%,100% { opacity: .15; transform: translateY(6px); } 50% { opacity: 1; transform: translateY(-4px); } }
  .s-gran .fr { position: absolute; left: -8px; right: -8px; top: 68%; height: 52%; border-radius: 10px; background: linear-gradient(180deg, #FFF27A, var(--yellow) 45%, #D9C70E); box-shadow: inset 0 -7px 0 rgba(0,0,0,.14), inset 0 3px 0 rgba(255,255,255,.6), 0 20px 26px -8px rgba(0,0,0,.6); display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: clamp(10px, 1.4vw, 16px); gap: 8px; }
  .s-gran .fr b { background: #fff; border: 2px solid var(--navy); border-radius: 4px; padding: 5px 14px; font: 900 clamp(.95rem, 2vw, 1.2rem)/1.1 Archivo, sans-serif; color: var(--navy-2); }
  .s-gran .fr i { width: 24%; height: 12px; border-radius: 12px; background: linear-gradient(180deg, #F3D97A, var(--brass) 55%, #8E6F1A); box-shadow: 0 3px 3px rgba(0,0,0,.3); }
  .s-conf { position: absolute; width: 9px; height: 9px; z-index: 5; pointer-events: none; border-radius: 2px; }

  .cinta-sorteo { display: flex; align-items: center; gap: 12px; background: #0E3B2D; color: #fff; text-decoration: none; border-radius: 14px; padding: 10px 14px; margin-bottom: 22px; font: 600 .97rem/1.3 Inter, sans-serif; box-shadow: 0 4px 0 #06241B; }
  .cinta-sorteo svg { width: 26px; height: 26px; color: var(--yellow); flex: none; animation: s-cinta 3.2s infinite; transform-origin: 50% 100%; }
  .cinta-sorteo b { font: 800 1.02rem Archivo, sans-serif; color: var(--yellow); } .cinta-sorteo .ir { margin-left: auto; white-space: nowrap; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
  @keyframes s-cinta { 0%,80%,100% { transform: none; } 84% { transform: rotate(-12deg); } 88% { transform: rotate(10deg); } 92% { transform: rotate(-6deg); } }
  @media (max-width: 859px) {
    .s-grid { grid-template-columns: 1fr; gap: 46px; } .sorteo { padding: 84px 0 130px; }
    .s-dias { gap: 6px; } .s-mueble { padding: 18px 10px 10px; }
  }
  @media (max-width: 520px) { .s-premios .pr { height: 66%; } .s-premios .fondue { height: 86%; } .cinta-sorteo .ir { display: none; } .s-num { font-size: 3rem; min-width: 92px; } .s-acc .btn { flex: 1 1 100%; } }
  `;
  document.head.appendChild(css);

  // ---------- contenido ----------
  const regalo = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C9 9 6.5 7.5 7.5 5S12 4.5 12 9c0-4.5 3.5-6.5 4.5-4S15 9 12 9z"/></svg>';
  const bombillas = [...Array(26)].map((_, i) => {
    const x = 20 + i * 47, t = (x % 300) / 300, y = 8 + 4 * 34 * t * (1 - t);
    return `<circle class="b" cx="${x}" cy="${(y + 9).toFixed(1)}" r="6.5" fill="${['#F4E31A', '#FF5A4F', '#7FD1FF', '#EE8F2E'][i % 4]}"/>`;
  }).join('');
  const numero = faltan > 0 ? faltan : faltan === 0 ? '¡Hoy!' : '';
  const cuenta = SORTEO.ganador ? `<div class="s-gana" role="status">${limpio(SORTEO.ganador)}</div>`
    : faltan >= 0 ? `<div class="s-cuenta"><span class="s-num${faltan === 0 ? ' txt' : ''}" id="sNum">${numero}</span><p>${faltan === 0 ? 'Hoy decimos quién gana' : faltan === 1 ? 'día para saber quién gana' : 'días para saber quién gana'}<small>Lo decimos el jueves 31 de diciembre.</small></p></div>`
    : '<p class="s-lead">El sorteo ha terminado. ¡Gracias a todos por participar!</p>';
  const dias = [...Array(30)].map((_, i) => {
    const n = i + 1, cl = n < diaHoy ? ' ab' : n === diaHoy ? ' ab hoy' : '';
    return `<button class="s-dia${cl}" data-n="${n}" aria-label="${n} de diciembre${n === diaHoy ? ', hoy' : ''}"><span class="in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${DENTRO[(i * 7) % DENTRO.length]}</svg></span><span class="fr"><b>${n}</b><i></i></span></button>`;
  }).join('');
  const waUrl = 'https://wa.me/34647784536?text=' + encodeURIComponent('Hola, os escribo desde la web. ¿Cómo participo en el sorteo de Navidad? ');
  sec.innerHTML = `
    <svg class="luces" viewBox="0 0 1200 74" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 8Q150 76 300 8T600 8" fill="none" stroke="none"/><path d="M0 8Q150 76 300 8Q450 76 600 8Q750 76 900 8Q1050 76 1200 8" fill="none" stroke="#05170F" stroke-width="3"/>${bombillas}</svg>
    <canvas aria-hidden="true"></canvas>
    <div class="wrap s-grid">
      <div class="s-txt">
        <span class="s-eye">${regalo}Sorteo de Navidad</span>
        <h2 id="t-sorteo"><span class="l"><span>El último cajón</span></span><span class="l"><span>del año lleva <em>premio</em></span></span></h2>
        <p class="s-lead">Este diciembre sorteamos <b>dos relojes y una fondue</b>.${faltan > 0 ? ' Cada día se abre un cajón y el 31 decimos quién gana.' : ''}</p>
        ${cuenta}
        ${faltan >= 0 && !SORTEO.ganador ? `<div class="s-como"><b>¿Cómo participo?</b>${limpio(SORTEO.participar)}</div>
        <div class="s-acc"><a class="btn btn-yellow" target="_blank" rel="noopener" href="${waUrl}" data-ev="fersaman-sorteo-whatsapp">Preguntar por WhatsApp</a>
        <a class="btn btn-light" href="#info" data-ev="fersaman-sorteo-donde">Dónde estamos</a></div>` : ''}
      </div>
      <div class="s-mueble"><span class="placa">DICIEMBRE · CAJÓN A CAJÓN</span>
        <div class="s-dias">${dias}</div>
        <button class="s-gran" data-n="31" aria-label="31 de diciembre: dos relojes y una fondue"><span class="in"><span class="rayos"></span><span class="s-premios">${reloj('#1B1A86')}${fondue}${reloj('#C9A43A')}</span></span>
          <span class="fr"><b>31 · Dos relojes y una fondue</b><i></i></span></button>
      </div>
    </div>
    <svg class="nieve-pie" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C150 4 300 60 480 34S820 6 960 32s180 22 240 2v36H0z" fill="#fff"/></svg>`;
  sec.hidden = false;
  if (cinta) {
    cinta.innerHTML = `${regalo}<span><b>Sorteo de Navidad:</b> dos relojes y una fondue. ${SORTEO.ganador ? 'Ya hay ganador.' : faltan > 0 ? 'El 31 de diciembre decimos quién gana.' : faltan === 0 ? '¡Hoy decimos quién gana!' : ''}</span><span class="ir">Ver el sorteo</span>`;
    cinta.hidden = false;
  }

  // ---------- los relojes van en hora ----------
  const agujas = () => {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date());
    const v = t => +p.find(x => x.type === t).value, h = v('hour') % 12, m = v('minute'), s = v('second');
    const gira = (c, g) => sec.querySelectorAll(c).forEach(e => { e.style.transform = `rotate(${g}deg)`; });
    gira('.m-h', h * 30 + m / 2); gira('.m-m', m * 6 + s / 10); gira('.m-s', s * 6);
  };
  agujas(); setInterval(agujas, 1000);

  // ---------- nieve (solo mientras se ve) ----------
  const cv = sec.querySelector('canvas'), cx = cv.getContext('2d');
  let copos = [], vis = false, W = 0, H = 0;
  const medir = () => { W = cv.width = sec.clientWidth; H = cv.height = sec.clientHeight; copos = [...Array(Math.min(110, Math.round(W / 11)))].map(() => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, v: .3 + Math.random() * .9, f: Math.random() * 6.3 })); };
  const nevar = t => {
    if (!vis) return;
    cx.clearRect(0, 0, W, H); cx.fillStyle = 'rgba(255,255,255,.6)'; cx.beginPath();
    copos.forEach(c => { c.y += c.v; if (c.y > H) { c.y = -4; c.x = Math.random() * W; } const x = c.x + Math.sin(t / 1400 + c.f) * 14; cx.moveTo(x + c.r, c.y); cx.arc(x, c.y, c.r, 0, 6.3); });
    cx.fill(); requestAnimationFrame(nevar);
  };
  medir(); addEventListener('resize', medir); addEventListener('load', medir);
  new IntersectionObserver(es => { const antes = vis; vis = es[es.length - 1].isIntersecting; if (vis && !antes) requestAnimationFrame(nevar); }).observe(sec);

  // ---------- tocar cajones ----------
  const confeti = (el, n) => {
    if (!window.gsap) return;
    const a = el.getBoundingClientRect(), b = sec.getBoundingClientRect(), x = a.left - b.left + a.width / 2, y = a.top - b.top + a.height * .3;
    for (let i = 0; i < n; i++) {
      const d = document.createElement('span'); d.className = 's-conf'; d.style.left = x + 'px'; d.style.top = y + 'px';
      d.style.background = ['#F4E31A', '#D3222A', '#fff', '#EE8F2E', '#7FD1FF'][i % 5]; sec.appendChild(d);
      const ang = Math.random() * 6.28, f = 60 + Math.random() * (n > 30 ? 260 : 110);
      gsap.timeline({ onComplete: () => d.remove() }).to(d, { x: Math.cos(ang) * f, y: Math.sin(ang) * f - 70, rotate: Math.random() * 500, duration: .7, ease: 'power2.out' }).to(d, { y: '+=170', opacity: 0, duration: 1, ease: 'power1.in' });
    }
  };
  const abrirGran = () => {
    const fr = sec.querySelector('.s-gran .fr'); if (!window.gsap) return;
    gsap.timeline().set(fr, { top: '0%', height: '100%', left: 0, right: 0 }).set('.s-premios .pr', { scale: .2, opacity: 0, y: 60 })
      .to(fr, { top: '68%', height: '52%', left: -8, right: -8, duration: .9, ease: 'back.out(1.1)' }, .15)
      .to('.s-premios .pr', { scale: 1, opacity: 1, y: 0, duration: .7, stagger: .13, ease: 'back.out(2)' }, .45)
      .call(() => confeti(sec.querySelector('.s-gran'), 46), null, .6);
  };
  const aviso = t => { if (typeof window.toast === 'function') window.toast(t); };
  sec.addEventListener('click', e => {
    const b = e.target.closest('[data-n]'); if (!b) return;
    const n = +b.dataset.n;
    if (n === 31) { abrirGran(); if (faltan > 0) aviso(`Faltan ${faltan} ${faltan === 1 ? 'día' : 'días'} para el sorteo`); return; }
    if (n > diaHoy) { b.classList.remove('s-no'); void b.offsetWidth; b.classList.add('s-no'); aviso(`Este cajón se abre el ${n} de diciembre`); return; }
    b.classList.toggle('ab'); if (b.classList.contains('ab')) confeti(b, n === diaHoy ? 26 : 12);
  });

  // ---------- animaciones al bajar ----------
  document.addEventListener('DOMContentLoaded', () => {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const abiertos = [...sec.querySelectorAll('.s-dia.ab')];
    abiertos.forEach(d => d.classList.remove('ab'));
    gsap.set('.s-gran .fr', { top: '0%', height: '100%', left: 0, right: 0 }); gsap.set('.s-premios .pr', { opacity: 0 });
    gsap.timeline({ scrollTrigger: { trigger: '.s-txt', start: 'top 78%' }, defaults: { ease: 'power3.out' } })
      .from('.s-eye', { scale: .5, opacity: 0, duration: .5, ease: 'back.out(2.5)' })
      .from('.sorteo h2 .l > span', { yPercent: 115, duration: .9, stagger: .12 }, '-=.2')
      .from('.sorteo .s-lead, .s-cuenta, .s-gana, .s-como, .s-acc', { y: 20, opacity: 0, duration: .6, stagger: .09 }, '-=.5')
      .from('#sNum', faltan > 0 ? { textContent: 31, duration: 1.2, snap: { textContent: 1 }, ease: 'power1.out' } : { scale: .6, duration: .6 }, '-=.7');
    gsap.timeline({ scrollTrigger: { trigger: '.s-mueble', start: 'top 72%' } })
      .from('.s-mueble', { y: 60, opacity: 0, duration: .8, ease: 'power3.out' })
      .from('.s-dia', { y: -16, opacity: 0, duration: .4, stagger: { each: .02, from: 'random' }, ease: 'power2.out', clearProps: 'all' }, '-=.4')
      .call(() => abiertos.forEach((d, i) => setTimeout(() => { d.classList.add('ab'); if (d.classList.contains('hoy')) confeti(d, 18); }, i * 70)));
    ScrollTrigger.create({ trigger: '.s-gran', start: 'top 80%', once: true, onEnter: () => gsap.delayedCall(.9, abrirGran) });
  });
})();
