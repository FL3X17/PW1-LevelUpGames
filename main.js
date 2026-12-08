/* PLAY LAB - Funciones de la página.
   Este archivo controla el catálogo, el carrito y las demás acciones. */

const G=[
 {t:'Astro Drift',g:'Carreras',c:['#ff5f6d','#ffc371'],p:49.99,e:'✦',pl:['PC','Xbox','PlayStation'],d:'Cruza galaxias a toda velocidad en una aventura de carreras que desafía la gravedad.'},
 {t:'Mythic Quest',g:'Aventura',c:['#6a3df0','#c471ed'],p:59.99,e:'◆',pl:['PlayStation','Xbox','PC'],res:'12 MAR 2027',d:'Explora reinos antiguos, descubre secretos y forma tu propia leyenda.'},
 {t:'Pixel Pals',g:'Plataformas',c:['#00c6ff','#0072ff'],p:39.99,e:'●',pl:['Switch'],d:'Salta, rueda y coopera con amigos en mundos llenos de color.'},
 {t:'Turbo League',g:'Deportes',c:['#11998e','#a8e063'],p:29.99,e:'▲',pl:['Xbox','PlayStation','Switch','PC'],d:'Torneos rápidos y explosivos para jugar con quien quieras.'},
 {t:'Shadow Circuit',g:'Acción',c:['#232526','#e60012'],p:44.99,e:'◇',pl:['PC','PlayStation','Xbox'],res:'30 ABR 2027',d:'Sigilo, reflejos y ciudades de neón que nunca duermen.'},
 {t:'Cloud Garden',g:'Familia',c:['#74ebd5','#9face6'],p:34.99,e:'◌',pl:['Switch','PC'],d:'Cultiva un jardín flotante y relájate a tu ritmo.'},
 {t:'Neon Striker',g:'Acción',c:['#f857a6','#ff5858'],p:54.99,e:'✚',pl:['PC','Xbox'],d:'Disparos arcade a toda velocidad en arenas de neón.'},
 {t:'Kingdom Tales',g:'Aventura',c:['#f7971e','#ffd200'],p:59.99,e:'♛',pl:['Switch','PlayStation'],res:'20 MAY 2027',d:'Una fábula épica para jugar en solitario o en familia.'}
];

const PL=['Xbox','Switch','PlayStation','PC'];
const PC={Xbox:'#107c10',Switch:'#e60012',PlayStation:'#0070d1',PC:'#6b7280'};

const fmt=n=>n.toFixed(2).replace('.',',')+' €';

const N=[
 {t:'Pulse One llega esta primavera',d:'18 MAR 2025',tag:'Consolas',c:['#111','#5b2bd9']},
 {t:'Cinco mundos que no querrás perderte',d:'14 MAR 2025',tag:'Selección',c:['#1a0b2e','#e60012']},
 {t:'Nuevos retos multijugador para marzo',d:'08 MAR 2025',tag:'Novedades',c:['#00c6ff','#e60012']}
];

const CON=[
 {n:'Pulse One',pr:'349 €',s:['4K','120 FPS','12 h','256 GB','OLED: No']},
 {n:'Pulse Lite',pr:'219 €',s:['1080p','60 FPS','9 h','128 GB','OLED: No']},
 {n:'Pulse OLED',pr:'399 €',s:['4K','120 FPS','14 h','512 GB','OLED: Sí']}
];

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

const st={
 plat:'Todas',
 pl:0,
 cart:[],
 orders:[],
 cartOpen:false,
 pay:'Tarjeta',
 last:null,
 mode:'desktop',
 page:'home',
 id:0,
 filter:'Todos',
 sort:'pop',
 fav:new Set(),
 rate:0,
 tab:0,
 slide:0,
 open:false,
 q:'Astro'
};

let timer;

try{
 const s=JSON.parse(localStorage.getItem('pl')||'{}');
 st.cart=s.cart||[];
 st.orders=s.orders||[];
}catch(e){}

const save=()=>{
 try{
  localStorage.setItem('pl',JSON.stringify({
   cart:st.cart,
   orders:st.orders
  }));
 }catch(e){}
};

const cnt=()=>st.cart.reduce((a,x)=>a+x.q,0);
const due=x=>G[x.i].p*x.q*(x.type=='res'?.2:1);
const total=()=>st.cart.reduce((a,x)=>a+due(x),0);


