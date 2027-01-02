/* Saga Life Stories · codigo a medida de la tienda.
   Se carga desde Codigos externos con una sola linea:
   <script src="https://cdn.jsdelivr.net/gh/josearana85-lang/saga-tienda@main/saga.js"></script>
   Migrado desde Codigos externos el 2026-11-25. */
(function(){var D=document,W=window,dA=D.addEventListener,wA=W.addEventListener;
function late(t,f){if(typeof f!=='function')return false;if(t==='DOMContentLoaded'&&D.readyState!=='loading'){setTimeout(function(){f.call(D,new Event(t))},0);return true}if(t==='load'&&D.readyState==='complete'){setTimeout(function(){f.call(W,new Event(t))},0);return true}return false}
D.addEventListener=function(t,f,o){if(!late(t,f))return dA.call(this,t,f,o)};
W.addEventListener=function(t,f,o){if(!late(t,f))return wA.call(this,t,f,o)};
W.__sagaRestore=function(){D.addEventListener=dA;W.addEventListener=wA;delete W.__sagaRestore}})();
try{

(function(){
var t=window.LS&&LS.template;if(t&&t!=="home"&&t!=="category"){return;}
var css=document.createElement('style');
css.textContent='.sq-trigger{position:fixed;bottom:24px;left:24px;background:#7B2D3B;color:#FAFAF8;border:none;padding:16px 28px;border-radius:50px;font-family:Cormorant Garamond,serif;font-size:17px;font-weight:500;letter-spacing:.5px;cursor:pointer;z-index:9999;box-shadow:0 8px 32px rgba(123,45,59,.35);transition:all .4s cubic-bezier(.16,1,.3,1);display:flex;align-items:center;gap:10px}.sq-trigger:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(123,45,59,.45);background:#943648}.sq-trigger.sq-hidden{transform:translateY(100px);opacity:0;pointer-events:none}.sq-overlay{position:fixed;inset:0;background:rgba(49,49,49,.4);backdrop-filter:blur(4px);z-index:10000;opacity:0;pointer-events:none;transition:opacity .4s ease}.sq-overlay.sq-active{opacity:1;pointer-events:all}.sq-panel{position:fixed;bottom:0;left:0;right:0;max-height:92vh;background:#FAFAF8;border-radius:28px 28px 0 0;z-index:10001;transform:translateY(100%);transition:transform .5s cubic-bezier(.16,1,.3,1),visibility 0s .5s;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;visibility:hidden}.sq-panel.sq-active{transform:translateY(0);visibility:visible;transition:transform .5s cubic-bezier(.16,1,.3,1),visibility 0s}.sq-header{position:sticky;top:0;background:#FAFAF8;padding:20px 24px 12px;display:flex;justify-content:space-between;align-items:center;z-index:10;border-bottom:1px solid rgba(185,171,163,.2)}.sq-header h2{font-family:Cormorant Garamond,serif;font-size:22px;font-weight:400;color:#313131;letter-spacing:.5px;margin:0}.sq-close{width:36px;height:36px;border-radius:50%;border:none;background:#E5E5E5;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s;flex-shrink:0;padding:0}.sq-close:hover{background:#B9ABA3}.sq-close svg{width:16px;height:16px;stroke:#313131}.sq-body{padding:28px 24px 40px;min-height:360px}.sq-step{display:none;animation:sqFade .45s cubic-bezier(.16,1,.3,1)}.sq-step.sq-active{display:block}@keyframes sqFade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}.sq-question{font-family:Cormorant Garamond,serif;font-size:26px;font-weight:400;line-height:1.35;margin-bottom:28px;color:#313131}.sq-options{display:flex;flex-direction:column;gap:10px}.sq-opt{background:#FAFAF8;border:1.5px solid #E5E5E5;border-radius:16px;padding:18px 20px;cursor:pointer;transition:all .25s ease;display:flex;align-items:center;gap:14px}.sq-opt:hover{border-color:#B9ABA3;background:rgba(185,171,163,.06);transform:translateX(4px)}.sq-opt.sq-sel{border-color:#313131;background:rgba(49,49,49,.04)}.sq-icon{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}.sq-label{font-size:15px;font-weight:400;line-height:1.4;color:#313131}.sq-sub{font-size:13px;color:#888;margin-top:2px}.sq-rcard{background:#FAFAF8;border:1.5px solid #E5E5E5;border-radius:20px;overflow:hidden;margin-bottom:14px;transition:all .3s ease;animation:sqFade .5s cubic-bezier(.16,1,.3,1)}.sq-rcard:hover{box-shadow:0 8px 28px rgba(49,49,49,.08);transform:translateY(-2px)}.sq-rbody{padding:22px}.sq-badge{display:inline-block;background:#D7D8BB;color:#313131;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;padding:5px 12px;border-radius:20px;margin-bottom:14px}.sq-badge.sq-alt{background:#E9DBD2}.sq-rname{font-family:Cormorant Garamond,serif;font-size:22px;font-weight:500;margin-bottom:5px;color:#313131}.sq-rprice{font-size:17px;font-weight:500;color:#B9ABA3;margin-bottom:10px}.sq-rdesc{font-size:14px;line-height:1.6;color:#666;margin-bottom:18px}.sq-rlink{display:inline-flex;align-items:center;gap:8px;background:#313131;color:#FAFAF8;text-decoration:none;padding:13px 26px;border-radius:50px;font-size:14px;font-weight:500;letter-spacing:.3px;transition:all .3s ease}.sq-rlink:hover{background:#454545;transform:translateY(-1px)}.sq-rlink.sq-sec{background:transparent;color:#313131;border:1.5px solid #E5E5E5}.sq-rlink.sq-sec:hover{border-color:#B9ABA3;background:rgba(185,171,163,.06)}.sq-rlink svg{width:16px;height:16px}.sq-rintro{font-family:Cormorant Garamond,serif;font-size:28px;font-weight:400;line-height:1.35;margin-bottom:6px;color:#313131}.sq-rsub{font-size:14px;color:#B9ABA3;margin-bottom:24px;line-height:1.5}.sq-restart{display:block;width:100%;text-align:center;padding:14px;background:none;border:1.5px solid #E5E5E5;border-radius:50px;font-size:14px;color:#B9ABA3;cursor:pointer;margin-top:6px;transition:all .2s}.sq-restart:hover{border-color:#B9ABA3;color:#313131}.sq-welcome{text-align:center;padding:20px 0 10px}.sq-welcome .sq-question{font-size:30px;margin-bottom:12px}.sq-wsub{font-size:15px;color:#B9ABA3;line-height:1.6;margin-bottom:32px;max-width:320px;margin-left:auto;margin-right:auto}.sq-start{display:inline-flex;align-items:center;gap:10px;background:#313131;color:#FAFAF8;border:none;padding:16px 36px;border-radius:50px;font-family:Cormorant Garamond,serif;font-size:18px;font-weight:500;cursor:pointer;transition:all .3s;letter-spacing:.5px}.sq-start:hover{background:#454545;transform:translateY(-2px);box-shadow:0 8px 24px rgba(49,49,49,.2)}.sq-single .sq-rbody{text-align:center;padding:28px 22px}.sq-single .sq-rname{font-size:24px;margin-bottom:8px}.sq-single .sq-rdesc{max-width:340px;margin-left:auto;margin-right:auto}@media(min-width:640px){.sq-panel{max-width:480px;right:auto;left:24px;bottom:24px;border-radius:24px;max-height:85vh}.sq-trigger{bottom:28px;left:28px}}';
document.head.appendChild(css);

var link=document.createElement('link');
link.rel='stylesheet';
link.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Outfit:wght@300;400;500;600&display=swap';
document.head.appendChild(link);

var arrow='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>';

var R={
libro_bebe:{intro:"Para registrar los primeros a\u00f1os",products:[
{name:"Hola Mundo \u00b7 Personalizado",price:"$98.000",desc:"El libro de recuerdos de tu beb\u00e9, desde el embarazo hasta los 3 a\u00f1os. Con secciones para cada mes, hitos, fotos y datos especiales. Incluye el grabado del nombre en la tapa. Disponible en 6 colores.",url:"https://www.sagalifestories.com/productos/hola-mundo-beige-personalizado/",badge:"Nuestro m\u00e1s vendido"},
{name:"Hola Mundo Full",price:"$151.000",desc:"Incluye el libro Hola Mundo + Pack Embarazo + 10 hojas lisas extra. Todo en un solo combo para tener el registro m\u00e1s completo desde el primer d\u00eda.",url:"https://www.sagalifestories.com/productos/combo-hola-mundo-edicion-full-1og7j/",badge:"Pack completo",alt:true},
{name:"Hola Mundo Full con fotos",price:"$193.000",desc:"El combo m\u00e1s completo: Hola Mundo Full + fotos impresas incluidas. Para empezar a llenar el libro desde el primer momento.",url:"https://www.sagalifestories.com/productos/combo-hola-mundo-edicion-full-con-fotos-m46zt/",badge:"Con fotos incluidas",alt:true}
]},
libro_ninez:{intro:"Para seguir registrando su historia",products:[
{name:"Cr\u00f3nicas de mi Ni\u00f1ez \u00b7 Personalizado",price:"$98.000",desc:"Para registrar los recuerdos de la infancia, de 4 a 6 a\u00f1os. Cada a\u00f1o tiene su secci\u00f3n con fotos, an\u00e9cdotas y datos memorables. Incluye grabado del nombre en la tapa.",url:"https://www.sagalifestories.com/productos/cronicas-de-mi-ninez/",badge:"Ideal para esta etapa"}
]},
album:{intro:"Para preservar tus mejores fotos",products:[
{name:"\u00c1lbum Personalizado",price:"$98.000",desc:"Un \u00e1lbum de fotos premium con tu nombre grabado en la tapa. Ideal para preservar fotos familiares, de viajes o momentos especiales.",url:"https://www.sagalifestories.com/productos/album-personalizado/",badge:"M\u00e1s elegido"},
{name:"\u00c1lbum Personalizado + 24 fotos 10x10",price:"$148.000",desc:"El \u00e1lbum personalizado con grabado + 24 fotos impresas en formato 10x10 listas para pegar. \u00a1La soluci\u00f3n completa!",url:"https://www.sagalifestories.com/productos/album-personalizado-24-fotos-10x10-4xh6n/",badge:"\u00c1lbum + fotos",alt:true}
]},
fotolibro:{intro:"Para que tus fotos no queden en el celular",single:true,products:[
{name:"Fotolibro con grabado personalizado",price:"Desde $126.000 por transferencia",desc:"Vos elegís las fotos y nosotros armamos el diseño. Tapa entelada con lo que quieras grabado en dorado, de 40 a 80 páginas, A4 vertical o apaisado.",url:"https://www.sagalifestories.com/productos/fotolibro-entelado-1omqd/",badge:"Nuevo"}
]},
fotos:{intro:"Imprim\u00ed tus fotos favoritas",single:true,products:[
{name:"Impresi\u00f3n de fotos",price:"Desde $38.000",desc:"Eleg\u00ed entre distintos formatos y cantidades. Papel fotogr\u00e1fico premium.",url:"https://www.sagalifestories.com/fotos/",badge:"Ver todos los formatos",cat:true}
]},
regalos:{intro:"Para regalarle a alguien especial",products:[
{name:"Libro Cumpleaños",price:"$98.000",desc:"Un libro para que familia y amigos lo completen con fotos, anécdotas y mensajes. Con el nombre grabado en la tapa, para cualquier edad.",url:"https://www.sagalifestories.com/productos/libro-cumpleanos/",badge:"Para regalar"},
{name:"Cuaderno A5 con grabado",price:"$65.000",desc:"Tapa de lino con el nombre o la frase que elijas grabados en dorado. 100 hojas lisas para escribir, dibujar o hacer journaling.",url:"https://www.sagalifestories.com/productos/cuaderno-a5-i9pcc/",badge:"Cuaderno",alt:true}
]}
};

var OPT=[
{icon:"\ud83d\udc76",label:"Libro de Beb\u00e9 personalizado",sub:"0 a 3 a\u00f1os",value:"libro_bebe",bg:"#DFD5E8"},
{icon:"\ud83d\udcf8",label:"Fotolibro personalizado",sub:"Nuevo · Tus fotos impresas en un libro, lo diseñamos nosotros",value:"fotolibro",bg:"#E5E5E5"},
{icon:"\ud83e\uddd2",label:"Libro de Ni\u00f1ez personalizado",sub:"4 a 6 a\u00f1os",value:"libro_ninez",bg:"#D7D8BB"},
{icon:"\ud83d\udcd6",label:"\u00c1lbum personalizado con hojas lisas",sub:"Para fotos familiares, viajes, recuerdos",value:"album",bg:"#E9DBD2"},
{icon:"\ud83d\udcf7",label:"Impresi\u00f3n de fotos",sub:"Distintos formatos y cantidades",value:"fotos",bg:"#A6BFC5"},
{icon:"\ud83c\udf81",label:"Otros regalos",sub:"Libro de cumpleaños y cuaderno con grabado",value:"regalos",bg:"#E9DBD2"}
];

var trigger=document.createElement('div');
trigger.className='sq-trigger';
trigger.innerHTML='TE AYUDAMOS A ELEGIR';
document.body.appendChild(trigger);

var overlay=document.createElement('div');
overlay.className='sq-overlay';
document.body.appendChild(overlay);

var panel=document.createElement('div');
panel.className='sq-panel';
panel.innerHTML='<div class="sq-header"><h2></h2><div class="sq-close"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></div></div><div class="sq-body"></div>';
document.body.appendChild(panel);

var body=panel.querySelector('.sq-body');
var closeBtn=panel.querySelector('.sq-close');

function gtmEvent(event,data){if(window.dataLayer){var obj={event:event};if(data){for(var k in data){obj[k]=data[k];}}window.dataLayer.push(obj);}}

function open(){overlay.classList.add('sq-active');panel.classList.add('sq-active');trigger.classList.add('sq-hidden');gtmEvent('quiz_opened');question();}
function close(){overlay.classList.remove('sq-active');panel.classList.remove('sq-active');trigger.classList.remove('sq-hidden');}

trigger.addEventListener('click',open);
overlay.addEventListener('click',close);
closeBtn.addEventListener('click',close);

function ajustarTrigger(){
  var cookies=document.querySelector('.js-notification-cookie-banner');
  if(cookies&&cookies.offsetParent!==null){
    trigger.style.bottom=(cookies.offsetHeight+16)+'px';
  }else{
    trigger.style.bottom='24px';
  }
}
ajustarTrigger();
var obs=new MutationObserver(ajustarTrigger);
obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});

function welcome(){
body.innerHTML='<div class="sq-step sq-active"><div class="sq-welcome"><div class="sq-question">Encontr\u00e1 tu<br>Saga ideal</div><div class="sq-wsub">Contan\u00f3s qu\u00e9 est\u00e1s buscando y te llevamos al producto perfecto para vos.</div><div class="sq-start">Empezar <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></div></div></div>';
body.querySelector('.sq-start').addEventListener('click',question);
}

function question(){
var h='';
for(var i=0;i<OPT.length;i++){
var o=OPT[i];
h+='<div class="sq-opt" data-val="'+o.value+'"><div class="sq-icon" style="background:'+o.bg+'">'+o.icon+'</div><div><div class="sq-label">'+o.label+'</div>'+(o.sub?'<div class="sq-sub">'+o.sub+'</div>':'')+'</div></div>';
}
body.innerHTML='<div class="sq-step sq-active"><div class="sq-question">\u00bfQu\u00e9 est\u00e1s buscando?</div><div class="sq-options">'+h+'</div></div>';
var opts=body.querySelectorAll('.sq-opt');
for(var j=0;j<opts.length;j++){
opts[j].addEventListener('click',function(){
var el=this;el.classList.add('sq-sel');
var val=el.getAttribute('data-val');
gtmEvent('quiz_option_selected',{quiz_option:val});
setTimeout(function(){results(val);},300);
});
}
}

function results(key){
var d=R[key];
var h='<div class="sq-step sq-active"><div class="sq-rintro">'+d.intro+'</div><div class="sq-rsub">Esto es lo que te recomendamos.</div>';
for(var i=0;i<d.products.length;i++){
var p=d.products[i];
var bc=p.alt?'sq-badge sq-alt':'sq-badge';
var cc=d.single?'sq-rcard sq-single':'sq-rcard';
var lc=(i>0&&!d.single)?'sq-rlink sq-sec':'sq-rlink';
var bt=p.cat?'Ver opciones':'Ver producto';
var pr=p.price?'<div class="sq-rprice">'+p.price+'</div>':'';
h+='<div class="'+cc+'"><div class="sq-rbody"><div class="'+bc+'">'+p.badge+'</div><div class="sq-rname">'+p.name+'</div>'+pr+'<div class="sq-rdesc">'+p.desc+'</div><a href="'+p.url+'" target="_blank" class="'+lc+'">'+bt+' '+arrow+'</a></div></div>';
}
h+='<div class="sq-restart">Volver a elegir</div></div>';
body.innerHTML=h;
body.querySelector('.sq-restart').addEventListener('click',question);
var links=body.querySelectorAll('.sq-rlink');
for(var k=0;k<links.length;k++){
links[k].addEventListener('click',function(){
gtmEvent('quiz_product_click',{quiz_product:this.closest('.sq-rcard').querySelector('.sq-rname').textContent,quiz_category:key});
});
}
}
})();

}catch(e){console.error("saga bloque 1",e)}

/* SAGA · BARRA ANUNCIOS FIJA */
try{

(function(){
var css=document.createElement('style');
css.textContent='.js-promotional-banner{position:sticky;top:0;z-index:9998 !important}';
document.head.appendChild(css);
})();

}catch(e){console.error("saga bloque 2",e)}

