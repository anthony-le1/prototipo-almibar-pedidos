var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
var TA=[{n:'Pequeña',z:24,p:1.5},{n:'Mediana',z:48,p:3},{n:'Grande',z:84,p:5.5},{n:'Familiar',z:130,p:9}];
var TE=[{n:'Reyes',c:'Colaciones, almendras confitadas y chocolate con naranja.',k:['#EFE7D6','#C99A45','#6B1E2B','#EFE7D6']},
{n:'San Valentín',c:'Bombones de cacao, almendras y dulces de frutilla.',k:['#4A2418','#8E2438','#EFE4D8','#C77A72']},
{n:'Día de la Madre',c:'Colaciones de anís, lavanda y durazno.',k:['#F1EADF','#A79BB5','#E0A878','#AEB79A']},
{n:'Finados',c:'Mora, naranjilla y maní confitado.',k:['#3E2540','#C9793A','#EDE3D2','#7A4A2C']},
{n:'Navidad',c:'Animalitos, caramelos de menta, chocolate y nueces.',k:['#8B1C28','#24503A','#F0E8DA','#C49A4C']}];
var CUPO=20,NOM=['Recibido','Armando','Listo','Entregado'],ACC=['Empezar a armar','Marcar listo','Entregar'];
function dos(n){return ('0'+n).slice(-2)}
function franjas(grande){var L=[],d=new Date(),t=new Date(d);if(grande){t.setDate(t.getDate()+1);t.setHours(9,0,0,0)}else{t.setMinutes(d.getMinutes()<30?30:60,0,0);t=new Date(+t+18e5)}
 while(L.length<8){if(t.getHours()<9)t.setHours(9,0,0,0);if(t.getHours()>=19){t.setDate(t.getDate()+1);t.setHours(9,0,0,0)}var k=t.getDate()+'-'+dos(t.getHours())+':'+dos(t.getMinutes()),m=t.getDate()!==d.getDate();L.push({k:k,h:dos(t.getHours())+':'+dos(t.getMinutes()),m:m,q:Math.max(0,CUPO-(S.oc[k]||0))});t=new Date(+t+18e5)}return L}
var S={v:'pedir',te:0,ta:1,q:1,h:'',n:'',t:'',mio:0,num:48,oc:{},P:[
{i:42,n:'Rosa',te:0,ta:2,q:2,h:'',e:2},{i:43,n:'Escuela Los Andes',te:0,ta:0,q:30,h:'',e:1},{i:44,n:'Marco',te:0,ta:3,q:1,h:'',e:2},{i:45,n:'Lucía',te:0,ta:1,q:4,h:'',e:1},{i:46,n:'Familia Vera',te:0,ta:2,q:3,h:'',e:0},{i:47,n:'Joaquín',te:0,ta:1,q:2,h:'',e:0}]};
(function(){var f=franjas(0);S.oc[f[0].k]=20;S.oc[f[1].k]=14;S.P.forEach(function(p,i){p.h=f[Math.min(3,i>>1)].h})})();
function usd(n){return '$'+n.toFixed(2).replace('.',',')}
function fu(q){return q+(q===1?' funda':' fundas')}
function decir(t){$('#av').textContent=t}
function pedir(){$('#te').innerHTML=TE.map(function(t,i){return '<label><input type="radio" name="te" value="'+i+'"'+(i===S.te?' checked':'')+'><span>'+t.n+'</span></label>'}).join('');
 $('#ta').innerHTML=TA.map(function(t,i){return '<label><input type="radio" name="ta" value="'+i+'"'+(i===S.ta?' checked':'')+'><span><b>'+t.n+'</b><small>'+t.z+' piezas</small><i>'+usd(t.p)+'</i></span></label>'}).join('');suma()}