const addCart=(i,pl,type)=>{
 const f=st.cart.find(x=>x.i==i&&x.pl==pl&&x.type==type);
 f?f.q++:st.cart.push({i:+i,pl,q:1,type});
 save();
};


const ic={
 s:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',
 u:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>',
 m:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 x:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};

const bg=c=>`background:linear-gradient(135deg,${c[0]},${c[1]})`;
const go=(p,i=0)=>{location.hash=`#/${st.mode}/${p}/${i}`};
const isM=()=>st.mode==='mobile'||innerWidth<701;


const toast=m=>{
 const t=$('#toast');
 t.textContent=m;
 t.classList.add('show');
 clearTimeout(toast.t);
 toast.t=setTimeout(()=>t.classList.remove('show'),2200);
};


const art=(g,lg)=>`
<div class="art ${lg?'lg':''}" style="${bg(g.c)}">
 <i>${g.e}</i>
 <span>${g.t}</span>
</div>`;


const card=(g,i)=>`
<div class="card rv" style="transition-delay:${i%4*80}ms">
 <button class="fav ${st.fav.has(i)?'on':''}" data-fav="${i}">♥</button>
 <div data-go="game" data-id="${i}" style="cursor:pointer">
  ${art(g)}
  <div class="pills">
   ${g.pl.map(p=>`<em class="pl" style="--c:${PC[p]}">${p}</em>`).join('')}
  </div>
  <h3>${g.t}</h3>
  <div class="r">
   <span>${g.res?'Reserva · '+g.res:g.g}</span>
   <b>${fmt(g.p)}</b>
  </div>
 </div>
</div>`;


const ncard=(n,i)=>`
<button class="nc rv" data-go="article" data-id="${i%3}">
 <div class="art" style="${bg(n.c)}"><i>★</i></div>
 <div>
  <span>${n.tag}</span>
  <small>${n.d}</small>
  <h3>${n.t}</h3>
  <p>Todo lo que necesitas saber, novedades y próximos lanzamientos.</p>
 </div>
</button>`;

const sh=(e,t,a,p)=>`
<div class="sh rv">
 <div>
  <span>${e}</span>
  <h2>${t}</h2>
 </div>
 ${a?`<button class="link" data-go="${p}">${a} →</button>`:''}
</div>`;


