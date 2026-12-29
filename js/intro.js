// INTRO: la briófita del logo crece, suelta esporas y una de ellas se abre en la página.
// Se dibuja en un <canvas> (una hoja en blanco sobre la que JavaScript pinta cuadro por cuadro).
{
const PLANTA = new Path2D("M39.4 114.3C35.4 113.1 27.8 110.4 27.1 110.0C25.7 109.1 25.6 107.0 26.8 105.7C27.5 104.8 28.0 104.7 33.1 103.6C37.4 102.7 38.1 102.4 38.7 101.2C39.9 98.9 39.2 98.0 35.0 96.3C30.4 94.4 29.3 94.3 26.8 95.8C23.3 97.9 12.1 104.4 11.5 104.7C10.7 105.0 3.7 106.4 2.7 106.4C1.0 106.4 -0.3 104.7 0.3 103.1C0.6 102.2 3.2 98.0 4.9 95.5C6.4 93.4 6.9 93.1 9.8 92.6C16.9 91.3 19.9 90.7 20.4 90.4C21.2 90.0 21.8 89.1 22.7 86.6C23.7 83.7 23.7 83.6 22.5 75.4C21.4 68.0 21.3 67.9 19.5 65.5C18.5 64.1 17.9 63.8 15.8 63.5C13.8 63.3 13.9 63.3 10.6 59.4C6.9 55.2 6.8 54.9 6.8 53.5C6.8 50.1 7.4 49.4 9.7 49.4C13.0 49.4 12.9 49.4 16.9 54.0C20.1 57.9 20.0 57.5 20.0 60.2C20.0 62.7 19.9 62.7 21.8 65.1C23.3 67.1 23.5 67.7 24.2 71.3C24.5 73.0 24.8 74.4 24.8 74.5C24.9 74.6 25.1 76.2 25.4 78.2C26.0 82.4 26.2 82.8 27.6 84.3C29.8 86.6 32.2 86.5 33.5 84.0C35.1 80.9 35.7 77.4 35.2 74.9C34.9 73.5 33.2 61.9 32.9 59.1C32.6 56.3 32.7 55.5 34.4 46.8C35.1 42.9 35.1 41.9 34.2 39.8C33.0 37.4 33.1 37.2 35.0 31.4C37.0 25.3 38.9 20.0 39.4 19.3C40.1 18.2 40.6 18.2 44.0 19.3C49.2 20.8 49.2 20.8 45.4 32.1C42.6 40.6 42.8 40.2 40.2 41.9C38.5 43.1 38.2 43.6 37.7 46.3C37.4 47.5 36.9 50.2 36.5 52.3C35.9 55.2 35.8 56.4 35.9 57.5C36.0 58.9 38.0 73.0 38.2 73.7C38.2 73.8 38.4 74.9 38.6 76.1C39.0 79.0 41.7 88.2 42.5 89.4C43.3 90.6 44.6 90.2 45.5 88.6C46.1 87.4 46.4 86.2 47.5 79.0C49.7 66.1 49.5 66.9 52.0 63.7C54.4 60.6 54.6 60.1 54.5 57.6C54.3 54.9 54.4 54.6 57.0 51.5C62.5 44.8 62.3 45.0 65.2 44.6C68.4 44.2 69.0 44.7 69.4 48.2C69.6 50.8 69.6 50.8 67.8 53.1C62.3 59.9 60.9 61.3 59.6 61.3C57.1 61.3 55.9 62.0 54.1 64.5C51.9 67.6 52.0 67.3 50.1 79.5C49.7 82.1 49.3 84.8 49.2 85.4C48.8 87.2 48.9 88.0 49.7 90.7C50.7 94.4 51.5 95.5 53.1 95.5C53.6 95.5 57.8 94.1 62.8 92.3C66.6 91.0 68.3 91.1 69.7 92.9C69.9 93.1 70.9 94.0 71.9 94.8C79.0 100.8 80.7 102.5 80.7 103.7C80.7 106.1 79.2 106.6 75.4 105.6C61.5 102.1 61.4 102.0 59.7 103.0C59.2 103.3 56.2 105.4 53.1 107.6C41.9 115.8 42.9 115.3 39.4 114.3Z");
// Las esporas son las mismas del logo: [dibujo, centro x, centro y]
const ESPORAS = [["M68.2 18.9C67.5 18.2 67.3 17.7 67.7 17.3C68.4 16.7 70.4 17.9 70.4 18.9C70.4 19.8 69.2 19.8 68.2 18.9Z", 68.8, 18.2], ["M79.9 18.8C79.1 17.8 79.6 17.3 81.2 17.3C82.3 17.3 82.9 17.7 82.9 18.4C82.9 19.5 80.6 19.8 79.9 18.8Z", 81.0, 18.6], ["M48.4 17.8C48.0 17.3 48.3 16.1 48.9 15.4C50.1 14.1 51.9 14.2 52.0 15.6C52.2 17.2 49.3 18.9 48.4 17.8Z", 50.1, 16.5], ["M71.8 13.7C70.9 12.5 71.5 11.8 73.0 12.0L73.9 12.2L73.8 13.1C73.7 14.4 72.6 14.7 71.8 13.7Z", 72.4, 13.2], ["M84.6 13.5C84.3 12.6 85.7 11.2 86.7 11.4C88.0 11.5 86.8 13.8 85.5 13.8C85.0 13.8 84.7 13.7 84.6 13.5Z", 86.2, 12.5], ["M61.7 13.1C61.2 12.4 62.0 9.9 62.7 9.9C63.3 9.9 63.6 10.3 63.6 11.4C63.6 13.0 62.5 14.0 61.7 13.1Z", 62.4, 11.9], ["M107.6 12.3C107.1 11.3 109.6 9.9 110.5 10.7C111.0 11.3 110.7 11.9 109.9 12.3C108.8 12.9 107.9 12.9 107.6 12.3Z", 109.0, 11.4], ["M44.5 11.6C43.7 10.4 44.1 8.8 45.3 8.8C46.0 8.8 46.3 9.2 46.3 10.3C46.3 12.1 45.3 12.8 44.5 11.6Z", 45.0, 10.8], ["M97.4 10.4C96.7 10.0 96.6 9.9 96.6 9.0C96.6 7.5 98.7 7.1 100.0 8.4C101.7 10.1 99.6 11.7 97.4 10.4Z", 99.2, 9.4], ["M116.9 9.7C116.4 9.2 116.5 8.8 117.1 8.8C117.8 8.8 118.1 9.1 118.1 9.6C118.1 10.2 117.5 10.3 116.9 9.7Z", 117.2, 9.6], ["M53.5 9.6C53.5 9.1 54.8 8.2 55.5 8.3C56.2 8.3 56.4 9.1 55.8 9.6C55.3 10.0 53.5 10.0 53.5 9.6Z", 55.0, 9.1], ["M76.4 6.5C76.0 6.2 76.1 5.9 76.7 5.3C77.8 4.2 79.4 4.4 79.4 5.6C79.4 6.4 77.0 7.2 76.4 6.5Z", 77.7, 5.7], ["M84.8 5.5C84.3 4.6 86.0 2.5 87.2 2.5C88.5 2.5 89.1 4.0 88.3 5.0C87.5 6.0 85.2 6.3 84.8 5.5Z", 86.7, 4.4], ["M51.5 4.9C49.5 2.8 53.2 -1.5 55.2 0.5C56.0 1.3 55.2 4.1 54.0 5.1C53.4 5.5 51.9 5.4 51.5 4.9Z", 52.8, 2.0], ["M65.7 4.2C64.2 3.2 64.3 2.6 66.3 2.0C67.4 1.6 68.6 2.0 69.0 2.9C70.0 4.8 67.9 5.7 65.7 4.2Z", 67.1, 3.7]].map(([d,x,y])=>({forma:new Path2D(d),x,y}));

// ---- Lo que podés tocar ----
const FONDO='#F8F1E7', MUSGO='#51733D', TALLO='#A8402B', TIRA='#C9D69B';
const COLORES=['#A8402B','#51733D','#4CC7B8','#8FAE57','#6B4430','#CF8A70'];
const CANTIDAD=110;                                   // cuántas esporas salen
const CRECE=.4, SUELTA=2, SUBE=2.75, ABRE=4.95, FIN=6.4;  // en qué segundo pasa cada cosa
// ----------------------------

const caja=document.getElementById('intro'), lienzo=caja.querySelector('canvas'), c=lienzo.getContext('2d');
const raiz=document.documentElement;
const tramo=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
const suave=p=>p*p*(3-2*p), rebote=p=>p<=0?0:p>=1?1:1-Math.pow(2,-7*p)*Math.cos(p*5);
let semilla=7; const azar=(a,b)=>{semilla=(semilla*16807)%2147483647;return a+(b-a)*semilla/2147483647};
const nube=Array.from({length:CANTIDAD},(_,i)=>{const z=azar(.55,1)*(i%9==0?2.1:1);return{
  forma:ESPORAS[i%ESPORAS.length], color:COLORES[i%COLORES.length], z,
  nace:SUELTA+Math.pow(i/CANTIDAD,1.25)*3.3, vx:azar(-6,46), vy:azar(34,84), onda:azar(3,13), ritmo:azar(1.1,2.6), fase:azar(0,6.3), giro:azar(-2.4,2.4)}});
const BOCA=[44.5,19.5];                               // por dónde salen las esporas
let W,H,U;
const medir=()=>{const d=Math.min(devicePixelRatio||1,2);W=caja.clientWidth;H=caja.clientHeight;lienzo.width=W*d;lienzo.height=H*d;c.setTransform(d,0,0,d,0,0);U=Math.min(H*.5,W*.72)/98};
// la cámara: primero mira la planta, después sube siguiendo a las esporas
const camara=t=>{const p=suave(tramo(t,SUBE,ABRE+.9));return[40+62*p,66-190*p]};
// La planta se dibuja en tiras finitas y cada tira sube a su tiempo: primero asoman las cápsulas y después se estiran los tallos
const planta=p=>{
  if(p<=0)return; if(p>=1){c.fill(PLANTA,'evenodd');return}
  const r=rebote(p), alto=h=>98*Math.pow(h/98,1+1.5*(1-Math.min(1,r)))*r, ancho=.3+.7*Math.min(1,r*1.15);
  for(let h=0;h<98;h+=2){const a=alto(h),b=alto(h+2);if(b-a<.004)continue;
    c.save();c.translate(40,115.9-a);c.scale(ancho,(b-a)/2);c.translate(-40,-(115.9-h));
    c.beginPath();c.rect(-10,115.9-h-2.12,110,2.24);c.clip();c.fill(PLANTA,'evenodd');c.restore()}
};
const pintarEspora=(f,x,y,e,g,color)=>{c.save();c.translate(x,y);c.rotate(g);c.scale(e,e);c.translate(-f.x,-f.y);c.fillStyle=color;c.fill(f.forma);c.restore()};

const cuadro=t=>{
  const [cx,cy]=camara(t), X=x=>W/2+(x-cx)*U, Y=y=>H/2+(y-cy)*U;
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle=FONDO;c.fillRect(0,0,W,H);
  // 1. La briófita crece desde el suelo
  c.save();c.translate(X(0),Y(0));c.scale(U,U);
  c.translate(40,112);c.rotate(Math.sin(t*1.7)*.012*tramo(t,1,2));c.translate(-40,-112);
  const g=c.createLinearGradient(0,18,0,100);g.addColorStop(0,'#8C3322');g.addColorStop(.45,TALLO);g.addColorStop(.78,MUSGO);c.fillStyle=g;
  planta(tramo(t,CRECE,CRECE+2.4));
  c.restore();
  // 2. La espora elegida: viaja al centro y después se expande
  const f=ESPORAS[13], v=suave(tramo(t,SUELTA+.35,ABRE)), a=tramo(t,ABRE,FIN), abre=a*a*a*(a*(6*a-15)+10);
  const ex=W/2+(BOCA[0]-cx)*U*(1-v)+Math.sin(t*2)*U*5*(1-v)*v*4, ey=H/2+(BOCA[1]-cy)*U*(1-v)-Math.sin(v*Math.PI)*U*9;
  const lleno=Math.hypot(W,H)/2/1.7, tam=U*(.9+1.9*v)+Math.sin(t*3)*U*.08*(1-abre)+lleno*1.3*abre, R=abre*Math.hypot(W,H)*.62;
  // 3. Las demás siguen volando; al abrirse la elegida, les hace lugar
  for(const e of nube){const d=t-e.nace;if(d<=0)continue;
    let x=X(BOCA[0]+e.vx*d+Math.sin(d*e.ritmo+e.fase)*e.onda*Math.min(1,d)), y=Y(BOCA[1]-e.vy*d*(.55+.45*Math.min(1,d))+Math.cos(d*e.ritmo+e.fase)*e.onda*.5*Math.min(1,d));
    if(R>0){const dx=x-ex,dy=y-ey,q=Math.hypot(dx,dy)||1,n=Math.sqrt(q*q+R*R)/q;x=ex+dx*n;y=ey+dy*n}
    if(x<-60||x>W+60||y<-60||y>H+60)continue;
    pintarEspora(e.forma,x,y,U*e.z*Math.min(1,d*3),e.fase+e.giro*d,e.color)}
  if(t>SUELTA+.35){const giro=.5*(1-v)*4;
    if(abre>0)pintarEspora(f,ex,ey,tam*(1+.12*Math.sin(Math.PI*Math.min(1,abre*1.4))),giro+.12,TIRA);
    // agujero en el lienzo: por ahí se ve la página que está atrás
    if(abre>0){c.globalCompositeOperation='destination-out';pintarEspora(f,ex,ey,tam,giro,'#000');c.globalCompositeOperation='source-over'}
    c.globalAlpha=1-suave(tramo(abre,.02,.3));pintarEspora(f,ex,ey,tam*Math.min(1,tramo(t,SUELTA+.35,SUELTA+.7)),giro,TALLO);c.globalAlpha=1}
};
let t=0, antes=0, andando=false;
const cerrar=()=>{andando=false;raiz.classList.remove('con-intro');raiz.classList.add('intro-lista');try{sessionStorage.setItem('briofilia-intro','1')}catch(e){}};
const paso=ahora=>{if(!andando)return;t+=Math.min(.05,(ahora-antes)/1000||0);antes=ahora;
  if(t>ABRE+.15)raiz.classList.add('intro-abre'); if(t>=FIN)return cerrar(); cuadro(t);requestAnimationFrame(paso)};
const empezar=()=>{t=0;semilla=7;raiz.classList.remove('intro-lista','intro-abre');raiz.classList.add('con-intro');scrollTo(0,0);medir();andando=true;antes=performance.now();cuadro(0);requestAnimationFrame(paso)};
addEventListener('resize',()=>{if(andando)medir()});
caja.querySelector('button').onclick=cerrar;
addEventListener('keydown',e=>{if(andando&&e.key=='Escape')cerrar()});
addEventListener('click',e=>{if(e.target.closest('[data-ver-intro]'))empezar()});
// Se ve al entrar o recargar; no se repite al volver al inicio desde otra página
let vista=false;try{vista=!!sessionStorage.getItem('briofilia-intro')}catch(e){}
const recarga=performance.getEntriesByType('navigation')[0]?.type=='reload';
if((!vista||recarga)&&!location.hash&&!matchMedia('(prefers-reduced-motion:reduce)').matches)empezar();
window.introBriofilia={cuadro,medir,cerrar};
}