/* SAGA · BENEFICIOS DEBAJO DEL BANNER (reemplaza section-welcome del template) */
try{

(function(){
if(window.location.pathname!=='/') return;

var link=document.createElement('link');
link.rel='stylesheet';
link.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Outfit:wght@300;400;500&display=swap';
document.head.appendChild(link);

var css=document.createElement('style');
css.textContent='section.section-welcome{display:none!important}'
+'#saga-beneficios{background:#FBF9F6;border-top:1px solid #E6E1DB;border-bottom:1px solid #E6E1DB;padding:34px 20px;font-family:Outfit,sans-serif}'
+'#saga-beneficios .sgb-in{max-width:1265px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:26px}'
+'#saga-beneficios .sgb-it{display:flex;gap:14px;align-items:flex-start}'
+'#saga-beneficios .sgb-ic{width:46px;height:46px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center}'
+'#saga-beneficios .sgb-ic svg{width:23px;height:23px;fill:none;stroke:#2E2B28;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}'
+'#saga-beneficios .sgb-it:nth-child(1) .sgb-ic{background:#E9DBD2}'
+'#saga-beneficios .sgb-it:nth-child(2) .sgb-ic{background:#D7D8BB}'
+'#saga-beneficios .sgb-it:nth-child(3) .sgb-ic{background:#A6BFC5}'
+'#saga-beneficios .sgb-it:nth-child(4) .sgb-ic{background:#DFD5E8}'
+'#saga-beneficios h5{font-family:Cormorant Garamond,serif;font-size:19px;font-weight:500;line-height:1.2;color:#2E2B28;margin:0}'
+'#saga-beneficios p{font-size:12px;line-height:1.6;color:#4A4540;margin:4px 0 0}'
+'@media(max-width:760px){'
+' #saga-beneficios{padding:34px 18px}'
+' #saga-beneficios .sgb-in{grid-template-columns:1fr 1fr;gap:34px 18px}'
+' #saga-beneficios .sgb-it{flex-direction:column;align-items:center;text-align:center;gap:11px}'
+' #saga-beneficios .sgb-ic{width:48px;height:48px}'
+' #saga-beneficios h5{font-size:17px}'
+' #saga-beneficios p{font-size:11.5px;line-height:1.65}'
+'}';
document.head.appendChild(css);

var newHTML='<div class="sgb-in">'
+'<div class="sgb-it"><div class="sgb-ic"><svg viewBox="0 0 24 24"><path d="M11.8 3H20a1 1 0 0 1 1 1v8.2L12 21.2 2.8 12z"/><circle cx="16.6" cy="7.4" r="1.3"/></svg></div><div><h5>Nombre grabado</h5><p>En dorado sobre la tapa, sin costo extra.</p></div></div>'
+'<div class="sgb-it"><div class="sgb-ic"><svg viewBox="0 0 24 24"><path d="M12 20.3s-7.2-4.7-7.2-9.6A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.2 2.9c0 4.9-7.2 9.6-7.2 9.6z"/></svg></div><div><h5>Para toda la vida</h5><p>Abrilo m\u00e1s adelante y volv\u00e9 a vivir cada momento.</p></div></div>'
+'<div class="sgb-it"><div class="sgb-ic"><svg viewBox="0 0 24 24"><path d="M6.6 8h10.8l1.3 11.2a1.4 1.4 0 0 1-1.4 1.6H6.7a1.4 1.4 0 0 1-1.4-1.6z"/><path d="M9 8V6.2a3 3 0 0 1 6 0V8"/></svg></div><div><h5>Bolsa de lienzo</h5><p>Para guardarlo y que te acompa\u00f1e siempre.</p></div></div>'
+'<div class="sgb-it"><div class="sgb-ic"><svg viewBox="0 0 24 24"><path d="M20 4 7.5 16.5"/><circle cx="20.7" cy="3.3" r="1.15"/><path d="M7.5 16.5c-1.7 1-2.6 2.1-2.6 3.2 1.3 0 2.5-.9 3.2-2.1"/></svg></div><div><h5>Hecho a mano</h5><p>Tapa dura forrada en tela, papel grueso y cada detalle cuidado.</p></div></div>'
+'</div>';

function inject(){
  if(document.getElementById('saga-beneficios')) return;
  var target=document.querySelector('section.section-welcome');
  if(target){
    var div=document.createElement('div');
    div.id='saga-beneficios';
    div.innerHTML=newHTML;
    target.parentNode.insertBefore(div,target);
  }
}

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',inject);
}else{
  inject();
}
})();

}catch(e){console.error("saga bloque 3",e)}
try{

(function() {
  var PRODUCT_URL = 'https://www.sagalifestories.com/productos/el-mejor-papa/';

  function makeBannerClickable() {
    var firstSlide = document.querySelector('.swiper-slide[data-swiper-slide-index="0"]');
    if (!firstSlide || firstSlide.dataset.clickable) return;

    firstSlide.dataset.clickable = 'true';
    firstSlide.style.cursor = 'pointer';

    firstSlide.addEventListener('click', function(e) {
      if (e.target.closest('a, button')) return;
      window.location.href = PRODUCT_URL;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', makeBannerClickable);
  } else {
    setTimeout(makeBannerClickable, 500);
  }
})();

}catch(e){console.error("saga bloque 4",e)}

/* SAGA · DISENO DE PRODUCTOS DESTACADOS (home) */
try{

(function(){
if(window.location.pathname!=='/') return;
if(window.__sgDestacados) return; window.__sgDestacados=true;

var css=document.createElement('style');
css.textContent=
 '.section-featured-home .js-item-product{padding:0 8px 16px}'
+'.section-featured-home .js-product-container{background:#fff;border:1px solid #E6E1DB;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .18s,border-color .18s}'
+'.section-featured-home .js-product-container:hover{border-color:#D5CEC6;box-shadow:0 12px 30px rgba(0,0,0,.07)}'
+'.section-featured-home .labels{transform:none!important;writing-mode:horizontal-tb!important;top:11px!important;left:11px!important;right:auto!important;bottom:auto!important;display:flex!important;flex-direction:column!important;gap:5px!important;align-items:flex-start!important}'
+'.section-featured-home .labels .label{background:#2E2B28;color:#fff;font-size:8.5px;letter-spacing:.13em;text-transform:uppercase;padding:5px 11px;border-radius:99px;writing-mode:horizontal-tb;transform:none;font-family:Outfit,sans-serif}'
+'.section-featured-home .sg-ahorro{background:#6E2E23;color:#fff;font-size:8.5px;letter-spacing:.13em;text-transform:uppercase;padding:5px 11px;border-radius:99px;font-family:Outfit,sans-serif;display:inline-block}'
+'.section-featured-home .js-item-name{font-family:Cormorant Garamond,serif!important;font-size:20px!important;font-weight:500!important;line-height:1.22!important;color:#2E2B28!important;opacity:1!important;margin-bottom:8px!important;text-align:left}'
+'.section-featured-home .js-insta-variant{width:14px!important;height:14px!important;border-radius:50%!important;border:1px solid #D5CEC6!important;padding:0!important;margin:0 4px 0 0!important;min-width:0!important}'
+'.section-featured-home .js-price-display{font-family:Cormorant Garamond,serif!important;font-size:25px!important;font-weight:500!important;color:#2E2B28!important}'
+'.section-featured-home .js-compare-price-display{color:#635D57!important;font-size:12.5px!important;font-family:Outfit,sans-serif!important}'
+'.section-featured-home .js-offer-label-private{display:none!important}'
+'.section-featured-home .js-payment-discount-price-prod,.section-featured-home .js-payment-discount-name-product{color:#3F6B4F!important;font-size:12px!important;font-family:Outfit,sans-serif!important}'
+'.section-featured-home .sg-cuotas{font-size:11.5px;color:#635D57;font-family:Outfit,sans-serif;margin-top:3px;display:block}'
+'.section-featured-home .js-item-product{display:flex!important;flex-direction:column!important}'
+'.section-featured-home .js-item-product > .item{display:flex!important;flex-direction:column!important;flex:1!important;height:auto!important}'
+'.section-featured-home .js-product-container{flex:1!important;height:auto!important}'
+'.section-featured-home .item-description{padding:16px 16px 18px;flex:1!important;display:flex!important;flex-direction:column!important}'
+'.section-featured-home .item-description > .item-link{display:flex!important;flex-direction:column!important;flex:1!important}'
+'.section-featured-home .item-actions{display:block!important;width:100%!important;margin-top:auto!important;padding-top:14px}'
+'.section-featured-home .item-actions .btn,.section-featured-home .js-open-quickshop{display:block!important;width:100%!important;background:#2E2B28!important;border:1px solid #2E2B28!important;color:#fff!important;border-radius:99px!important;padding:13px 10px!important;font-family:Outfit,sans-serif!important;font-size:9.5px!important;letter-spacing:.14em!important;text-transform:uppercase!important;text-align:center!important}'
+'.section-featured-home .item-actions .btn:hover{background:#1C1A18!important;border-color:#1C1A18!important}'
+'@media(max-width:760px){'
+' .section-featured-home .item-description{padding:13px}'
+' .section-featured-home .js-item-name{font-size:16.5px!important}'
+' .section-featured-home .js-price-display{font-size:20px!important}'
+' .section-featured-home .item-actions .btn{font-size:8.5px!important;letter-spacing:.05em!important;padding:12px 6px!important}'
+'}';
document.head.appendChild(css);

/* las 12 cuotas sin interes arrancan recien en este monto */
var MIN_CUOTAS=140000;

function num(t){ return parseInt(String(t).replace(/[^0-9]/g,''),10)||0; }
function pesos(n){ return '$'+n.toLocaleString('es-AR'); }

function mejorar(){
  var tit=document.querySelector('.js-products-featured-title');
  if(tit && tit.textContent.indexOf('vendidos')===-1) tit.textContent='Nuestros productos m\u00e1s vendidos';
  var cards=document.querySelectorAll('.section-featured-home .js-item-product');
  if(!cards.length) return false;
  for(var i=0;i<cards.length;i++){
    var c=cards[i];
    if(c.dataset.sgOk) continue;
    var precio=c.querySelector('.js-price-display');
    var tach=c.querySelector('.js-compare-price-display');
    if(!precio) continue;
    var p=num(precio.textContent);
    if(!p) continue;
    c.dataset.sgOk='1';

    if(tach){
      var t=num(tach.textContent);
      if(t>p){
        var cont=c.querySelector('.labels');
        if(cont && !cont.querySelector('.sg-ahorro')){
          var s=document.createElement('span');
          s.className='sg-ahorro';
          s.textContent='Ahorras '+pesos(t-p);
          cont.appendChild(s);
        }
      }
    }

    /* 12 cuotas sin interes: SOLO desde $140.000 */
    var caja=precio.closest('.item-price-container') || precio.parentNode;
    if(p>=MIN_CUOTAS && caja && !caja.querySelector('.sg-cuotas')){
      var q=document.createElement('span');
      q.className='sg-cuotas';
      q.textContent='Hasta 12 cuotas sin interes de '+pesos(Math.round(p/12));
      caja.appendChild(q);
    }

    var w=c.querySelector('.js-open-quickshop-wording');
    if(w) w.textContent='Agregar al carrito';
  }
  return true;
}

if(!mejorar()){
  var n=0,t=setInterval(function(){ if(mejorar()||++n>50) clearInterval(t); },200);
}
})();

}catch(e){console.error("saga bloque 5",e)}

/* SAGA · COMO SE ARMA TU LIBRO DE BEBE (home, debajo de la barra de ofertas) */
try{

(function(){
if(window.location.pathname!=='/') return;
if(window.__sgEscalera) return; window.__sgEscalera=true;

var css=document.createElement('style');
css.textContent=
 '#saga-escalera{background:#fff;padding:70px 20px;font-family:Outfit,sans-serif}'
+'#saga-escalera .sge-in{max-width:1240px;margin:0 auto}'
+'#saga-escalera .sge-top{text-align:center;margin-bottom:34px}'
+'#saga-escalera .sge-eye{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#635D57;display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:16px}'
+'#saga-escalera .sge-eye:before,#saga-escalera .sge-eye:after{content:"";height:1px;background:#D5CEC6;width:56px}'
+'#saga-escalera h2{font-family:Cormorant Garamond,serif;font-size:44px;font-weight:400;line-height:1.05;color:#2E2B28;margin:0;letter-spacing:-.015em}'
+'#saga-escalera h2 i{font-style:italic;font-weight:300}'
+'#saga-escalera .sge-grid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #E6E1DB;border-radius:16px;overflow:hidden}'
+'#saga-escalera .sge-col{padding:28px 26px;border-right:1px solid #E6E1DB;position:relative;background:#fff;display:flex;flex-direction:column}'
+'#saga-escalera .sge-col:last-child{border-right:none}'
+'#saga-escalera .sge-col.sge-hl{background:#E9DBD2}'
+'#saga-escalera .sge-step{font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:#635D57}'
+'#saga-escalera .sge-hl .sge-step{color:#453F3A}'
+'#saga-escalera .sge-step b{color:#6E2E23;font-weight:500}'
+'#saga-escalera h4{font-family:Cormorant Garamond,serif;font-size:25px;font-weight:500;margin:10px 0 0;line-height:1.2;color:#2E2B28}'
+'#saga-escalera .sge-pz{font-family:Cormorant Garamond,serif;font-size:27px;font-weight:500;margin-top:12px;color:#2E2B28}'
+'#saga-escalera .sge-tr{font-size:12px;color:#3F6B4F;margin-top:5px}'
+'#saga-escalera .sge-hl .sge-tr{color:#25482F}'
+'#saga-escalera ul{margin:14px 0 0 17px;padding:0;font-size:12.5px;color:#4A4540;line-height:1.85}'
+'#saga-escalera .sge-hl ul{color:#453F3A}'
+'#saga-escalera .sge-tot{font-size:12.5px;font-weight:500;color:#2E2B28;margin-top:11px;padding-top:11px;border-top:1px solid #E6E1DB}'
+'#saga-escalera .sge-hl .sge-tot{color:#2E2B28;border-top-color:rgba(46,43,40,.18)}'
+'#saga-escalera .sge-tags{margin-top:14px}'
+'#saga-escalera .sge-tag{display:inline-block;margin:0 7px 6px 0;background:#2E2B28;color:#fff;font-size:10px;letter-spacing:.13em;text-transform:uppercase;padding:6px 13px;border-radius:99px}'
+'#saga-escalera .sge-cta{margin-top:auto;padding-top:16px}'
+'#saga-escalera .sge-btn{display:block;text-align:center;text-decoration:none;border-radius:99px;padding:14px 18px;font-size:10px;letter-spacing:.16em;text-transform:uppercase;border:1px solid #2E2B28;background:transparent;color:#2E2B28;transition:.15s}'
+'#saga-escalera .sge-btn:hover{background:#2E2B28;color:#fff}'
+'#saga-escalera .sge-btn.sge-full{background:#2E2B28;color:#fff}'
+'#saga-escalera .sge-btn.sge-full:hover{background:#1C1A18}'
+'#saga-escalera .sge-arrow{position:absolute;top:50%;right:-14px;transform:translateY(-50%);z-index:3;background:#2E2B28;color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px}'
+'@media(max-width:760px){'
+' #saga-escalera{padding:46px 20px}'
+' #saga-escalera h2{font-size:30px}'
+' #saga-escalera .sge-grid{grid-template-columns:1fr}'
+' #saga-escalera .sge-col{border-right:none;border-bottom:1px solid #E6E1DB}'
+' #saga-escalera .sge-col:last-child{border-bottom:none}'
+' #saga-escalera .sge-arrow{top:auto;bottom:-14px;right:50%;transform:translateX(50%) rotate(90deg)}'
+'}';
document.head.appendChild(css);

var U1='/productos/hola-mundo-beige-personalizado/';
var U2='/productos/combo-hola-mundo-edicion-full-1og7j/';
var U3='/productos/combo-hola-mundo-edicion-full-con-fotos-m46zt/';

var html=''
+'<div class="sge-in">'
+'<div class="sge-top">'
+'<h2>Una historia,<br><i>tres formas de empezarla</i></h2>'
+'</div>'
+'<div class="sge-grid">'

+'<div class="sge-col">'
+'<div class="sge-step">Punto de partida</div>'
+'<h4>Libro Hola Mundo</h4>'
+'<div class="sge-pz">$98.000</div>'
+'<div class="sge-tr">$68.600 por transferencia</div>'
+'<ul><li>30 hojas dise\u00f1adas</li><li>Del nacimiento a los 3 a\u00f1os</li></ul>'
+'<div class="sge-cta"><a class="sge-btn" href="'+U1+'">Comprar</a></div>'
+'<div class="sge-arrow">&rarr;</div>'
+'</div>'

+'<div class="sge-col sge-hl">'
+'<div class="sge-step">Sum\u00e1s <b>$53.000</b></div>'
+'<h4>Combo FULL</h4>'
+'<div class="sge-pz">$151.000</div>'
+'<div class="sge-tr">$105.700 por transferencia</div>'
+'<ul><li>+ Pack Embarazo</li><li>+ Pack de hojas lisas</li></ul>'
+'<div class="sge-tot">Total 50 hojas</div>'
+'<div class="sge-tags"><span class="sge-tag">+ Env\u00edo gratis</span><span class="sge-tag">+ Ahorr\u00e1s $26.000</span></div>'
+'<div class="sge-cta"><a class="sge-btn sge-full" href="'+U2+'">Llevar el combo</a></div>'
+'<div class="sge-arrow">&rarr;</div>'
+'</div>'

+'<div class="sge-col">'
+'<div class="sge-step">Sum\u00e1s <b>$42.000</b> m\u00e1s</div>'
+'<h4>FULL + 24 fotos</h4>'
+'<div class="sge-pz">$193.000</div>'
+'<div class="sge-tr">$135.100 por transferencia</div>'
+'<ul><li>+ 24 fotos 10x10 impresas</li><li>Papel fotogr\u00e1fico</li></ul>'
+'<div class="sge-tot">Total 50 hojas</div>'
+'<div class="sge-tags"><span class="sge-tag">+ Ahorr\u00e1s $42.000</span></div>'
+'<div class="sge-cta"><a class="sge-btn" href="'+U3+'">Comprar</a></div>'
+'</div>'

+'</div></div>';

function inject(){
  if(document.getElementById('saga-escalera')) return true;
  var barra=document.querySelector('.section-informative-banners');
  if(!barra || !barra.parentNode) return false;
  var d=document.createElement('div');
  d.id='saga-escalera';
  d.innerHTML=html;
  barra.parentNode.insertBefore(d, barra.nextSibling);
  return true;
}

if(!inject()){
  var n=0,t=setInterval(function(){ if(inject()||++n>50) clearInterval(t); },200);
}
})();

}catch(e){console.error("saga bloque 6",e)}

/* SAGA · DISENO DE LAS RESENAS (app Revie) · formato "3 columnas" */
try{

(function(){
if(window.__sgRevie4) return; window.__sgRevie4=true;

var css=document.createElement('style');
css.id='sg-revie';
css.textContent=
 '#revie-tn-widget{max-width:1180px!important;margin:52px auto 16px!important;padding:0 16px!important;font-family:Outfit,sans-serif!important}'
+'#revie-tn-widget:before{content:"Miles de historias que ya se est\u00e1n escribiendo";display:block;font-family:Cormorant Garamond,serif;font-size:34px;font-weight:400;line-height:1.05;letter-spacing:-.015em;color:#2E2B28;text-align:center;margin-bottom:8px}'
+'#revie-tn-widget .topTest{font-family:Outfit,sans-serif!important;font-size:11px!important;font-weight:400!important;letter-spacing:.22em!important;text-transform:uppercase!important;color:#635D57!important;text-align:center!important;padding:0 0 26px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:9px!important;flex-wrap:wrap!important}'
+'#revie-tn-widget .topTest > div{display:inline-flex!important;align-items:center!important}'
+'#revie-tn-widget [data-star]::before{color:#D5CEC6!important}'
+'#revie-tn-widget [data-star]::after{color:#7F5525!important}'
+'#revie-tn-widget .titleRevie [data-star]{font-size:16px!important}'
+'#revie-tn-widget .tm-revie-review [data-star]{font-size:14px!important}'
+'#revie-tn-widget .gridTestimoniales{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:16px!important;align-items:stretch!important;position:static!important;height:auto!important}'
+'#revie-tn-widget .p-test,#revie-tn-widget .tt-rev-it{position:static!important;top:auto!important;left:auto!important;transform:none!important;width:auto!important;max-width:none!important;min-width:0!important;flex:none!important;margin:0!important;padding:0!important;display:flex!important;height:auto!important}'
+'#revie-tn-widget .tm-revie-review{width:100%!important;height:100%!important;background:#fff!important;border:1px solid #E6E1DB!important;border-radius:14px!important;overflow:hidden!important;transition:box-shadow .18s,border-color .18s}'
+'#revie-tn-widget .tm-revie-review:hover{border-color:#D5CEC6!important;box-shadow:0 10px 26px rgba(0,0,0,.06)!important}'
+'#revie-tn-widget .tm-revie-review > div:first-of-type{position:static!important;opacity:1!important;background:transparent!important;color:inherit!important;width:auto!important;height:auto!important;flex:1 1 auto!important;padding:17px 18px 18px!important;gap:4px!important}'
+'#revie-tn-widget .tm-rev-img,#revie-tn-widget .imgTest,#revie-tn-widget .reviesimage,#revie-tn-widget .emptyimg{display:none!important}'
+'#revie-tn-widget .tm-revie-hr,#revie-tn-widget .cont-tm-product,#revie-tn-widget .tm-revie-product{display:none!important}'
+'#revie-tn-widget .tm-rev-cus{font-family:Outfit,sans-serif!important;font-size:10.5px!important;font-weight:500!important;letter-spacing:.16em!important;text-transform:uppercase!important;color:#2E2B28!important}'
+'#revie-tn-widget .svg-revie svg{width:13px!important;height:13px!important;margin-left:5px!important}'
+'#revie-tn-widget .svg-revie circle{fill:#3F6B4F!important}'
+'#revie-tn-widget .time{display:none!important}'
+'#revie-tn-widget .tm-rev-com{font-family:Cormorant Garamond,serif!important;font-size:18px!important;line-height:1.45!important;font-weight:400!important;color:#2E2B28!important;margin-top:9px!important;display:-webkit-box!important;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden!important}'
+'#revie-tn-widget .centerTM{margin-top:20px!important;margin-bottom:0!important}'
+'#revie-tn-widget .centerTM > div{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;background:transparent!important;color:#2E2B28!important;border:1px solid #2E2B28!important;border-radius:99px!important;padding:13px 28px!important;font-family:Outfit,sans-serif!important;font-size:10px!important;letter-spacing:.16em!important;text-transform:uppercase!important;transition:.15s}'
+'#revie-tn-widget .centerTM > div:hover{background:#2E2B28!important;color:#fff!important}'
+'#revie-tn-widget .centerTM > div:hover .button-text{color:#fff!important}'
+'#revie-tn-widget .button-text{color:inherit!important}'
+'#revie-tn-widget .icon-Testimoniales{display:none!important}'
+'.modalTcontent,.div-modal-content-TM{border-radius:16px!important;font-family:Outfit,sans-serif!important}'
+'.div-modal-content-TM .tm-rev-com{font-family:Cormorant Garamond,serif!important;font-size:20px!important;color:#2E2B28!important;display:block!important;-webkit-line-clamp:none!important;overflow:visible!important}'
+'.div-modal-content-TM .tm-rev-img,.div-modal-content-TM .imgTest{display:block!important}'
+'.div-modal-content-TM [data-star]::before{color:#D5CEC6!important}'
+'.div-modal-content-TM [data-star]::after{color:#7F5525!important}'
+'[data-starlist]:before{color:#D5CEC6!important}'
+'[data-starlist]:after{color:#7F5525!important}'
+'.cont-revie-tn{max-width:1180px;margin:52px auto 0;padding:0 20px;font-family:Outfit,sans-serif}'
+'#revieList{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;align-items:stretch;max-width:1180px;margin:0 auto}'
+'#revieList > *:not(.detail-star){grid-column:1/-1}'
+'#revieList hr{display:none}'
+'#revieList .summary{align-items:center!important;background:#FBF8F5;border:1px solid #E6E1DB;border-radius:14px;padding:18px 24px;margin-bottom:22px!important}'
+'#revieList .opinions-text{font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:#635D57}'
+'#revieList .table{border:none;margin:0}'
+'#revieList .table td,#revieList .table th{border:none;padding:0 0 0 2px;font-size:12px;color:#635D57;vertical-align:middle}'
+'#revieList .table-start{background:none!important;font-family:Cormorant Garamond,serif;font-size:38px;line-height:1;color:#2E2B28;padding:0 16px 0 0!important;margin-right:0!important}'
+'#revieList .detail-star{background:#fff;border:1px solid #E6E1DB;border-radius:14px;padding:18px;margin:0!important;display:flex;flex-direction:column}'
+'#revieList .detail-star:hover{border-color:#D5CEC6;box-shadow:0 10px 26px rgba(0,0,0,.06)}'
+'#revieList .detail-star [data-starlist]{font-size:14px}'
+'#revieList .detail-star label{display:none!important}'
+'#revieList .detail-star b{font-family:Outfit,sans-serif;font-size:10.5px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#2E2B28;margin-right:8px!important}'
+'#revieList .detail-star span{font-size:11px!important;color:#635D57!important}'
+'#revieList .detail-star span:before{background:#3F6B4F!important;color:#fff!important}'
+'#revieList .commentRevie{font-family:Cormorant Garamond,serif;font-size:18px;line-height:1.45;font-weight:400;color:#2E2B28;margin-top:9px}'
+'#revieList .content-media-revie{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}'
+'#revieList .imagen-revie img,#revieList .vid-revie{border-radius:10px!important;max-height:88px!important;width:auto!important}'
+'.paginationRevie{gap:6px;margin-top:26px}'
+'.paginationRevie a{float:none!important;border:1px solid #E6E1DB!important;border-radius:99px!important;color:#2E2B28!important;font-family:Outfit,sans-serif;font-size:11px;padding:9px 15px!important;line-height:1!important}'
+'.paginationRevie a.active{background:#2E2B28!important;border-color:#2E2B28!important;color:#fff!important}'
+'.boton-show-description{background:transparent!important;color:#2E2B28!important;border:1px solid #2E2B28!important;border-radius:99px!important;font-family:Outfit,sans-serif;font-size:10px;letter-spacing:.16em;text-transform:uppercase;padding:13px 28px!important;max-width:260px!important;margin-top:22px!important}'
+'.boton-show-description:hover{background:#2E2B28!important;color:#fff!important}'
+'#revieList .review-revie{font-size:10px;color:#B9ABA3;text-align:center;margin-top:24px;display:flex;align-items:center;justify-content:center;gap:6px}'
+'#revieList .review-revie svg{opacity:.55}'
+'@media(max-width:1000px){'
+' #revie-tn-widget .gridTestimoniales{grid-template-columns:repeat(2,1fr)!important}'
+' #revieList{grid-template-columns:repeat(2,1fr)}'
+'}'
+'@media(max-width:700px){'
+' #revie-tn-widget{margin-top:38px!important}'
+' #revie-tn-widget:before{font-size:24px}'
+' #revie-tn-widget .topTest{padding-bottom:20px!important}'
+' #revie-tn-widget .gridTestimoniales{grid-template-columns:1fr!important;gap:12px!important}'
+' #revie-tn-widget .tm-rev-com{font-size:17px!important;-webkit-line-clamp:3}'
+' #revie-tn-widget .tm-revie-review > div:first-of-type{padding:15px 16px 16px!important}'
+' #revieList{grid-template-columns:1fr;gap:12px}'
+' .cont-revie-tn{margin-top:38px}'
+' #revieList .commentRevie{font-size:17px}'
+' #revieList .table-start{font-size:31px}'
+'}';

document.head.appendChild(css);

if(window.location.pathname==='/'){
  var listo=false;

  function mover(){
    if(listo) return true;
    var w=document.getElementById('revie-tn-widget');
    var esc=document.getElementById('saga-escalera');
    if(!w || !esc || !esc.parentNode) return false;
    var p=w.parentElement;
    var nodo=(p && p.tagName==='DIV' && !p.id && !p.className) ? p : w;
    if(nodo===esc || nodo.contains(esc)) return false;
    if(nodo.previousElementSibling!==esc){
      esc.parentNode.insertBefore(nodo, esc.nextSibling);
    }
    listo=true;
    return true;
  }

  if(!mover()){
    var obs=new MutationObserver(function(){ if(mover() && obs) obs.disconnect(); });
    obs.observe(document.body,{childList:true,subtree:true});
    var n=0, t=setInterval(function(){ if(mover() || ++n>150){ clearInterval(t); } },400);
  }
}
})();

}catch(e){console.error("saga bloque 7",e)}

/* SAGA · BARRA DE BENEFICIOS (reemplaza la barra .sg-mq del tema, sin tocarla) */
try{

(function(){
if(window.__sgBarra) return; window.__sgBarra=true;

var css=document.createElement('style');
css.id='sg-barra';
css.textContent=
 '.sg-mq{display:none!important}'
+'#saga-mq{background:#2E2B28;color:#fff;overflow:hidden;padding:12px 0;white-space:nowrap;position:relative;font-family:Outfit,sans-serif}'
+'#saga-mq .sgm-track{display:inline-flex;align-items:center;animation:sgmv 71s linear infinite;will-change:transform}'
+'#saga-mq:hover .sgm-track{animation-play-state:paused}'
+'#saga-mq span{font-size:11px;letter-spacing:.19em;text-transform:uppercase;padding:0 24px;font-weight:300;color:#fff}'
+'#saga-mq span b{font-weight:500}'
+'#saga-mq i{font-style:normal;color:#B9ABA3;font-size:11px}'
+'@keyframes sgmv{from{transform:translateX(0)}to{transform:translateX(-33.3333%)}}'
+'@media(max-width:760px){'
+' #saga-mq{padding:10px 0}'
+' #saga-mq span{font-size:10px;padding:0 16px;letter-spacing:.16em}'
+' #saga-mq i{font-size:10px}'
+' #saga-mq .sgm-track{animation-duration:50s}'
+'}'
+'@media(prefers-reduced-motion:reduce){ #saga-mq .sgm-track{animation:none} }';
document.head.appendChild(css);

var items=[
  '<span><b>Nuevo: fotolibros</b> con tapa entelada y grabado</span>',
  '<span><b>30% OFF</b> por transferencia</span>',
  '<span><b>Hasta 12 cuotas</b> sin inter\u00e9s desde $140.000</span>',
  '<span><b>Env\u00edo gratis</b> desde $120.000</span>',
  '<span><b>Grabado personalizado</b> de la tapa</span>',
  '<span>Eleg\u00ed entre <b>varios colores</b></span>',
  '<span><b>Terminaci\u00f3n artesanal</b></span>'
];

var unidad=items.join('<i>\u2733</i>')+'<i>\u2733</i>';
var pista=unidad+unidad+unidad;

function poner(){
  if(document.getElementById('saga-mq')) return true;
  var vieja=document.querySelector('.sg-mq');
  if(!vieja || !vieja.parentNode) return false;
  var d=document.createElement('div');
  d.id='saga-mq';
  d.setAttribute('aria-hidden','true');
  d.innerHTML='<div class="sgm-track">'+pista+'</div>';
  vieja.parentNode.insertBefore(d, vieja);
  return true;
}

if(!poner()){
  var n=0,t=setInterval(function(){ if(poner()||++n>50) clearInterval(t); },200);
}
})();

}catch(e){console.error("saga bloque 8",e)}

/* INICIO SAGA CAMPOS CUADRO (datos del bebé, cuadro de nacimiento) */
try{
!function(){var e=375947890,t=["Aries","Tauro","Géminis","Cáncer","Leo","Virgo","Libra","Escorpio","Sagitario","Capricornio","Acuario","Piscis"],o=[{k:"Nombre y apellido",l:"Nombre y apellido",ph:"Ej: Jazmín Arana",max:40,req:!0},{k:"Fecha de nacimiento",l:"Fecha de nacimiento",ph:"Ej: 26/06/2022",max:10,req:!0},{k:"Hora",l:"Hora (opcional)",ph:"Ej: 20:22",max:5,req:!1},{k:"Peso",l:"Peso (opcional)",ph:"Ej: 3,400 kg",max:10,req:!1},{k:"Talla",l:"Talla (opcional)",ph:"Ej: 48 cm",max:10,req:!1},{k:"Signo",l:"Signo del zodíaco",ph:"Elegí el signo",req:!0,sel:!0}];function r(){return window.LS&&LS.product&&Number(LS.product.id)===e}function a(){if(r()){var e=document.getElementById("product_form");if(e&&!e.querySelector(".sgc")){var a=e.querySelector(".js-addtocart"),c=e.querySelector(".form-quantity");if(a){for(var s=c||a;s&&s.parentElement!==e&&!s.contains(a);)s=s.parentElement;!function(){if(!document.getElementById("sgc-css")){var e=document.createElement("style");e.id="sgc-css",e.textContent='.sgc{margin:8px 0 22px;padding:20px;background:#F7F2EE;border-radius:14px}.sgc-t{font-family:"Cormorant Garamond",Georgia,serif;font-size:22px;font-weight:500;color:#313131;margin:0 0 4px}.sgc-s{font-size:12.5px;color:#6E655F;margin:0 0 16px;line-height:1.45}.sgc-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.sgc-f label{display:block;font-size:12px;font-weight:600;color:#313131;margin-bottom:5px}.sgc-f input,.sgc-f select{width:100%;box-sizing:border-box;height:44px;padding:0 13px;border:1.5px solid #E2D8D0;border-radius:10px;background:#fff;font-size:14px;color:#313131;outline:none;-webkit-appearance:none;appearance:none}.sgc-f select{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27https://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27%3E%3Cpath d=%27M1 1l5 5 5-5%27 fill=%27none%27 stroke=%27%23B9ABA3%27 stroke-width=%271.5%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 13px center;padding-right:34px}.sgc-f select.sgc-vacio{color:#B9ABA3}.sgc-f input:focus,.sgc-f select:focus{border-color:#B9ABA3}.sgc-f input::placeholder{color:#B9ABA3}.sgc-f.sgc-err input,.sgc-f.sgc-err select{border-color:#C0584B}.sgc-m{display:none;font-size:12.5px;color:#C0584B;margin-top:12px}.sgc-m.on{display:block}@media(max-width:480px){.sgc-g{grid-template-columns:1fr}}',document.head.appendChild(e)}}();var n=document.createElement("div");n.className="sgc";var i='<p class="sgc-t">Datos para el cuadro</p><p class="sgc-s">Los escribimos tal cual los cargás, así que revisá tildes y mayúsculas.</p><div class="sgc-g">';o.forEach(function(e,o){var r=' id="sgc-'+o+'" name="properties['+e.k+']"'+(e.req?' data-req="1"':"");i+='<div class="sgc-f"><label for="sgc-'+o+'">'+e.l+"</label>",e.sel?i+="<select"+r+' class="sgc-vacio"><option value="">'+e.ph+"</option>"+t.map(function(e){return'<option value="'+e+'">'+e+"</option>"}).join("")+"</select>":i+="<input"+r+' type="text" autocomplete="off" maxlength="'+e.max+'" placeholder="'+e.ph+'">',i+="</div>"}),i+='</div><p class="sgc-m">Completá los datos marcados para poder agregarlo al carrito.</p>',n.innerHTML=i,s.parentElement.insertBefore(n,s);var l=n.querySelector('[name="properties[Fecha de nacimiento]"]'),d=n.querySelector("select"),g=!1;d.addEventListener("change",function(){g=!0,d.classList.toggle("sgc-vacio",!d.value)}),l.addEventListener("input",function(){if(!g){var e=function(e){var o=/^\s*(\d{1,2})[\/\-.](\d{1,2})/.exec(e||"");if(!o)return"";var r=+o[1],a=+o[2];if(!r||!a||a>12||r>31)return"";var c=[10,11,0,1,2,3,4,5,6,7,8,9];return t[r>=[20,19,21,20,21,21,23,23,23,23,22,22][a-1]?c[a-1]:c[(a+10)%12]]}(l.value);e&&(d.value=e,d.classList.remove("sgc-vacio"),d.closest(".sgc-f").classList.remove("sgc-err"))}}),n.addEventListener("input",function(e){var t=e.target.closest(".sgc-f");t&&e.target.value.trim()&&t.classList.remove("sgc-err")})}}}}function c(e){var t=e.querySelector(".sgc");if(!t)return!0;var o=!0,r=null;return t.querySelectorAll("[data-req]").forEach(function(e){"INPUT"===e.tagName&&(e.value=e.value.replace(/\s+/g," ").trim());var t=e.closest(".sgc-f");e.value?t.classList.remove("sgc-err"):(o=!1,t.classList.add("sgc-err"),r||(r=e))}),t.querySelector(".sgc-m").classList.toggle("on",!o),r&&(r.scrollIntoView({behavior:"smooth",block:"center"}),r.focus({preventScroll:!0})),o}document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("#product_form .js-addtocart");if(t&&r())return c(t.form)?void t.form.querySelectorAll(".sgc input:not([data-req])").forEach(function(e){e.value.trim()||(e.disabled=!0,setTimeout(function(){e.disabled=!1},1500))}):(e.preventDefault(),void e.stopImmediatePropagation())},!0),document.addEventListener("submit",function(e){e.target&&"product_form"===e.target.id&&r()&&!c(e.target)&&(e.preventDefault(),e.stopImmediatePropagation())},!0),document.addEventListener("click",function(t){t.target.closest&&(t.target.closest('[data-quickshop-id="quick'+e+'"]')&&t.target.closest(".js-quickshop-modal-open, .js-addtocart, .item-actions")&&(t.preventDefault(),t.stopImmediatePropagation(),window.location.href="/productos/cuadro-nacimiento-personalizado/"))},!0),"loading"===document.readyState?document.addEventListener("DOMContentLoaded",a):a(),window.addEventListener("load",a)}();
}catch(e){console.error("saga bloque 9",e)}