function suma(){$('#con').textContent=TE[S.te].c;$('#ca').value=S.q;$('#sig').textContent='Elegir hora · '+usd(TA[S.ta].p*S.q)}
$('#pedir').addEventListener('change',function(e){if(e.target.name){S[e.target.name]=+e.target.value;suma();window.frasco&&frasco.pon(TA[S.ta].z,TE[S.te].k)}});
function cant(n){S.q=Math.max(1,Math.min(200,n||1));suma()}
$('#me').onclick=function(){cant(S.q-1)};$('#ma').onclick=function(){cant(S.q+1)};$('#ca').onchange=function(){cant(parseInt(this.value,10))};$('#sig').onclick=function(){ir('retiro')};
function retiro(){var g=S.q>CUPO,F=franjas(g),ok=function(f){return g?f.q===CUPO:f.q>=S.q};if(!F.some(function(f){return f.k===S.h&&ok(f)}))S.h=(F.filter(ok)[0]||{}).k||'';var f=F.filter(function(x){return x.k===S.h})[0],t=TA[S.ta];
 $('#rv').innerHTML='<h1>¿A qué hora lo retiras?</h1><div class="rt"><form id="fo" novalidate><fieldset><legend>Hora de retiro</legend><div class="ho">'+F.map(function(x){return '<label><input type="radio" name="h" value="'+x.k+'"'+(x.k===S.h?' checked':'')+(ok(x)?'':' disabled')+'><span>'+x.h+'<small>'+(ok(x)?(x.m?'Mañana':'Hoy'):x.q?'Quedan '+x.q:'Lleno')+'</small></span></label>'}).join('')+'</div>'+(g?'<p class="nt" style="margin-top:12px">Los pedidos de más de '+CUPO+' fundas se preparan de un día para otro.</p>':'')+'</fieldset><div class="cp"><label for="nm">Tu nombre<input id="nm" maxlength="28" autocomplete="given-name" value="'+esc(S.n)+'"></label><label for="ce">Tu celular<input id="ce" type="tel" maxlength="13" inputmode="tel" autocomplete="tel" placeholder="09…" value="'+esc(S.t)+'"></label></div><p class="nt">Usamos tu celular solo para avisarte que está listo.</p></form>'+
 '<aside class="re"><h2>Tu pedido</h2><dl><div><dt>Funda</dt><dd>'+t.n+', '+TE[S.te].n+'</dd></div><div><dt>Cantidad</dt><dd>'+S.q+'</dd></div><div><dt>Retiro</dt><dd>'+(f?(f.m?'Mañana':'Hoy')+', '+f.h:'Sin cupo')+'</dd></div><div class="to"><dt>Total</dt><dd>'+usd(t.p*S.q)+'</dd></div></dl><p class="nt">Pagas en caja al retirar.</p><p class="er" id="er" role="alert"></p><button class="btn" type="button" id="cf">Confirmar pedido</button><button class="btn li" type="button" data-v="pedir">Cambiar la funda</button></aside></div>';
 $('#fo').addEventListener('change',function(e){if(e.target.name==='h'){S.h=e.target.value;var y=scrollY;retiro();scrollTo(0,y);var q=$('input[name=h]:checked');q&&q.focus({preventScroll:true})}});$('#fo').onsubmit=function(e){e.preventDefault();conf()};
 $('#nm').oninput=function(){S.n=this.value;$('#er').textContent=''};$('#ce').oninput=function(){S.t=this.value;$('#er').textContent=''};$('#cf').onclick=conf;
 function conf(){var er=$('#er');if(!S.h){er.textContent='No hay horas con cupo para esa cantidad.';return}if(!S.n.trim()){er.textContent='Escribe tu nombre.';$('#nm').focus();return}if(!/^(\+?593|0)9\d{8}$/.test(S.t.replace(/[\s-]/g,''))){er.textContent='Revisa el celular: son 10 dígitos y empieza en 09.';$('#ce').focus();return}alta(S.n.trim());S.t='';ir('mio')}}
function alta(n){var f=S.h.split('-')[1];S.oc[S.h]=(S.oc[S.h]||0)+S.q;S.P.push({i:S.num,n:n,te:S.te,ta:S.ta,q:S.q,h:f,e:0});S.mio=S.num++;S.h='';decir('Tu número es '+S.mio);armado()}
function mio(){var p=S.P.filter(function(x){return x.i===S.mio})[0],m=$('#mv');if(!p){m.innerHTML='<h1>Todavía no tienes un pedido</h1><p style="margin:18px 0 28px;color:var(--su);font-size:1.125rem">Elige una funda y aquí verás tu número y cómo avanza.</p><button class="btn" type="button" data-v="pedir">Elegir funda</button>';return}
 var T=['Lo recibimos. Empezamos cerca de tu hora de retiro.','Lo estamos armando.','Ya puedes pasar a la ventanilla de retiro.','Entregado. ¡Gracias por tu compra!'];
 m.innerHTML='<div class="nu0"><div class="g" aria-label="Número '+p.i+'">'+p.i+'</div><div class="d"><h1>'+(p.e===2?'Está listo':p.e===3?'Entregado':'Retiro a las '+p.h)+'</h1><p style="font-size:1.125rem;color:var(--su)">'+esc(p.n)+', '+fu(p.q)+' '+TA[p.ta].n.toLowerCase()+(p.q>1?'s':'')+'. '+T[p.e]+'</p><ol class="et">'+NOM.map(function(n,i){return '<li class="'+(i<=p.e?(p.e===2&&i===2?'l':'h'):'')+'">'+n+'</li>'}).join('')+'</ol><div class="fl2">'+(p.e<3?'<button class="btn" type="button" data-v="armado">Verlo como el equipo</button>':'')+'<button class="btn li" type="button" data-v="pedir">Hacer otro pedido</button></div></div></div>'}