const V={

 home(){
  const g=G[st.slide];

  return `<main>
   <section class="hero" style="${bg(g.c)}">
    <div class="gl">${g.e}</div>
    <div class="tx" key="${st.slide}">
     <span class="kick">${g.res?'PRÓXIMAMENTE • RESERVA YA':'NUEVO • YA DISPONIBLE'}</span>
     <h1>${g.t}.<br>Juega sin límites.</h1>
     <p class="lead">${g.d}</p>
     <button class="btn" data-go="game" data-id="${st.slide}">
      ${g.res?'Reservar':'Comprar'} ${g.t} →
     </button>
    </div>
    <div class="dots">
     ${G.slice(0,4).map((_,i)=>`
      <b class="${i==st.slide?'on':''}" data-slide="${i}"></b>
     `).join('')}
    </div>
   </section>

   ${sh('COMPRA POR','Elige tu plataforma')}

   <div class="pgrid">
    ${PL.map(p=>`
     <button class="pbtn rv" style="--c:${PC[p]}" data-plat="${p}">
      <b>${p}</b>
      <span>${G.filter(g=>g.pl.includes(p)).length} juegos →</span>
     </button>
    `).join('')}
   </div>

   ${sh('DESCUBRE','Juegos destacados','Ver catálogo','catalog')}

   <div class="grid">
    ${G.slice(0,4).map(card).join('')}
   </div>

   ${sh('AL DÍA','Últimas noticias','Todas las noticias','news')}

   <div class="grid">
    ${N.map(ncard).join('')}
   </div>
  </main>`;
 },

 catalog(){
  return `<main>
   <span class="kick">EXPLORA</span>
   <h1 style="font-size:46px">Juegos para todos</h1>

   <div class="tools">
    <label class="sb">
     ${ic.s}
     <input id="cq" placeholder="Buscar por título...">
    </label>

    <select id="so">
     <option value="pop">Más populares</option>
     <option value="az">A–Z</option>
     <option value="pr">Precio</option>
    </select>
   </div>

   <div class="chips" style="margin-bottom:10px">
    ${['Todas',...PL].map(p=>`
     <button class="chip pc ${p==st.plat?'on':''}" data-plat="${p}">${p}</button>
    `).join('')}
   </div>

   <div class="chips">
    ${['Todos','Acción','Aventura','Familia','Deportes','Carreras','Plataformas'].map(f=>`
     <button class="chip ${f==st.filter?'on':''}" data-filter="${f}">${f}</button>
    `).join('')}
   </div>

   <p style="margin:20px 0;color:var(--mu)" id="cnt"></p>
   <div class="grid" id="cg"></div>
  </main>`;
 },

 game(){
  const g=G[st.id];
  const pl=g.pl[st.pl]||g.pl[0];

  return `<main>
   <button class="back" data-go="catalog">← Volver al catálogo</button>

   <section class="det">
    <div class="rv">${art(g,1)}</div>

    <div class="rv">
     <span class="kick">
      ${g.res?'PRÓXIMAMENTE · '+g.res:'DISPONIBLE · ENVÍO DIGITAL INMEDIATO'}
     </span>

     <h1>${g.t}</h1>
     <p class="lead">${g.d}</p>

     <small style="color:var(--mu);letter-spacing:.1em">ELIGE PLATAFORMA</small>

     <div class="chips" style="margin:8px 0 18px">
      ${g.pl.map((p,k)=>`
       <button class="chip pc ${k==st.pl?'on':''}" data-pl="${k}">${p}</button>
      `).join('')}
     </div>

     <div class="meta">
      <div><small>GÉNERO</small><b>${g.g}</b></div>
      <div><small>LANZAMIENTO</small><b>${g.res||'Ya disponible'}</b></div>
      <div><small>PLATAFORMA</small><b>${pl}</b></div>
     </div>

     <div class="stars">
      ${[1,2,3,4,5].map(n=>`
       <b class="${n<=st.rate?'on':''}" data-rate="${n}">★</b>
      `).join('')}
     </div>

     <span class="price">${fmt(g.p)}</span>

     ${g.res?`
      <p style="color:var(--mu);margin:8px 0 16px">
       Reserva hoy con el 20 % (${fmt(g.p*.2)}). El resto se paga al lanzamiento.
      </p>
      <button class="btn" data-addc="${st.id}" data-type="res">
       Reservar ahora · ${fmt(g.p*.2)}
      </button>
     `:`
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
       <button class="btn" data-buy="${st.id}">Comprar ahora</button>
       <button class="btn g" data-addc="${st.id}" data-type="buy">🛒 Añadir al carrito</button>
      </div>
     `}
    </div>
   </section>

   ${sh('','También te gustará')}

   <div class="grid">
    ${G.map((x,i)=>[x,i]).filter(a=>a[1]!=st.id).slice(0,4).map(a=>card(a[0],a[1])).join('')}
   </div>
  </main>`;
 },

 consoles(){
  const c=CON[st.tab];
  const L=['Resolución','Rendimiento','Batería','Memoria','Pantalla'];

  return `<main>
   <span class="kick">ELIGE CÓMO JUGAR</span>
   <h1>Una consola.<br>Infinitas formas.</h1>

   <section class="cons">
    <div class="dev">🎮</div>
    <div>
     <span class="plat">NUEVA GENERACIÓN</span>
     <h2 style="font-size:40px">${c.n}</h2>
     <p class="lead" style="color:var(--mu)">Potencia de sobremesa. Libertad portátil.</p>
     <button class="btn" data-go="catalog">Ver juegos compatibles →</button>
    </div>
   </section>

   <section class="feat">
    ${[['4','K'],['120',' FPS'],['12',' h'],['256',' GB']].map(a=>`
     <div class="rv">
      <strong><span data-count="${a[0]}">0</span>${a[1]}</strong>
      <span>${['Imagen brillante','Fluidos','de batería','ampliables'][['4','120','12','256'].indexOf(a[0])]}</span>
     </div>
    `).join('')}
   </section>

   ${sh('COMPARA','Encuentra tu Pulse')}

   <div class="tabs">
    ${CON.map((x,i)=>`
     <button class="chip ${i==st.tab?'on':''}" data-tab="${i}">${x.n}</button>
    `).join('')}
   </div>

   <div class="cmp">
    <table>
     ${L.map((l,i)=>`
      <tr>
       <td>${l}</td>
       <td><b>${c.s[i].replace('OLED: ','')}</b></td>
      </tr>
     `).join('')}
     <tr>
      <td>Precio</td>
      <td><b style="color:var(--red)">Desde ${c.pr}</b></td>
     </tr>
    </table>
   </div>
  </main>`;
 },

 news(){
  return `<main>
   <span class="kick">PLAYLAB NEWS</span>
   <h1>Noticias</h1>

   <button class="hero rv" style="${bg(N[0].c)};width:100%;text-align:left;min-height:300px" data-go="article" data-id="0">
    <div class="tx">
     <span class="kick">DESTACADO • 18 MAR 2025</span>
     <h1 style="font-size:36px">Conoce Pulse One: otra forma de vivir tus juegos</h1>
     <span class="btn">Leer la historia →</span>
    </div>
   </button>

   ${sh('','Lo último')}

   <div class="grid">
    ${[...N,...N].map(ncard).join('')}
   </div>
  </main>`;
 },

 article(){
  const n=N[st.id];

  return `<main>
   <button class="back" data-go="news">← Noticias</button>

   <div class="art-b">
    <span class="kick">${n.tag.toUpperCase()} • ${n.d}</span>
    <h1 style="font-size:44px">${n.t}</h1>

    <div class="art" style="${bg(n.c)};aspect-ratio:16/8;border-radius:22px;margin:24px 0">
     <i>★</i>
    </div>

    <p><b>Hoy presentamos Pulse One,</b> una consola diseñada desde cero para que cada partida se sienta especial, estés donde estés.</p>

    <h2>Juega a tu manera</h2>

    <p>Conecta Pulse One al televisor para disfrutar en 4K o llévala contigo y continúa exactamente donde lo dejaste.</p>

    <blockquote>“Queríamos eliminar las barreras entre las personas y sus juegos favoritos.”</blockquote>

    <p>Estará disponible esta primavera en tres colores, junto a nuevos títulos exclusivos.</p>

    <button class="btn" data-go="consoles">Descubrir Pulse One →</button>
   </div>
  </main>`;
 },

 search(){
  return `<main>
   <button class="back" data-go="home">← Volver</button>
   <span class="kick">BÚSQUEDA</span>
   <h1 style="font-size:44px">¿Qué quieres jugar?</h1>

   <label class="sb">
    ${ic.s}
    <input id="sq" value="${st.q}" placeholder="Busca juegos..." autofocus>
    <button data-clear>${ic.x}</button>
   </label>

   <p style="margin:20px 0;color:var(--mu)" id="scnt"></p>
   <div class="grid" id="sg"></div>
  </main>`;
 },

 checkout(){
  const c=st.cart;

  if(!c.length)return `
   <main>
    <button class="back" data-go="catalog">← Seguir comprando</button>
    <p class="empty">
     Tu carrito está vacío 🛒<br><br>
     <button class="btn" data-go="catalog">Ver catálogo</button>
    </p>
   </main>`;

  return `<main>
   <button class="back" data-go="catalog">← Seguir comprando</button>
   <h1 style="font-size:44px">Finalizar compra</h1>

   <section class="det" style="align-items:start">
    <div class="cmp">
     <h3>Tus datos</h3>

     <label class="fld">
      Nombre completo
      <input id="cn" placeholder="Ej: Ana Pérez">
     </label>

     <label class="fld">
      Correo electrónico
      <input id="ce" type="email" placeholder="tucorreo@ejemplo.com">
     </label>

     <small style="color:var(--mu)">MÉTODO DE PAGO</small>

     <div class="chips" style="margin:8px 0 18px">
      ${['Tarjeta','QR','Transferencia'].map(p=>`
       <button class="chip ${p==st.pay?'on':''}" data-pay="${p}">${p}</button>
      `).join('')}
     </div>

     <p id="err" style="color:#ff6b6b;min-height:22px"></p>

     <button class="btn" style="width:100%;justify-content:center" data-confirm>
      Confirmar ${c.some(x=>x.type=='res')?'compra / reserva':'compra'} · ${fmt(total())}
     </button>
    </div>

    <div class="cmp">
     <h3 style="margin-bottom:10px">Resumen</h3>

     ${c.map((x,k)=>`
      <div class="li">
       <div class="mini" style="${bg(G[x.i].c)}">${G[x.i].e}</div>
       <div style="flex:1">
        <b>${G[x.i].t}</b><br>
        <small style="color:var(--mu)">
         ${x.pl} · ${x.type=='res'?'Reserva (20 %)':'Compra'} · x${x.q}
        </small>
       </div>
       <b>${fmt(due(x))}</b>
      </div>
     `).join('')}

     <div class="li" style="border:0;font-size:20px">
      <b style="flex:1">Pagas hoy</b>
      <b style="color:var(--red)">${fmt(total())}</b>
     </div>
    </div>
   </section>
  </main>`;
 },

 done(){
  const o=st.last;
  if(!o)return V.home();

  return `<main style="text-align:center;padding-top:50px">
   <div class="conf">
    ${Array.from({length:36},(_,i)=>`
     <i style="left:${i*2.8}%;background:${['#e60012','#ffb800','#00c6ff','#a8e063','#c471ed'][i%5]};animation-delay:${(i%9)*.12}s"></i>
    `).join('')}
   </div>

   <div class="ok">✓</div>
   <h1 style="font-size:42px">¡Todo listo!</h1>

   <p class="lead" style="color:var(--mu)">
    Tu pedido <b style="color:#fff">${o.code}</b> fue registrado.<br>
    Enviamos los detalles a ${o.email}.
   </p>

   <div class="cmp" style="max-width:460px;margin:24px auto;text-align:left">
    ${o.items.map(x=>`
     <div class="li">
      <b style="flex:1">${G[x.i].t} <small style="color:var(--mu)">${x.pl}</small></b>
      <span class="tg ${x.type}">${x.type=='res'?'Reservado':'Pagado'}</span>
     </div>
    `).join('')}
   </div>

   <button class="btn" data-go="orders">Ver mis pedidos</button>
   <button class="btn g" data-go="home">Volver al inicio</button>
  </main>`;
 },

 orders(){
  return `<main>
   <span class="kick">MI CUENTA</span>
   <h1 style="font-size:44px">Mis pedidos y reservas</h1>

   ${st.orders.length?st.orders.slice().reverse().map(o=>`
    <div class="cmp rv" style="margin-bottom:16px">
     <div style="display:flex;justify-content:space-between">
      <b>${o.code}</b>
      <small style="color:var(--mu)">${o.date}</small>
     </div>

     ${o.items.map(x=>`
      <div class="li">
       <div class="mini" style="${bg(G[x.i].c)}">${G[x.i].e}</div>
       <b style="flex:1">${G[x.i].t} <small style="color:var(--mu)">${x.pl} · x${x.q}</small></b>
       <span class="tg ${x.type}">${x.type=='res'?'Reservado':'Pagado'}</span>
      </div>
     `).join('')}

     <div style="text-align:right;margin-top:10px">
      Total pagado: <b>${fmt(o.total)}</b>
     </div>
    </div>
   `).join(''):`
    <p class="empty">
     Aún no tienes pedidos ni reservas.<br><br>
     <button class="btn" data-go="catalog">Explorar juegos</button>
    </p>
   `}
  </main>`;
 },

 menu(){
  return `<div class="menu">
   <div style="display:flex;justify-content:space-between;margin-bottom:30px">
    <button class="logo" data-go="home">PLAY<small>LAB</small></button>
    <button class="ib" data-go="home">${ic.x}</button>
   </div>

   ${[['home','Inicio'],['catalog','Juegos'],['consoles','Consolas'],['news','Noticias'],['orders','Mis pedidos']].map((a,i)=>`
    <button class="l" data-go="${a[0]}" style="animation:in .5s ${i*.08}s both">
     <span><small>0${i+1}</small> ${a[1]}</span>→
    </button>
   `).join('')}

   <button class="btn g" style="margin-top:28px" data-go="search">
    ${ic.s} Buscar en Playlab
   </button>
  </div>`;
 }
};