/* FIN SAGA CAMPOS CUADRO */

/* INICIO SAGA GRABADO (campo Grabado personalizado; IDs de productos en el objeto del inicio) */
try{
!function(){var e={112658582:"hola-mundo-beige-personalizado",341919111:"combo-hola-mundo-edicion-full-1og7j",307729804:"combo-hola-mundo-edicion-full-con-fotos-m46zt",238906245:"album-personalizado",317829645:"album-personalizado-24-fotos-10x10-4xh6n",318056486:"cuaderno-a5-i9pcc",295848695:"lona-de-crecimiento-personalizada",285921652:"libro-cumpleanos",296446493:"la-mejor-mama",260798871:"cronicas-de-mi-ninez",382673137:"fotolibro-entelado-1omqd",168652306:"el-mejor-papa"};function t(){return!!e[window.LS&&LS.product?Number(LS.product.id):0]}function o(e){return!!e.querySelector('[name^="properties[campo_text"]')}function r(e){var t=e.querySelector(".sgg");t&&t.remove()}function a(){if(t()){var e=document.getElementById("product_form");if(e)if(o(e))r(e);else if(!e.querySelector(".sgg")){var a=e.querySelector(".js-addtocart");if(a){for(var n=e.querySelector(".form-quantity")||a;n&&n.parentElement!==e&&!n.contains(a);)n=n.parentElement;!function(){if(!document.getElementById("sgg-css")){var e=document.createElement("style");e.id="sgg-css",e.textContent=".sgg{margin:8px 0 22px;padding:18px 20px;background:#F7F2EE;border-radius:14px}.sgg label{display:block;font-size:13px;font-weight:600;color:#313131;margin:0 0 7px}.sgg input{width:100%;box-sizing:border-box;height:46px;padding:0 14px;border:1.5px solid #E2D8D0;border-radius:10px;background:#fff;font-size:15px;letter-spacing:.06em;text-transform:uppercase;color:#313131;outline:none}.sgg input:focus{border-color:#B9ABA3}.sgg input::placeholder{color:#B9ABA3;letter-spacing:.02em}.sgg-a{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:#6E655F;margin-top:7px;line-height:1.4}.sgg-c{white-space:nowrap;color:#B9ABA3}.sgg.sgg-err input{border-color:#C0584B}.sgg-m{display:none;font-size:12.5px;color:#C0584B;margin-top:8px}.sgg.sgg-err .sgg-m{display:block}",document.head.appendChild(e)}}();var i=document.createElement("div");i.className="sgg",i.innerHTML='<label for="sgg-in">Grabado personalizado:</label><input id="sgg-in" type="text" autocomplete="off" name="properties[Grabado personalizado]" placeholder="Por ej: EMMA"><div class="sgg-m">Escribí el texto del grabado para agregarlo al carrito.</div>',n.parentElement.insertBefore(i,n);var c=i.querySelector("input");c.addEventListener("input",function(){c.value.trim()&&i.classList.remove("sgg-err")})}}}}function n(e){var t=e.querySelector(".sgg");if(!t)return!0;var o=t.querySelector("input");return o.value=o.value.replace(/\s+/g," ").trim().toLocaleUpperCase("es-AR"),!!o.value||(t.classList.add("sgg-err"),o.scrollIntoView({behavior:"smooth",block:"center"}),o.focus({preventScroll:!0}),!1)}function i(){if(t()){setTimeout(a,1200);var e=document.getElementById("product_form");e&&window.MutationObserver&&new MutationObserver(function(){o(e)&&r(e);var n=e.querySelector(".saga-engrave-note"),m="Se graba en imprenta mayúscula.";295848695==LS.product.id&&n&&n.textContent!==m&&(n.textContent=m)}).observe(e,{childList:!0,subtree:!0})}}document.addEventListener("click",function(e){e.target.closest&&e.target.closest("#product_form .js-addtocart, #product_form #wallet-buy-now-panel button")&&t()&&(n(document.getElementById("product_form"))||(e.preventDefault(),e.stopImmediatePropagation()))},!0),document.addEventListener("submit",function(e){e.target&&"product_form"===e.target.id&&t()&&!n(e.target)&&(e.preventDefault(),e.stopImmediatePropagation())},!0),document.addEventListener("click",function(t){if(t.target.closest){var o=t.target.closest('[data-quickshop-id^="quick"]');if(o){var r=Number(o.getAttribute("data-quickshop-id").replace("quick",""));e[r]&&(document.querySelector('script[src*="CampoPersonalizado"]')||t.target.closest(".js-quickshop-modal-open, .js-addtocart, .item-actions")&&(t.preventDefault(),t.stopImmediatePropagation(),window.location.href="/productos/"+e[r]+"/"))}}},!0),"loading"===document.readyState?document.addEventListener("DOMContentLoaded",i):i()}();
}catch(e){console.error("saga bloque 10",e)}

/* FIN SAGA GRABADO */

