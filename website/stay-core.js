/* Artisantos Stay shared logic: language switch, availability calendar, price summary,
   checkout preview, private contact form, local guide cards and distances.
   Each page may set window.STAY_T = {en:{...}, es:{...}} before loading this file. */
(function(){
  const CORE={
  en:{
    "rv.cats":[["Cleanliness",4.9],["View",5.0],["Location",4.8],["Communication",5.0],["Value",4.8]],
    "rv.items":[
      ["Guest A","2 nights · October",5,"The view from the terrace is unreal. We watched dolphins from the hammock with our morning coffee. The condo was spotless and the hosts answered every question within minutes."],
      ["Guest B","4 nights · September",5,"Perfect base for Baja Beach Fest. Quiet and calm after the festival, and the pools and private beach made the days easy. We'll be back."],
      ["Guest C","3 nights · July",5,"Beautiful, bright apartment with a great kitchen. Both bedrooms open to the ocean. Puerto Nuevo for lobster was only a short drive away."]],
    "rv.thanks":"Thank you for your review. On the live site, hosts approve reviews before they appear. Nothing was sent from this preview.",
    "rv.need":"Please choose a star rating and write a few words.",
    "sel":"Select","pickDates":"Choose dates to see your total","pickOut":"Now pick a check-out day","minStay":"Minimum stay is 2 nights",
    "nights":"nights","night1":"/ night","clean":"Cleaning fee","tax":"Lodging tax (16%)","total":"Total (USD)",
    "co.to":"to","co.guests":"guests","co.total":"Total",
    "c.ph":"Hi! We're planning a trip to Rosarito. Is the condo available for our dates?","c.empty":"Write a message first.",
    "c.ok":"Thank you. On the live site this goes straight to the hosts' private inbox. Nothing was sent from this preview.",
    "lg2":"Booked","prev":"Previous month","next":"Next month","border":"+ border","dows":"Su Mo Tu We Th Fr Sa",
    "nb.add":"Add dates",
    "ex":"Example","exrate":"Example rate",
    "lg1":"Available","lg3":"Your stay","b.sample":"Booked dates shown are sample data.",
    "cin":"Check-in","cout":"Check-out","guests":"Guests","reserve":"Reserve and pay",
    "b.min":"2-night minimum. No payment is collected in this preview.",
    "p1.h":"Encrypted checkout","p1.p":"Cards, Apple Pay and Google Pay are handled by Stripe, which is PCI certified.",
    "p2.h":"Instant confirmation","p2.p":"Once your payment clears, the dates are blocked and you get a receipt by email.",
    "p3.h":"Clear cancellation","p3.p":"60 days: full refund · 30 days: 50% · 15 days: 25% · Under 15 days: no refund",
    "co.go":"Continue to secure checkout","co.back":"Change dates","co.status":"Preview only: on the live site this button opens Stripe's secure payment page.",
    "c.name":"Your name","c.email":"Email","c.dates":"Dates (optional)","c.msg":"Message","c.send":"Send message",
    "c.prev":"Preview only: messages are not sent from this page yet.",
    "pv.h":"Your message stays private","pv.1":"Only our host team reads it. Other guests never see your messages.","pv.2":"We usually reply within a few hours, in English or Spanish.","pv.3":"For urgent issues during your stay, use the phone number in your booking confirmation.",
    "x.c1":"Place","x.c2":"Drive","x.c3":"Kilometers","x.c4":"Miles",
    "x.fest":"Baja Beach Fest is held each August on the beach at Papas & Beer, Calle Coronado, downtown Rosarito.",
    "foot":"Preview build. Rates, photos and booked dates are examples.",
    "dist":["Papas & Beer (Baja Beach Fest venue)","Downtown Rosarito / Blvd. Benito Juárez","Popotla fishing village","Puerto Nuevo lobster village","Tijuana International Airport (TIJ)","San Ysidro border crossing","San Diego International Airport (SAN)","Valle de Guadalupe wine country","Ensenada"],
    "explore":[
      ["Downtown Rosarito","Boulevard Benito Juárez","The main strip for shopping, artisan markets, cafés and nightlife, next to the historic Rosarito Beach Hotel."],
      ["Fishing village","Popotla","Boats pull up on the sand and sell the morning catch. Eat ceviche and grilled fish right by the boats."],
      ["Lobster village","Puerto Nuevo","Famous for Puerto Nuevo-style lobster with beans, rice and fresh flour tortillas, plus craft shops."],
      ["Local favorite","Los Portales de García","A beloved spot for lobster done the classic Baja way, with beans, rice and fresh flour tortillas. Worth a long, relaxed lunch."],
      ["Wine country · day trip","Valle de Guadalupe","Mexico's best-known wine region, with tasting rooms and farm-to-table restaurants."],
      ["Day trip","Ensenada & La Bufadora","Fish tacos at the harbor, then the blowhole that shoots seawater high into the air."]],
    "dining":[
      ["Tacos · casual","Tacos El Yaqui","A Rosarito institution for grilled steak tacos. Expect a line, and expect it to move fast."],
      ["Steakhouse · dinner","Restaurante El Gaucho Argentino","Argentine-style grill in Rosarito, our pick for steaks and a long, relaxed dinner."],
      ["Seafood · lunch or dinner","Marea Alta","Our favorite for fresh seafood, from ceviche and aguachile to grilled fish."],
      ["Lobster · lunch or dinner","Los Portales de García","Our pick for the classic Puerto Nuevo-style lobster with beans, rice and fresh tortillas."],
      ["Fine dining · dinner","Maxico","Our choice for a special night out. Book ahead."],
      ["Drinks · nightlife","Papas & Beer","The big beachfront club in downtown Rosarito, and home of Baja Beach Fest."]]
  },
  es:{
    "rv.cats":[["Limpieza",4.9],["Vista",5.0],["Ubicación",4.8],["Comunicación",5.0],["Calidad-precio",4.8]],
    "rv.items":[
      ["Huésped A","2 noches · octubre",5,"La vista desde la terraza es increíble. Vimos delfines desde la hamaca con el café de la mañana. El condominio estaba impecable y los anfitriones respondieron todo en minutos."],
      ["Huésped B","4 noches · septiembre",5,"Ideal para el Baja Beach Fest. Tranquilo después del festival, y las albercas y la playa privada hicieron los días muy fáciles. Volveremos."],
      ["Huésped C","3 noches · julio",5,"Departamento precioso y luminoso, con una gran cocina. Las dos recámaras dan al mar. Puerto Nuevo para comer langosta queda muy cerca."]],
    "rv.thanks":"Gracias por tu reseña. En el sitio real, los anfitriones aprueban las reseñas antes de publicarlas. No se envió nada desde esta vista previa.",
    "rv.need":"Elige una calificación con estrellas y escribe unas palabras.",
    "sel":"Elegir","pickDates":"Elige tus fechas para ver el total","pickOut":"Ahora elige el día de salida","minStay":"La estancia mínima es de 2 noches",
    "nights":"noches","night1":"/ noche","clean":"Tarifa de limpieza","tax":"Impuesto de hospedaje (16%)","total":"Total (USD)",
    "co.to":"al","co.guests":"huéspedes","co.total":"Total",
    "c.ph":"¡Hola! Estamos planeando un viaje a Rosarito. ¿El condominio está disponible en nuestras fechas?","c.empty":"Escribe un mensaje primero.",
    "c.ok":"Gracias. En el sitio real esto llega directo a la bandeja privada de los anfitriones. No se envió nada desde esta vista previa.",
    "lg2":"Ocupado","prev":"Mes anterior","next":"Mes siguiente","border":"+ frontera","dows":"Do Lu Ma Mi Ju Vi Sá",
    "nb.add":"Agregar fechas",
    "ex":"Ejemplo","exrate":"Tarifa de ejemplo",
    "lg1":"Disponible","lg3":"Tu estancia","b.sample":"Las fechas ocupadas son datos de ejemplo.",
    "cin":"Llegada","cout":"Salida","guests":"Huéspedes","reserve":"Reservar y pagar",
    "b.min":"Estancia mínima de 2 noches. No se cobra ningún pago en esta vista previa.",
    "p1.h":"Pago cifrado","p1.p":"Tarjetas, Apple Pay y Google Pay se procesan con Stripe, que cuenta con certificación PCI.",
    "p2.h":"Confirmación inmediata","p2.p":"En cuanto se acredita tu pago, las fechas quedan bloqueadas y recibes tu recibo por correo.",
    "p3.h":"Cancelación clara","p3.p":"60 días: reembolso total · 30 días: 50% · 15 días: 25% · Menos de 15 días: sin reembolso",
    "co.go":"Continuar al pago seguro","co.back":"Cambiar fechas","co.status":"Solo vista previa: en el sitio real este botón abre la página de pago seguro de Stripe.",
    "c.name":"Tu nombre","c.email":"Correo electrónico","c.dates":"Fechas (opcional)","c.msg":"Mensaje","c.send":"Enviar mensaje",
    "c.prev":"Solo vista previa: los mensajes todavía no se envían desde esta página.",
    "pv.h":"Tu mensaje es privado","pv.1":"Solo nuestro equipo de anfitriones lo lee. Los demás huéspedes nunca ven tus mensajes.","pv.2":"Normalmente respondemos en pocas horas, en español o inglés.","pv.3":"Para algo urgente durante tu estancia, usa el teléfono que viene en tu confirmación.",
    "x.c1":"Lugar","x.c2":"En auto","x.c3":"Kilómetros","x.c4":"Millas",
    "x.fest":"El Baja Beach Fest se celebra cada agosto en la playa de Papas & Beer, Calle Coronado, centro de Rosarito.",
    "foot":"Versión de vista previa. Tarifas, fotos y fechas ocupadas son de ejemplo.",
    "dist":["Papas & Beer (sede del Baja Beach Fest)","Centro de Rosarito / Blvd. Benito Juárez","Pueblo pesquero de Popotla","Pueblo langostero de Puerto Nuevo","Aeropuerto Internacional de Tijuana (TIJ)","Garita de San Ysidro","Aeropuerto Internacional de San Diego (SAN)","Ruta del vino, Valle de Guadalupe","Ensenada"],
    "explore":[
      ["Centro de Rosarito","Boulevard Benito Juárez","La avenida principal con tiendas, mercados de artesanías, cafés y vida nocturna, junto al histórico Rosarito Beach Hotel."],
      ["Pueblo pesquero","Popotla","Las pangas llegan a la arena y venden la pesca del día. Come ceviche y pescado a la parrilla junto a las lanchas."],
      ["Pueblo langostero","Puerto Nuevo","Famoso por la langosta estilo Puerto Nuevo con frijoles, arroz y tortillas de harina recién hechas, además de tiendas de artesanía."],
      ["Favorito local","Los Portales de García","Un lugar muy querido para la langosta al estilo clásico de Baja, con frijoles, arroz y tortillas de harina recién hechas. Ideal para una comida larga y relajada."],
      ["Ruta del vino · paseo de un día","Valle de Guadalupe","La región vinícola más conocida de México, con casas de vino y restaurantes de la granja a la mesa."],
      ["Paseo de un día","Ensenada y La Bufadora","Tacos de pescado en el puerto y después el géiser marino que lanza agua muy alto."]],
    "dining":[
      ["Tacos · casual","Tacos El Yaqui","Un clásico de Rosarito para tacos de carne asada. Hay fila, pero avanza rápido."],
      ["Carnes · cena","Restaurante El Gaucho Argentino","Parrilla estilo argentino en Rosarito, nuestra recomendación para cortes y una cena larga y tranquila."],
      ["Mariscos · comida o cena","Marea Alta","Nuestro favorito para mariscos frescos, del ceviche y el aguachile al pescado a la parrilla."],
      ["Langosta · comida o cena","Los Portales de García","Nuestra recomendación para la clásica langosta estilo Puerto Nuevo con frijoles, arroz y tortillas recién hechas."],
      ["Alta cocina · cena","Maxico","Nuestra elección para una noche especial. Reserva con anticipación."],
      ["Bebidas · vida nocturna","Papas & Beer","El gran club frente a la playa en el centro de Rosarito y sede del Baja Beach Fest."]]
  }};
  const PAGE=window.STAY_T||{en:{},es:{}};
  const assetRoot=new URL(".",document.currentScript.src);
  const $=id=>document.getElementById(id);
  let lang="en";
  const navEs=()=>(navigator.language||"").toLowerCase().startsWith("es");
  try{const s=localStorage.getItem("ats-lang");lang=(s==="es"||s==="en")?s:(navEs()?"es":"en")}catch(e){lang=navEs()?"es":"en"}
  const t=k=>{const p=PAGE[lang]||{},c=CORE[lang];return p[k]??c[k]??(PAGE.en||{})[k]??CORE.en[k]};
  const loc=()=>lang==="es"?"es-MX":"en-US";

  const RATE=185, CLEAN=95, TAX=0.16, MIN=2;
  const today=new Date(); today.setHours(0,0,0,0);
  const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
  const booked=new Set();
  [[3,4],[11,3],[19,6],[33,4],[45,2],[52,5]].forEach(([s,n])=>{for(let i=0;i<n;i++)booked.add(iso(add(today,s+i)))});
  let view=new Date(today.getFullYear(),today.getMonth(),1), start=null, end=null;
  const fmt=d=>d.toLocaleDateString(loc(),{month:"short",day:"numeric"});
  const money=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
  const booking={
    arrival:$("in"), departure:$("out"), lines:$("lines"), reserve:$("reserve"),
    guests:$("guests"), section:$("book"), checkout:$("checkout"),
    title:$("co-title"), detail:$("co-detail"), status:$("co-status"),
    go:$("co-go"), cancel:$("co-cancel")
  };
  const hasCheckout=Object.values(booking).every(Boolean);

  function month(base,heading){
    const y=base.getFullYear(), m=base.getMonth();
    const wrap=document.createElement("div"); wrap.className="month";
    const h=document.createElement(heading); h.textContent=base.toLocaleDateString(loc(),{month:"long",year:"numeric"}); wrap.appendChild(h);
    const g=document.createElement("div"); g.className="grid7";
    t("dows").split(" ").forEach(d=>{const s=document.createElement("span");s.className="dow";s.textContent=d;g.appendChild(s)});
    for(let i=0;i<new Date(y,m,1).getDay();i++)g.appendChild(document.createElement("span"));
    const days=new Date(y,m+1,0).getDate();
    for(let d=1;d<=days;d++){
      const dt=new Date(y,m,d), k=iso(dt), b=document.createElement("button");
      b.type="button"; b.className="day"; b.textContent=d;
      if(dt<today){b.classList.add("past");b.disabled=true}
      else if(booked.has(k)){b.classList.add("booked");b.disabled=true;b.setAttribute("aria-label",fmt(dt)+", "+t("lg2"))}
      if(start&&k===iso(start))b.classList.add("start");
      if(end&&k===iso(end))b.classList.add("end");
      if(start&&end&&dt>start&&dt<end)b.classList.add("inrange");
      b.dataset.date=k;
      b.addEventListener("click",()=>pick(dt,b));
      g.appendChild(b);
    }
    wrap.appendChild(g); return wrap;
  }
  const all=sel=>document.querySelectorAll(sel);
  function render(){
    if(!all("[data-months]").length)return;
    const nx=new Date(view.getFullYear(),view.getMonth()+1,1);
    all("[data-months]").forEach(box=>{
      box.innerHTML="";
      const heading=box.closest("#hpop")?"h2":"h3";
      box.appendChild(month(view,heading));
      const n=month(nx,heading); n.classList.add("m2"); box.appendChild(n);
    });
    all("[data-cal-title]").forEach(el=>el.textContent=view.toLocaleDateString(loc(),{month:"long"})+" – "+nx.toLocaleDateString(loc(),{month:"long",year:"numeric"}));
    all("[data-cal-prev]").forEach(b=>b.disabled = view<=new Date(today.getFullYear(),today.getMonth(),1));
    summary();
  }
  function clear(a,b){
    const first=iso(a), last=iso(b);
    for(const day of booked)if(day>=first&&day<last)return false;
    return true;
  }
  function restoreBooking(){
    const params=new URLSearchParams(location.search);
    const date=value=>{
      if(!/^\d{4}-\d{2}-\d{2}$/.test(value||""))return null;
      const parsed=new Date(value+"T00:00:00");
      return iso(parsed)===value&&parsed>=today&&!booked.has(value)?parsed:null;
    };
    const arrival=date(params.get("check-in"));
    const departure=date(params.get("check-out"));
    if(arrival){
      start=arrival;
      view=new Date(start.getFullYear(),start.getMonth(),1);
      if(departure&&departure>start&&clear(start,departure))end=departure;
    }
    const guests=params.get("guests");
    if(Array.from(booking.guests.options).some(option=>option.value===guests))booking.guests.value=guests;
  }
  function searchParams(){
    const params=new URLSearchParams();
    const guests=$("hb-guests")?.value;
    if(start)params.set("check-in",iso(start));
    if(end)params.set("check-out",iso(end));
    if(guests&&(start||guests!=="2"))params.set("guests",guests);
    return params;
  }
  function pick(dt,button){
    const focusedCalendar=button===document.activeElement?button.closest("[data-months]"):null;
    if(!start||end||dt<=start){start=dt;end=null}
    else if(clear(start,dt)){end=dt}
    else{start=dt;end=null}
    render();
    focusedCalendar?.querySelector(`[data-date="${iso(dt)}"]`)?.focus({preventScroll:true});
    if(start&&end)document.dispatchEvent(new CustomEvent("stay:dates"));
  }
  function line(a,b,cls){const d=document.createElement("div");if(cls)d.className=cls;const x=document.createElement("span");x.textContent=a;d.appendChild(x);if(b!=null){const y=document.createElement("span");y.textContent=b;d.appendChild(y)}return d}
  function summary(){
    const nb=$("nb-dates"); if(nb)nb.textContent=start?(fmt(start)+(end?" – "+fmt(end):" – …")):t("nb.add");
    all("[data-show=in]").forEach(el=>{el.textContent=start?fmt(start):t("cin");el.classList.toggle("set",!!start)});
    all("[data-show=out]").forEach(el=>{el.textContent=end?fmt(end):t("cout");el.classList.toggle("set",!!end)});
    const {arrival,departure,lines:L,reserve:r}=booking;
    if(!(arrival&&departure&&L&&r))return;
    arrival.value=start?fmt(start):""; departure.value=end?fmt(end):"";
    arrival.placeholder=t("sel"); departure.placeholder=t("sel");
    L.innerHTML="";
    if(!(start&&end)){L.appendChild(line(start?t("pickOut"):t("pickDates")));r.disabled=true;return}
    const nights=Math.round((end-start)/864e5);
    if(nights<MIN){L.appendChild(line(t("minStay")));r.disabled=true;return}
    const sub=nights*RATE, tax=(sub+CLEAN)*TAX, tot=sub+CLEAN+tax;
    L.appendChild(line(money(RATE)+" × "+nights+" "+t("nights"),money(sub)));
    L.appendChild(line(t("clean"),money(CLEAN)));
    L.appendChild(line(t("tax"),money(tax)));
    L.appendChild(line(t("total"),money(tot),"total"));
    r.disabled=false; r.dataset.total=money(tot); r.dataset.nights=nights;
  }
  function checkoutText(){
    if(!(hasCheckout&&start&&end)||booking.reserve.disabled)return;
    const {title,detail,reserve,guests}=booking;
    title.textContent="Las Olas Grand 2010 · "+fmt(start)+" "+t("co.to")+" "+fmt(end);
    detail.textContent=reserve.dataset.nights+" "+t("nights")+", "+guests.value+" "+t("co.guests")+". "+t("co.total")+" "+reserve.dataset.total+" USD.";
  }
  const CARD_IMG={explore:["downtown","popotla","puerto-nuevo","los-portales","valle","bufadora"]};
  function cards(id,key){
    const box=$(id); if(!box)return; box.innerHTML="";
    t(key).forEach(([m,h,p],i)=>{
      const a=document.createElement("article"); a.className="card";
      const ph=document.createElement("div"); ph.className="card-ph"; a.appendChild(ph);
      const photo=CARD_IMG[key]?.[i];
      if(photo){
        const im=document.createElement("img");
        const source=width=>new URL("img/destinations/"+photo+"-"+width+".webp",assetRoot).href;
        im.alt=h;
        im.width=960;
        im.height=640;
        im.loading="lazy";
        im.decoding="async";
        im.sizes="(max-width: 560px) calc(100vw - 32px), (max-width: 900px) calc(50vw - 36px), (max-width: 1200px) calc(33.33vw - 37px), 371px";
        im.srcset=[480,640,960].map(width=>source(width)+" "+width+"w").join(", ");
        im.src=source(640);
        ph.appendChild(im);
        ph.classList.add("has-img");
      }
      const s=document.createElement("span"); s.className="meta"; s.textContent=m;
      const h3=document.createElement("h3"); h3.textContent=h;
      const pp=document.createElement("p"); pp.textContent=p;
      a.append(s,h3,pp); box.appendChild(a);
    });
  }
  const stars=n=>"★★★★★".slice(0,Math.round(n))+"☆☆☆☆☆".slice(0,5-Math.round(n));
  function reviews(){
    const cats=$("rv-cats"); if(cats){cats.innerHTML="";t("rv.cats").forEach(([n,v])=>{
      const li=document.createElement("li"), a=document.createElement("span"), bar=document.createElement("span"), fill=document.createElement("i"), b=document.createElement("b");
      a.textContent=n; bar.className="rv-bar"; fill.style.width=(v/5*100)+"%"; bar.appendChild(fill); b.textContent=v.toFixed(1);
      li.append(a,bar,b); cats.appendChild(li);})}
    const full=$("reviews-list");
    const list=full||$("review-preview-list");
    if(!list)return;
    list.querySelectorAll(".rv-card.sample").forEach(n=>n.remove());
    t("rv.items").forEach(([who,when,n,txt])=>{
      const c=document.createElement("article"); c.className="rv-card sample";
      const st=document.createElement("div"); st.className="rv-stars"; st.textContent=stars(n); st.setAttribute("role","img"); st.setAttribute("aria-label",t("ex")+" · "+n+" / 5");
      const q=document.createElement(full?"p":"blockquote"); q.className="rv-text"; q.textContent=txt;
      const m=document.createElement("div"); m.className="rv-meta";
      const w=document.createElement("b"); w.textContent=who; const d=document.createElement("span"); d.textContent=when;
      const ex=document.createElement("span"); ex.className="ex"; ex.textContent=t("ex");
      m.append(w);
      if(full)m.append(d);
      m.append(ex); c.append(st,q,m); list.appendChild(c);
    });
  }
  function dist(){
    const tb=$("dist"); if(!tb)return;
    const rows=[["20 min","~15 km",1],["15 min","~13 km"],["5 min","~3 km"],["12 min","~10 km"],["40 min","~50 km"],["40 min","~45 km"],["1 h "+t("border"),"~70 km"],["1 h","~70 km"],["50 min","~65 km"]];
    tb.innerHTML="";
    rows.forEach(([tm,km,star],i)=>{
      const tr=document.createElement("tr"); if(star)tr.className="star";
      const kmN=parseInt(km.replace(/\D/g,"")), mi=Math.max(1,Math.round(kmN*0.621371));
      [t("dist")[i],tm,kmN+" km",mi+" mi"].forEach((v,j)=>{const td=document.createElement("td");td.textContent=v;if(j===1)td.className="mins";if(j>1)td.className="unit";tr.appendChild(td)});
      const td=document.createElement("td"), bar=document.createElement("div"); bar.className="bar";
      bar.style.width=Math.max(4,parseInt(km.replace(/\D/g,""))/70*100)+"%"; td.appendChild(bar); tr.appendChild(td);
      tb.appendChild(tr);
    });
  }
  function applyLang(){
    document.documentElement.lang=lang;
    document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t(el.dataset.i18n);if(typeof v==="string")el.textContent=v});
    all("img[data-i18n-alt]").forEach(img=>{const v=t(img.dataset.i18nAlt);if(v)img.alt=v});
    all("[data-i18n-label]").forEach(el=>{const v=t(el.dataset.i18nLabel);if(v)el.setAttribute("aria-label",v)});
    const title=document.querySelector("title[data-i18n-title]");
    if(title)title.textContent=t(title.dataset.i18nTitle)+" · Artisantos Stay";
    if($("c-msg"))$("c-msg").placeholder=t("c.ph");
    all("[data-cal-prev]").forEach(b=>b.setAttribute("aria-label",t("prev"))); all("[data-cal-next]").forEach(b=>b.setAttribute("aria-label",t("next")));
    document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===lang));
    render(); dist(); reviews(); cards("explore-list","explore"); cards("dining-list","dining"); checkoutText();
  }
  function setLang(l){lang=l;try{localStorage.setItem("ats-lang",l)}catch(e){}applyLang()}
  document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
  all("[data-cal-prev]").forEach(b=>b.addEventListener("click",()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1);render()}));
  all("[data-cal-next]").forEach(b=>b.addEventListener("click",()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1);render()}));
  all("[data-guests]").forEach(g=>g.addEventListener("change",()=>{all("[data-guests]").forEach(o=>{if(o!==g)o.value=g.value});checkoutText()}));
  window.STAY={hasDates:()=>!!(start&&end),searchParams};
  if(hasCheckout){
    restoreBooking();
    const {reserve,checkout,status,go,cancel,section}=booking;
    reserve.addEventListener("click",()=>{
      checkoutText();
      checkout.hidden=false;
      status.hidden=true;
      checkout.scrollIntoView({behavior:"smooth",block:"center"});
    });
    go.addEventListener("click",()=>{status.hidden=false});
    cancel.addEventListener("click",()=>{
      checkout.hidden=true;
      section.scrollIntoView({behavior:"smooth"});
    });
  }
  const contact=$("cform"), message=$("c-msg"), contactStatus=$("c-status");
  if(contact&&message&&contactStatus)contact.addEventListener("submit",e=>{
    e.preventDefault();
    if(!message.value.trim()){contactStatus.textContent=t("c.empty");return}
    contact.reset(); contactStatus.textContent=t("c.ok");
  });
  const rf=$("rform"), reviewText=$("rv-text"), reviewStatus=$("rv-status");
  if(rf&&reviewText&&reviewStatus){
    const picks=rf.querySelectorAll("[data-star]"); let rating=0;
    const paint=n=>picks.forEach(b=>{b.classList.toggle("on",+b.dataset.star<=n);b.setAttribute("aria-pressed",+b.dataset.star<=n)});
    picks.forEach(b=>{b.addEventListener("click",()=>{rating=+b.dataset.star;paint(rating)});b.addEventListener("mouseenter",()=>paint(+b.dataset.star));b.addEventListener("mouseleave",()=>paint(rating))});
    rf.addEventListener("submit",e=>{
      e.preventDefault();
      if(!rating||!reviewText.value.trim()){reviewStatus.textContent=t("rv.need");return}
      rf.reset(); rating=0; paint(0); reviewStatus.textContent=t("rv.thanks");
    });
  }
  applyLang();
})();
