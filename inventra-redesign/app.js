(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ic = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  box:'<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  truck:'<path d="M1 4h13v12H1zM14 8h4l3 3v5h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
  swap:'<path d="M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3"/>',
  chart:'<path d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  pal:'<circle cx="13.5" cy="6.5" r="1.3"/><circle cx="17.5" cy="10.5" r="1.3"/><circle cx="8.5" cy="7.5" r="1.3"/><circle cx="6.5" cy="12.5" r="1.3"/><path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4a4 4 0 0 0 4-4C21.4 6 17.2 2 12 2z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', down:'<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16"/>', back:'<path d="m15 18-6-6 6-6"/>'
};
const svg = (n, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ic[n]}</svg>`;

/* ── Datos de ejemplo (ficticios) ───────────────────────────────────────── */
const products = [
  {id:1,code:'INS-0001',name:'Harina de trigo 25 kg',unit:'saco',min:40,stock:112,active:true,w:'raw'},
  {id:2,code:'INS-0002',name:'Azúcar refinada',unit:'kg',min:200,stock:96,active:true,w:'raw'},
  {id:3,code:'INS-0003',name:'Mantequilla sin sal',unit:'kg',min:60,stock:74,active:true,w:'raw'},
  {id:4,code:'INS-0004',name:'Levadura seca',unit:'kg',min:15,stock:9,active:true,w:'raw'},
  {id:5,code:'INS-0005',name:'Empaque kraft 500 g',unit:'pza',min:1000,stock:2400,active:true,w:'raw'},
  {id:6,code:'INS-0006',name:'Esencia de vainilla',unit:'lt',min:8,stock:3,active:true,w:'raw'},
  {id:7,code:'INS-0007',name:'Cacao en polvo',unit:'kg',min:30,stock:0,active:false,w:'raw'},
  {id:8,code:'MER-0101',name:'Pan de caja integral',unit:'pza',min:80,stock:210,active:true,w:'sale'},
  {id:9,code:'MER-0102',name:'Galleta de avena (caja 12)',unit:'caja',min:50,stock:41,active:true,w:'sale'},
  {id:10,code:'MER-0103',name:'Brownie artesanal',unit:'pza',min:120,stock:305,active:true,w:'sale'},
  {id:11,code:'MER-0104',name:'Concha tradicional',unit:'pza',min:200,stock:0,active:false,w:'sale'},
];
const suppliers = [
  {name:'Molinos del Bajío S.A.',rfc:'MBA010203AB1',contact:'Laura Mendoza',phone:'442 555 0134',email:'ventas@molinosbajio.example',active:true},
  {name:'Distribuidora Aurea',rfc:'DAU990817XY2',contact:'Ricardo Salas',phone:'55 5550 0188',email:'pedidos@aurea.example',active:true},
  {name:'Empaques del Centro',rfc:'ECE120611QR9',contact:'Marta Ibarra',phone:'33 5550 0171',email:'contacto@empaquesc.example',active:true},
  {name:'Lácteos La Pradera',rfc:'LPR050914TT5',contact:'Jorge Vidal',phone:'81 5550 0109',email:'jvidal@pradera.example',active:false},
];
const nav = [
  ['', [['dashboard','Dashboard','grid']]],
  ['Catálogos', [['insumos','Insumos','box'],['mercancia','Mercancía','tag'],['proveedores','Proveedores','truck']]],
  ['Inventario', [['alertas','Alertas de stock','bell',1]]],
  ['Operación', [['prod','Producción','cog',1],['compras','Compras','bag',1],['ventas','Ventas','cart',1],['mov','Movimientos','swap',1]]],
  ['Análisis', [['rep','Reportes','chart',1]]],
  ['Administración', [['usuarios','Usuarios','users',1],['diseno','Sistema de diseño','pal']]],
];
const crumbs = {dashboard:['Inicio','Dashboard'],insumos:['Catálogos','Insumos'],mercancia:['Catálogos','Mercancía'],proveedores:['Catálogos','Proveedores'],producto:['Catálogos','Productos','Editar'],nuevo:['Catálogos','Productos','Nuevo'],diseno:['Administración','Sistema de diseño']};

/* ── Navegación ─────────────────────────────────────────────────────────── */
$('#nav').innerHTML = nav.map(([g, items]) => (g ? `<h6>${g}</h6>` : '') + items.map(([id, l, i, soon]) =>
  `<a href="#${id}" data-id="${id}" class="${soon ? 'soon' : ''}">${svg(i)}${l}${soon ? '<span class="tag">Pronto</span>' : ''}</a>`).join('')).join('');

const views = {dashboard, insumos:()=>catalog('raw'), mercancia:()=>catalog('sale'), proveedores, producto:form, nuevo:()=>form(), diseno:design};

function route() {
  const [name = 'dashboard', arg] = location.hash.slice(1).split('-');
  const key = views[name] ? name : 'dashboard';
  const draw = () => {
    const el = $('#content');
    el.innerHTML = `<div class="view" data-k="${key}">${views[key](arg)}</div>`;
    el.scrollTo?.(0, 0); window.scrollTo(0, 0);
    $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.id === (key === 'producto' || key === 'nuevo' ? 'insumos' : key)));
    const c = crumbs[key] || ['Inicio'];
    $('#crumb').innerHTML = c.map((x, i) => i === c.length - 1 ? `<b>${x}</b>` : `${x} <span aria-hidden="true">/</span> `).join('');
    document.title = `${c[c.length - 1]} · Inventra`;
    bind(key);
    closeMenu();
  };
  (document.startViewTransition && !reduce) ? document.startViewTransition(draw) : draw();
}
addEventListener('hashchange', route);

/* ── Vistas ─────────────────────────────────────────────────────────────── */
function dashboard() {
  const kpi = (l, v, sub, ico, pts, d) => `<div class="kpi spot"><div class="lbl">${l}<span class="ico">${svg(ico)}</span></div>
    <div class="val" data-count="${v}">0</div><div class="sub"><span class="${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}%</span> ${sub}</div>
    <svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".25"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs><path class="fill" d="M${pts} L100 40 L0 40Z"/><path d="M${pts}"/></svg></div>`;
  const low = products.filter(p => p.active && p.stock < p.min);
  return `<div class="page-head"><div><div class="eyebrow">Panel general</div><h1>Buenos días, Administrador</h1><p>Resumen operativo de inventario · actualizado hace 2 min</p></div>
    <a class="btn primary" href="#nuevo">${svg('plus')}Nuevo producto</a></div>
  <div class="grid g4" style="margin-bottom:16px">
    ${kpi('Insumos', 1284, 'vs. mes anterior', 'box', '0,30 20,26 40,28 60,16 80,18 100,6', 4.2)}
    ${kpi('OC pendientes', 18, 'vs. mes anterior', 'bag', '0,10 20,14 40,12 60,22 80,20 100,26', -6.1)}
    ${kpi('OV activas', 42, 'vs. mes anterior', 'cart', '0,32 20,24 40,26 60,14 80,16 100,8', 11.8)}
    ${kpi('Bajo stock mínimo', low.length, 'requieren atención', 'bell', '0,12 20,16 40,10 60,20 80,18 100,24', 2.0)}
  </div>
  <div class="grid g-main">
    <section class="panel spot"><div class="panel-head"><h2>Movimiento de inventario</h2><div class="legend"><span><i style="background:var(--accent)"></i>Entradas</span><span><i style="background:var(--info)"></i>Salidas</span></div></div>
      <div class="panel-body" style="position:relative">${chart()}<div class="tip" id="tip"></div></div></section>
    <section class="panel spot"><div class="panel-head"><h2>Alertas de stock</h2><a class="btn sm ghost" href="#alertas">Ver todas</a></div>
      <ul class="list">${low.slice(0, 4).map(p => `<li><span class="dot"></span><div class="t"><b>${p.name}</b><small>${p.stock} / ${p.min} ${p.unit}</small></div><div class="bar low"><i data-w="${Math.round(p.stock / p.min * 100)}"></i></div></li>`).join('')}</ul></section>
  </div>`;
}
function chart() {
  const a = [30, 44, 38, 62, 55, 80, 72, 96, 88, 110, 102, 128], b = [22, 30, 46, 40, 58, 52, 70, 64, 84, 78, 92, 100];
  const W = 640, H = 260, px = 40, py = 20, mx = 140;
  const X = i => px + i * (W - px - 10) / 11, Y = v => H - 30 - (v / mx) * (H - 30 - py);
  const path = s => s.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const m = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Entradas y salidas de inventario por mes, con tendencia creciente">
    <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
    ${[0, 35, 70, 105, 140].map(v => `<line class="grid-l" x1="${px}" x2="${W - 10}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${px - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
    ${m.map((t, i) => `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${t}</text>`).join('')}
    <path class="area" d="${path(a)} L${X(11)},${Y(0)} L${X(0)},${Y(0)}Z"/>
    <path class="ln b" d="${path(b)}"/><path class="ln a" d="${path(a)}"/>
    ${a.map((v, i) => `<rect class="hit" data-i="${i}" x="${X(i) - 22}" y="0" width="44" height="${H}" fill="transparent" data-t="${m[i]} · ${v} entradas · ${b[i]} salidas" data-x="${X(i) / W * 100}"/>`).join('')}
  </svg>`;
}
function catalog(w) {
  const t = w === 'raw' ? 'Insumos' : 'Mercancía';
  return `<div class="page-head"><div><div class="eyebrow">Catálogos</div><h1>${t}</h1><p>Gestiona ítems, unidades y niveles mínimos de stock.</p></div>
    <div style="display:flex;gap:10px"><button class="btn" data-toast="Exportación CSV simulada">${svg('down')}Exportar</button><a class="btn primary" href="#nuevo">${svg('plus')}Nuevo producto</a></div></div>
  <div class="tabs" role="tablist" id="tabs"><span class="pill"></span>
    <button role="tab" aria-selected="${w === 'raw'}" data-go="insumos">Insumos</button><button role="tab" aria-selected="${w === 'sale'}" data-go="mercancia">Mercancía</button></div>
  <div class="panel"><div class="toolbar"><label class="search" style="flex:1;max-width:340px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span class="sr">Filtrar</span><input id="filter" placeholder="Filtrar por código o nombre…"></label>
    <button class="chip" aria-pressed="true" data-f="all">Todos</button><button class="chip" aria-pressed="false" data-f="low">Bajo mínimo</button><button class="chip" aria-pressed="false" data-f="off">Inactivos</button></div>
    <div class="tw"><table><thead><tr><th>Código</th><th>Nombre</th><th>Unidad</th><th>Stock</th><th>Estado</th><th></th></tr></thead><tbody id="rows" data-w="${w}"></tbody></table></div>
    <div class="pager"><span id="count"></span><span>Página 1 de 1</span></div></div>`;
}
function rows(w, q = '', f = 'all') {
  const list = products.filter(p => p.w === w && (p.name + p.code).toLowerCase().includes(q.toLowerCase()) && (f === 'all' || (f === 'low' && p.active && p.stock < p.min) || (f === 'off' && !p.active)));
  $('#count').textContent = `${list.length} registro${list.length === 1 ? '' : 's'}`;
  $('#rows').innerHTML = list.length ? list.map((p, i) => {
    const low = p.active && p.stock < p.min;
    return `<tr style="--i:${i}"><td class="code">${p.code}</td><td class="pri">${p.name}</td><td>${p.unit}</td>
    <td>${p.stock} <span style="color:var(--text-3)">/ mín. ${p.min}</span></td>
    <td>${!p.active ? '<span class="badge b-off">Inactivo</span>' : low ? '<span class="badge b-warn">Bajo stock</span>' : '<span class="badge b-ok">Activo</span>'}</td>
    <td class="act"><a class="btn sm" href="#producto-${p.id}">Editar</a> <button class="btn sm ghost" data-toast="Eliminación simulada (pediría confirmación)">Eliminar</button></td></tr>`;
  }).join('') : `<tr><td colspan="6" class="empty">Sin resultados para este filtro.</td></tr>`;
}
function form(id) {
  const p = products.find(x => x.id == id) || {code:'',name:'',unit:'pza',min:'',active:true,w:'raw'};
  const edit = !!p.id;
  return `<div class="page-head"><div><div class="eyebrow">${edit ? 'Detalle' : 'Alta'}</div><h1>${edit ? p.name : 'Nuevo producto'}</h1><p>${edit ? 'Edita la ficha del producto y revisa su estado de inventario.' : 'Completa los datos para registrar un nuevo producto.'}</p></div><a class="btn" href="#insumos">${svg('back')}Volver al listado</a></div>
  <div class="detail"><form class="panel" id="pform" novalidate><div class="panel-head"><h2>Información general</h2><span class="muted">* obligatorio</span></div>
    <div class="panel-body form">
      <div class="field"><label for="f-code">Código <em>*</em></label><input id="f-code" required maxlength="50" value="${p.code}" style="font-family:Consolas,Menlo,monospace" aria-describedby="e-code"><div class="err-msg" id="e-code">El código es obligatorio.</div></div>
      <div class="field"><label for="f-w">Almacén <em>*</em></label><select id="f-w"><option value="raw" ${p.w === 'raw' ? 'selected' : ''}>Insumo</option><option value="sale" ${p.w === 'sale' ? 'selected' : ''}>Mercancía</option></select></div>
      <div class="field full"><label for="f-name">Nombre <em>*</em></label><input id="f-name" required value="${p.name}" aria-describedby="e-name"><div class="err-msg" id="e-name">El nombre es obligatorio.</div></div>
      <div class="field"><label for="f-unit">Unidad</label><input id="f-unit" value="${p.unit}"><div class="hint">pza, kg, lt, caja…</div></div>
      <div class="field"><label for="f-min">Stock mínimo</label><input id="f-min" type="number" min="0" value="${p.min}"><div class="hint">Genera alerta cuando el stock baja de este valor.</div></div>
      <div class="field full"><label for="f-desc">Descripción</label><textarea id="f-desc" placeholder="Notas internas, presentación, proveedor sugerido…"></textarea></div>
      <div class="field full"><label class="switch"><input type="checkbox" ${p.active ? 'checked' : ''}><span class="trk"></span><span>Producto activo</span></label></div>
    </div>
    <div class="actions"><a class="btn" href="#insumos">Cancelar</a><button class="btn primary" type="submit">Guardar cambios</button></div></form>
  <aside class="panel spot"><div class="panel-head"><h2>Estado de inventario</h2></div><div class="panel-body">
    ${edit ? `<div class="kpi-big" style="font-size:38px;font-weight:650;letter-spacing:-.02em" data-count="${p.stock}">0</div><div class="hint" style="margin:2px 0 16px">${p.unit} en existencia</div>
    <div class="bar" style="width:100%;height:8px"><i data-w="${Math.min(100, Math.round(p.stock / (p.min * 2 || 1) * 100))}"></i></div>
    <dl class="kv" style="margin-top:20px"><dt>Stock mínimo</dt><dd>${p.min}</dd><dt>Almacén</dt><dd>${p.w === 'raw' ? 'Insumos' : 'Mercancía'}</dd><dt>Último movimiento</dt><dd>Hoy, 09:14</dd><dt>Proveedor</dt><dd>${suppliers[0].name}</dd></dl>` : '<p class="hint">Las existencias se mostrarán aquí una vez creado el producto.</p>'}
  </div></aside></div>`;
}
function proveedores() {
  return `<div class="page-head"><div><div class="eyebrow">Catálogos</div><h1>Proveedores</h1><p>Directorio de proveedores y datos de contacto.</p></div><button class="btn primary" data-toast="Formulario de proveedor (maqueta)">${svg('plus')}Nuevo proveedor</button></div>
  <div class="panel"><div class="tw"><table><thead><tr><th>Nombre</th><th>RFC</th><th>Contacto</th><th>Teléfono</th><th>Estado</th><th></th></tr></thead><tbody>
  ${suppliers.map((s, i) => `<tr style="--i:${i}"><td class="pri">${s.name}<div class="hint" style="margin:0">${s.email}</div></td><td class="code">${s.rfc}</td><td>${s.contact}</td><td>${s.phone}</td><td><span class="badge ${s.active ? 'b-ok' : 'b-off'}">${s.active ? 'Activo' : 'Inactivo'}</span></td><td class="act"><button class="btn sm" data-toast="Edición simulada">Editar</button></td></tr>`).join('')}
  </tbody></table></div></div>`;
}
function design() {
  const sw = [['--bg','Fondo'],['--surface','Superficie'],['--accent','Acento oro'],['--accent-ink','Acento (texto)'],['--text','Texto'],['--text-3','Texto tenue'],['--ok','Éxito'],['--warn','Aviso'],['--err','Error'],['--info','Info']];
  return `<div class="page-head"><div><div class="eyebrow">Fundamentos</div><h1>Sistema de diseño</h1><p>Tokens, componentes y principios de la propuesta. Cambia de tema para ver ambas paletas.</p></div></div>
  <section class="panel" style="margin-bottom:16px"><div class="panel-head"><h2>Paleta</h2><span class="muted">Hereda el negro + oro (#a87c2a) y el texto crema (#f5efd8) de la app actual</span></div><div class="panel-body"><div class="swatches">
  ${sw.map(([v, n]) => `<div class="sw"><div style="background:var(${v})"></div><p><b>${n}</b><code>var(${v})</code></p></div>`).join('')}</div></div></section>
  <div class="grid" style="grid-template-columns:1fr 1fr">
  <section class="panel"><div class="panel-head"><h2>Botones y estados</h2></div><div class="panel-body" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <button class="btn primary">Primario</button><button class="btn">Secundario</button><button class="btn ghost">Fantasma</button>
    <span class="badge b-ok">Activo</span><span class="badge b-warn">Bajo stock</span><span class="badge b-err">Agotado</span><span class="badge b-off">Inactivo</span></div></section>
  <section class="panel"><div class="panel-head"><h2>Principios</h2></div><div class="panel-body"><dl class="kv" style="grid-template-columns:auto 1fr"><dt>Sobriedad</dt><dd style="text-align:left;font-weight:500">Oro solo como acento; superficies neutras.</dd><dt>Movimiento</dt><dd style="text-align:left;font-weight:500">Funcional, 300–700 ms, curva suave; respeta reduce-motion.</dd><dt>Accesibilidad</dt><dd style="text-align:left;font-weight:500">Contraste AA, foco visible, teclado completo.</dd><dt>Tipografía</dt><dd style="text-align:left;font-weight:500">Fuentes del sistema (sin cargas externas) con cifras tabulares.</dd></dl></div></section></div>`;
}

/* ── Interacciones ──────────────────────────────────────────────────────── */
function count(el) {
  const to = +el.dataset.count; if (reduce) { el.textContent = to.toLocaleString('es-MX'); return; }
  const t0 = performance.now(), d = 1100;
  (function tick(t) { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(to * e).toLocaleString('es-MX'); if (k < 1) requestAnimationFrame(tick); })(t0);
}
function bind(key) {
  $$('[data-count]').forEach(count);
  requestAnimationFrame(() => setTimeout(() => $$('[data-w]:not(tbody)').forEach(b => b.style.width = b.dataset.w + '%'), 80));
  $$('.spot').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--px', e.clientX - r.left + 'px'); c.style.setProperty('--py', e.clientY - r.top + 'px'); }));
  $$('[data-toast]').forEach(b => b.addEventListener('click', () => toast(b.dataset.toast)));
  if (key === 'insumos' || key === 'mercancia') {
    const w = $('#rows').dataset.w; let q = '', f = 'all';
    rows(w, q, f);
    $('#filter').addEventListener('input', e => { q = e.target.value; rows(w, q, f); });
    $$('.chip').forEach(c => c.addEventListener('click', () => { f = c.dataset.f; $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); rows(w, q, f); }));
    const tabs = $('#tabs'), pill = $('.pill', tabs), sel = $('[aria-selected="true"]', tabs);
    pill.style.width = sel.offsetWidth + 'px'; pill.style.transform = `translateX(${sel.offsetLeft - 4}px)`;
    $$('[data-go]', tabs).forEach(b => b.addEventListener('click', () => { pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 4}px)`; setTimeout(() => location.hash = '#' + b.dataset.go, 260); }));
  }
  if (key === 'dashboard') {
    const tip = $('#tip'), box = tip.parentElement;
    $$('.hit').forEach(h => { h.addEventListener('pointerenter', () => { tip.textContent = h.dataset.t; tip.style.left = `calc(${h.dataset.x}% - 60px)`; tip.style.top = '8px'; tip.style.opacity = 1; }); h.addEventListener('pointerleave', () => tip.style.opacity = 0); });
  }
  if (key === 'producto' || key === 'nuevo') {
    $('#pform').addEventListener('submit', e => {
      e.preventDefault(); let ok = true;
      ['code', 'name'].forEach(k => { const i = $('#f-' + k), bad = !i.value.trim(); i.setAttribute('aria-invalid', bad); if (bad) ok = false; });
      if (ok) { toast('Producto guardado correctamente'); setTimeout(() => location.hash = '#insumos', 700); } else $('[aria-invalid="true"]').focus();
    });
    $$('#pform input').forEach(i => i.addEventListener('input', () => i.removeAttribute('aria-invalid')));
  }
}
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toasts').append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2600);
}

/* Tema: respeta el sistema, persiste la elección y revela en círculo desde el botón */
$('#theme').addEventListener('click', e => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => { document.documentElement.dataset.theme = next; try { localStorage.setItem('inventra-theme', next); } catch (_) {} };
  const r = e.currentTarget.getBoundingClientRect();
  document.documentElement.style.setProperty('--tx', (r.left + r.width / 2) + 'px'); document.documentElement.style.setProperty('--ty', (r.top + r.height / 2) + 'px');
  (document.startViewTransition && !reduce) ? document.startViewTransition(apply) : apply();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', e => { try { if (localStorage.getItem('inventra-theme')) return; } catch (_) {} document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'; });

/* Resplandor de fondo + menú móvil + atajo "/" */
if (!reduce) addEventListener('pointermove', e => { const g = $('#glow').style; g.setProperty('--mx', e.clientX + 'px'); g.setProperty('--my', e.clientY * .6 + 'px'); });
const closeMenu = () => { $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); };
$('#burger').addEventListener('click', () => { $('#sidebar').classList.add('open'); $('#scrim').classList.add('show'); });
$('#scrim').addEventListener('click', closeMenu);
addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#gsearch').focus(); } if (e.key === 'Escape') closeMenu(); });

route();
})();