function header(){
 return `<header>
  <button class="logo" data-go="home">PLAY<small>LAB</small></button>

  <nav>
   ${[['home','Inicio'],['catalog','Juegos'],['consoles','Consolas'],['news','Noticias']].map(a=>`
    <button class="${st.page==a[0]?'on':''}" data-go="${a[0]}">${a[1]}</button>
   `).join('')}
  </nav>

  <div class="act">
   <button class="ib mode dsk" data-mode>
    ${st.mode=='mobile'?'💻 Escritorio':'📱 Móvil'}
   </button>
   <button class="ib dsk" data-go="search">${ic.s}</button>
   <button class="ib" data-go="orders" title="Mis pedidos">${ic.u}</button>
   <button class="ib cb" data-cart>
    🛒${cnt()?`<em class="bd">${cnt()}</em>`:''}
   </button>
   <button class="ib mob" data-go="menu">${ic.m}</button>
  </div>
 </header>`;
}

// Muestra la parte inferior de la página.
function footer(){
 return `<footer>
  <button class="logo" data-go="home">PLAY<small>LAB</small></button>
  <div class="fl">
   <button data-go="catalog">Juegos</button>
   <button data-go="consoles">Consolas</button>
   <button data-go="news">Noticias</button>
  </div>
  <p>Proyecto académico · Programación Web I · 2025</p>
 </footer>`;
}