var nuevo=0;
function armado(){var A=S.P.filter(function(p){return p.e<2});$('#po').innerHTML=TA.map(function(t,i){return '<div><b>'+A.reduce(function(a,p){return a+(p.ta===i?p.q:0)},0)+'</b><span>'+t.n+'</span></div>'}).join('');
 $('#li').innerHTML=S.P.filter(function(p){return p.e<3}).sort(function(a,b){return a.i-b.i}).map(function(p){return '<div class="fi"><b>'+p.i+'</b><p><b>'+esc(p.n)+'</b><small>'+fu(p.q)+' · '+TA[p.ta].n+' · '+TE[p.te].n+'</small></p><small class="r">Retiro '+p.h+'</small><span class="s s'+p.e+'">'+NOM[p.e]+'</span><button type="button" data-a="'+p.i+'">'+ACC[p.e]+'</button></div>'}).join('')||'<p>No hay pedidos pendientes.</p>';
 var L=function(e){return S.P.filter(function(p){return p.e===e})};$('#tl').innerHTML=L(2).map(function(p){return '<span'+(p.i===nuevo?' class="nw"':'')+'>'+p.i+'</span>'}).join('')||'<p class="va">Ninguno por ahora</p>';$('#ta2').innerHTML=L(1).map(function(p){return '<span>'+p.i+'</span>'}).join('')||'<p class="va">Ninguno por ahora</p>'}
function avanza(i){var p=S.P.filter(function(x){return x.i===i})[0];p.e++;nuevo=p.e===2?i:0;decir('Pedido '+i+': '+NOM[p.e]);armado()}
$('#li').onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;var i=+b.dataset.a;avanza(i);var q=$('[data-a="'+i+'"]');q&&q.focus({preventScroll:true})};
function ir(v,q){var s=document.getElementById(v);if(!s||!s.classList.contains('view'))v='pedir';S.v=v;$$('.view').forEach(function(x){x.classList.toggle('on',x.id===v)});$$('.nv button').forEach(function(b){b.dataset.v===v||(v==='retiro'&&b.dataset.v==='pedir')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 if(v==='retiro')retiro();if(v==='mio')mio();if(v==='armado'||v==='pantalla')armado();if(v==='pedir'&&window.frasco)frasco.mide();if(!q){try{history.replaceState(null,'','#'+v)}catch(e){}scrollTo(0,0)}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(b)ir(b.dataset.v)});addEventListener('hashchange',function(){ir(location.hash.slice(1),1)});
/* asistente */
function hs(){return franjas(S.q>CUPO).filter(function(f){return f.q>=S.q}).slice(0,4).map(function(f){return [f.h+(f.m?' mañana':''),'ok','h']})}
window.WA=agenteWA({marca:'Almíbar',asis:'Asistente automático',titulo:'¿Qué necesitas?',
ops:[['pide','tag','Hacer un pedido'],['listo','check','¿Mi pedido está listo?'],['precio','doc','Tamaños y precios'],['empresa','user','Pedido para empresa'],['ubica','pin','Horario y retiro']],
nodos:{pide:{t:'Claro. ¿Qué tamaño de funda quieres?',o:TA.map(function(t){return [t.n+' '+usd(t.p),'hora','t']})},
hora:{do:function(c){S.ta=TA.map(function(t){return t.n+' '+usd(t.p)}).indexOf(c.t);S.q=1;pedir();window.frasco&&frasco.pon(TA[S.ta].z,TE[S.te].k)},t:'¿A qué hora la retiras?',o:hs},
ok:{t:function(c){var f=franjas(0).filter(function(x){return x.h+(x.m?' mañana':'')===c.h&&x.q>0})[0];if(!f)return 'Esa hora se acaba de llenar. Elige otra desde las opciones.';S.h=f.k;alta('Pedido por WhatsApp');if(S.v==='mio')mio();return 'Listo. Tu número es el '+S.mio+', para las '+f.h+'. Te aviso por aquí cuando puedas pasar.'}},
listo:{t:function(){var p=S.P.filter(function(x){return x.i===S.mio})[0];return p?'Tu pedido '+p.i+' está así: '+NOM[p.e].toLowerCase()+'.':'Escríbeme tu número de pedido y lo reviso con el equipo. Si acabas de pedir, lo ves en «Mi pedido».'}},
precio:{t:function(){return TA.map(function(t){return t.n+': '+t.z+' piezas, '+usd(t.p)}).join('\n')},o:[['Hacer un pedido','pide']]},
empresa:{t:'Desde 21 fundas las preparamos de un día para otro. ¿Cuántas necesitas y para qué fecha? El equipo te confirma.',w:'Hola Almíbar, quiero un pedido para mi empresa.'},
ubica:{t:'Atendemos todos los días de 09:00 a 19:00. Los pedidos se retiran por la ventanilla, sin hacer la fila de caja.'}},
kw:[[/list|estado|falta|numero/,'listo'],[/empresa|mayor|escuela|factura/,'empresa'],[/preci|cuest|tama|vale/,'precio'],[/pedi|funda|quiero|caramel|dulce/,'pide'],[/hora|direc|donde|abren/,'ubica']]});
function arr(d){d=d||{};if(d.S)S=d.S;pedir();armado();ir(d.S?S.v:(location.hash.slice(1)||'pedir'),1)}
var hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(function(){var c=JSON.parse(JSON.stringify(S));c.t='';return {S:c}});if(hot&&hot.ready)hot.ready(arr);else arr(hot&&hot.data);