/* INICIO SAGA CARRITO DATOS (muestra grabado y datos en el carrito) */
try{
!function(){var e=!1,t=null;function n(e){return String(e).replace(/[&<>"]/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[e]})}function r(){var t=document.querySelectorAll(".js-cart-item[data-item-id]");t.length&&fetch("/comprar/",{credentials:"same-origin"}).then(function(e){return e.text()}).then(function(e){for(var t,n={},r=/\bid:\s*(\d+),\s*name:\s*"(?:[^"\\]|\\.)*"\s*,[\s\S]*?\bproperties:\s*\{((?:\s*"(?:[^"\\]|\\.)*"\s*:\s*"(?:[^"\\]|\\.)*"\s*,?)*)\s*\}/g;t=r.exec(e);){for(var i,o=[],a=/"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/g;i=a.exec(t[2]);)try{o.push([JSON.parse('"'+i[1]+'"'),JSON.parse('"'+i[2]+'"')])}catch(e){}o.length&&(n[t[1]]=o)}return n}).then(function(r){e=!0,function(){if(!document.getElementById("sgx-css")){var e=document.createElement("style");e.id="sgx-css",e.textContent=".sgx{margin:4px 0 6px;font-size:12px;line-height:1.5;color:#6E655F}.sgx b{font-weight:600;color:#313131}",document.head.appendChild(e)}}(),t.forEach(function(e){var t=r[e.getAttribute("data-item-id")],i=e.querySelector(".sgx");if(t){var o=e.querySelector(".cart-item-name-container")||e,a=o.textContent;if(i||!(a.indexOf(t[0][1])>-1)){var c=t.map(function(e){return"<div><b>"+n(e[0])+":</b> "+n(e[1])+"</div>"}).join("");if(i)i.innerHTML!==c&&(i.innerHTML=c);else{var s=document.createElement("div");s.className="sgx",s.innerHTML=c;var u=o.querySelector(".cart-item-name");u&&u.nextSibling?o.insertBefore(s,u.nextSibling):o.appendChild(s)}}}else i&&i.remove()}),setTimeout(function(){e=!1},50)}).catch(function(){})}function i(){e||(clearTimeout(t),t=setTimeout(r,500))}function o(){r();var e=document.querySelectorAll('.js-ajax-cart-panel, .js-cart-table, [data-store="cart-page"]');window.MutationObserver&&e.forEach(function(e){new MutationObserver(function(e){for(var t=0;t<e.length;t++){var n=e[t].target;if(!n.closest||!n.closest(".sgx"))return void i()}}).observe(e,{childList:!0,subtree:!0})})}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",o):o()}();
}catch(e){console.error("saga bloque 11",e)}

/* FIN SAGA CARRITO DATOS */

/* Saga: ajuste bloque Combina al 30% transferencia (Cyber nov-2026) */
try{
(function(){var OLD=0.75,NEW=0.70;function fix(){var els=document.querySelectorAll('.sg-combina-tr');for(var i=0;i<els.length;i++){var tr=els[i];if(tr.getAttribute('data-t30'))continue;var m=tr.textContent.match(/\$\s?([\d.]+)/);if(!m)continue;var v=parseInt(m[1].replace(/\./g,''),10);if(!v)continue;var n=Math.round(Math.round(v/OLD)*NEW);tr.textContent='$'+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' con transferencia';tr.setAttribute('data-t30','1');}}if(document.readyState!=='loading'){fix();}else{document.addEventListener('DOMContentLoaded',fix);}var obs=new MutationObserver(fix);obs.observe(document.documentElement,{childList:true,subtree:true});})();
}catch(e){console.error("saga bloque 12",e)}

/* SAGA parche precios tema nov26 */
try{
(function(){var A='95,98,148,151,190,193,145,148,174,177,232,235,153,156,71.25,68.6,111,105.7,142.5,135.1,108.75,103.6,100,120'.split(','),M={},F=function(x){return String(Math.round(x*1e3)).replace(/\B(?=(\d{3})+$)/g,'.')},V=new WeakMap,H=new WeakMap,N=/\$(\s?)(\d+\.\d{3})/g,S=/\$\s?(95|190|145|174|232|71|111|142|108|100)\.[0257]{3}/,P=/El (libro|Álbum) solo, a \$\s?9[58]\.000, no llega por poco\./,Q=/(Sale \$\s?116\.000), así que el envío te queda gratis\./,t;for(var i=0;i<24;i+=2)M[F(A[i])]=F(A[i+1]);function g(e){return/(^|\s)sg[a-z]*-/.test(e.getAttribute('class'))}function r(e){var x;for(;e&&e!=document.body;e=e.parentElement)if(g(e))x=e;return x}function n(R,s){var w=document.createTreeWalker(R,4),x,v;while(x=w.nextNode()){if(H.get(x)===x.nodeValue)continue;v=x.nodeValue.replace(P,function(a,b){return b=='libro'?'El libro con el Pack Embarazo o el Pack de 10 hojas, también.':'El Álbum con un Pack de 10 hojas o fotos impresas, también.'}).replace(Q,'$1.').replace(/\b25% (OFF|off|de descuento)/g,'30% $1');if(s)v=v.replace(N,function(a,p,k){return M[k]?'$'+p+M[k]:a});if(v!=x.nodeValue)x.nodeValue=v;H.set(x,v)}}function c(){try{[].forEach.call(document.querySelectorAll('[class*=sg]'),function(e){if(g(e)&&r(e)==e){var s=V.get(e)||S.test(e.textContent);if(s)V.set(e,1);n(e,s)}})}catch(z){}}function o(){c();new MutationObserver(function(){clearTimeout(t);t=setTimeout(c,60)}).observe(document.body,{childList:1,subtree:1,characterData:1})}document.body?o():addEventListener('DOMContentLoaded',o)})()
}catch(e){console.error("saga bloque 13",e)}

/* SAGA precio "desde" del fotolibro por transferencia: se lee de su ficha, asi nunca queda viejo */
try{(function(){var P='/productos/fotolibro-entelado-1omqd/',cola=null;
window.__sgFotoPrecio=function(cb){
  var g=null;try{g=sessionStorage.getItem('sgFotoPrecio')}catch(e){}
  if(g)return cb(g);
  if(cola)return cola.push(cb);
  cola=[cb];
  fetch(P).then(function(r){return r.ok?r.text():''}).then(function(h){
    var n=new DOMParser().parseFromString(h,'text/html').getElementById('single-product');
    var v=n?JSON.parse(n.getAttribute('data-variants')||'[]'):[],m=null;
    v.forEach(function(x){if(x.price_number>0&&x.price_with_payment_discount_short&&(!m||x.price_number<m.price_number))m=x});
    var c=cola;cola=null;if(!m)return;
    try{sessionStorage.setItem('sgFotoPrecio',m.price_with_payment_discount_short)}catch(e){}
    c.forEach(function(f){f(m.price_with_payment_discount_short)});
  }).catch(function(){cola=null});
}})()}catch(e){console.error('saga precio fotolibro',e)}

/* SAGA fotolibro: desplegable del menu y portada de la categoria */
try{
(function(){var P='/productos/fotolibro-entelado-1omqd/',IM='//acdn-us.mitiendanube.com/stores/414/455/products/family-album-with-golden-rabbit-3999d31dd6deb594d117952890851157-';
function menu(){var a=[].find.call(document.querySelectorAll('.js-desktop-nav-item>a'),function(x){return/fotolibro/.test(x.pathname)});if(!a)return 0;var li=a.parentElement;if(li.querySelector('.sg-mega'))return 1;li.classList.add('sg-has-mega');var m=document.createElement('div');m.className='sg-mega';m.innerHTML='<div class="sgm-intro">Vos elegís las fotos y nosotros armamos el diseño. Tapa entelada con lo que quieras grabado en dorado.</div><a class="sgm-it" href="'+P+'"><div class="sgm-th"><img src="'+IM+'480-0.webp" alt="" loading="lazy"></div><div><div class="sgm-nm">Fotolibro con grabado</div><div class="sgm-dt">Desde <strong class="sgfp" style="font-weight:600">$126.000</strong> por transferencia<br>40 a 80 páginas</div></div></a><a class="sgm-pie" href="'+P+'#como-funciona">Ver cómo funciona<span>→</span></a>';li.appendChild(m);window.__sgFotoPrecio&&window.__sgFotoPrecio(function(t){m.querySelector('.sgfp').textContent=t});m.style.left=Math.round((li.offsetWidth-400)/2)+'px';return 1}
function go(){var n=0,t=setInterval(function(){if(menu()||++n>40)clearInterval(t)},250)}document.readyState=='loading'?document.addEventListener('DOMContentLoaded',go):go()})()
}catch(e){console.error("saga bloque 14",e)}

/* SAGA estilos nov26 */
(function(){var s=document.createElement("style");s.textContent=".js-addtocart.btn-primary:not([disabled]):not(.nostock){background:#7B2D3B!important;border-color:#7B2D3B!important;color:#fff!important}.js-addtocart.btn-primary:not([disabled]):not(.nostock):hover{background:#943648!important;border-color:#943648!important}@media(max-width:767px){.template-product .js-big-search-mobile,.template-product .product-thumbs-container{display:none!important}}";(document.head||document.documentElement).appendChild(s)})();
try{
(function(){var t;function f(){[].forEach.call(document.querySelectorAll('.sgm-dt'),function(d){var b=d.querySelector('b'),p=b&&+b.textContent.replace(/\D/g,''),s=d.querySelector('.sgxf');if(!p)return;if(!s){s=document.createElement('span');s.className='sgxf';s.style.cssText='display:block;color:#3A7D5C;font-size:11px';d.appendChild(s)}var x=(/Desde/.test(d.textContent)?'Desde ':'')+'$'+String(Math.round(p*.7)).replace(/\B(?=(\d{3})+$)/g,'.')+' por transferencia';if(s.textContent!=x)s.textContent=x})}f();new MutationObserver(function(){clearTimeout(t);t=setTimeout(f,120)}).observe(document.body,{childList:1,subtree:1,characterData:1})})()
}catch(e){console.error("saga bloque 15",e)}

/* SAGA ficha disenada: secciones de la descripcion con diseño de categoria */
try{
(function(){function R(){var D=document.querySelector('#single-product .user-content');if(!D||document.getElementById('sgc'))return;var H=[].slice.call(D.querySelectorAll('h3'));if(!H.length)return;
var s=[].find.call(document.scripts,function(x){return x.textContent.indexOf('sgc-hin'+'{')>0});if(!s)return;var t=s.textContent,a=t.indexOf('css.textContent=')+16,h=t.indexOf('appendChild(css)',a),c;try{c=new Function('return ('+t.slice(a,t.lastIndexOf(';',h))+')')()}catch(e){return}
var L=document.createElement('link');L.rel='stylesheet';L.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Outfit:wght@300;400;500&display=swap';document.head.appendChild(L);
c=c.replace(/section\.page-header[^}]*\}/g,'');var st=document.createElement('style');st.textContent=c+'#sgc .sfp-p{max-width:1180px;margin:56px auto;padding:0 24px}#sgc .sfp-p h2{font-family:Cormorant Garamond,serif;font-weight:400;font-size:36px;text-align:center;margin:0 0 28px;color:#2E2B28}.sfp-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(225px,1fr));gap:24px}@media(min-width:768px) and (max-width:1060px){.sfp-g{grid-template-columns:1fr 1fr}}.sfp-g>div{background:#FBF8F5;border-radius:16px;padding:26px}.sfp-g b{display:block;font-family:Cormorant Garamond,serif;font-size:42px;font-weight:300;color:#7B2D3B;line-height:1}.sfp-g h3{font-family:Outfit,sans-serif;font-size:15px;font-weight:500;margin:12px 0 8px;color:#2E2B28}.sfp-g p{font-family:Outfit,sans-serif;font-size:13.5px;line-height:1.6;color:#4A4540;margin:0}@media(max-width:767px){.sfp-g{grid-template-columns:1fr;gap:14px}#sgc .sfp-p{margin:40px auto}#sgc .sfp-p h2{font-size:30px}}.sfp-m{display:none}@media(max-width:767px){#sgc .sgc-tabla table{display:none}.sfp-m{display:grid;gap:10px}.sfp-m>div{display:grid;gap:3px;border:1px solid #E6E1DB;border-radius:14px;padding:14px 16px;background:#fff;font-family:Outfit,sans-serif;font-size:13.5px;color:#4A4540}.sfp-m b{color:#2E2B28}.sfp-m .sfp-t{color:#7B2D3B;font-weight:600}}';document.head.appendChild(st);
var V=[];try{V=JSON.parse(document.getElementById('single-product').getAttribute('data-variants'))||[]}catch(e){}
function pz(n){var b=null;V.forEach(function(v){var k=[v.option0,v.option1,v.option2].filter(function(z){return/p[aá]gina/i.test(z||'')})[0];if(k&&parseInt(k)==n&&(!b||v.price_number<b.price_number))b=v});return b}
var g='',f='',w='';H.forEach(function(h3,i){var n=[],x=h3.nextElementSibling;while(x&&x.tagName!='H3'){n.push(x);x=x.nextElementSibling}var T=h3.textContent,id=h3.id?' id="'+h3.id+'"':'',tb=n.filter(function(e){return e.tagName=='TABLE'})[0];
if(tb){var R=[].slice.call(tb.rows),r='',hd=[],ml='';R.forEach(function(row,j){var cs=[].slice.call(row.cells);r+='<tr>'+cs.map(function(td,k){if(!j&&k)hd.push(parseInt(td.textContent));return'<td'+(k?(j?'':' class="sgc-cab"'):' class="sgc-lbl"')+'>'+td.textContent+'</td>'}).join('')+'</tr>'});
if(/p[aá]gina/i.test(R[0].cells[0].textContent)&&V.length){var p1='<tr><td class="sgc-lbl">Precio</td>',p2='<tr><td class="sgc-lbl">Por transferencia</td>';hd.forEach(function(q){var v=pz(q);p1+='<td><b>'+(v?v.price_short:'')+'</b><br><small>(hasta 12 cuotas sin interés)</small></td>';p2+='<td><b style="color:#7B2D3B">'+(v?v.price_with_payment_discount_short:'')+'</b></td>'});r+=p1+'</tr>'+p2+'</tr>';hd.forEach(function(q,k){var v=pz(q),fo=R[1]?R[1].cells[k+1].textContent:'';ml+='<div><b>'+q+' páginas</b><span>'+fo+' fotos</span><span><b>'+(v?v.price_short:'')+'</b> · hasta 12 cuotas sin interés</span><span class="sfp-t">'+(v?v.price_with_payment_discount_short:'')+' por transferencia</span></div>'})}
g+='<div class="sgc-tabla"'+id+'><div class="sgc-tin"><h2>'+T+'</h2><table><tbody>'+r+'</tbody></table>'+(ml?'<div class="sfp-m">'+ml+'</div>':'')+'</div></div>';n.forEach(function(e){e.remove()})}
else if(n.length&&n.every(function(e){var b=e.querySelector('strong');return b&&/^\d+\./.test(b.textContent)})){g+='<div class="sfp-p"'+id+'><h2>'+T+'</h2><div class="sfp-g">'+n.map(function(e){var b=e.querySelector('strong'),m=b.textContent.match(/^(\d+)\.\s*(.*?)\.?$/);b.remove();return'<div><b>'+m[1]+'</b><h3>'+m[2]+'</h3><p>'+e.innerHTML.trim()+'</p></div>'}).join('')+'</div></div>';n.forEach(function(e){e.remove()})}
else{var q='';n.forEach(function(e){var b=e.querySelector('strong'),l=e.querySelector('a[href*="wa.me"]');if(l){w='<div class="sgf-wsp"><div class="sgf-wtx"><div class="sgf-wh">¿Tenés alguna duda?</div><div class="sgf-ws">Escribinos y te la resolvemos.</div></div><a class="sgf-wb" href="'+l.href+'" target="_blank" rel="noopener">Escribinos por WhatsApp</a></div>';e.remove()}else if(b&&e.querySelector('br')){var qq=b.textContent;b.remove();q+='<details><summary>'+qq+'</summary><p class="sgf-r">'+e.innerHTML.replace(/^\s*<br>/,'')+'</p></details>';e.remove()}});f+='<h2>'+T+'</h2>'+q}h3.remove()});
var C=D.closest('.container'),o=document.createElement('div');o.id='sgc';o.innerHTML=g;C.parentNode.insertBefore(o,C.nextSibling);if(f||w){var z=document.createElement('div');z.id='sgc-faq';z.innerHTML='<div class="sgf-in">'+w+f+'</div>';o.parentNode.insertBefore(z,o.nextSibling)}}document.readyState=='loading'?addEventListener('DOMContentLoaded',R):R()})()
}catch(e){console.error("saga bloque 16",e)}
window.__sagaRestore&&window.__sagaRestore();
window.__sagaLoaded=true;

/* SAGA ficha Hola Mundo unificada */
try{
/* SAGA ficha Hola Mundo unificada: tarjetas "Elegí tu versión".
   Se activa solo si el producto tiene una opción con los valores de VERS.
   Los precios se leen de data-variants (no hay precios fijos en el código). */
(function(){
var VERS={
 '30 hojas':{n:'Hola Mundo (30 hojas)',s:'El libro con el nombre grabado en la tapa'},
 'FULL':{n:'Hola Mundo FULL (50 hojas)',s:'Incluye Pack Embarazo y 10 hojas lisas',bd:'El más elegido',def:1},
 'FULL + 24 fotos':{n:'Hola Mundo FULL + 24 fotos',s:'Todo lo del FULL, más 24 fotos 10x10 impresas'},
 '30 hojas lisas':{n:'Álbum (30 hojas lisas)',s:'Para pegar tus fotos y escribir lo que quieras',def:1},
 '30 hojas + 24 fotos':{n:'Álbum + 24 fotos impresas',s:'Las mismas 30 hojas lisas, más 24 fotos 10x10 en papel fotográfico',cu:1}
};
var ORDEN=['30 hojas','FULL','FULL + 24 fotos','30 hojas lisas','30 hojas + 24 fotos'],ENVIO=120000,TRANSF=0.7;
function money(n){return '$'+Math.round(n).toLocaleString('es-AR')}
function run(){
 var sp=document.getElementById('single-product');if(!sp||document.getElementById('sgv'))return;
 var V;try{V=JSON.parse(sp.getAttribute('data-variants'))}catch(e){return}
 if(!V||!V.length)return;
 var k=-1;for(var i=0;i<3;i++){if(V.some(function(v){return VERS[v['option'+i]]})){k=i;break}}
 if(k<0)return;
 var form=document.getElementById('product_form');if(!form)return;
 var sel=form.querySelector('select[name="variation['+k+']"]');if(!sel)return;
 var css='#sgv{margin:4px 0 18px}#sgv .sgv-t{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#7a6d66;margin:0 0 8px}#sgv .sgv-o{position:relative;display:flex;gap:12px;align-items:flex-start;border:1px solid #d9cfc8;border-radius:10px;padding:12px 14px;margin-bottom:8px;background:#fff;cursor:pointer;transition:border-color .15s,box-shadow .15s}#sgv .sgv-o.on{border-color:#7B2D3B;box-shadow:0 0 0 1px #7B2D3B;background:#fdf9f7}#sgv .sgv-r{flex:0 0 18px;height:18px;border-radius:50%;border:1.5px solid #b9aba3;margin-top:2px;position:relative}#sgv .on .sgv-r{border-color:#7B2D3B}#sgv .on .sgv-r:after{content:"";position:absolute;inset:3px;border-radius:50%;background:#7B2D3B}#sgv .sgv-b{flex:1;min-width:0}#sgv .sgv-n{font-size:15px;color:#313131;font-weight:600;line-height:1.25}#sgv .sgv-s{font-size:12.5px;color:#7a6d66;margin-top:2px;line-height:1.35}#sgv .sgv-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#sgv .sgv-tag{font-size:11px;padding:2px 8px;border-radius:20px;background:#E9DBD2;color:#313131}#sgv .sgv-tag.g{background:#e3efe8;color:#2f6b4c}#sgv .sgv-p{text-align:right;flex:0 0 auto}#sgv .sgv-pr{font-size:15px;color:#313131;font-weight:600;white-space:nowrap}#sgv .sgv-ls{font-size:11.5px;color:#9b8f88;text-decoration:line-through}#sgv .sgv-tr{font-size:12px;color:#3A7D5C;white-space:nowrap;margin-top:2px}#sgv .sgv-bd{display:table;margin:0 0 6px;background:#7B2D3B;color:#fff;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;padding:2px 8px;border-radius:20px}.sgv-hide{display:none!important}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 /* ocultar el selector nativo de Versión (select y botones) */
 var grp=sel.closest('.js-product-variants-group')||sel.closest('.form-group')||sel.parentNode;
 if(grp&&!grp.querySelector('[name^="variation"]:not([name="variation['+k+']"])'))grp.classList.add('sgv-hide');
 var w=document.createElement('div');w.id='sgv';
 var vars=form.querySelector('.js-product-variants');(vars||form.firstChild).parentNode.insertBefore(w,vars||form.firstChild);
 function pick(ver){
  /* variante de esa versión con los demás valores actuales */
  var want={};for(var i=0;i<3;i++){var s=form.querySelector('select[name="variation['+i+']"]');if(s)want[i]=s.value}
  want[k]=ver;
  var m=V.filter(function(v){for(var i in want){if(v['option'+i]!=null&&v['option'+i]!==want[i])return false}return true})[0];
  if(!m)m=V.filter(function(v){return v['option'+k]===ver&&v.available})[0]||V.filter(function(v){return v['option'+k]===ver})[0];
  return m}
 function draw(){
  var on=sel.value;
  w.innerHTML='<div class="sgv-t">Elegí tu versión</div>'+ORDEN.filter(function(o){return V.some(function(v){return v['option'+k]===o})}).map(function(o){
   var c=VERS[o],v=pick(o)||{},p=v.price_number||0,l=v.compare_at_price_number||0,tags=[];
   if(l>p)tags.push('<span class="sgv-tag">Ahorrás '+money(l-p)+'</span>');
   if(p>=ENVIO)tags.push('<span class="sgv-tag g">Envío gratis</span>');
   if(c.cu&&p>=140000)tags.push('<span class="sgv-tag">Hasta 12 cuotas sin interés</span>');
   return '<div class="sgv-o'+(o===on?' on':'')+'" data-v="'+o+'">'+'<span class="sgv-r"></span><div class="sgv-b">'+(c.bd?'<span class="sgv-bd">'+c.bd+'</span>':'')+'<div class="sgv-n">'+c.n+'</div><div class="sgv-s">'+c.s+'</div>'+(tags.length?'<div class="sgv-tags">'+tags.join('')+'</div>':'')+'</div><div class="sgv-p">'+(l>p?'<div class="sgv-ls">'+money(l)+'</div>':'')+'<div class="sgv-pr">'+money(p)+'</div><div class="sgv-tr">'+money(p*TRANSF)+' transf.</div></div></div>'}).join('')}
 function choose(o){
  if(sel.value===o)return;
  var b=form.querySelector('.js-insta-variant[data-option="'+o.replace(/"/g,'\\"')+'"]');
  if(b&&grp&&grp.contains(b)){b.click()}else{sel.value=o;if(window.jQuery)jQuery(sel).trigger('change');else sel.dispatchEvent(new Event('change',{bubbles:true}))}
 }
 w.addEventListener('click',function(e){var o=e.target.closest('.sgv-o');if(o){choose(o.getAttribute('data-v'));setTimeout(draw,50)}});
 form.addEventListener('change',function(){setTimeout(draw,50)});
 /* por defecto, FULL (salvo que el link traiga una variante elegida) */
 if(!/[?&]variant=/.test(location.search)){for(var d in VERS){if(VERS[d].def&&sel.value!==d&&V.some(function(v){return v['option'+k]===d})){choose(d);break}}}
 draw();
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run();
})();
}catch(e){console.error("saga sgv",e)}

/* SAGA links a fichas viejas del Hola Mundo -> ficha unificada */
try{(function(){var N='/productos/combo-hola-mundo-edicion-full-1og7j/',M={'hola-mundo-beige-personalizado':N+'?variant=1646632302','combo-hola-mundo-edicion-full-con-fotos-m46zt':N+'?variant=1646632309','album-personalizado-24-fotos':'/productos/album-personalizado/?variant=1669172976'};function fix(r){(r||document).querySelectorAll('a[href*="/productos/"]').forEach(function(a){for(var k in M){if(a.getAttribute('href').indexOf('/productos/'+k)>-1){a.setAttribute('href',M[k]);break}}})}function go(){fix();new MutationObserver(function(m){m.forEach(function(x){x.addedNodes.forEach(function(n){if(n.querySelectorAll)fix(n)})})}).observe(document.body,{childList:true,subtree:true})}document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go()})()}catch(e){console.error('saga links',e)}

/* SAGA menu Bebe: Libro Hola Mundo, lona y cuadro */
try{(function(){var C='https://acdn-us.mitiendanube.com/stores/414/455/products/',I=[
{u:'/productos/combo-hola-mundo-edicion-full-1og7j/',n:'Libro Hola Mundo',p:'Desde <b>$98.000</b> \u00b7 30 o 50 hojas',t:'Desde $68.600 por transferencia',keep:1},
{u:'/productos/lona-de-crecimiento-personalizada/',n:'Lona de crecimiento',p:'<b>$70.000</b> \u00b7 con su nombre',t:'$49.000 por transferencia',img:C+'chatgpt-image-sep-30-2026-11_25_16-am-b434ccccf7ff7ed23d17907923313915-240-0.webp'},
{u:'/productos/cuadro-nacimiento-personalizado/',n:'Cuadro de nacimiento',p:'<b>$50.000</b> \u00b7 6 motivos',t:'$35.000 por transferencia',img:C+'2a-02398c9b5b45680b8917926845565721-240-0.webp'}];
function run(){var li=[].slice.call(document.querySelectorAll('.sg-has-mega')).filter(function(l){var a=l.querySelector('a');return a&&/^\s*Beb/.test(a.textContent)})[0];var m=li&&li.querySelector('.sg-mega');if(!m)return false;if(m.getAttribute('data-sgb'))return true;var its=m.querySelectorAll('a.sgm-it');if(!its.length)return false;var keepImg=its[0].querySelector('img');keepImg=keepImg&&(keepImg.getAttribute('src')||'');var pie=m.querySelector('.sgm-pie');[].forEach.call(its,function(a){a.parentNode.removeChild(a)});I.forEach(function(x){var a=document.createElement('a');a.className='sgm-it';a.href=x.u;a.innerHTML='<div class="sgm-th"><img src="'+(x.keep?keepImg:x.img)+'" alt="'+x.n+'" loading="lazy"></div><div><div class="sgm-nm">'+x.n+'</div><div class="sgm-dt">'+x.p+'<span class="sgxf" style="display:block;color:#3A7D5C;font-size:12px">'+x.t+'</span></div></div>';m.insertBefore(a,pie)});m.setAttribute('data-sgb','1');return true}
var n=0,iv=setInterval(function(){if(run()||++n>40)clearInterval(iv)},250)})()}catch(e){console.error('saga menu bebe',e)}

/* SAGA categoria Bebe: sin recuadro de upsell; colores actualizados */
try{(function(){function run(){var ok=false;if(/^\/bebe(\/|$)/.test(location.pathname)){var u=document.querySelector('#sgc .sgc-up');if(u){u.style.display='none';ok=true}}
[].forEach.call(document.querySelectorAll('.sgc-nota2'),function(p){if(p.textContent.indexOf('7 colores de tapa')>-1)p.textContent=p.textContent.replace('7 colores de tapa','4 colores de tapa')});
[].forEach.call(document.querySelectorAll('.sgf-r'),function(p){if(p.textContent.indexOf('hay 7 colores')>-1)p.innerHTML=p.innerHTML.replace(/S\u00ed, hay <b>7 colores<\/b>: beige, verde, violeta, celeste, mostaza, gris y bord\u00f3\./,'S\u00ed, hoy hay <b>4 colores</b>: beige, gris, verde y bord\u00f3.')});return ok}
var n=0,iv=setInterval(function(){if(run()||++n>40)clearInterval(iv)},250)})()}catch(e){console.error('saga bebe cat',e)}

/* SAGA ficha Hola Mundo: bloque "Sumale a tu libro" (agregados segun la version) */
try{(function(){
var P={emb:{id:79706593,n:'Pack Embarazo',s:'Hojas para la dulce espera, semana a semana',p:45000},
hoj:{id:61732119,n:'10 hojas lisas',s:'Para intercalar donde quieras',p:34000},
fot:{id:55135863,n:'24 fotos 10x10 impresas',s:'Listas para pegar, papel fotográfico',p:58000}};
var POR={'30 hojas':['emb','hoj','fot'],'FULL':['hoj','fot'],'FULL + 24 fotos':['hoj','fot'],'30 hojas lisas':['hoj'],'30 hojas + 24 fotos':['hoj','fot']};
var TRANSF=0.7;
function money(n){return '$'+Math.round(n).toLocaleString('es-AR')}
function run(){
 var sgv=document.getElementById('sgv'),form=document.getElementById('product_form');
 if(!sgv||!form||document.getElementById('sga'))return !!document.getElementById('sga');
 if(!form.querySelector('.sgg')&&n<30)return false;
 var sp=document.getElementById('single-product'),V;try{V=JSON.parse(sp.getAttribute('data-variants'))}catch(e){return true}
 var sel=form.querySelector('select[name="variation[0]"]');if(!sel)return true;
 var css='body.sg-hm section.sg-combina{display:none!important}#sga{margin:6px 0 18px;border:1px solid #e6ddd6;border-radius:10px;padding:14px;background:#fdfbf9}#sga .sga-t{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#7a6d66;margin:0 0 10px}#sga label{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid #f0e9e4;cursor:pointer;margin:0}#sga label:first-of-type{border-top:0}#sga input{width:18px;height:18px;margin-top:2px;accent-color:#7B2D3B;flex:0 0 18px}#sga .sga-b{flex:1;min-width:0}#sga .sga-n{font-size:14px;color:#313131;font-weight:600}#sga .sga-s{font-size:12px;color:#7a6d66}#sga .sga-p{font-size:14px;color:#313131;font-weight:600;white-space:nowrap}#sga .sga-tip{margin-top:10px;background:#e3efe8;color:#2f6b4c;border-radius:8px;padding:10px 12px;font-size:13px;display:flex;gap:10px;align-items:center;justify-content:space-between}#sga .sga-tip button{background:#2f6b4c;color:#fff;border:0;border-radius:20px;padding:6px 12px;font-size:12px;white-space:nowrap;cursor:pointer}#sga .sga-tot{margin-top:10px;padding-top:10px;border-top:1px solid #e6ddd6;display:flex;justify-content:space-between;align-items:baseline;font-size:14px;color:#313131}#sga .sga-tot b{font-size:16px}#sga .sga-tot span{color:#3A7D5C;font-size:12.5px;display:block;text-align:right}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var box=document.createElement('div');box.id='sga';
 var anchor=form.querySelector('.sgg')||sgv;anchor.parentNode.insertBefore(box,anchor.nextSibling);
 /* sacar el bloque Combina de esta ficha */
 document.body.classList.add('sg-hm');
 var chk={};
 function price(ver){var c=form.querySelector('select[name="variation[1]"]'),cv=c?c.value:null;var m=V.filter(function(v){return v.option0===ver&&(!cv||v.option1===cv)})[0]||V.filter(function(v){return v.option0===ver})[0];return m?m.price_number:0}
 function draw(){
  var ver=sel.value,list=POR[ver]||[],base=price(ver);
  Object.keys(chk).forEach(function(k){if(list.indexOf(k)<0)delete chk[k]});
  var add=0;list.forEach(function(k){if(chk[k])add+=P[k].p});
  var qb=form.querySelector('button.btn-primary.btn-big');if(qb)qb.style.display=add?'none':'';
  var tip='';
  if(ver==='30 hojas'&&chk.emb&&chk.hoj){var d=base+P.emb.p+P.hoj.p-price('FULL');if(d>0)tip='Con el FULL te sale '+money(d)+' menos, con lo mismo.<button type="button" data-go="FULL" data-off="emb,hoj">Cambiar al FULL</button>'}
  if(ver==='FULL'&&chk.fot){var d2=base+P.fot.p-price('FULL + 24 fotos');if(d2>0)tip='Con FULL + 24 fotos ahorrás '+money(d2)+'.<button type="button" data-go="FULL + 24 fotos" data-off="fot">Cambiar</button>'}
  box.innerHTML='<div class="sga-t">Sumale a tu '+(/^30 hojas (lisas|\+)/.test(ver)?'álbum':'libro')+'</div>'+list.map(function(k){var x=P[k],nm=(k==='fot'&&/24 fotos$/.test(ver))?'24 fotos 10x10 más':x.n;return '<label><input type="checkbox" data-k="'+k+'"'+(chk[k]?' checked':'')+'><span class="sga-b"><span class="sga-n">'+nm+'</span><br><span class="sga-s">'+x.s+'</span></span><span class="sga-p">+'+money(x.p)+'</span></label>'}).join('')+(tip?'<div class="sga-tip"><span>'+tip.replace(/<button[\s\S]*$/,'')+'</span>'+tip.slice(tip.indexOf('<button'))+'</div>':'')+(add?'<div class="sga-tot"><span style="color:#313131;font-size:14px;text-align:left">Total con agregados</span><div><b>'+money(base+add)+'</b><span>'+money((base+add)*TRANSF)+' por transferencia</span></div></div>':'');
 }
 box.addEventListener('change',function(e){var k=e.target.getAttribute('data-k');if(k){chk[k]=e.target.checked;draw()}});
 box.addEventListener('click',function(e){var b=e.target.closest('button[data-go]');if(!b)return;(b.getAttribute('data-off')||'').split(',').forEach(function(k){delete chk[k]});var c=document.querySelector('#sgv .sgv-o[data-v="'+b.getAttribute('data-go')+'"]');if(c)c.click();setTimeout(draw,120)});
 form.addEventListener('change',function(){setTimeout(draw,80)});
 sgv.addEventListener('click',function(){setTimeout(draw,120)});
 /* al agregar al carrito, sumar los agregados marcados */
 var busy=false;
 document.addEventListener('click',function(e){
  var b=e.target.closest('.js-addtocart');if(!b||busy||b.getAttribute('data-sga-pass'))return;
  var ks=Object.keys(chk).filter(function(k){return chk[k]});if(!ks.length)return;
  var g=form.querySelector('[name="properties[Grabado personalizado]"]');if(g&&!g.value.trim())return;
  e.preventDefault();e.stopImmediatePropagation();busy=true;
  var url=form.getAttribute('action');
  ks.reduce(function(pr,k){return pr.then(function(){var fd=new FormData();fd.append('add_to_cart',P[k].id);fd.append('quantity','1');return fetch(url,{method:'POST',body:fd,credentials:'same-origin'})})},Promise.resolve())
  .then(function(){},function(err){console.error('saga agregados',err)})
  .then(function(){busy=false;b.setAttribute('data-sga-pass','1');b.click();setTimeout(function(){b.removeAttribute('data-sga-pass')},500);chk={};setTimeout(draw,300)});
 },true);
 draw();return true;
}
var n=0,iv=setInterval(function(){if(run()||++n>40)clearInterval(iv)},250);
})()}catch(e){console.error('saga agregados',e)}


/* SAGA videos en la ficha Hola Mundo (copia del bloque de videos del inicio; desktop: columna izquierda bajo las fotos; mobile: despues del formulario de compra) */
try{

(function(){
if(!/^\/productos\/combo-hola-mundo-edicion-full-1og7j\/?$/.test(window.location.pathname)) return;
if(window.__sgVidFicha) return; window.__sgVidFicha=true;

var css=document.createElement('style');
css.textContent=
 '#sg-vf{background:#fff;padding:58px 20px 62px;font-family:Outfit,sans-serif}'
+'#sg-vf .sgvin{max-width:1180px;margin:0 auto}'
+'#sg-vf .kick{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#635D57;display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:14px}'
+'#sg-vf .kick:before,#sg-vf .kick:after{content:"";height:1px;width:52px;background:#D5CEC6}'
+'#sg-vf h2{font-family:Cormorant Garamond,serif;font-size:38px;font-weight:400;line-height:1.05;letter-spacing:-.015em;color:#2E2B28;margin:0;text-align:center}'
+'#sg-vf .sub{text-align:center;font-size:13.5px;color:#635D57;margin:9px 0 30px}'
+'#sg-vf .sgvrow{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:0}'
+'#sg-vf .it{position:relative;aspect-ratio:9/16;border-radius:14px;overflow:hidden;border:1px solid #E6E1DB;background:#EFEAE4;cursor:pointer;padding:0;display:block;width:100%}'
+'#sg-vf .it:focus-visible{outline:2px solid #7F5525;outline-offset:3px}'
+'#sg-vf .it video,#sg-vf .it img{width:100%;height:100%;object-fit:cover;display:block}'
+'#sg-vf .it video{position:absolute;inset:0;opacity:0;transition:opacity .4s}'
+'#sg-vf .it.play video{opacity:1}'
+'#sg-vf .dur{position:absolute;top:10px;right:10px;background:rgba(28,26,24,.62);color:#fff;font-size:9.5px;letter-spacing:.06em;padding:3px 7px;border-radius:99px}'
+'#sg-vf .pl{position:absolute;top:50%;left:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;opacity:0;transform:scale(.86);transition:opacity .2s,transform .2s}'
+'#sg-vf .it:hover .pl,#sg-vf .it:focus-visible .pl{opacity:1;transform:scale(1)}'
+'#sg-vf .pl svg{width:15px;height:15px;margin-left:2px;fill:#2E2B28}'
/* visor */
+'#sg-vfv{position:fixed;inset:0;background:rgba(20,18,16,.92);z-index:10050;display:none;align-items:center;justify-content:center;padding:24px}'
+'#sg-vfv.on{display:flex}'
+'#sg-vfv .box{position:relative;width:min(360px,88vw);max-height:88vh;aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#000}'
+'#sg-vfv video{width:100%;height:100%;object-fit:contain;display:block}'
+'#sg-vfv .x{position:absolute;top:-46px;right:0;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;font-size:18px;line-height:1;cursor:pointer}'
+'#sg-vfv .x:focus-visible{outline:2px solid #fff;outline-offset:2px}'
/* de 1000px para abajo pasa a carrusel, no a grilla apilada */
+'@media(max-width:1000px){'
+' #sg-vf{padding:46px 0 50px}'
+' #sg-vf .sgvrow{display:flex;flex-wrap:nowrap;margin:0;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 20px 10px;-webkit-overflow-scrolling:touch;scrollbar-width:none}'
+' #sg-vf .sgvrow::-webkit-scrollbar{display:none}'
+' #sg-vf .it{flex:none;width:min(58vw,260px);scroll-snap-align:center}'
+'}'
+'@media(max-width:700px){'
+' #sg-vf{padding:40px 0 44px}'
+' #sg-vf h2{font-size:27px;padding:0 18px}'
+' #sg-vf .sub{font-size:12px;padding:0 18px;margin-bottom:20px}'
+' #sg-vf .sgvrow{gap:10px;padding:0 16px 8px}'
+' #sg-vf .it{width:min(63vw,230px)}'
+'}'
+'@media(prefers-reduced-motion:reduce){ #sg-vf .it video{transition:none} }';
document.head.appendChild(css);
var css2=document.createElement('style');css2.textContent='#sg-vf{padding:44px 0 12px;background:transparent}#sg-vf h2{font-size:30px;font-family:"Playfair Display",serif;color:#313131}#sg-vf .sub{margin-bottom:22px}@media(min-width:768px){#sg-vf .sgvrow{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;overflow:visible;padding:0}#sg-vf .it{width:100%}}@media(max-width:767px){#sg-vf{padding:30px 0 26px;margin:0 -15px}}';document.head.appendChild(css2);


/* los estaticos del tema salen por CloudFront, no por /static/.
   derivamos la base del mismo helper que ya usa la ficha de producto */
var B="//d2az8otjr0j19j.cloudfront.net/templates/414/455/twig/static/videos/sg1.mp4".replace(/sg1\.mp4$/,'');
var V=[
 {n:'unboxing', d:'44 s',     t:'Le llega la caja'},
 {n:'armado',   d:'38 s',     t:'Arma su libro'},
 {n:'detalle',  d:'59 s',     t:'El detalle de las hojas'},
 {n:'diaadia',  d:'4 m 09 s', t:'El libro en el d\u00eda a d\u00eda'}
];

var PLAY='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';

function html(){
  var h='<div class="sgvin">'
   +'<div class="kick">En video</div>'
   +'<h2>Este es el comienzo de tu historia</h2>'
   +'<p class="sub">Grabados por clientas que ya tienen el suyo</p>'
   +'<div class="sgvrow">';
  for(var i=0;i<V.length;i++){
    var v=V[i];
    h+='<button class="it" data-n="'+v.n+'" aria-label="'+v.t+', '+v.d+'">'
      +'<img src="'+B+v.n+'.jpg" alt="'+v.t+'" loading="lazy" width="480" height="854">'
      +'<video src="'+B+v.n+'-loop.mp4" muted loop playsinline preload="none"></video>'
      +'<span class="dur">'+v.d+'</span>'
      +'<span class="pl">'+PLAY+'</span>'
      +'</button>';
  }
  return h+'</div></div>';
}

var sec=document.createElement('div');
sec.id='sg-vf';
sec.innerHTML=html();

/* NUNCA mas de un video reproduciendose: cuatro decodificaciones
   simultaneas le pegan al procesador y trababan la pagina. */
var activo=null;

function prender(el){
  if(activo===el) return;
  if(activo) apagar(activo);
  activo=el;
  if(!el) return;
  var v=el.querySelector('video');
  if(!v) return;
  if(v.preload==='none'){ v.preload='auto'; v.load(); }
  var p=v.play();
  if(p&&p.catch) p.catch(function(){});
  el.className='it play';
}
function apagar(el){
  var v=el.querySelector('video');
  if(v) v.pause();
  el.className='it';
  if(activo===el) activo=null;
}

function observar(){
  var its=[].slice.call(sec.querySelectorAll('.it'));
  var conMouse=false;
  try{ conMouse=window.matchMedia('(hover:hover) and (pointer:fine)').matches; }catch(e){}

  if(conMouse){
    /* con mouse: se reproduce el que estas mirando, uno solo */
    its.forEach(function(el){
      el.addEventListener('mouseenter',function(){ prender(el); });
      el.addEventListener('mouseleave',function(){ apagar(el); });
      el.addEventListener('focus',function(){ prender(el); });
      el.addEventListener('blur',function(){ apagar(el); });
    });
    return;
  }

  /* sin mouse: se reproduce el del centro del carrusel, uno solo */
  var fila=sec.querySelector('.sgvrow');
  var pendiente=false;
  function elegir(){
    pendiente=false;
    var sr=sec.getBoundingClientRect();
    if(sr.bottom<0 || sr.top>window.innerHeight){ if(activo) apagar(activo); return; }
    var cx=window.innerWidth/2, mejor=null, dmin=1e9;
    for(var i=0;i<its.length;i++){
      var r=its[i].getBoundingClientRect();
      var d=Math.abs((r.left+r.right)/2-cx);
      if(d<dmin){ dmin=d; mejor=its[i]; }
    }
    if(mejor) prender(mejor);
  }
  function pedir(){
    if(pendiente) return;
    pendiente=true;
    window.requestAnimationFrame(elegir);
  }
  if(fila) fila.addEventListener('scroll', pedir, {passive:true});
  window.addEventListener('scroll', pedir, {passive:true});
  window.addEventListener('resize', pedir);
  pedir();
}

/* visor con sonido: el archivo completo se baja recien al hacer click */
var visor=document.createElement('div');
visor.id='sg-vfv';
visor.setAttribute('role','dialog');
visor.setAttribute('aria-modal','true');
visor.innerHTML='<div class="box"><button class="x" aria-label="Cerrar">&times;</button>'
  +'<video controls playsinline preload="none"></video></div>';

var ultimo=null;
function abrir(n,btn){
  ultimo=btn;
  var v=visor.querySelector('video');
  v.src=B+n+'.mp4';
  v.poster=B+n+'.jpg';
  visor.className='on';
  document.body.style.overflow='hidden';
  var p=v.play(); if(p&&p.catch) p.catch(function(){});
  visor.querySelector('.x').focus();
}
function cerrar(){
  var v=visor.querySelector('video');
  v.pause(); v.removeAttribute('src'); v.load();
  visor.className='';
  document.body.style.overflow='';
  if(ultimo) ultimo.focus();
}

sec.addEventListener('click',function(e){
  var b=e.target.closest('.it');
  if(b) abrir(b.getAttribute('data-n'), b);
});
visor.addEventListener('click',function(e){
  if(e.target===visor || e.target.className==='x') cerrar();
});
document.addEventListener('keydown',function(e){ if(e.key==='Escape' && visor.className==='on') cerrar(); });

function sitio(){var f=document.getElementById('product_form');var col=document.querySelector('#single-product .col-md-7');var mob=window.matchMedia('(max-width:767px)').matches;if(mob){if(!f||!f.parentNode)return false;if(sec.previousSibling!==f)f.parentNode.insertBefore(sec,f.nextSibling);}else{if(!col)return false;if(sec.parentNode!==col)col.appendChild(sec);}return true;}
function poner(){
  if(document.getElementById('sg-vf')) return true;
  if(!sitio()) return false;
  document.body.appendChild(visor);
  observar();
  window.addEventListener('resize',function(){sitio();});
  return true;
}

if(!poner()){
  var n=0,t=setInterval(function(){ if(poner()||++n>60) clearInterval(t); },250);
}
})();

}catch(e){}

/* SAGA colores de tapa: tonos reales de las telas en el selector, con trama de lienzo (dic 2026).
   Tienda Nube pinta "Verde" #00DC00 y "Bordó" #800000 por su paleta generica. */
try{(function(){
if(document.getElementById('sg-telas'))return;
var T={'Beige':'#CCC0AE','Gris':'#8D8D8B','Verde':'#517258','Bordó':'#8D3D3D'};
var W='repeating-linear-gradient(0deg,rgba(255,255,255,.13) 0 1px,rgba(0,0,0,.06) 1px 2px),repeating-linear-gradient(90deg,rgba(255,255,255,.09) 0 1px,rgba(0,0,0,.05) 1px 2px)';
var s=document.createElement('style');s.id='sg-telas';
s.textContent=Object.keys(T).map(function(k){return '.btn-variant-content[data-name="'+k+'"]{background:'+W+','+T[k]+'!important}'}).join('');
document.head.appendChild(s);
})()}catch(e){console.error('saga telas',e)}

/* SAGA franja de fotolibros en las fichas de los demas productos (dic 2026).
   Va debajo de la descripcion, antes de las resenas. El precio se lee de la ficha del fotolibro. */
try{(function(){
var P='/productos/fotolibro-entelado-1omqd/';
if(!/^\/productos\/[^\/]+\/?$/.test(location.pathname)||/fotolibro/.test(location.pathname))return;
var IM='https://acdn-us.mitiendanube.com/stores/414/455/products/family-album-with-golden-rabbit-3999d31dd6deb594d117952890851157-1024-1024.webp';
function precio(el){window.__sgFotoPrecio&&window.__sgFotoPrecio(function(t){el.textContent='Desde '+t+' por transferencia';el.style.display=''})}
function poner(){
  if(document.getElementById('saga-ff'))return;
  var sp=document.getElementById('single-product');if(!sp)return;
  var l=document.createElement('link');l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,400&family=Outfit:wght@400;500&display=swap';
  document.head.appendChild(l);
  var s=document.createElement('style');
  s.textContent='#saga-ff{background:#E9DBD2;color:#2E2B28;font-family:Outfit,sans-serif;margin:32px 0 0}'
  +'#saga-ff .sff-in{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;align-items:stretch}'
  +'#saga-ff .sff-im{display:block;min-height:380px;background:#DCCBC0 center 60%/cover no-repeat}'
  +'#saga-ff .sff-tx{padding:48px 56px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:16px}'
  +'#saga-ff h2{font-family:Cormorant Garamond,serif;font-weight:500;font-size:44px;line-height:1.08;color:#2E2B28;margin:0;text-align:left;text-transform:none;letter-spacing:0}'
  +'#saga-ff h2 em{font-weight:400;font-style:italic}'
  +'#saga-ff p{font-size:16px;line-height:1.55;margin:0;color:#2E2B28}'
  +'#saga-ff p.sff-ch{font-size:14px;color:#5A4F49}'
  +'#saga-ff a.sff-bt{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 36px;border-radius:24px;background:#313131;color:#fff;font-size:15px;font-weight:500;text-decoration:none;margin-top:4px}'
  +'#saga-ff a.sff-bt:hover{background:#000}#saga-ff a:focus-visible{outline:2px solid #7B2D3B;outline-offset:3px}'
  +'@media(max-width:767px){#saga-ff .sff-in{grid-template-columns:1fr}#saga-ff .sff-im{min-height:290px}#saga-ff .sff-tx{padding:28px 24px 32px;gap:14px}#saga-ff h2{font-size:34px}#saga-ff a.sff-bt{width:100%}}';
  document.head.appendChild(s);
  var d=document.createElement('section');d.id='saga-ff';d.setAttribute('aria-label','Fotolibros');
  /* en las fichas del album el texto marca la diferencia entre los dos productos */
  var AL=/^\/productos\/album-personalizado/.test(location.pathname);
  var TT=AL?'\u00bfPrefer\u00eds que lo armemos <em>nosotros?</em>':'Tambi\u00e9n hacemos <em>fotolibros</em>';
  var TX=AL?'En el \u00e1lbum peg\u00e1s las fotos vos. En el fotolibro nos las mand\u00e1s y te llega impreso, con el dise\u00f1o listo.':'Tus vacaciones, un cumplea\u00f1os, un regalo para una amiga. Vos eleg\u00eds las fotos, nosotros lo armamos.';
  d.innerHTML='<div class="sff-in"><a class="sff-im" href="'+P+'?desde='+(AL?'album':'ficha')+'" tabindex="-1" aria-hidden="true"></a><div class="sff-tx"><h2>'+TT+'</h2><p>'+TX+'</p><p class="sff-ch">Tapa entelada, con lo que quieras grabado en dorado. <span class="sff-pr" style="display:none"></span></p><a class="sff-bt" href="'+P+'?desde='+(AL?'album':'ficha')+'">Ver fotolibros</a></div></div>';
  sp.parentNode.insertBefore(d,sp.nextSibling);
  function carga(){d.querySelector('.sff-im').style.backgroundImage='url("'+IM+'")';precio(d.querySelector('.sff-pr'))}
  if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();carga()}},{rootMargin:'600px'});o.observe(d)}else carga();
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',poner):poner();
})()}catch(e){console.error('saga franja fotolibro',e)}

/* SAGA menu Album: va directo a la ficha unificada (la categoria /album/ sigue existiendo) */
try{(function(){function fix(){document.querySelectorAll('header a[href],#nav-hamburger a[href],.js-desktop-nav-item>a').forEach(function(a){if(/^\/album\/?$/.test(a.pathname)&&/lbum\s*$/i.test(a.textContent))a.setAttribute('href','/productos/album-personalizado/')})}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fix):fix()})()}catch(e){console.error('saga menu album',e)}

/* INICIO SAGA TAPA EN VIVO (ene 2027): el cliente disena la tapa y la ve en un dibujo de frente, a escala.
   Cada producto se configura en PR (medida, letra, dibujos y textos).
   Las letras estan en /tapa, se toman de la misma version de GitHub que este archivo.
   El diseno viaja al pedido en el campo de siempre "Grabado personalizado":
   una linea grande con conejito = solo el nombre, igual que antes. Cualquier otra combinacion se escribe completa.
   Para apagarlo: ACTIVA=false, o volver al hash anterior en Codigos externos. */
try{(function(){
var ACTIVA=true,ID=window.LS&&LS.product?Number(LS.product.id):0;
/* W y H: tapa a escala (760 = 27 cm). ty: altura del grabado. k: tamano del grabado en el dibujo. chica: todo va en letra chica.
   ic: dibujos que se ofrecen, el primero viene elegido. mudo: dibujo habitual, no hace falta escribirlo en el pedido. */
var LIBRO={W:760,H:704,ty:.452,k:1.15,ic:['conejo','corazon'],mudo:'conejo',q:'¿Qué grabamos en la tapa?',ph:'Un nombre o una frase',p2:'Una fecha o una frase corta',de:'Tu diseño'};
function con(o){var r={};[LIBRO,o].forEach(function(z){for(var k in z)r[k]=z[k]});return r}
var PR={
341919111:con({q:'¿Cómo se llama?',ph:'Escribí su nombre',p2:'25.09.2026',ej:'Por ejemplo, su fecha de nacimiento.',nom:['EMMA','BENJAMÍN','OLIVIA','JUAN & SOFI'],de:'El libro'}),
238906245:con({p2:'25.09.2026',ej:'Por ejemplo, una fecha o un lugar.',nom:['FAMILIA','JUAN & SOFI','NUESTRO VIAJE']}),
382673137:con({W:605,H:859,k:1.3,gira:1,p2:'Verano 2027',ej:'Por ejemplo, el año o el lugar.',nom:['FAMILIA','JUAN & SOFI','NUESTRO VIAJE']}),
168652306:con({sug:'EL MEJOR PAPÁ',ej:'Por ejemplo, gracias por todo.',p2:'Gracias por todo',nom:['EL MEJOR PAPÁ','GUSTAVO','PAPÁ']}),
296446493:con({ic:['corazon','conejo'],sug:'LA MEJOR MAMÁ',ej:'Por ejemplo, gracias por todo.',p2:'Gracias por todo',nom:['LA MEJOR MAMÁ','MAMÁ','CAROLINA']}),
285921652:con({ph:'Su nombre o una frase',ej:'Por ejemplo, la fecha del cumpleaños.',p2:'25.09.2026',nom:['GUSTAVO','FELICES 40','CAROLINA']}),
318056486:con({W:428,H:608,ty:.3,k:1.28,chica:1,ic:['hoja','corazon'],mudo:'hoja',ej:'Por ejemplo, el año.',p2:'2027',nom:['WANDERLUST','TRAVEL JOURNAL','MIS RECETAS']})
};
var C=PR[ID],K=ID===341919111?'saga-tapa':'saga-tapa-'+ID;if(!C)return;
var yo=document.currentScript,sr=yo&&yo.src||'';
if(!/saga\.js/.test(sr)){var ss=[].filter.call(document.scripts,function(x){return/saga-tienda[^]*saga\.js/.test(x.src)})[0];sr=ss?ss.src:''}
var BASE=sr.replace(/saga\.js[^]*$/,'tapa/');
if(!ACTIVA||!sr)return;
var COL={'Beige':['beige','#CCC0AE'],'Gris':['gris','#8D8D8B'],'Verde':['verde','#3f6a52'],'Bordó':['bordo','#7d2c36']};
var DIB={conejo:['Conejito','M20.90 15.22C19.23 14.36 17.55 13.49 15.87 12.63C15.25 12.31 14.60 11.97 14.20 11.39C13.81 10.82 13.76 9.93 14.29 9.48C14.89 8.96 15.81 9.25 16.57 9.50C19.13 10.34 21.95 10.39 24.55 9.64C25.39 9.39 26.27 9.01 26.66 8.22C27.11 7.32 26.72 6.23 26.26 5.34C25.39 3.69 24.19 2.15 22.53 1.31C20.87 0.47 18.70 0.48 17.29 1.69L16.99 1.70C15.77 -4.60 12.78 -10.55 8.46 -15.29C8.77 -9.71 10.41 -4.22 13.16 0.63C12.57 0.60 11.96 0.67 11.37 0.73C5.16 1.39 -1.26 -0.38 -6.26 -4.12C-8.33 -5.68 -10.45 -7.66 -13.04 -7.59C-14.55 -7.54 -15.97 -6.76 -17.02 -5.67C-18.06 -4.58 -18.75 -3.20 -19.27 -1.79L-20.27 4.00C-21.78 8.43 -22.85 13.00 -23.46 17.63C-23.57 18.42 -23.48 19.48 -22.70 19.65C-22.06 19.79 -21.53 19.15 -21.22 18.57C-20.49 17.19 -20.00 15.67 -19.79 14.12C-13.31 13.62 -7.47 8.48 -6.16 2.11C-6.16 2.11 -5.39 5.75 -6.02 7.95C-6.65 10.14 -7.45 11.05 -7.45 11.05C-2.06 8.87 4.24 9.09 9.46 11.65C13.12 13.43 16.21 16.26 19.96 17.83C20.38 18.01 20.82 18.17 21.27 18.16C21.73 18.16 22.20 17.96 22.42 17.56C22.67 17.10 22.51 16.50 22.18 16.11C21.84 15.71 21.37 15.46 20.90 15.22ZM12.54 -19.79C12.38 -17.54 12.21 -15.29 12.05 -13.04L18.27 -0.07C18.13 -6.99 16.13 -13.86 12.54 -19.79ZM-22.10 4.91C-24.70 5.45 -26.99 7.26 -28.13 9.65C-28.71 10.87 -29.00 12.26 -28.71 13.58C-26.60 11.83 -24.48 10.09 -22.36 8.34L-22.10 4.91ZM28.91 15.79C28.82 15.10 28.36 14.50 27.79 14.08C27.23 13.67 26.57 13.42 25.91 13.16C23.68 12.31 21.45 11.46 19.22 10.60L27.98 17.50C28.64 17.26 29.00 16.48 28.91 15.79ZM-17.65 -7.33C-16.05 -7.33 -14.75 -8.63 -14.75 -10.24C-14.75 -11.84 -16.85 -14.33 -18.45 -14.33C-20.05 -14.33 -20.55 -11.84 -20.55 -10.24C-20.55 -8.63 -19.25 -7.33 -17.65 -7.33Z'],hoja:['Hojita','M13.80 -25.68C9.00 -23.52 0.60 -20.52 1.44 -8.16C7.80 -9.72 13.20 -14.52 13.80 -25.68ZM-8.04 -18.36C-11.76 -11.52 -11.76 -5.52 0.24 2.64C0.24 -4.32 -2.40 -10.32 -8.04 -18.36ZM14.04 -9.72C6.60 -8.88 1.80 -4.92 0.96 3.36C7.80 3.12 12.60 -0.72 14.04 -9.72ZM-14.04 -1.68C-13.80 5.88 -10.20 11.88 -0.96 14.64C-2.40 7.08 -6.96 1.08 -14.04 -1.68ZM13.44 3.48C5.40 3.84 0.60 7.08 -1.44 14.64C6.00 15.12 12.60 11.28 13.44 3.48ZM0.72 -8.88C-0.24 -0.72 -2.88 7.68 -1.44 16.08C-0.84 19.68 -1.20 23.28 -0.96 25.44C-0.24 26.16 0.72 26.16 1.20 25.44C0.72 20.88 0.48 18.48 0.24 15.48C-0.72 7.68 1.44 -0.72 2.16 -8.40C1.68 -8.88 1.20 -8.88 0.72 -8.88Z'],corazon:['Corazón','M0 15.6C-3.2 11.9-9.6 7-12.6 3.1C-15 0-16-3-16-6.1C-16-11.6-12-15.4-7.5-15.4C-4.2-15.4-1.4-13.5 0-10.2C1.4-13.5 4.2-15.4 7.5-15.4C12-15.4 16-11.6 16-6.1C16-3 15 0 12.6 3.1C9.6 7 3.2 11.9 0 15.6Z']};
var CSS='@font-face{font-family:"Saga Grabado";src:url("'+BASE+'grande.woff2") format("woff2")}@font-face{font-family:"Saga Chica";src:url("'+BASE+'chica.woff2") format("woff2")}'
+'.sgt-hide{display:none!important}#sgt{margin:0 0 26px;color:#313131;text-align:left}#sgt *{box-sizing:border-box}#sgt [hidden]{display:none!important}#sgt button{font-family:inherit;color:#313131;cursor:pointer;text-transform:none;letter-spacing:0;margin:0;box-shadow:none}'
+'#sgt .t-st{position:sticky;top:var(--sgt-top,0px);z-index:3;overflow:hidden;aspect-ratio:1.08;margin:0 -15px 18px;background:#F3ECE6;transition:aspect-ratio .35s}#sgt .t-ta{position:absolute;inset:0;width:100%;height:100%}#sgt .t-rc{transition:fill .35s}'
+'#sgt .t-bk{position:absolute;left:12px;right:12px;top:12px;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.95);font-size:14px;line-height:1.4}#sgt .t-bk b{font-weight:600}#sgt .t-bk button{border:0;background:none;padding:6px 0;margin-left:6px;font-size:14px;text-decoration:underline;text-underline-offset:3px}'
+'#sgt .t-h{font-family:"Playfair Display",Georgia,serif;font-weight:400;font-size:26px;line-height:1.2;margin:0 0 10px;color:#313131;text-transform:none}'
+'#sgt .t-f{display:block;width:100%;height:54px;margin:0;border:1.5px solid #b9aba3;border-radius:8px;background:#fff;padding:0 14px;font-size:18px;letter-spacing:.06em;text-transform:uppercase;color:#313131}#sgt .t-f:focus{outline:2px solid #b58a4a;outline-offset:1px}#sgt .t-f::placeholder{text-transform:none;letter-spacing:0;color:#857b74}#sgt .t-f.err{border-color:#7B2D3B}'
+'#sgt .t-hi{margin:6px 0 0;font-size:13.5px;line-height:1.4;color:#6a605a}#sgt .t-hi.e{color:#7B2D3B;font-weight:600}'
+'#sgt .t-ad{display:block;width:100%;min-height:54px;margin-top:12px;border:1.5px dashed #b9aba3;border-radius:8px;background:#F7F2EE;text-align:left;padding:8px 14px;font-size:15px;font-weight:500}#sgt .t-ad small{display:block;font-size:13.5px;font-weight:400;color:#6a605a}'
+'#sgt .t-sz{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:8px;padding:4px;border-radius:10px;background:#efe7e1}#sgt .t-sz button{display:flex;align-content:center;align-items:baseline;justify-content:center;flex-wrap:wrap;gap:0 7px;min-height:44px;padding:6px 4px;border:0;border-radius:7px;background:none;font-size:13px;color:#5f5751}#sgt .t-sz b{font-weight:500;font-size:15px}#sgt .t-sz [data-g="0"] b{font-size:13px}#sgt .t-sz button[aria-pressed=true]{background:#fff;color:#313131;box-shadow:0 1px 4px rgba(60,40,30,.18)}#sgt .t-sz [aria-pressed=true] b{font-weight:600}'
+'#sgt .t-su{display:block;min-height:44px;margin:10px 0 0!important;padding:0 16px;border:1px solid #b9aba3;border-radius:22px;background:#fff;font-size:14px;letter-spacing:.02em}'
+'#sgt .t-2{margin-top:20px}#sgt .t-ti,#sgt .t-2 label{display:block;margin:20px 0 8px;font-weight:600;font-size:15px;color:#313131}#sgt .t-2 label{margin-top:0}#sgt .t-ro{display:flex;gap:8px}#sgt .t-ro .t-f{font-size:16px;height:50px;min-width:0}#sgt .t-ro button{flex:none;height:50px;padding:0 12px;border:0;background:none;text-decoration:underline;text-underline-offset:3px;font-size:14px}'
+'#sgt .t-di{margin:0}#sgt .t-di button{align-items:center;gap:10px;min-height:52px;font-size:15px}#sgt .t-di svg{width:34px;height:30px;fill:#a9783a}'
+'#sgt .t-ti.t-p{margin-top:0}#sgt .t-co{margin:0 0 16px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}#sgt .t-co button{display:grid;justify-items:center;gap:6px;padding:10px 2px 8px;border:1.5px solid #e0d6cf;border-radius:10px;background:#fff;font-size:14px}#sgt .t-co button[aria-pressed=true]{border-color:#313131;font-weight:600}#sgt .t-co button:disabled{opacity:.45}#sgt .t-co i{width:30px;height:30px;border-radius:50%}'
+'#sgt .t-ok{margin:16px 0 0;padding:12px 14px;background:#F7F2EE;border-radius:8px;font-size:15px;line-height:1.5}#sgt .t-ok b{font-weight:600;letter-spacing:.04em}#sgt .t-ok a{display:inline-flex;align-items:center;min-height:44px;color:#313131;text-decoration:underline;text-underline-offset:3px}'
+'#sgt button:focus-visible{outline:2px solid #b58a4a;outline-offset:2px}'
+'@media(max-width:767px){.sgt-typing .sg-sticky{display:none!important}#sgt.typing .t-st{aspect-ratio:1.85}}@media(min-width:768px){#sgt .t-st{position:relative;top:0;margin:0 0 18px;border-radius:8px}}@media(prefers-reduced-motion:reduce){#sgt *{transition:none!important}}';
var TOPE={1:18,0:20},NOM=C.nom,G1=C.chica?0:1,MAX=0;
function conel(k){return(k==='hoja'?'con la ':'con el ')+DIB[k][0].toLowerCase()}
function base(){return{n:'',l2:'',two:0,g1:G1,g2:0,ic:C.ic[0]}}
function esc(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function limpio(t){return t.toLocaleUpperCase('es').normalize('NFC').replace(/[’´`]/g,"'").replace(/[^A-ZÁÉÍÓÚÜÑ0-9 &.,!'\-+\/·:]/g,'').replace(/ {2,}/g,' ').replace(/^ /,'')}
function sano(o){if(!o||typeof o.n!=='string')return null;var r=base();r.ic=C.ic.indexOf(o.ic)>-1?o.ic:C.ic[0];[['n','g1'],['l2','g2']].forEach(function(p){r[p[1]]=o[p[1]]?1:0;r[p[0]]=limpio(String(o[p[0]]||'')).trim().slice(0,20);if(C.chica||r[p[0]].length>18)r[p[1]]=0});r.two=r.l2?1:0;/* el primer renglon va siempre en letra grande (salvo el cuaderno) */if(r.n.length>TOPE[G1])return null;r.g1=G1;if(COL[o.c])r.c=o.c;if(o.v)r.v=[].concat(o.v).map(String);return r}
var cx;
function ancho(t,f,px){cx=cx||document.createElement('canvas').getContext('2d');cx.font=px+'px "'+f+'"';return cx.measureText(t).width}
function medir(t,g){var n=t.length,w,z;if(g){var cap=35,k=Math.max(1,n-1),meta=n>14?480:n>8?375:410;w=ancho(t,'Saga Grabado',cap);var tr=Math.max(.07*cap,Math.min(.47*cap,Math.max(0,meta-w)/k));z=Math.min(1,MAX/(w+tr*k));return{t:t,g:g,h:cap*z,fs:cap*z,ls:tr*z,f:'Saga Grabado'}}
 ancho('H','Saga Chica',100);var q=cx.measureText('H').actualBoundingBoxAscent/100||.73,fs=17/q;w=ancho(t,'Saga Chica',fs)+n*.02*fs;z=Math.min(1,MAX/w);return{t:t,g:g,h:17*z,fs:fs*z,ls:.02*fs*z,f:'Saga Chica'}}
function grabado(a,b,claro,g1,g2){var L=[[a.trim(),g1],[b.trim(),g2]].filter(function(l){return l[0]}).map(function(l){return medir(l[0],l[1])});if(!L.length)return'';
 var sep=L.length<2?0:L[0].g&&L[1].g?33:L[0].g||L[1].g?28:19,tot=L.reduce(function(x,l){return x+l.h},sep),y=-tot/2-4,out='';
 L.forEach(function(l){y+=l.h;var f=claro?'url(#sgt-b)':claro===0?'url(#sgt-g)':'url(#sgt-d)';
  out+='<text text-anchor="middle" style="font-family:\''+l.f+'\'" font-size="'+l.fs.toFixed(2)+'" letter-spacing="'+l.ls.toFixed(2)+'" x="'+(l.ls/2).toFixed(2)+'" y="'+y.toFixed(2)+'" fill="'+f+'" xml:space="preserve">'+esc(l.t)+'</text>';y+=sep});
 return'<g transform="translate('+C.W/2+' '+Math.round(C.H*C.ty)+') scale('+C.k+')">'+out+'</g>'}
/* dorado segun la tela: bronce sobre beige, claro sobre gris */
function tono(c){return c==='Beige'?true:c==='Gris'?0:false}
function dibujo(k,claro){return'<path d="'+DIB[k][1]+'" transform="translate('+C.W/2+' '+Math.round(C.H*.87)+') scale('+C.k+')" fill="'+(claro?'url(#sgt-b)':claro===0?'url(#sgt-g)':'url(#sgt-d)')+'"/>'}
function run(){
 if(document.getElementById('sgt'))return true;
 var form=document.getElementById('product_form'),sgv=document.getElementById('sgv'),vars=form&&form.querySelector('.js-product-variants');if(!form||!vars)return false;
 var sel=[].filter.call(form.querySelectorAll('select[name^="variation["]'),function(x){return[].some.call(x.options,function(o){return o.value==='Beige'})})[0];if(!sel)return true;
 var selV=[].filter.call(form.querySelectorAll('select[name^="variation["]'),function(x){return x!==sel});
 if(selV.length&&!C.gira&&!sgv)return false;
 var giro=selV.filter(function(x){return[].some.call(x.options,function(o){return o.value==='Apaisado'})})[0];
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var s=base(),demo='',timer=0;
 function sz(i){return'<div class="t-sz" data-z="'+i+'" role="group" aria-label="Tamaño de la línea '+i+'"><button type="button" data-g="1"><b>Grande</b><span>hasta 18 letras</span></button><button type="button" data-g="0"><b>Chica</b><span>hasta 20 letras</span></button></div>'}
 var r=document.createElement('div');r.id='sgt';
 r.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="sgt-d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6cf86"/><stop offset=".42" stop-color="#dc9c4e"/><stop offset=".62" stop-color="#f3c67c"/><stop offset="1" stop-color="#d79547"/></linearGradient><linearGradient id="sgt-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9b8"/><stop offset=".5" stop-color="#f7cf86"/><stop offset="1" stop-color="#ffe3a8"/></linearGradient><linearGradient id="sgt-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a7136"/><stop offset=".45" stop-color="#774f1f"/><stop offset=".65" stop-color="#a67c3e"/><stop offset="1" stop-color="#74501f"/></linearGradient></defs></svg>'
 +'<p class="t-ti t-p">El color de la tapa</p><div class="t-co" role="group" aria-label="El color de la tapa">'+[].filter.call(sel.options,function(o){return COL[o.value]}).map(function(o){return'<button type="button" data-c="'+o.value+'"><i style="background:'+COL[o.value][1]+'"></i>'+o.value+'</button>'}).join('')+'</div>'
 +'<div class="t-st"><svg class="t-ta" preserveAspectRatio="xMidYMid slice" role="img"><rect class="t-rs" x="4" y="10" rx="9" fill="#4a3a30" opacity=".13"/><rect class="t-rc" rx="9"/><g class="t-g"></g><g class="t-gi"></g></svg><div class="t-bk" hidden>'+C.de+' de <b></b> sigue acá, como lo dejaste.<button type="button">Empezar de nuevo</button></div></div>'
 +'<h3 class="t-h" id="sgt-q">'+C.q+'</h3><input class="t-f" data-l="1" type="text" aria-labelledby="sgt-q" placeholder="'+C.ph+'" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done"><p class="t-hi" data-h="1" aria-live="polite">Lo ves grabado en la tapa mientras escribís.</p>'+(C.sug?'<button type="button" class="t-su">Usar “'+C.sug+'”</button>':'')
 +'<button type="button" class="t-ad">Sumar una segunda línea<small>Sin costo. '+C.ej+'</small></button>'
 +'<div class="t-2" hidden><label for="sgt-l2">Segunda línea</label><div class="t-ro"><input class="t-f" id="sgt-l2" data-l="2" type="text" placeholder="'+C.p2+'" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done"><button type="button" class="t-de">Quitar</button></div>'+(C.chica?'':sz(2))+'<p class="t-hi" data-h="2" aria-live="polite"></p></div>'
 +'<p class="t-ti">El dibujo de abajo</p><div class="t-sz t-di" role="group" aria-label="El dibujo de abajo">'+C.ic.map(function(k){return'<button type="button" data-i="'+k+'"><svg viewBox="-30 -21 60 42" aria-hidden="true"><path d="'+DIB[k][1]+'"/></svg>'+DIB[k][0]+'</button>'}).join('')+'</div>'
 +'<div class="t-ok" hidden><span>Se graba así: <b></b><span class="t-o2"></span>. Revisá que esté bien escrito.</span><br><a target="_blank" rel="noopener">Mostráselo a alguien por WhatsApp</a></div>';
 function $(q){return r.querySelector(q)}function $a(q){return[].slice.call(r.querySelectorAll(q))}
 /* fotolibro: primero paginas y formato, porque el formato cambia el dibujo */
 if(C.gira)vars.parentNode.insertBefore(r,vars.nextSibling);else{var an=sgv||vars;an.parentNode.insertBefore(r,an)}
 /* el selector de color original queda oculto: lo maneja este bloque */
 var gc=sel.closest('.js-product-variants-group')||sel.closest('.form-group');
 if(gc&&!gc.contains(r)&&!selV.some(function(x){return gc.contains(x)}))gc.classList.add('sgt-hide');
 function color(){return COL[sel.value]?sel.value:'Beige'}
 function elegir(x,val){if(!x||x.value===val||![].some.call(x.options,function(o){return o.value===val}))return;var b=[].filter.call(form.querySelectorAll('.js-insta-variant'),function(e){return e.getAttribute('data-option')===val})[0];if(b)b.click();if(x.value!==val){x.value=val;if(window.jQuery)jQuery(x).trigger('change');else x.dispatchEvent(new Event('change',{bubbles:true}))}}
 /* campo que viaja al pedido */
 function campo(){return form.querySelector('[name^="properties[campo_text"]')||form.querySelector('[name="properties[Grabado personalizado]"]')}
 function tam(g){return g?'grande':'chica'}
 function valor(){var a=s.n.trim(),b=s.two?s.l2.trim():'';if(!a)return'';var d='Dibujo: '+DIB[s.ic][0].toLowerCase();
  if(!b)return s.ic===C.mudo?a:a+' | '+d;
  return'Línea 1 '+tam(s.g1)+': '+a+(b?' | Línea 2 '+tam(s.g2)+': '+b:'')+' | '+d}
 function llevar(){var f=campo();if(!f)return false;
  var c=f;while(c.parentElement&&c.parentElement!==form&&!c.parentElement.querySelector('.js-addtocart,select,#sgt,#sgv,#sga'))c=c.parentElement;
  if(!c.classList.contains('sgt-hide'))c.classList.add('sgt-hide');
  if(f.maxLength>0)f.removeAttribute('maxlength');
  var v=valor().toLocaleUpperCase('es');if(f.value!==v){var d=Object.getOwnPropertyDescriptor(f.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value');d.set.call(f,v);f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}))}
  return true}
 function guardar(){try{if(s.n.trim())localStorage.setItem(K,JSON.stringify({n:s.n,l2:s.two?s.l2:'',g1:s.g1,g2:s.g2,ic:s.ic,c:color(),v:selV.map(function(x){return x.value})}));else localStorage.removeItem(K)}catch(e){}}
 function titular(){return s.n.trim()}
 function link(){var q=encodeURIComponent(JSON.stringify({n:s.n.trim(),l2:s.two?s.l2.trim():'',g1:s.g1,g2:s.g2,ic:s.ic,c:color(),v:selV.map(function(x){return x.value})}));return location.origin+location.pathname+'#tapa='+q}
 function draw(){var a=s.n.trim(),b=s.two?s.l2.trim():'',c=color(),claro=tono(c);
  if(giro){var ap=giro.value==='Apaisado';C.W=ap?859:605;C.H=ap?605:859}
  MAX=(C.W-70)/C.k;var vh=Math.max(C.H+68,(C.W+72)/1.08),vw=vh*1.08;$('.t-ta').setAttribute('viewBox',[(C.W-vw)/2,(C.H-vh)/2,vw,vh].map(Math.round).join(' '));
  ['.t-rs','.t-rc'].forEach(function(q){$(q).setAttribute('width',C.W);$(q).setAttribute('height',C.H)});
  $('.t-g').innerHTML=a||b?grabado(a,b||(s.two?limpio(C.p2):''),claro,s.g1,s.g2):grabado(demo,'',claro,G1,0);$('.t-g').style.opacity=a?1:.82;$('.t-gi').innerHTML=dibujo(s.ic,claro);
  $('.t-rc').setAttribute('fill',COL[c][1]);
  [1,2].forEach(function(i){$a('[data-z="'+i+'"] button').forEach(function(e){e.setAttribute('aria-pressed',+e.getAttribute('data-g')===s['g'+i])});var f=$('[data-l="'+i+'"]'),v=i===1?s.n:s.l2;if(f.value!==v)f.value=v});
  $a('[data-i]').forEach(function(e){e.setAttribute('aria-pressed',e.getAttribute('data-i')===s.ic)});$a('[data-c]').forEach(function(e){e.setAttribute('aria-pressed',e.getAttribute('data-c')===c)});
  $('.t-2').hidden=!s.two;$('.t-ad').hidden=!!s.two;$('.t-ok').hidden=!a;if(C.sug)$('.t-su').hidden=!!a;
  $('.t-ok b').textContent=a;$('.t-o2').textContent=(C.chica?'':' en letra grande')+(b?' y, abajo, '+b+(C.chica?'':' en letra '+tam(s.g2)):'')+', '+conel(s.ic);
  $('.t-ok a').href='https://wa.me/?text='+encodeURIComponent((ID===341919111?'Mirá cómo quedaría el libro de '+titular():'Mirá cómo quedaría la tapa: '+titular())+'. ¿Te gusta? '+link());
  $('.t-ta').setAttribute('aria-label','Tapa '+c.toLowerCase()+(a?' con '+a+(b?' y '+b:'')+' en dorado':''));
  llevar()}
 function autodemo(){clearTimeout(timer);if(s.n){demo='';return draw()}if(matchMedia('(prefers-reduced-motion:reduce)').matches){demo=NOM[0];return draw()}
  var i=0,p=0,d=1;(function paso(){if(s.n)return;p+=d;demo=NOM[i].slice(0,p);$('.t-g').innerHTML=s.two&&s.l2?$('.t-g').innerHTML:grabado(demo,'',tono(color()),G1,0);var w=d>0?130:55;if(d>0&&p===NOM[i].length){d=-1;w=1700}else if(d<0&&p===0){d=1;i=(i+1)%NOM.length;w=260}timer=setTimeout(paso,w)})()}
 function aviso(i,t,e){var h=$('[data-h="'+i+'"]');h.textContent=t;h.className='t-hi'+(e?' e':'');$('[data-l="'+i+'"]').classList.toggle('err',!!e)}
 function cuenta(i){var k=(i===1?s.n:s.l2).trim().length;return k?k+' de '+TOPE[s['g'+i]]+', contando los espacios.':i===1?'Hasta '+TOPE[G1]+' letras, en imprenta mayúscula.':'Una fecha, un apellido o una frase corta.'}
 function escribir(i,v){var l=limpio(v),t=l,m='',x=TOPE[s['g'+i]];
  if(i===2&&/^[\d.\/\- ]+$/.test(t)){if(/^\d{8}$/.test(t))t=t.slice(0,2)+'.'+t.slice(2,4)+'.'+t.slice(4);else t=t.replace(/[\/\-]/g,'.')}
  if(t.length>x){t=t.slice(0,x);m=i===1?'En el primer renglón entran hasta '+TOPE[G1]+' letras.':C.chica?'Entran hasta 20 letras.':s.g2?'En grande entran hasta 18. En chica, hasta 20.':'En chica entran hasta 20.'}else if(l.length<v.trim().length)m='Usá letras, números y signos como & . - !';
  s[i===1?'n':'l2']=t;aviso(i,m||cuenta(i),m)}
 r.addEventListener('input',function(e){e.stopPropagation();var i=+e.target.getAttribute('data-l');if(!i)return;escribir(i,e.target.value);if(i===1){clearTimeout(timer);$('.t-bk').hidden=true;if(!s.n){demo='';timer=setTimeout(autodemo,1400)}}draw();guardar()});
 r.addEventListener('change',function(e){e.stopPropagation()});
 /* que la tapa fija nunca tape el campo donde se escribe */
 function despejar(f){setTimeout(function(){if(document.activeElement!==f)return;var d=f.getBoundingClientRect().top-$('.t-st').getBoundingClientRect().bottom;if(d<56)window.scrollBy({top:d-64,behavior:'smooth'})},480)}
 r.addEventListener('focusin',function(e){if(e.target.getAttribute('data-l')){r.classList.add('typing');document.body.classList.add('sgt-typing');despejar(e.target)}});
 r.addEventListener('focusout',function(){r.classList.remove('typing');document.body.classList.remove('sgt-typing')});
 r.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.getAttribute('data-l')){e.preventDefault();e.target.blur()}});
 r.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var g=b.getAttribute('data-g');
  if(g!==null){var i=+b.parentNode.getAttribute('data-z'),k=(i===1?s.n:s.l2).trim().length;if(+g&&k>18)return aviso(i,'En grande entran hasta 18 y escribiste '+k+'. Acortalo o dejalo en chica.',1);s['g'+i]=+g;aviso(i,cuenta(i))}
  else if(b.hasAttribute('data-i')){s.ic=b.getAttribute('data-i')}
  else if(b.hasAttribute('data-c')){elegir(sel,b.getAttribute('data-c'))}
  else if(b.classList.contains('t-ad')){s.two=1;aviso(2,cuenta(2));draw();$('[data-l="2"]').focus()}
  else if(b.classList.contains('t-su')){clearTimeout(timer);escribir(1,C.sug)}
  else if(b.classList.contains('t-de')){s.two=0;s.l2='';s.g2=0}
  else if(b.closest('.t-bk')){s=base();$('.t-bk').hidden=true;aviso(1,'Lo ves grabado en la tapa mientras escribís.');guardar();draw();return autodemo()}
  draw();guardar()});
 form.addEventListener('change',function(){setTimeout(function(){draw();guardar()},60)});
 form.addEventListener('click',function(e){if(!r.contains(e.target))setTimeout(draw,150)});
 /* antes de agregar al carrito (va en window para correr antes que las demas validaciones) */
 function control(e){if(s.n.trim()){if(llevar())return;
   var h=document.createElement('input');h.type='hidden';h.name='properties[Grabado personalizado]';h.value=valor().toLocaleUpperCase('es');form.appendChild(h);return}
  e.preventDefault();e.stopImmediatePropagation();aviso(1,ID===341919111?'Primero escribí el nombre que va en la tapa.':'Primero escribí lo que va grabado en la tapa.',1);var f=$('[data-l="1"]');f.focus({preventScroll:true});$('.t-st').scrollIntoView({block:'start'});despejar(f)}
 window.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#product_form .js-addtocart,#product_form #wallet-buy-now-panel button'))control(e)},true);
 window.addEventListener('submit',function(e){if(e.target===form)control(e)},true);
 /* boton de la barra fija: agrega el libro disenado (antes solo subia hasta el formulario) */
 window.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('.sg-sticky-btn')))return;e.preventDefault();e.stopImmediatePropagation();var b=form.querySelector('.js-addtocart');if(b)b.click()},true);
 /* la tapa queda fija debajo del encabezado mientras se diseña (celular) */
 function techo(){var b=0;[].forEach.call(document.querySelectorAll('.js-head-main,header,.head-main'),function(h){var p=getComputedStyle(h).position,q=h.getBoundingClientRect();if((p==='fixed'||p==='sticky')&&q.top<=1&&q.height<160)b=Math.max(b,q.bottom)});r.style.setProperty('--sgt-top',Math.round(b)+'px');r.style.scrollMarginTop=Math.round(b)+'px';$('.t-st').style.scrollMarginTop=Math.round(b)+'px'}
 var tk=0;window.addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(function(){tk=0;techo()})},{passive:true});techo();
 /* link compartido o visita anterior */
 var o=null,deLink=false;try{var m=/#tapa=(.+)$/.exec(location.hash);if(m){o=sano(JSON.parse(decodeURIComponent(m[1])));deLink=!!o}}catch(e){}
 if(!o)try{o=sano(JSON.parse(localStorage.getItem(K)))}catch(e){}
 if(o&&o.n){var c0=o.c,v0=o.v;delete o.c;delete o.v;s=o;if(deLink||!/[?&]variant=/.test(location.search)){if(v0)selV.forEach(function(x,i){if(v0[i])elegir(x,v0[i])});if(c0)elegir(sel,c0)}$('.t-bk b').textContent=titular();$('.t-bk').hidden=false;if(deLink)$('.t-bk').lastChild.previousSibling.textContent=', con el diseño que te compartieron.';aviso(1,cuenta(1));aviso(2,cuenta(2))}
 /* fotolibro: apaisado primero y elegido, salvo que el link o un diseno guardado traigan otro */
 if(giro){var bo=function(v){return[].filter.call(form.querySelectorAll('.js-insta-variant'),function(e){return e.getAttribute('data-option')===v})[0]},bA=bo('Apaisado'),bV=bo('Vertical');if(bA&&bV&&bA.parentNode===bV.parentNode)bV.parentNode.insertBefore(bA,bV);
  if(!/[?&]variant=/.test(location.search)&&!(o&&o.n))elegir(giro,'Apaisado')}
 draw();
 var z=0,iv=setInterval(function(){llevar();if(++z>40)clearInterval(iv)},300);
 var F=document.fonts;if(F&&F.load)Promise.all([F.load('35px "Saga Grabado"','A'),F.load('20px "Saga Chica"','2')]).then(function(){s.n?draw():autodemo()},function(){autodemo()});else autodemo();
 return true}
var n=0,iv=setInterval(function(){if(run()||++n>60)clearInterval(iv)},200);
})()}catch(e){console.error('saga tapa',e)}
/* FIN SAGA TAPA EN VIVO */

/* INICIO SAGA FICHA FOTOLIBRO (ene 2027): precio claro, eleccion por cantidad de fotos, confianza junto al boton,
   columna izquierda sin huecos en computadora y fotos todas cuadradas. Solo en el producto 382673137. */
try{(function(){
if(!window.LS||!LS.product||Number(LS.product.id)!==382673137)return;
var HM='/productos/combo-hola-mundo-edicion-full-1og7j/#revie-5904-reviewsproduct';
var DET=[['hand-holding-gold-embossed-familia-album','Tapa entelada, con tu grabado en dorado'],['hand-holding-a-linen-photo-album','Cosido y encuadernado a mano'],['fanned-linen-familia-albums','Cuatro colores de tela'],['chatgpt-image-sep-11','Llega en su bolsa de lienzo']];
var css='body.sgfl .js-swiper-product .js-product-slide-link{padding-bottom:100%!important;height:0!important}body.sgfl .js-swiper-product .js-product-slide-img{object-fit:cover!important;width:100%!important;height:100%!important}body.sgfl .js-swiper-product,body.sgfl .js-swiper-product .swiper-wrapper{height:auto!important}body.sgfl .js-swiper-product .swiper-wrapper{align-items:flex-start}'
+'.sgfl-no{display:none!important}body.sgfl .sg-price,body.sgfl .js-product-payments-container>div,body.sgfl .js-free-shipping-minimum-message{display:none!important}'
+'#sgfp{margin:0 0 6px;color:#313131}#sgfp .a{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px}#sgfp .a b{font-family:"Playfair Display",Georgia,serif;font-size:32px;line-height:1.15;font-weight:600;color:#2f6b4c}#sgfp .a span{font-size:14px;color:#2f6b4c;font-weight:600}#sgfp p{margin:8px 0 0;font-size:15px;line-height:1.5}#sgfp p b{font-weight:600}#sgfp .e{color:#2f6b4c;font-weight:600}'
+'#sgfe{margin:0 0 26px;color:#313131}#sgfe h3{font-family:"Playfair Display",Georgia,serif;font-weight:400;font-size:26px;line-height:1.2;margin:0 0 4px;color:#313131;text-transform:none}#sgfe .h{margin:0 0 12px;font-size:13.5px;line-height:1.45;color:#6a605a}#sgfe .g{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}#sgfe .f{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
+'#sgfe button{font-family:inherit;text-transform:none;letter-spacing:0;color:#313131;background:#fff;border:1.5px solid #e0d6cf;border-radius:10px;cursor:pointer;margin:0;box-shadow:none}#sgfe button[aria-pressed=true]{border-color:#7B2D3B;box-shadow:0 0 0 1px #7B2D3B;background:#fdf9f7}#sgfe button:focus-visible{outline:2px solid #b58a4a;outline-offset:2px}'
+'#sgfe .g button{display:grid;justify-items:center;gap:1px;padding:10px 2px 9px;line-height:1.3}#sgfe .g b{font-size:21px;font-weight:600}#sgfe .g small{font-size:12px;color:#6a605a}#sgfe .g i{font-style:normal;font-size:13.5px;font-weight:600;color:#2f6b4c;margin-top:3px}'
+'#sgfe .t{margin:20px 0 8px;font-size:15px;font-weight:600}#sgfe .f button{display:flex;align-items:center;justify-content:center;gap:12px;min-height:54px;font-size:15px;text-align:left;line-height:1.3}#sgfe .f small{display:block;font-size:12px;color:#6a605a}#sgfe .f i{flex:none;border:1.5px solid #8a7d75;border-radius:2px;background:#efe7e1}'
+'#sgfc{clear:both;list-style:none;margin:4px 0 22px;padding:16px;background:#F7F2EE;border-radius:10px;display:grid;gap:12px;font-size:14px;line-height:1.45;color:#313131}#sgfc li{display:grid;grid-template-columns:22px 1fr;gap:10px;align-items:start;margin:0}#sgfc svg{width:22px;height:22px;fill:none;stroke:#7B2D3B;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#sgfc b{font-weight:600}#sgfc a{color:#313131;text-decoration:underline;text-underline-offset:3px}'
+'#sgfd{display:none}@media(max-width:767px){#sgfe .g{grid-template-columns:repeat(3,minmax(0,1fr))}}'
+'@media(min-width:768px){#sgfd{display:block;padding:34px 15px 0 0}#sgfd .d{display:grid;grid-template-columns:1fr 1fr;gap:22px 16px}#sgfd figure{margin:0}#sgfd img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;background:#efe7e1}#sgfd figcaption{margin-top:9px;font-size:14px;line-height:1.4;color:#313131}#sgfd .x{margin-top:34px}#sgfd .x>*{padding-left:0!important;padding-right:0!important}}';
function run(){
 var sp=document.getElementById('single-product'),form=document.getElementById('product_form'),sgt=document.getElementById('sgt');if(!sp||!form||!sgt)return false;if(document.getElementById('sgfe'))return true;
 var V;try{V=JSON.parse(sp.getAttribute('data-variants'))}catch(e){return true}
 var S=[].slice.call(form.querySelectorAll('select[name^="variation["]'));
 function de(re){return S.filter(function(x){return[].some.call(x.options,function(o){return re.test(o.value)})})[0]}
 var P=de(/p[aá]ginas/i),F=de(/Apaisado/);if(!P||!F)return true;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);document.body.classList.add('sgfl');
 function actual(cambio){return V.filter(function(v){return S.every(function(x){var i=x.name.match(/\d+/)[0];return v['option'+i]===(cambio&&x===P?cambio:x.value)})})[0]}
 function money(n){return'$'+Math.round(n).toLocaleString('es-AR')}
 /* la mayor cantidad de cuotas sin interes que ofrece la tienda para esa variante */
 function cuotas(v){var m=null;try{var d=JSON.parse(v.installments_data);Object.keys(d).forEach(function(g){Object.keys(d[g]).forEach(function(n){var c=d[g][n];if(c&&c.without_interests&&+n>1&&(!m||+n>m.n))m={n:+n,v:c.installment_value}})})}catch(e){}return m}
 function elegir(x,val){if(x.value===val)return;var b=[].filter.call(form.querySelectorAll('.js-insta-variant'),function(e){return e.getAttribute('data-option')===val})[0];if(b)b.click();if(x.value!==val){x.value=val;if(window.jQuery)jQuery(x).trigger('change');else x.dispatchEvent(new Event('change',{bubbles:true}))}}
 /* precio */
 var pc=sp.querySelector('.price-container'),pr=document.createElement('div');pr.id='sgfp';if(pc)pc.insertBefore(pr,pc.firstChild);
 /* fotos y formato */
 var e=document.createElement('div');e.id='sgfe';
 e.innerHTML='<h3 id="sgfe-h">¿Cuántas fotos tenés?</h3><p class="h">Es el máximo que entra en cada libro. Precios por transferencia.</p><div class="g" role="group" aria-labelledby="sgfe-h">'+[].map.call(P.options,function(o){var n=o.value.match(/(\d+)[^\d]+(\d+)/);return n?'<button type="button" data-p="'+o.value+'"><small>hasta</small><b>'+n[2]+'</b><small>'+n[1]+' páginas</small><i></i></button>':''}).join('')+'</div><p class="t">El formato</p><div class="f" role="group" aria-label="El formato"><button type="button" data-f="Apaisado"><i style="width:34px;height:24px"></i><span>Apaisado<small>A4, 29,7 x 21 cm</small></span></button><button type="button" data-f="Vertical"><i style="width:24px;height:34px"></i><span>Vertical<small>A4, 21 x 29,7 cm</small></span></button></div>';
 var vars=form.querySelector('.js-product-variants');vars.parentNode.insertBefore(e,vars);
 [P,F].forEach(function(x){var g=x.closest('.js-product-variants-group');if(g)g.classList.add('sgfl-no')});
 function draw(){var v=actual();if(!v)return;var c=cuotas(v);
  pr.innerHTML='<div class="a"><b>'+v.price_with_payment_discount_short+'</b><span>por transferencia, 30% OFF</span></div><p>o <b>'+v.price_short+'</b>'+(c?' en <b>'+c.n+' cuotas sin interés de '+money(c.v)+'</b>':'')+'</p><p class="e">Envío gratis a todo el país</p>';
  [].forEach.call(e.querySelectorAll('[data-p]'),function(b){var w=actual(b.getAttribute('data-p'));b.setAttribute('aria-pressed',b.getAttribute('data-p')===P.value);b.querySelector('i').textContent=w?w.price_with_payment_discount_short:''});
  [].forEach.call(e.querySelectorAll('[data-f]'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-f')===F.value)});
  /* la barra fija quedaba con el precio de la primera variante */
  var bp=document.querySelector('.sg-sticky-pz'),h=v.price_short+' <span class="tr">'+v.price_with_payment_discount_short+' transf.</span>';if(bp&&bp.getAttribute('data-sgf')!==h+bp.innerHTML){bp.innerHTML=h;bp.setAttribute('data-sgf',h+bp.innerHTML)}}
 e.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;if(b.hasAttribute('data-p'))elegir(P,b.getAttribute('data-p'));else elegir(F,b.getAttribute('data-f'));draw()});
 form.addEventListener('change',function(){setTimeout(draw,60)});form.addEventListener('click',function(){setTimeout(draw,160);setTimeout(draw,700)});
 /* confianza junto al boton */
 var bt=form.querySelector('.js-addtocart'),fila=bt;while(fila&&fila.parentElement!==form)fila=fila.parentElement;
 var c=document.createElement('ul');c.id='sgfc';
 c.innerHTML='<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/></svg><span><b>Ves el diseño antes de imprimir.</b> Lo armamos nosotros y se imprime recién cuando lo aprobás.</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6.500h12v10H2zM14 10h4l3.500 3.500v3H14z"/><circle cx="6.500" cy="18" r="1.800"/><circle cx="17.500" cy="18" r="1.800"/></svg><span><b>Envío gratis</b> a todo el país.</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/></svg><span><b>Hecho por Saga.</b> Más de 550 reseñas de nuestro libro Hola Mundo, con 4,9 de promedio. <a href="'+HM+'">Leerlas</a></span></li>';
 if(fila)fila.parentNode.insertBefore(c,fila.nextSibling);
 /* computadora: detalles y ficha tecnica debajo de las fotos */
 var col=sp.querySelector('.col-md-7'),im=[].map.call(sp.querySelectorAll('.js-product-slide-link'),function(a){return a.getAttribute('href')||''});
 if(col&&matchMedia('(min-width:768px)').matches){var d=document.createElement('div');d.id='sgfd';
  d.innerHTML='<div class="d">'+DET.map(function(x){var u=im.filter(function(h){return h.indexOf(x[0])>-1})[0];return u?'<figure><img loading="lazy" alt="'+x[1]+'" src="'+u.replace('-1024-1024.webp','-640-0.webp')+'"><figcaption>'+x[1]+'</figcaption></figure>':''}).join('')+'</div><div class="x"></div>';
  col.appendChild(d);var uc=sp.querySelector('.user-content');var caja=uc;while(caja&&caja.parentElement&&!/(^|\s)col(\s|$)/.test(caja.parentElement.className))caja=caja.parentElement;if(caja&&!caja.contains(form))d.querySelector('.x').appendChild(caja)}
 /* relacionados: fuera lo que no sirve para un fotolibro */
 [].forEach.call(document.querySelectorAll('#related-products a[href*="pack-10-hojas"],#related-products a[href*="impresion-"],#related-products a[href*="pack-embarazo"]'),function(a){var s=a.closest('.swiper-slide')||a.closest('.js-item-product');if(s&&s.parentNode)s.parentNode.removeChild(s)});
 [].forEach.call(document.querySelectorAll('.js-swiper-product,#related-products .swiper-container'),function(x){if(x.swiper&&x.swiper.update)x.swiper.update()});
 draw();setTimeout(draw,1500);setTimeout(draw,4000);return true}
var n=0,iv=setInterval(function(){if(run()||++n>60)clearInterval(iv)},200);
})()}catch(e){console.error('saga fotolibro',e)}
/* FIN SAGA FICHA FOTOLIBRO */

/* INICIO SAGA FICHA HOLA MUNDO (ene 2027): la descripcion sale de la columna angosta y pasa a una seccion a todo el ancho,
   con una foto por etapa. Los textos de las etapas y la ficha tecnica se leen de la descripcion cargada en Tienda Nube. */
try{(function(){
if(!window.LS||!LS.product||Number(LS.product.id)!==341919111)return;
/* foto (comienzo del nombre del archivo en la galeria) y detalle de cada etapa, en orden; segun el interior impreso */
var ET=[['ab4e9783-2263-4bde','Bebé en camino, la dulce espera y el baby shower. Con el FULL sumás el embarazo mes a mes, como en la foto.'],
['7ed85dfd-796c-4eb2','La hora, el peso, sus huellas, las primeras visitas y la llegada a casa.'],
['ee8d717f-3138-42b0','Una página por mes, con su foto, lo que aprendió y una anécdota para guardar.'],
['d-d236d7e7b2db3b94','También el primer baño, la primera sonrisa y el primer corte de pelo.'],
['be415a93-0731-4537','El número 1, los festejos, las primeras vacaciones y la primera Navidad.'],
['1336fa28-2ee0-46dc','Sus cumpleaños, el jardín, el primer dibujo y sus frases.']];
var css='.sghm-no{display:none!important}#sghm{padding:64px 24px 56px;background:#fff;color:#2E2B28;font-family:Outfit,sans-serif}#sghm .w{max-width:1180px;margin:0 auto}#sghm h2{font-family:Cormorant Garamond,serif;font-weight:400;font-size:42px;line-height:1.1;text-align:center;margin:0 auto 14px;max-width:760px;color:#2E2B28;text-transform:none;letter-spacing:0}#sghm .s{font-size:16px;line-height:1.6;text-align:center;max-width:640px;margin:0 auto 38px;color:#4A4540}'
+'#sghm .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 24px}#sghm figure{margin:0}#sghm img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:#F3ECE6}#sghm h3{font-family:Cormorant Garamond,serif;font-weight:500;font-size:25px;line-height:1.2;margin:16px 0 5px;color:#2E2B28;text-transform:none;letter-spacing:0}#sghm figcaption p{font-size:15px;line-height:1.55;margin:0;color:#4A4540}'
+'#sghm .f{margin:60px 0 0;padding:36px 40px;background:#F7F2EE;border-radius:16px}#sghm .f h2{font-size:32px;margin-bottom:22px}#sghm dl{display:grid;grid-template-columns:1fr 1fr;gap:0 48px;margin:0}#sghm dl>div{display:grid;grid-template-columns:96px 1fr;gap:14px;padding:13px 0;border-top:1px solid #e2d8d0;font-size:15px;line-height:1.55}#sghm dt{font-weight:500;color:#2E2B28}#sghm dd{margin:0;color:#4A4540}#sghm .c{margin:20px 0 0;padding-top:16px;border-top:1px solid #e2d8d0;font-size:15px;line-height:1.6;color:#4A4540}#sghm .c strong{font-weight:500;color:#2E2B28}'
+'@media(max-width:767px){#sghm{padding:44px 15px 36px}#sghm h2{font-size:32px}#sghm .s{margin-bottom:26px;font-size:15px}#sghm .g{grid-template-columns:1fr 1fr;gap:26px 14px}#sghm h3{font-size:21px;margin-top:11px}#sghm figcaption p{font-size:14px;line-height:1.45}#sghm .f{margin-top:40px;padding:26px 18px}#sghm dl{grid-template-columns:1fr}#sghm dl>div{grid-template-columns:82px 1fr}}';
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
function run(){
 if(document.getElementById('sghm'))return true;
 var sp=document.getElementById('single-product'),uc=sp&&sp.querySelector('.user-content');if(!uc)return false;
 /* etapas: los bloques con dos span, numero y nombre */
 var et=[].filter.call(uc.querySelectorAll('div'),function(d){return d.children.length===2&&/^0\d$/.test(d.children[0].textContent.trim())}).map(function(d){return d.children[1].textContent.trim()});
 var tb=uc.querySelector('table'),ps=uc.querySelectorAll('p');if(et.length!==ET.length||!tb||ps.length<2)return true;
 var im=[].map.call(sp.querySelectorAll('.js-product-slide-link'),function(a){return a.getAttribute('href')||''});
 var fo=ET.map(function(x){return im.filter(function(h){return h.indexOf('/'+x[0])>-1})[0]});if(fo.some(function(x){return!x}))return true;
 var co=[].filter.call(uc.querySelectorAll('div'),function(d){return/^\s*Cómo se completa/.test(d.textContent)}).pop();
 var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Outfit:wght@400;500&display=swap';document.head.appendChild(l);
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var s=document.createElement('section');s.id='sghm';s.setAttribute('aria-label','Qué vas a encontrar adentro');
 s.innerHTML='<div class="w"><h2>'+esc(ps[0].textContent.trim().replace(/\.$/,''))+'</h2><p class="s">'+esc(ps[1].textContent.trim())+'</p><div class="g">'+et.map(function(n,i){return'<figure><img loading="lazy" alt="'+esc(n)+', página del libro Hola Mundo" src="'+fo[i].replace('-1024-1024.webp','-640-0.webp')+'"><figcaption><h3>'+esc(n)+'</h3><p>'+ET[i][1]+'</p></figcaption></figure>'}).join('')+'</div><div class="f"><h2>Ficha técnica</h2><dl>'+[].map.call(tb.rows,function(r){return'<div><dt>'+esc(r.cells[0].textContent.trim())+'</dt><dd>'+r.cells[1].innerHTML.replace(/ style="[^"]*"/g,'')+'</dd></div>'}).join('')+'</dl>'+(co?'<p class="c">'+co.innerHTML.replace(/ style="[^"]*"/g,'')+'</p>':'')+'</div></div>';
 sp.appendChild(s);
 uc.classList.add('sghm-no');var h=uc.previousElementSibling;if(h&&/Descripci/.test(h.textContent))h.classList.add('sghm-no');
 return true}
var n=0,iv=setInterval(function(){if(run()||++n>60)clearInterval(iv)},200);
})()}catch(e){console.error('saga ficha hola mundo',e)}
/* FIN SAGA FICHA HOLA MUNDO */