// Muestra el contenido del carrito.
function drawer(){
 if(!st.cartOpen)return '';

 const c=st.cart;

 return `
 <div class="ov" data-cart></div>
 <aside class="dr">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
   <h3 style="font-size:22px">Tu carrito (${cnt()})</h3>
   <button class="ib" data-cart>${ic.x}</button>
  </div>

  ${c.length?c.map((x,k)=>`
   <div class="li">
    <div class="mini" style="${bg(G[x.i].c)}">${G[x.i].e}</div>

    <div style="flex:1">
     <b>${G[x.i].t}</b><br>
     <small style="color:var(--mu)">${x.pl} · ${x.type=='res'?'Reserva':'Compra'}</small>

     <div class="qty">
      <button data-q="${k}:-1">−</button>
      <b>${x.q}</b>
      <button data-q="${k}:1">+</button>
     </div>
    </div>

    <b>${fmt(due(x))}</b>
   </div>
  `).join('')+`
   <div class="li" style="border:0;font-size:20px">
    <b style="flex:1">Total hoy</b>
    <b>${fmt(total())}</b>
   </div>
   <button class="btn" style="width:100%;justify-content:center" data-go="checkout">
    Finalizar compra →
   </button>
  `:`
   <p class="empty">Aún no has añadido juegos.</p>
  `}
 </aside>`;
}

