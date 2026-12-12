/* PK English V18 — Bibliothèque de leçons (contenus interactifs + verrous Premium). */
(function(){
"use strict";
var P=window.PK;if(!P)return;
var S=P.S,R=P.R,esc=P.esc,ic=P.ic;

/* Seuils gratuits par collection (le reste = Premium) */
var FREE={
  c30:10,      /* leçons bilingues 1–10 gratuites */
  guide6:1,    /* mois 0 et 1 gratuits */
  express5:2   /* leçons express 1–2 gratuites */
};

function isPrem(){return !!(P.isPrem&&P.isPrem())}
function paywallLib(title,sub,backHref,backLabel){
  var prev=sub||"Ce contenu fait partie de PK English Premium.";
  return head(title,"Contenu Premium",backHref||"#/library",backLabel||"Bibliothèque")+
    '<div class="card" style="border:2px solid var(--ac);margin-top:8px">'+
      '<b>🔒 Réservé aux membres Premium</b>'+
      '<p class="mut" style="margin:8px 0 12px">'+esc(prev)+'</p>'+
      '<p style="margin:0 0 12px;font-size:14px">Avec Premium tu débloques toutes les leçons de la bibliothèque, le parcours complet, les jeux et les examens.</p>'+
      '<a class="btn p full" href="#/premium">Débloquer Premium</a>'+
    '</div>';
}
function freeBadge(){return '<span class="pk16-free">Gratuit</span>'}
function lockBadge(){return '<span class="pk16-lock">🔒 Premium</span>'}

function sp(t){return '<button class="pk16-sp" data-say="'+esc(t)+'" aria-label="Écouter">🔊</button>'}
function head(t,sub,back,bl){return P.back(back||"#/library",bl||"Bibliothèque")+'<section class="pk16-hero small"><h1>'+esc(t)+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</section>'}

/* ---------- bibliothèque de leçons ---------- */
R.library=function(){
  var C30=window.PK_C30||[],C6=window.PK_C6M||[],C5=window.PK_C5M||[],CJ=window.PK_CJE||[],d30=Object.keys(S.c30Done||{}).length;
  var n30=C30.reduce(function(a,l){return a+l.items.length},0);
  var prem=isPrem();
  var collections=[
    {cat:"Parcours structurés",items:[
      {t:"Leçons bilingues",d:"Français / anglais, audio et quiz. Idéal pour progresser leçon après leçon.",m:[C30.length+" leçons",n30+" phrases",d30+" terminées",(prem?"Accès complet":"1–"+FREE.c30+" gratuites")],c:"#1d6b5c",h:"#/c30",ico:"📖"},
      {t:"Guide en 6 mois",d:"Plan progressif : vocabulaire, dialogues, erreurs des francophones et tests.",m:[C6.length+" sections","Prononciation","Dialogues",(prem?"Accès complet":"Mois 1 gratuit")],c:"#243a3a",h:"#/guide6",ico:"🗓️"}
    ]},
    {cat:"Pratique quotidienne",items:[
      {t:"Leçons express",d:"5 minutes par jour pour exprimer idées et sentiments, avec phrases modèles.",m:[C5.length+" leçons","5 min / jour",(prem?"Accès complet":"1–"+FREE.express5+" gratuites")],c:"#c2410c",h:"#/express5",ico:"⚡"},
      {t:"Prononciation figurée",d:"Prononciation écrite comme en français, recherche et audio.",m:[CJ.length+" entrées","Audio","Gratuit"],c:"#7c3aed",h:"#/prononce",ico:"🔊"}
    ]}
  ];
  var html=P.back("#/","Accueil")+'<section class="pk16-hero"><div class="pk16-eyebrow">BIBLIOTHÈQUE</div><h1>Ressources de leçons</h1><p>Choisis un parcours ou une pratique courte. Certaines leçons sont réservées au Premium.</p></section>';
  if(!prem){
    html+='<div class="card" style="border:1px solid var(--ac);margin-bottom:14px"><b>🔒 Accès Premium</b><p class="mut" style="margin:6px 0 10px">Les premières leçons de chaque niveau sont gratuites. Débloque tout le catalogue avec Premium.</p><a class="btn p full" href="#/premium">Voir l’offre Premium</a></div>';
  }
  collections.forEach(function(sec){
    html+='<div class="pk17-lib-sec"><div class="pk17-lib-sec-h">'+esc(sec.cat)+'</div>';
    sec.items.forEach(function(x){
      html+='<a class="pk17-lib-card" href="'+x.h+'" style="--bc:'+x.c+'">'+
        '<div class="pk17-lib-ico" style="background:'+x.c+'">'+x.ico+'</div>'+
        '<div class="pk17-lib-body"><b>'+esc(x.t)+'</b><p>'+esc(x.d)+'</p>'+
        '<div class="pk16-meta">'+x.m.map(function(m){return '<span>'+esc(m)+'</span>'}).join("")+'</div></div>'+
        '<span class="pk17-lib-go">Ouvrir ›</span></a>';
    });
    html+='</div>';
  });
  return html;
};

/* ---------- livre 1 : 30 jours ---------- */
function done30(){S.c30Done=S.c30Done||{};return S.c30Done}
function c30Locked(n){return !isPrem() && (+n)>FREE.c30}
R.c30=function(n){
  var C=window.PK_C30||[];
  if(n){
    var L=C.filter(function(x){return x.n===+n})[0];
    if(!L)return R.c30();
    if(c30Locked(L.n))return paywallLib("Leçon "+L.n+" · "+L.fr,"Les leçons bilingues au-delà de la n°"+FREE.c30+" sont réservées au Premium.","#/c30","Leçons");
    return lesson30(L,C);
  }
  var dn=done30(),k=Object.keys(dn).length,groups="",prem=isPrem();
  for(var g=0;g<100;g+=10){
    var arr=C.filter(function(x){return x.n>g&&x.n<=g+10});
    if(!arr.length)continue;
    groups+='<h3 class="pk16-gh">Leçons '+(g+1)+' – '+(g+10)+( !prem && g+1>FREE.c30 ? ' · 🔒 Premium' : (!prem && g<FREE.c30 && g+10>FREE.c30 ? ' · partiel' : '') )+'</h3><div class="pk16-grid">'+
      arr.map(function(x){
        var locked=c30Locked(x.n);
        var href=locked?'#/premium':'#/c30/'+x.n;
        var cls='pk16-lc'+(dn[x.n]?' ok':'')+(locked?' pk16-locked':'');
        return '<a class="'+cls+'" href="'+href+'" data-f="'+esc((x.fr+" "+x.en).toLowerCase())+'">'+
          '<span class="pk16-ln">'+(dn[x.n]?'✓':(locked?'🔒':x.n))+'</span>'+
          '<span class="grow"><b>'+esc(x.fr)+'</b><small>'+esc(x.en)+' · '+x.items.length+' phrases'+(locked?' · Premium':'')+'</small></span></a>';
      }).join("")+'</div>';
  }
  setTimeout(bindFilter,0);
  var note=!prem?'<p class="mut" style="margin:0 0 10px">Gratuit : leçons 1 à '+FREE.c30+'. Le reste nécessite Premium.</p>':'';
  return head("Leçons bilingues","Tirées du livre « Parlez anglais en 30 jours » · "+k+"/"+C.length+" terminées")+note+'<input class="pk16-search" id="pk16Flt" type="search" placeholder="Rechercher un thème (ex. restaurant, gare…)" autocomplete="off">'+groups;
};
function bindFilter(){var i=document.getElementById("pk16Flt");if(!i)return;i.oninput=function(){var q=P.norm(i.value);document.querySelectorAll(".pk16-lc").forEach(function(a){a.style.display=(!q||P.norm(a.dataset.f).indexOf(q)>=0)?"":"none"})}}
function lesson30(L,C){
  var i=C.indexOf(L),prev=C[i-1],next=C[i+1],dn=done30();
  var rows=L.items.map(function(it){return '<div class="pk16-row"><div class="grow"><b>'+esc(it[1])+'</b><small>'+esc(it[0])+'</small></div>'+sp(it[1])+'</div>'}).join("");
  var prevLink=prev?(c30Locked(prev.n)?'<a href="#/premium">‹ 🔒 '+esc(prev.fr)+'</a>':'<a href="#/c30/'+prev.n+'">‹ '+esc(prev.fr)+'</a>'):'<span></span>';
  var nextLink=next?(c30Locked(next.n)?'<a href="#/premium">🔒 '+esc(next.fr)+' ›</a>':'<a href="#/c30/'+next.n+'">'+esc(next.fr)+' ›</a>'):'';
  return head("Leçon "+L.n+" · "+L.fr,esc(L.en),"#/c30","Leçons")+
   '<div class="card pk16-card" style="padding:6px 14px">'+rows+'</div>'+
   '<div class="pk16-actions"><button class="btn p" data-pk16l="quiz" data-n="'+L.n+'">Réviser en quiz</button><button class="btn" data-pk16l="done30" data-n="'+L.n+'">'+(dn[L.n]?'✓ Terminée':'Marquer comme terminée (+10 XP)')+'</button></div>'+
   '<div class="pk16-pn2">'+prevLink+nextLink+'</div>';
}
function quiz30(n){
  if(c30Locked(n)){location.hash='#/premium';return}
  var C=window.PK_C30||[],L=C.filter(function(x){return x.n===+n})[0];if(!L)return;
  var all=[];C.forEach(function(x){x.items.forEach(function(it){all.push(it)})});
  var items=P.shuffle(L.items).slice(0,8),qs=items.map(function(it,i){
   var toFr=i%2===0,ai=toFr?0:1,qi=toFr?1:0;
   var wrong=P.shuffle(L.items.filter(function(x){return x[ai]!==it[ai]}).concat(P.shuffle(all).slice(0,6))).filter(function(x){return x[ai]!==it[ai]}).slice(0,3).map(function(x){return x[ai]});
   return{k:"mcq",t:"vocab",q:toFr?"Que signifie « "+it[1]+" » ?":"Comment dit-on « "+it[0]+" » en anglais ?",a:it[ai],o:P.shuffle([it[ai]].concat(wrong)),say:it[1]}});
  P.run({title:"Leçon "+L.n+" · "+L.fr,qs:qs,back:"#/c30/"+L.n,redo:function(){quiz30(n)},onDone:function(){}});
}

/* ---------- livre 2 : guide 6 mois ---------- */
function block6(b){
  if(b.t==="h")return '<h3 class="pk16-gh">'+esc(b.text)+'</h3>';
  if(b.t==="text")return '<p class="pk16-p">'+esc(b.text)+'</p>';
  if(b.t==="note")return '<div class="pk16-note"><b>💡 '+esc(b.title)+'</b><p>'+esc(b.text)+'</p></div>';
  if(b.t==="exercise")return '<div class="pk16-note ex"><b>✏️ '+esc(b.title)+'</b><ol>'+b.items.map(function(x){return '<li value="'+x[0]+'">'+esc(x[1])+'</li>'}).join("")+'</ol></div>';
  if(b.t==="table"){var speakCol=/anglais/i.test(b.head[0]||"");return '<div class="pk16-tw"><table class="pk16-t"><thead><tr>'+b.head.map(function(c){return '<th>'+esc(c)+'</th>'}).join("")+'</tr></thead><tbody>'+b.rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td>'+(i===0&&speakCol?sp(c.replace(/^✗\s*|^✓\s*/,""))+' ':'')+esc(c)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>'}
  if(b.t==="dialogue")return '<div class="card pk16-card"><b>🗣 '+esc(b.title)+'</b>'+b.lines.map(function(l){return '<div class="pk16-dl"><span class="pk16-spk">'+esc(l[0])+'</span><div class="grow"><b>'+esc(l[1])+'</b>'+(l[2]?'<small>'+esc(l[2])+'</small>':'')+'</div>'+sp(l[1])+'</div>'}).join("")+'</div>';
  return ""}
function guide6Locked(month){
  var m=+month||0;
  return !isPrem() && m>FREE.guide6;
}
R.guide6=function(id){
  var C=window.PK_C6M||[];
  if(id){
    var s=C.filter(function(x){return String(x.id)===decodeURIComponent(id)})[0];
    if(!s)return R.guide6();
    if(guide6Locked(s.month))return paywallLib((/^\d/.test(s.id)?s.id+" · ":"")+s.title,"Les sections à partir du mois "+(FREE.guide6+1)+" sont réservées au Premium.","#/guide6","Guide");
    var i=C.indexOf(s),pv=C[i-1],nx=C[i+1];
    var prevLink=pv?(guide6Locked(pv.month)?'<a href="#/premium">‹ 🔒 '+esc(pv.title)+'</a>':'<a href="#/guide6/'+encodeURIComponent(pv.id)+'">‹ '+esc(pv.title)+'</a>'):'<span></span>';
    var nextLink=nx?(guide6Locked(nx.month)?'<a href="#/premium">🔒 '+esc(nx.title)+' ›</a>':'<a href="#/guide6/'+encodeURIComponent(nx.id)+'">'+esc(nx.title)+' ›</a>'):'';
    return head((/^\d/.test(s.id)?s.id+" · ":"")+s.title,s.month&&s.month<=6?"Mois "+s.month:"Annexe","#/guide6","Guide")+s.blocks.map(block6).join("")+'<div class="pk16-pn2">'+prevLink+nextLink+'</div>';
  }
  var months=[1,2,3,4,5,6,7],out="",prem=isPrem();
  months.forEach(function(m){
    var arr=C.filter(function(x){return x.month===m});
    if(!arr.length)return;
    var locked=!prem && m>FREE.guide6;
    out+='<h3 class="pk16-gh">'+(m<=6?"Mois "+m:"Annexes")+(locked?' · 🔒 Premium':'')+'</h3>'+
      arr.map(function(x){
        var lk=guide6Locked(x.month);
        var href=lk?'#/premium':'#/guide6/'+encodeURIComponent(x.id);
        return '<a class="pk16-lc'+(lk?' pk16-locked':'')+'" href="'+href+'"><span class="pk16-ln">'+(lk?'🔒':esc(/^\d/.test(x.id)?x.id:x.id.replace("Annexe ",""))) +'</span><span class="grow"><b>'+esc(x.title)+'</b><small>'+x.blocks.length+' blocs'+(lk?' · Premium':'')+'</small></span></a>';
      }).join("");
  });
  // also sections with month 0
  var intro=C.filter(function(x){return !x.month || x.month===0});
  if(intro.length){
    out='<h3 class="pk16-gh">Introduction</h3>'+intro.map(function(x){
      return '<a class="pk16-lc" href="#/guide6/'+encodeURIComponent(x.id)+'"><span class="pk16-ln">'+esc(String(x.id))+'</span><span class="grow"><b>'+esc(x.title)+'</b><small>'+x.blocks.length+' blocs</small></span></a>';
    }).join("")+out;
  }
  var note=!prem?'<p class="mut" style="margin:0 0 10px">Gratuit : introduction et mois 1. Les mois 2 à 6 et annexes nécessitent Premium.</p>':'';
  return head("Guide en 6 mois","Plan progressif mois par mois")+note+out;
};

/* ---------- livre 3 : leçons express 5 min ---------- */
function block5(b){
  if(b.t==="h")return '<h3 class="pk16-gh">'+esc(b.text)+'</h3>';
  if(b.t==="pairs")return '<div class="card pk16-card" style="padding:6px 14px">'+b.items.map(function(it){return '<div class="pk16-row"><div class="grow"><small style="margin:0 0 2px">'+esc(it[0])+'</small>'+it[1].map(function(e){return '<b>'+esc(e)+'</b>'}).join("")+'</div>'+sp(it[1][0])+'</div>'}).join("")+'</div>';
  if(b.t==="table")return '<div class="pk16-tw"><table class="pk16-t"><thead><tr>'+b.head.map(function(c){return '<th>'+esc(c)+'</th>'}).join("")+'</tr></thead><tbody>'+b.rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td>'+(i===1?sp(c)+' ':'')+esc(c)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>';
  if(b.t==="bullets")return '<ul class="pk16-ul">'+b.items.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>';
  if(b.t==="text"){var parts=b.text.split(" ➤ ");if(parts.length===2)return '<div class="pk16-row"><div class="grow"><b>'+esc(parts[0])+'</b><small>'+esc(parts[1])+'</small></div>'+sp(parts[0])+'</div>';return '<p class="pk16-p">'+esc(b.text)+'</p>'}
  return ""}
function expressLocked(n){return !isPrem() && (+n)>FREE.express5}
R.express5=function(n){
  var C=window.PK_C5M||[];
  if(n){
    var L=C.filter(function(x){return x.n===+n})[0];
    if(!L)return R.express5();
    if(expressLocked(L.n))return paywallLib("Leçon "+L.n,"Les leçons express au-delà de la n°"+FREE.express5+" sont réservées au Premium.","#/express5","Leçons express");
    var i=C.indexOf(L),pv=C[i-1],nx=C[i+1];
    var prevLink=pv?(expressLocked(pv.n)?'<a href="#/premium">‹ 🔒 Leçon '+pv.n+'</a>':'<a href="#/express5/'+pv.n+'">‹ Leçon '+pv.n+'</a>'):'<span></span>';
    var nextLink=nx?(expressLocked(nx.n)?'<a href="#/premium">🔒 Leçon '+nx.n+' ›</a>':'<a href="#/express5/'+nx.n+'">Leçon '+nx.n+' ›</a>'):'';
    return head("Leçon "+L.n+" · "+L.title.charAt(0)+L.title.slice(1).toLowerCase(),"5 minutes par jour","#/express5","Leçons express")+L.blocks.map(block5).join("")+'<div class="pk16-pn2">'+prevLink+nextLink+'</div>';
  }
  var prem=isPrem();
  var note=!prem?'<p class="mut" style="margin:0 0 10px">Gratuit : leçons 1 et '+FREE.express5+'. Le reste nécessite Premium.</p>':'';
  return head("Leçons express","Exprimer en anglais ses idées et ses sentiments, en 5 minutes par jour")+note+C.map(function(x){
    var lk=expressLocked(x.n);
    var href=lk?'#/premium':'#/express5/'+x.n;
    return '<a class="pk16-lc'+(lk?' pk16-locked':'')+'" href="'+href+'"><span class="pk16-ln">'+(lk?'🔒':x.n)+'</span><span class="grow"><b>'+esc(x.title.charAt(0)+x.title.slice(1).toLowerCase())+'</b><small>'+x.blocks.length+' blocs'+(lk?' · Premium':'')+'</small></span></a>';
  }).join("");
};

/* ---------- livre 4 : prononciation figurée (reste gratuit) ---------- */
var pron={q:"",n:60};
R.prononce=function(){
  setTimeout(drawPron,0);
  return head("Prononciation figurée","Méthode « Je me débrouille en anglais » : lis la prononciation comme en français")+'<input class="pk16-search" id="pk16Pq" type="search" placeholder="Rechercher un mot ou une phrase…" autocomplete="off"><div id="pk16Pl"></div>';
};
function drawPron(){
  var list=window.PK_CJE||[],box=document.getElementById("pk16Pl"),inp=document.getElementById("pk16Pq");if(!box)return;
  function draw(){var q=P.norm(pron.q),arr=q?list.filter(function(e){return P.norm(e.en+" "+e.fr).indexOf(q)>=0}):list,shown=arr.slice(0,pron.n);
   box.innerHTML='<p class="mut" style="margin:8px 2px">'+arr.length+' entrées</p><div class="card pk16-card" style="padding:6px 14px">'+shown.map(function(e){return '<div class="pk16-row"><div class="grow"><b>'+esc(e.en)+'</b><span class="pk16-pr">('+esc(e.pr)+')</span>'+(e.fr?'<small>'+esc(e.fr)+'</small>':'')+'</div>'+sp(e.en)+'</div>'}).join("")+'</div>'+(arr.length>shown.length?'<button class="btn full" id="pk16More">Afficher plus</button>':'');
   var m=document.getElementById("pk16More");if(m)m.onclick=function(){pron.n+=60;draw()}}
  inp.value=pron.q;inp.oninput=function(){pron.q=inp.value;pron.n=60;draw()};draw()
}

/* ---------- actions ---------- */
document.addEventListener("click",function(e){var b=e.target.closest("[data-pk16l]");if(!b)return;var a=b.dataset.pk16l;
  if(a==="quiz")quiz30(b.dataset.n);
  else if(a==="done30"){if(c30Locked(b.dataset.n)){location.hash='#/premium';return}var d=done30(),n=b.dataset.n;if(!d[n]){d[n]=1;P.gain(10)}b.textContent="✓ Terminée"}});
P.library={FREE:FREE};
})();
