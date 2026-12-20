const sb=supabase.createClient(CFG.url,CFG.key);
const $=s=>document.querySelector(s);
const money=n=>'₹'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:Number.isInteger(+n)?0:2,maximumFractionDigits:2});
const guard=async()=>{const{data}=await sb.auth.getSession();if(!data.session)location.href='index.html'};
const logout=async()=>{await sb.auth.signOut();location.href='index.html'};
const ago=t=>Math.max(0,Math.floor((Date.now()-new Date(t))/60000))+' min';
// ---- Cafetra UI helpers: brand header and navigation ----
const ROLE='waiter';
(function(){const H=document.querySelector('.top'),b=H&&H.querySelector(':scope > b');
 if(b){const t=b.textContent;b.outerHTML='<a class="brand" href="'+'order.html'+'"><img src="img/icon.png" alt="" width="36" height="36"><span>Cafetra</span></a><span class="ptag">'+t+'</span>'}
 if(ROLE=='manager'&&H){const P=location.pathname.split('/').pop(),L=[['dashboard.html','Orders'],['new-order.html','New order'],['menu.html','Menu'],['qr.html','QR codes'],['settings.html','Settings']],n=document.createElement('nav');n.className='mnav';n.innerHTML=L.map(([h,t])=>'<a href="'+h+'"'+(P==h?' class="on"':'')+'>'+t+'</a>').join('');H.after(n)}})();

const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---- skeleton placeholders shown while data loads ----
window.SK={
 menu:n=>Array.from({length:n||5},()=>`<div class="item"><div style="flex:1"><div class="sk skl w2"></div><div class="sk skl w1"></div><div class="sk skl w3"></div></div><div class="sk skimg"></div></div>`).join(""),
 card:n=>Array.from({length:n||3},()=>`<div class="skcard"><div class="sk skl w2"></div><div class="sk skl w1"></div><div class="sk skl w3"></div><div class="sk skb" style="margin-top:10px"></div></div>`).join(""),
 lines:n=>Array.from({length:n||4},()=>`<div class="line"><div class="sk skl w1" style="flex:1;margin:6px 0"></div><div class="sk skl" style="width:60px;margin:6px 0"></div></div>`).join(""),
 kpi:n=>Array.from({length:n||6},()=>`<div class="sk skkpi"></div>`).join("")};

// ---- roles: only kitchen staff, managers and owners may use the kitchen board ----
let _who=null;
window.whoami=()=>_who||(_who=sb.rpc('my_role').then(r=>r.error?'owner':(r.data||null),()=>'owner'));
window.requireRole=async allowed=>{const r=await whoami();if(allowed.includes(r))return r;
 document.body.innerHTML='<main style="max-width:460px;margin:14vh auto;text-align:center;padding:0 20px"><h1>No access</h1><p>Your account ('+safe(r||'not set up as staff')+') cannot use the waiter portal.</p><a class="btn" href="index.html" onclick="sb.auth.signOut()">Sign out</a></main>';return r};

const CC=[['India',91],['Nepal',977],['United States',1],['Canada',1],['United Kingdom',44],['United Arab Emirates',971],['Saudi Arabia',966],['Qatar',974],['Kuwait',965],['Oman',968],['Bahrain',973],['Singapore',65],['Malaysia',60],['Australia',61],['New Zealand',64],['Bangladesh',880],['Sri Lanka',94],['Bhutan',975],['Pakistan',92],['Germany',49],['France',33],['Italy',39],['Japan',81],['China',86],['South Korea',82],['Thailand',66],['Indonesia',62]];
