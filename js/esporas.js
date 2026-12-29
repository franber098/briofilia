// ESPORAS: vuelan por todo el sitio. Cada sección tiene un <canvas class="esporas"> (una hoja donde JavaScript pinta cuadro por cuadro).
// data-ruta="x1,y1,x2,y2": de dónde a dónde cruzan, en % de la sección. data-colores y data-cantidad: cómo y cuántas.
// En la portada (data-portada) salen de la cápsula de la briófita y suben cruzando la foto en diagonal.
{
const FORMAS = [["M68.2 18.9C67.5 18.2 67.3 17.7 67.7 17.3C68.4 16.7 70.4 17.9 70.4 18.9C70.4 19.8 69.2 19.8 68.2 18.9Z", 68.8, 18.2], ["M79.9 18.8C79.1 17.8 79.6 17.3 81.2 17.3C82.3 17.3 82.9 17.7 82.9 18.4C82.9 19.5 80.6 19.8 79.9 18.8Z", 81.0, 18.6], ["M48.4 17.8C48.0 17.3 48.3 16.1 48.9 15.4C50.1 14.1 51.9 14.2 52.0 15.6C52.2 17.2 49.3 18.9 48.4 17.8Z", 50.1, 16.5], ["M71.8 13.7C70.9 12.5 71.5 11.8 73.0 12.0L73.9 12.2L73.8 13.1C73.7 14.4 72.6 14.7 71.8 13.7Z", 72.4, 13.2], ["M84.6 13.5C84.3 12.6 85.7 11.2 86.7 11.4C88.0 11.5 86.8 13.8 85.5 13.8C85.0 13.8 84.7 13.7 84.6 13.5Z", 86.2, 12.5], ["M61.7 13.1C61.2 12.4 62.0 9.9 62.7 9.9C63.3 9.9 63.6 10.3 63.6 11.4C63.6 13.0 62.5 14.0 61.7 13.1Z", 62.4, 11.9], ["M107.6 12.3C107.1 11.3 109.6 9.9 110.5 10.7C111.0 11.3 110.7 11.9 109.9 12.3C108.8 12.9 107.9 12.9 107.6 12.3Z", 109.0, 11.4], ["M44.5 11.6C43.7 10.4 44.1 8.8 45.3 8.8C46.0 8.8 46.3 9.2 46.3 10.3C46.3 12.1 45.3 12.8 44.5 11.6Z", 45.0, 10.8], ["M97.4 10.4C96.7 10.0 96.6 9.9 96.6 9.0C96.6 7.5 98.7 7.1 100.0 8.4C101.7 10.1 99.6 11.7 97.4 10.4Z", 99.2, 9.4], ["M116.9 9.7C116.4 9.2 116.5 8.8 117.1 8.8C117.8 8.8 118.1 9.1 118.1 9.6C118.1 10.2 117.5 10.3 116.9 9.7Z", 117.2, 9.6], ["M53.5 9.6C53.5 9.1 54.8 8.2 55.5 8.3C56.2 8.3 56.4 9.1 55.8 9.6C55.3 10.0 53.5 10.0 53.5 9.6Z", 55.0, 9.1], ["M76.4 6.5C76.0 6.2 76.1 5.9 76.7 5.3C77.8 4.2 79.4 4.4 79.4 5.6C79.4 6.4 77.0 7.2 76.4 6.5Z", 77.7, 5.7], ["M84.8 5.5C84.3 4.6 86.0 2.5 87.2 2.5C88.5 2.5 89.1 4.0 88.3 5.0C87.5 6.0 85.2 6.3 84.8 5.5Z", 86.7, 4.4], ["M51.5 4.9C49.5 2.8 53.2 -1.5 55.2 0.5C56.0 1.3 55.2 4.1 54.0 5.1C53.4 5.5 51.9 5.4 51.5 4.9Z", 52.8, 2.0], ["M65.7 4.2C64.2 3.2 64.3 2.6 66.3 2.0C67.4 1.6 68.6 2.0 69.0 2.9C70.0 4.8 67.9 5.7 65.7 4.2Z", 67.1, 3.7]].map(([d,x,y])=>({forma:new Path2D(d),x,y}));
// ---- Lo que podés tocar ----
const TAMANO=[2.2,5.2];         // de la espora más chica a la más grande
const CRUCE=[11,19];            // segundos que tarda en cruzar la foto de la portada
const CRUCE_LENTO=[26,46];      // segundos que tarda en cruzar las otras secciones
const HASTA=[.97,.07];          // dónde terminan en la foto: 97% del ancho, a 7% del borde de arriba
// ----------------------------
const raiz=document.documentElement, sinMov=matchMedia('(prefers-reduced-motion:reduce)');
let quieto=false; try{quieto=localStorage.getItem('briofilia-quieto')=='1'}catch(e){}
const mezcla=(a,b,t)=>a+(b-a)*t, tramo=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
const hojas=[...document.querySelectorAll('canvas.esporas')].map((lienzo,k)=>{
  let s=k*977+13; const azar=(a,b)=>{s=(s*16807)%2147483647;return a+(b-a)*s/2147483647}; azar(0,1);
  const portada='portada' in lienzo.dataset, colores=lienzo.dataset.colores.split(','), n=+lienzo.dataset.cantidad, [r0,r1]=portada?CRUCE:CRUCE_LENTO;
  const nube=Array.from({length:n},(_,i)=>({f:FORMAS[i%FORMAS.length],color:colores[i%colores.length],z:mezcla(TAMANO[0],TAMANO[1],Math.pow(azar(0,1),1.8)),
    dura:azar(r0,r1),desde:(i+azar(0,1))/n,lado:azar(-1,1)+azar(-.5,.5),onda:azar(5,16),ritmo:azar(.4,1),fase:azar(0,6.3),giro:azar(-.7,.7)}));
  return {lienzo,c:lienzo.getContext('2d'),portada,nube,ve:false,ruta:(lienzo.dataset.ruta||'').split(',').map(Number)} });
const medir=h=>{ const L=h.lienzo, d=Math.min(devicePixelRatio||1,1.5), W=L.clientWidth, H=L.clientHeight; if(!W)return;
  L.width=W*d; L.height=H*d; h.c.setTransform(d,0,0,d,0,0); h.W=W; h.H=H; h.chico=W<760;
  if(h.portada){ const o=L.getBoundingClientRect(), b=document.querySelector('.briofita').getBoundingClientRect(), f=L.parentElement.querySelector('.foto');
    const x=b.left-o.left+b.width*.555, y=b.top-o.top+b.height*.03, fx=f.offsetLeft, fw=f.offsetWidth, fh=h.chico?f.offsetHeight:H;
    h.a=[x,y]; h.b=[fx+fw*HASTA[0], fh*HASTA[1]]; h.m=[mezcla(x,h.b[0],.6),mezcla(y,h.b[1],h.chico?.25:-.1)]; h.ancho=h.chico?.13:.12;
    const T=L.parentElement.querySelector('h1'), g=document.createRange(); g.selectNodeContents(T); const q=g.getBoundingClientRect(); h.titulo=[q.left-o.left,q.top-o.top,q.right-o.left,q.bottom-o.top] }
  else { const [x,y,u,v]=h.ruta; h.a=[W*x/100,H*y/100]; h.b=[W*u/100,H*v/100]; h.m=[(h.a[0]+h.b[0])/2,mezcla(h.a[1],h.b[1],.38)]; h.ancho=.2;
    // dónde hay texto: ahí las esporas se desvanecen para que se lea bien
    const o=L.getBoundingClientRect(); h.textos=[...L.parentElement.querySelectorAll('h1,h2,h3,p,.boton')].map(e=>{const r=e.getBoundingClientRect();return[r.left-o.left,r.top-o.top,r.right-o.left,r.bottom-o.top]}) } };
const pintar=(h,t)=>{ const {c,W,H,a,b,m,nube}=h; if(!W)return; c.clearRect(0,0,W,H);
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]), nx=-(b[1]-a[1])/L, ny=(b[0]-a[0])/L, K=h.chico?.72:1;
  for(const e of nube){ const u=(e.desde+t/e.dura)%1, q=1-u;
    const abre=h.portada?.05+.95*Math.pow(u,.8):1, lado=e.lado*h.ancho*L*abre*.7, on=Math.sin(t*e.ritmo+e.fase)*e.onda*Math.min(1,u*5);
    const x=q*q*a[0]+2*q*u*m[0]+u*u*b[0]+nx*(lado+on), y=q*q*a[1]+2*q*u*m[1]+u*u*b[1]+ny*(lado+on)+Math.cos(t*e.ritmo*.8+e.fase)*e.onda*.4;
    const z=e.z*K*(h.portada?mezcla(.55,1.25,tramo(u,0,.4))*tramo(u,0,.03)*(1-tramo(u,.9,1)):1); if(z<.05)continue;
    let ve=1; if(!h.portada)for(const [x1,y1,x2,y2] of h.textos){const d=Math.hypot(Math.max(x1-x,0,x-x2),Math.max(y1-y,0,y-y2));if(d<34)ve=Math.min(ve,tramo(d,10,34))} if(!ve)continue;
    c.save(); c.globalAlpha=ve; c.translate(x,y); c.rotate(e.fase+e.giro*t); c.scale(z,z); c.translate(-e.f.x,-e.f.y); if(h.portada){ // detrás del título van verdes, como la planta: claras parecerían tildes
      const [x1,y1,x2,y2]=h.titulo, k=tramo(Math.hypot(Math.max(x1-x,0,x-x2),Math.max(y1-y,0,y-y2)),14,60);
      if(k<1){c.fillStyle='#3F5A32';c.fill(e.f.forma)} c.globalAlpha=k }
    c.fillStyle=e.color; c.fill(e.f.forma); c.restore() } };
