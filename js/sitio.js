{
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
// 1. Encabezado: transparente sobre la foto, firme al bajar
const cabeza=$('.cabeza'), firme=()=>cabeza.classList.toggle('firme',scrollY>60);
addEventListener('scroll',firme,{passive:true}); firme();
$('.abrir').onclick=e=>{const a=$('.menu').classList.toggle('abierto');e.currentTarget.setAttribute('aria-expanded',a);if(a)cabeza.classList.add('firme')};
// 2. Mapa: convierte latitud y longitud en un punto del dibujo
const merc=g=>Math.log(Math.tan(Math.PI/4+g*Math.PI/360))*180/Math.PI;
const punto=p=>[(p.lng+74)*13,(merc(-21.4)-merc(p.lat))*13];
const irA=p=>`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;
const pines=(svg,lista,alTocar)=>{ $$('.pin',svg).forEach(x=>x.remove());
  svg.insertAdjacentHTML('beforeend',lista.map(p=>{const [x,y]=punto(p);return `<g class="pin" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.nombre}, ${p.lugar}"><title>${p.nombre} · ${p.lugar}</title><path d="M${x} ${y}c-9-13-13-18-13-25a13 13 0 0 1 26 0c0 7-4 12-13 25z" fill="${COLOR[p.ambiente]}" stroke="#fff" stroke-width="2.5"/><circle cx="${x}" cy="${y-25}" r="4.6" fill="#fff"/></g>`}).join(''));
  $$('.pin',svg).forEach(g=>{const f=()=>alTocar(g.dataset.id);g.onclick=f;g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}}}) };
const mini=$('#mapa-inicio');
if(mini){ pines(mini,PROYECTOS,id=>location.href='mapa.html#'+id);
  $('#n-proyectos').textContent=PROYECTOS.length; $('#n-provincias').textContent=new Set(PROYECTOS.map(p=>p.provincia)).size; }
// 3. Tira de proyectos con flechas
const tira=$('.tira');
if(tira){ tira.innerHTML=PROYECTOS.map(p=>`<article class="tarjeta"><img src="img/${p.foto}.jpg" alt=""><div><h3>${p.nombre}</h3><p>${p.lugar}, ${p.provincia}</p><p class="necesita">Le vendría bien: ${p.necesita}</p><a class="boton accion" href="donar.html#${p.id}" aria-label="Donar a ${p.nombre}">Donar</a><a href="mapa.html#${p.id}" aria-label="Conocer ${p.nombre}">Conocerlo</a></div></article>`).join('');
  $$('[data-mover]').forEach(b=>b.onclick=()=>tira.scrollBy({left:310*b.dataset.mover,behavior:'smooth'})); }
// 4. Página del mapa: filtros, lista y pines van juntos
const grande=$('#mapa-grande');
if(grande){ let amb='Todos'; const prov=$('#provincia');
  prov.innerHTML='<option value="">Todas las provincias</option>'+[...new Set(PROYECTOS.map(p=>p.provincia))].sort().map(x=>`<option>${x}</option>`).join('');
  const marcar=(id,ir)=>{ $$('.pin,.ficha').forEach(x=>x.classList.toggle('activo',x.dataset.id==id)); if(ir) $(`.ficha[data-id="${id}"]`)?.scrollIntoView({behavior:'smooth',block:'center'}) };
  const dibujar=()=>{ const l=PROYECTOS.filter(p=>(amb=='Todos'||p.ambiente==amb)&&(!prov.value||p.provincia==prov.value));
    pines(grande,l,id=>marcar(id,true));
    $('.lista').innerHTML=l.map(p=>`<article class="ficha" data-id="${p.id}"><img src="img/${p.foto}.jpg" alt=""><div><span class="amb" style="background:${{Selva:'#B5CC9C',Monte:'#E9B9A5','Río':'#EBD3B8',Pastizal:'#D3DDAD'}[p.ambiente]}">${p.ambiente}</span><h3>${p.nombre}</h3><p>${p.lugar}, ${p.provincia} · ${p.edades}</p><p>${p.texto}</p><div class="enlaces" style="padding:0"><a class="donale" href="donar.html#${p.id}">Donar</a>${(e=>e?`<a href="experiencia.html#${e.id}">Próxima experiencia</a>`:'')(EXPERIENCIAS.find(e=>e.proyecto==p.id))}<a href="${irA(p)}" target="_blank" rel="noopener">Cómo llegar</a><button data-ver="${p.id}">Ver en el mapa</button></div></div></article>`).join('')||'<p>No hay proyectos con ese filtro. Probá con otro ambiente o provincia.</p>';
    $('#cuantos').textContent=l.length==1?'1 proyecto':l.length+' proyectos';
    $$('[data-ver]').forEach(b=>b.onclick=()=>{marcar(b.dataset.ver);grande.scrollIntoView({behavior:'smooth',block:'center'})}) };
  $$('[data-amb]').forEach(b=>b.onclick=()=>{amb=b.dataset.amb;$$('[data-amb]').forEach(x=>x.setAttribute('aria-pressed',x==b));dibujar()});
  prov.onchange=dibujar; dibujar(); const desde=()=>{const id=location.hash.slice(1);if(!PROYECTOS.some(p=>p.id==id))return;if(!$(`.ficha[data-id="${id}"]`)){prov.value='';$('[data-amb="Todos"]').click()}marcar(id,true)}; desde(); addEventListener('hashchange',desde); }