// Menú para cambiar entre las diferentes pantallas.
function mapUI(){
 const D=['home','catalog','game','consoles','news','checkout','done','orders'];
 const M=['home','menu','catalog','search','game','consoles','news','article','checkout','done','orders'];

 const nm={
  home:'Inicio',
  catalog:'Catálogo',
  game:'Detalle de videojuego',
  consoles:'Consolas',
  news:'Noticias',
  menu:'Menú desplegable',
  search:'Búsqueda y resultados',
  article:'Detalle de noticia',
  checkout:'Checkout',
  done:'Compra confirmada',
  orders:'Mis pedidos y reservas'
 };

 const grp=(m,l)=>`
  <h4>${m=='desktop'?'WEB DESKTOP · 1440×1080':'MOBILE · 390 PX'}</h4>
 `+l.map((p,i)=>`
  <button class="${st.mode==m&&st.page==p?'on':''}" data-map="${m}/${p}">
   ${String(i+1).padStart(2,'0')} · ${nm[p]}
  </button>
 `).join('');

 return `
 <div class="map">
  <button data-open>${st.open?'✕ Cerrar':'Pantallas'}</button>
  ${st.open?`<aside>${grp('desktop',D)}${grp('mobile',M)}</aside>`:''}
 </div>`;
}

// Actualiza el contenido de la página.
function render(keepScroll){
 clearInterval(timer);

 const m=isM();
 $('#app').className=m?'m':'';

 const full=st.page==='menu';

 $('#app').innerHTML=`
  <div class="stage">
   ${full?'':header()}
   ${V[st.page]()}
   ${full?'':footer()}
  </div>
  ${drawer()}
  ${mapUI()}
  <div class="prog"></div>
 `;

 if(!keepScroll)scrollTo({top:0});

 enhance();

 if(st.page==='home'){
  timer=setInterval(()=>{
   st.slide=(st.slide+1)%4;
   render(true);
  },5000);
 }
}