let t=40, antes=0, andando=false;
const parado=()=>quieto||sinMov.matches, todas=()=>hojas.forEach(h=>{if(h.ve)pintar(h,t)});
const paso=ahora=>{ if(parado()||document.hidden||!hojas.some(h=>h.ve)){andando=false;return}
  t+=Math.min(.05,(ahora-antes)/1000||0); antes=ahora; if(!raiz.classList.contains('con-intro')||raiz.classList.contains('intro-abre'))todas(); requestAnimationFrame(paso) };
const seguir=()=>{ if(!andando&&!parado()){andando=true;antes=performance.now();requestAnimationFrame(paso)} };
const mira=new IntersectionObserver(l=>{l.forEach(e=>{const h=hojas.find(x=>x.lienzo==e.target);h.ve=e.isIntersecting;if(h.ve){medir(h);pintar(h,t)}});seguir()},{rootMargin:'80px'});
hojas.forEach(h=>mira.observe(h.lienzo));
const cambio=new ResizeObserver(l=>l.forEach(e=>{const h=hojas.find(x=>x.lienzo==e.target);medir(h);if(h.ve)pintar(h,t)})); hojas.forEach(h=>cambio.observe(h.lienzo));
document.addEventListener('visibilitychange',seguir);
// Botón del pie: frena o suelta todo lo que se mueve
const boton=document.querySelector('[data-quieto]'), poner=()=>{raiz.classList.toggle('quieto',quieto);boton.setAttribute('aria-pressed',quieto);boton.textContent=quieto?'Activar el movimiento':'Pausar el movimiento'};
boton.onclick=()=>{quieto=!quieto;try{localStorage.setItem('briofilia-quieto',quieto?'1':'0')}catch(e){}poner();seguir()}; poner();
window.esporasBriofilia={poner:x=>{t=x;todas()}};
}