// 5. Experiencias: mapa, lista y detalle. Al elegir una, las tres partes se marcan juntas
const mapaExp=$('#mapa-exp');
if(mapaExp){
  const TODAS=EXPERIENCIAS.map(e=>({...PROYECTOS.find(p=>p.id==e.proyecto),proy:PROYECTOS.find(p=>p.id==e.proyecto).nombre,...e})).sort((a,b)=>a.fecha<b.fecha?-1:1);
  const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'], MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const dia=e=>{const [a,m,d]=e.fecha.split('-').map(Number);return{d,mes:MESES[m-1],sem:DIAS[new Date(a,m-1,d).getDay()]}};
  const fProv=$('#x-provincia'), fEdad=$('#x-edad'), fMes=$('#x-mes'), det=$('#detalle'), form=$('#x-form'), chico=matchMedia('(max-width:1040px)');
  const opciones=(sel,txt,l)=>sel.innerHTML=`<option value="">${txt}</option>`+l.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
  opciones(fProv,'Todas las provincias',[...new Set(TODAS.map(e=>e.provincia))].sort().map(x=>[x,x]));
  opciones(fMes,'Cualquier mes',[...new Set(TODAS.map(e=>e.fecha.slice(0,7)))].map(x=>[x,MESES[x.slice(5)-1]]));
  let tipo='Todas', elegida=null, lista=[];
  const mostrar=e=>{ const f=dia(e);
    $('#d-cuerpo').innerHTML=`<img src="img/${e.foto}.jpg" alt=""><div class="d-texto"><p class="d-etiquetas"><span>${e.tipo}</span><span>${e.ambiente}</span></p><h2>${e.nombre}</h2><p>Organiza <a href="mapa.html#${e.proyecto}">${e.proy}</a></p>
      <dl><div><dt>Cuándo</dt><dd>${f.sem} ${f.d} de ${f.mes}</dd></div><div><dt>Horario</dt><dd>${e.hora}</dd></div><div><dt>Lugar</dt><dd>${e.punto}, ${e.lugar}, ${e.provincia}</dd></div><div><dt>Edades</dt><dd>${e.edades[0]} a ${e.edades[1]} años, con una persona adulta</dd></div><div><dt>Cupo</dt><dd>${e.cupo} chicos</dd></div><div><dt>Aporte</dt><dd>${e.aporte}</dd></div></dl>
      <h3>Qué vamos a hacer</h3><p>${e.texto}</p><ul class="horas">${e.momentos.map(([h,t])=>`<li><b>${h}</b>${t}</li>`).join('')}</ul>
      <h3>Qué llevar</h3><p>${e.llevar}</p><h3>¿Y si llueve?</h3><p>${e.clima}</p></div>`;
    $('#d-llegar').href=irA(e); $('#d-donar').href='donar.html#'+e.proyecto; $('#x-cual').textContent=`${e.nombre}, ${f.sem.toLowerCase()} ${f.d} de ${f.mes}`; };
  const elegir=(id,ir)=>{ const e=lista.find(x=>x.id==id); if(!e)return; const cambia=elegida!=id; elegida=id;
    $$('.opcion').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id==id));
    $$('.pin',mapaExp).forEach(x=>x.classList.toggle('activo',x.dataset.id==id)); mapaExp.append($('.pin.activo',mapaExp));
    if(cambia){mostrar(e);form.hidden=true;$('.aviso',form).hidden=true;$('#d-anotar').hidden=false;$('#d-rollo').scrollTop=0;
      det.classList.remove('cambia');void det.offsetWidth;det.classList.add('cambia')}
    if(ir){try{history.replaceState(null,'','#'+id)}catch(x){} if(chico.matches)det.scrollIntoView({behavior:'smooth',block:'start'})} };
  const filtrar=()=>{ const [a,b]=(fEdad.value||'0-99').split('-').map(Number);
    lista=TODAS.filter(e=>(tipo=='Todas'||e.tipo==tipo)&&(!fProv.value||e.provincia==fProv.value)&&(!fMes.value||e.fecha.startsWith(fMes.value))&&e.edades[0]<=b&&e.edades[1]>=a);
    $('#x-lista').innerHTML=lista.map(e=>{const f=dia(e);return `<button class="opcion" data-id="${e.id}" aria-pressed="false" aria-controls="detalle"><span class="dia">${f.sem.slice(0,3)}<b>${f.d}</b>${f.mes.slice(0,3)}</span><span><strong>${e.nombre}</strong>${e.lugar}, ${e.provincia}<br>${e.tipo} · ${e.edades[0]} a ${e.edades[1]} años</span></button>`}).join('');
    $$('.opcion').forEach(b=>b.onclick=()=>elegir(b.dataset.id,true));
    pines(mapaExp,lista,id=>elegir(id,true));
    $('#x-cuantas').textContent=lista.length==1?'1 experiencia':lista.length+' experiencias';
    const hay=lista.length>0; $('#x-nada').hidden=hay; det.hidden=!hay;
    $('#x-limpiar').hidden=tipo=='Todas'&&!fProv.value&&!fEdad.value&&!fMes.value;
    if(hay)elegir(lista.some(e=>e.id==elegida)?elegida:lista[0].id,false); else elegida=null };
  const ponerTipo=t=>{tipo=t;$$('[data-tipo]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tipo==t))};
  const limpiar=()=>{ponerTipo('Todas');fProv.value=fEdad.value=fMes.value='';filtrar()};
  $$('[data-tipo]').forEach(b=>b.onclick=()=>{ponerTipo(b.dataset.tipo);filtrar()});
  [fProv,fEdad,fMes].forEach(x=>x.onchange=filtrar); $$('[data-limpiar]').forEach(b=>b.onclick=limpiar);
  $('#d-anotar').onclick=ev=>{form.hidden=false;ev.currentTarget.hidden=true;const r=$('#d-rollo');
    if(chico.matches)form.scrollIntoView({behavior:'smooth',block:'start'});else r.scrollTo({top:form.offsetTop-20,behavior:'smooth'});$('#x-nombre').focus({preventScroll:true})};
  $('#d-volver').onclick=()=>$('#x-lista').scrollIntoView({behavior:'smooth',block:'start'});
  filtrar();
  const desde=()=>{const id=location.hash.slice(1);if(!TODAS.some(e=>e.id==id))return;if(!lista.some(e=>e.id==id))limpiar();elegir(id,true)}; desde(); addEventListener('hashchange',desde);
}
// 6. Donar: el proyecto elegido, el monto y la frecuencia se ven en el botón y en la ficha de al lado
const donar=$('#f-donar');
if(donar){
  const FONDO={id:'fondo-comun',nombre:'Fondo común',lugar:'Para toda la red',foto:'manos',texto:'Se reparte entre los proyectos según lo que cada uno necesita en el momento.'};
  const TODOS=[FONDO,...PROYECTOS], plata=n=>'$'+Number(n).toLocaleString('es-AR'), otro=$('#o-monto');
  $('.a-quien').innerHTML=TODOS.map((p,i)=>`<label><input type="radio" name="quien" value="${p.id}"${i==1?' checked':''}><span><img src="img/${p.foto}.jpg" alt=""><span><strong>${p.nombre}</strong>${p.provincia||p.lugar}</span></span></label>`).join('');
  const ver=()=>{ const f=new FormData(donar), p=TODOS.find(x=>x.id==f.get('quien')), esOtro=f.get('monto')=='otro', n=esOtro?otro.value:f.get('monto');
    $('#l-monto').hidden=!esOtro; otro.required=esOtro;
    $('#o-boton').textContent=`Donar ${n?plata(n)+' ':''}${f.get('cada')=='mes'?'por mes ':''}${p==FONDO?'al fondo común':'a '+p.nombre}`;
    if($('#elegido').dataset.id!=p.id){ $('#elegido').dataset.id=p.id;
      $('#elegido').innerHTML=`<img src="img/${p.foto}.jpg" alt=""><div><h2>${p.nombre}</h2><p>${p.lugar}${p.provincia?', '+p.provincia:''}</p><p>${p.texto}</p>${p.necesita?`<p class="necesita">Le vendría bien: ${p.necesita}</p><p><a href="mapa.html#${p.id}">Verlo en el mapa</a></p>`:''}</div>`; } };
  donar.addEventListener('input',ver); donar.addEventListener('reset',()=>setTimeout(ver));
  const desde=()=>{const x=$(`[name=quien][value="${CSS.escape(location.hash.slice(1))}"]`);if(x)x.checked=true;ver()}; desde(); addEventListener('hashchange',desde);
}
// 7. Formularios: en el boceto no mandan nada
$$('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.reset();const a=$('.aviso',f);a.hidden=false;a.scrollIntoView({block:'nearest'})});
}