// Filtra los juegos del catálogo.
function list(){
 const f=G.map((g,i)=>[g,i]).filter(a=>
  (st.filter=='Todos'||a[0].g==st.filter)&&
  (st.plat=='Todas'||a[0].pl.includes(st.plat))&&
  a[0].t.toLowerCase().includes(($('#cq')?.value||'').toLowerCase())
 );

 if(st.sort=='az')f.sort((a,b)=>a[0].t.localeCompare(b[0].t));
 if(st.sort=='pr')f.sort((a,b)=>parseFloat(a[0].p)-parseFloat(b[0].p));

 $('#cnt').innerHTML=`<b style="color:#fff">${f.length} juegos</b> · Catálogo completo`;

 $('#cg').innerHTML=f.length
  ?f.map(a=>card(a[0],a[1])).join('')
  :'<p class="empty">Sin resultados 😕</p>';

 reveal();
}

// Busca juegos por su nombre o género.
function slist(){
 const q=$('#sq').value.trim();
 st.q=q;

 const f=G.map((g,i)=>[g,i]).filter(a=>
  !q||(a[0].t+a[0].g).toLowerCase().includes(q.toLowerCase())
 );

 $('#scnt').textContent=`${f.length} resultados para “${q}”`;

 $('#sg').innerHTML=f.length
  ?f.map(a=>card(a[0],a[1])).join('')
  :'<p class="empty">No encontramos nada 😕</p>';

 reveal();
}

// Muestra los elementos cuando aparecen en pantalla.
function reveal(){
 const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){
   e.target.classList.add('show');

   $$('[data-count]',e.target).forEach(c=>{
    const to=+c.dataset.count;
    let n=0;

    const s=setInterval(()=>{
     n+=Math.ceil(to/25);

     if(n>=to){
      n=to;
      clearInterval(s);
     }

     c.textContent=n;
    },30);
   });

   io.unobserve(e.target);
  }
 }),{threshold:.1});

 $$('.rv:not(.show)').forEach(e=>io.observe(e));
}

// Actualiza los elementos que necesitan funcionar.
function enhance(){
 reveal();

 if($('#cg')){
  if($('#so'))$('#so').value=st.sort;
  list();
 }

 if($('#sg'))slist();
}

// Detecta los clics en los botones.
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-go],[data-fav],[data-filter],[data-tab],[data-slide],[data-rate],[data-add],[data-mode],[data-map],[data-open],[data-user],[data-clear],[data-plat],[data-pl],[data-addc],[data-buy],[data-cart],[data-q],[data-pay],[data-confirm]');

 if(!t)return;

 const d=t.dataset;

 // Guarda o quita un juego de favoritos.
 if(d.fav!==undefined){
  e.stopPropagation();
  const i=+d.fav;

  st.fav.has(i)
   ?st.fav.delete(i)
   :(st.fav.add(i),toast(`♥ ${G[i].t} guardado`));

  t.classList.toggle('on',st.fav.has(i));
  return;
 }

 // Abre o cierra el carrito.
 if(d.cart!==undefined){
  st.cartOpen=!st.cartOpen;
  return render(true);
 }

 // Cambia de pantalla.
 if(d.go){
  st.open=false;
  st.cartOpen=false;

  if(d.go=='game')st.pl=0;

  return go(d.go,d.id||0);
 }

 // Filtra los juegos por plataforma.
 if(d.plat){
  st.plat=d.plat;

  if(st.page!='catalog'){
   st.filter='Todos';
   return go('catalog');
  }

  $$('[data-plat]').forEach(c=>
   c.classList.toggle('on',c.dataset.plat==d.plat)
  );

  return list();
 }

 // Cambia la plataforma del videojuego.
 if(d.pl!==undefined){
  st.pl=+d.pl;
  return render(true);
 }

 // Agrega un juego al carrito o lo reserva.
 if(d.addc!==undefined){
  const g=G[d.addc];

  addCart(d.addc,g.pl[st.pl]||g.pl[0],d.type);

  toast(d.type=='res'
   ?`✔ ${g.t} reservado en tu carrito`
   :`🛒 ${g.t} añadido`
  );

  return render(true);
 }

 // Compra un juego directamente.
 if(d.buy!==undefined){
  const g=G[d.buy];

  addCart(d.buy,g.pl[st.pl]||g.pl[0],'buy');

  return go('checkout');
 }

 // Aumenta o disminuye la cantidad de juegos.
 if(d.q!==undefined){
  const[k,n]=d.q.split(':');

  st.cart[k].q+=+n;

  if(st.cart[k].q<1)st.cart.splice(k,1);

  save();
  return render(true);
 }

 // Cambia el método de pago seleccionado.
 if(d.pay){
  st.pay=d.pay;

  return $$('[data-pay]').forEach(c=>
   c.classList.toggle('on',c.dataset.pay==d.pay)
  );
 }

 // Confirma la compra o reserva.
 if(d.confirm!==undefined){
  const n=$('#cn').value.trim();
  const m=$('#ce').value.trim();

  if(n.length<3)
   return $('#err').textContent='Escribe tu nombre completo.';

  if(!/^\S+@\S+\.\S+$/.test(m))
   return $('#err').textContent='Escribe un correo válido.';

  const o={
   code:'PL-'+Math.random().toString(36).slice(2,8).toUpperCase(),
   email:m,
   items:st.cart.slice(),
   total:total(),
   date:new Date().toLocaleDateString('es')
  };

  st.orders.push(o);
  st.last=o;
  st.cart=[];
  save();

  return go('done');
 }

 // Filtra por género.
 if(d.filter){
  st.filter=d.filter;

  $$('[data-filter]').forEach(c=>
   c.classList.toggle('on',c.dataset.filter==d.filter)
  );

  return list();
 }

 // Cambia la consola que se está mostrando.
 if(d.tab!==undefined){
  st.tab=+d.tab;
  return render(true);
 }

 // Cambia el juego principal del inicio.
 if(d.slide!==undefined){
  st.slide=+d.slide;
  return render(true);
 }

 // Permite valorar un videojuego.
 if(d.rate){
  st.rate=+d.rate;
  toast(`Valoraste con ${d.rate} ★`);
  return render(true);
 }

 if(d.add!==undefined)
  return toast(`✔ ${d.add} añadido a tu lista`);

 // Cambia la vista de escritorio a móvil.
 if(d.mode!==undefined){
  st.mode=st.mode=='mobile'?'desktop':'mobile';
  return go(st.page,st.id);
 }

 // Permite cambiar entre las pantallas del proyecto.
 if(d.map){
  const[m,p]=d.map.split('/');
  st.mode=m;
  st.open=false;
  return go(p,0);
 }

 // Abre o cierra el menú de pantallas.
 if(d.open!==undefined){
  st.open=!st.open;
  return render(true);
 }

 // Limpia el campo de búsqueda.
 if(d.clear!==undefined){
  $('#sq').value='';
  slist();
  $('#sq').focus();
 }
});

// Detecta cuando se escribe en los campos de búsqueda.
document.addEventListener('input',e=>{
 if(e.target.id=='cq')list();
 if(e.target.id=='sq')slist();
});

// Detecta cuando cambia el orden de los juegos.
document.addEventListener('change',e=>{
 if(e.target.id=='so'){
  st.sort=e.target.value;
  list();
 }
});

// Efecto que sigue el movimiento del mouse.
document.addEventListener('mousemove',e=>{
 document.body.style.setProperty('--mx',e.clientX+'px');
 document.body.style.setProperty('--my',e.clientY+'px');

 const c=e.target.closest('.card');

 if(c){
  const r=c.getBoundingClientRect();

  c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');
  c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*10+'deg');
 }
});

// Devuelve la tarjeta a su posición normal.
document.addEventListener('mouseout',e=>{
 const c=e.target.closest('.card');

 if(c){
  c.style.setProperty('--rx','0deg');
  c.style.setProperty('--ry','0deg');
 }
});

// Muestra el avance del desplazamiento de la página.
addEventListener('scroll',()=>{
 const p=$('.prog');

 if(p){
  p.style.width=scrollY/(document.body.scrollHeight-innerHeight||1)*100+'%';
 }
});

// Actualiza la página cuando cambia el tamaño de la ventana.
addEventListener('resize',()=>render(true));

// Comprueba qué pantalla debe mostrarse.
function route(){
 const[,m,p,i]=location.hash.split('/');

 st.mode=m=='mobile'?'mobile':'desktop';
 st.page=V[p]?p:'home';
 st.id=+i||0;

 render();
}

addEventListener('hashchange',route);

if(!location.hash)
 history.replaceState(null,'','#/desktop/home/0');

route();
