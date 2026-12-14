(function(){
"use strict";
var D=window.DATA,X=D.x,app=document.getElementById("app");
var S={done:{},best:{},ev:{},lv:{},hist:[],fav:{},proj:{},name:"",xp:0,streak:0,last:"",rate:.9,theme:""};
try{var r=localStorage.getItem("pke2");if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
function save(){try{localStorage.setItem("pke2",JSON.stringify(S))}catch(e){}}
var MC=["#d9480f","#0b7a75","#4338ca","#c2255c","#2b8a3e","#1b2a57"];
var IC={home:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",book:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",tool:"M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",user:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",vol:"M11 5L6 9H2v6h4l5 4z M19.07 4.93a10 10 0 0 1 0 14.14 M15.54 8.46a5 5 0 0 1 0 7.07",flame:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z",star:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z",share:"M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M8.59 13.51l6.83 3.98 M15.41 6.51l-6.82 3.98",search:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",repeat:"M17 1l4 4-4 4 M3 11V9a4 4 0 0 1 4-4h14 M7 23l-4-4 4-4 M21 13v2a4 4 0 0 1-4 4H3",check:"M20 6L9 17l-5-5",zap:"M13 2L3 14h9l-1 8 10-12h-9z",layers:"M12 2L2 7l10 5 10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",list:"M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",msg:"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z",grid:"M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",chev:"M9 18l6-6-6-6",left:"M19 12H5 M12 19l-7-7 7-7",play:"M5 3l14 9-14 9z",link:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",target:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0z M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0z",mail:"M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6",lock:"M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z M7 11V7a5 5 0 0 1 10 0v4",mic:"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v4 M8 23h8",thumb:"M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"};
function ic(n,z){return '<svg class="i" viewBox="0 0 24 24"'+(z?' style="font-size:'+z+'px"':'')+' aria-hidden="true">'+IC[n].split(" M").map(function(d,i){return '<path d="'+(i?"M":"")+d+'"/>'}).join("")+'</svg>'}
function ring(p){var r=26,c=2*Math.PI*r;return '<svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="'+r+'" fill="none" stroke-width="7"/><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="var(--rc,#f25c00)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+(c*(1-p/100)).toFixed(1)+'"/></svg>'}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘]/g,"'")}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ymd(d){return d.toISOString().slice(0,10)}
function bump(){var t=ymd(new Date());if(S.last!==t){S.streak=(S.last===ymd(new Date(Date.now()-864e5)))?S.streak+1:1;S.last=t}}
function gain(n){bump();S.xp+=n;save();stats()}
function speak(t){try{var u=new SpeechSynthesisUtterance(t);u.lang=S.voiceLocale||"en-US";u.rate=S.rate||.9;var vv=speechSynthesis.getVoices(),match=vv.find(function(v){return v.lang.toLowerCase().indexOf(u.lang.toLowerCase())===0});if(match)u.voice=match;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function sb(t){return '<button class="say" data-say="'+esc(t)+'" aria-label="Écouter">'+ic("vol")+'</button>'}
function stats(){document.getElementById("stats").innerHTML='<span class="chip">'+ic("flame")+S.streak+'</span><span class="chip s">'+ic("star")+S.xp+'</span>'}
function theme(){if(S.theme)document.documentElement.setAttribute("data-theme",S.theme);else document.documentElement.removeAttribute("data-theme")}
function L(id){return D.lessons[id-1]}
function wkL(w){return D.lessons.filter(function(l){return l.week===w})}
function nextId(){for(var i=1;i<=144;i++)if(!S.done[i])return i;return 144}
function doneCount(){return Object.keys(S.done).length}
function wkDone(w){return wkL(w).filter(function(l){return S.done[l.id]}).length}
function pool(){var p=[],seen={};D.lessons.forEach(function(l){l.vocab.forEach(function(v){if(!seen[v[0]]){seen[v[0]]=1;p.push(v)}})});return p}
function back(h,t){return '<p style="margin:0 0 10px"><a class="mut" href="'+h+'" style="text-decoration:none;font-weight:600">'+ic("left")+' '+t+'</a></p>'}
function table(rows,heads){return '<table>'+(heads?'<tr>'+heads.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function enRow(en,fr){return ['<div class="row"><span class="grow"><b>'+esc(en)+'</b></span>'+sb(en)+'</div>',esc(fr)]}

var R={};
R.home=function(){
  var n=doneCount(),id=nextId(),l=L(id),pct=Math.round(n/1.44);
  var T=[["irr","repeat","Verbes irréguliers",X.irr.length+" verbes","#d9480f"],["reg","check","Verbes réguliers",X.reg.length+" verbes","#2b8a3e"],["adj","layers","Adjectifs","Tous les types","#4338ca"],["adv","zap","Adverbes","7 catégories","#0b7a75"],["pron","user","Pronoms","Tous les types","#c2255c"],["prep","layers","Prépositions","Lieu, temps, mouvement…","#7a4a00"],["dict","search","Dictionnaire","Plus de 3 000 entrées","#0b7a75"],["expressions","msg","Expressions anglaises","Plus de 350 expressions utiles","#2563eb"],["tests","file","Tests","3 niveaux, 10 compétences","#1b2a57"]];
  return '<section class="dash"><h1>Apprends l’anglais</h1><a class="cont" href="#/lesson/'+id+'" style="--mc:'+MC[l.month-1]+'"><div class="ring">'+ring(pct)+'<b>'+pct+'%</b></div><div class="grow"><span class="t">'+(n?'Reprendre':'Commencer')+'</span><b>Leçon '+id+' · '+esc(l.title)+'</b><span class="m">Mois '+l.month+' · Semaine '+l.week+' · Jour '+l.day+'</span></div>'+ic("chev",22)+'</a></section>'+
  '<div class="tiles"><div class="tile"><b>'+n+'</b><span>Leçons</span></div><div class="tile"><b>'+S.xp+'</b><span>Points XP</span></div><div class="tile"><b>'+S.streak+'</b><span>Série</span></div></div>'+
  '<a class="shr" style="margin:14px 0 0;background:var(--navy);color:#fff" href="#/final"><span class="ico">'+ic("star")+'</span><span class="grow">Bilan des 6 mois et certificat<br><span style="font-weight:500;opacity:.8;font-size:13px">Ce que tu sais faire, projet final, examen</span></span>'+ic("chev",20)+'</a><h2>Outils pour progresser</h2><div class="grid">'+T.map(function(t){return '<a class="tool" href="#/'+(t[0]==="tests"?"tests":"tool/"+t[0])+'"><span class="ico" style="--c:'+t[4]+'">'+ic(t[1])+'</span><span><b>'+t[2]+'</b><span>'+t[3]+'</span></span></a>'}).join("")+'</div>'+
  '<a class="shr" href="#/share"><span class="ico">'+ic("share")+'</span><span class="grow">Partage l’application avec tes amis<br><span class="mut">Ils apprennent l’anglais avec toi</span></span>'+ic("chev",20)+'</a>'
};
R.path=function(){
  var h='<h1>Parcours</h1><p class="mut">6 mois · 24 semaines · 144 leçons</p>';
  for(var m=1;m<=6;m++){h+='<div class="mh" style="--mc:'+MC[m-1]+'"><i></i><h2>Mois '+m+'</h2></div><div class="grid">';
    for(var w=(m-1)*4+1;w<=m*4;w++){h+='<a class="wk" href="#/week/'+w+'"><img src="img/semaine-'+(w<10?'0':'')+w+'.jpg" alt="Semaine '+w+' : '+esc(D.plan[w-1].title)+'" loading="lazy"><div>'+((w>4&&!(PK.isPrem&&PK.isPrem()))?ic("lock")+' Premium':wkDone(w)+' / 6 leçons')+'<div class="bar"><i style="width:'+Math.round(wkDone(w)/6*100)+'%"></i></div></div></a>'}
    h+='</div>'}
  return h
};
R.week=function(w){
  w=+w;var p=D.plan[w-1],mo=Math.ceil(w/4);
  var h='<div class="lh" style="--mc:'+MC[mo-1]+'"><a href="#/path">'+ic("left")+' Parcours</a><div class="m">Mois '+mo+' · Semaine '+w+'</div><h1>'+esc(p.title)+'</h1><p>'+esc(p.grammar)+'</p></div>'+
  '<div class="card"><b>Au programme</b><ul style="margin:8px 0 0;padding-left:20px">'+p.themes.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul></div>';
  wkL(w).forEach(function(l){h+='<a class="les" href="#/lesson/'+l.id+'"><span class="num'+(S.done[l.id]?' ok':'')+'">'+(S.done[l.id]?ic("check"):(l.locked&&!(PK.isPrem&&PK.isPrem()))?ic("lock"):l.day)+'</span><span class="grow"><b>'+esc(l.title)+'</b><div class="mut">Jour '+l.day+((l.locked&&!(PK.isPrem&&PK.isPrem()))?' · Premium':'')+'</div></span>'+ic("chev",18)+'</a>'});
  return h+wkEnd(w)
};

function wkEnd(w){return '<h2>Fin de semaine</h2><a class="btn full" href="#/review/'+w+'">'+ic("book")+' Révision hebdomadaire</a><p></p><a class="btn p full" href="#/quiz/week/'+w+'">'+ic("target")+' Quiz de la semaine</a>'}
R.lesson=function(id){
  id=+id;var l=L(id);if(!l)return "<p>Leçon introuvable.</p>";
  var v='<div class="card">'+l.vocab.map(function(x){return '<div class="vr"><span class="grow"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></span>'+sb(x[0])+'</div>'}).join("")+'</div>'+
   '<div class="row"><a class="btn grow" href="#/cards/'+id+'">Cartes</a><a class="btn p grow" href="#/quiz/lesson/'+id+'">Mini-quiz</a></div>'+
   (l.exprs.length?'<h3>Expressions utiles</h3><div class="card">'+l.exprs.map(function(e){return '<div class="vr"><span class="grow">'+esc(e)+'</span>'+sb(e)+'</div>'}).join("")+'</div>':'');
  var g='<h3 style="margin-top:4px">'+esc(l.gram.t)+'</h3><div class="card">'+esc(l.gram.r)+'</div><h3>Exemples</h3>'+l.ex.map(function(e){return '<div class="card row"><span class="grow"><b>'+esc(e[0])+'</b><div class="mut">'+esc(e[2])+'</div></span>'+sb(e[0])+'<button class="say" data-mic="'+esc(e[0])+'" aria-label="Prononcer">'+ic("mic")+'</button></div>'}).join("")+
   '<p class="mut">Cette règle est travaillée dans l’onglet Pratique.</p>';
  var best=S.best["p"+id],pr='<div class="card"><b>Pratique de la leçon</b><p class="mut" style="margin:6px 0 12px">Exercices construits avec les mots et les phrases de cette leçon : choix, phrases à compléter, ordre des mots, écoute et dictée.'+(best!=null?' Meilleur score : '+best+' %.':'')+'</p><a class="btn p full" href="#/practice/'+id+'">Commencer les exercices</a></div>';
  var d=l.dialogue.length?'<h3>Dialogue de la semaine</h3><div class="dlg">'+l.dialogue.map(function(x){var b=/^B:/.test(x),t=x.replace(/^[AB]:\s*/,"");return '<p class="'+(b?'b':'')+'"><span class="row"><span class="grow">'+esc(t)+'</span>'+sb(t)+'</span></p>'}).join("")+'</div><button class="btn full" data-say="'+esc(l.dialogue.map(function(x){return x.replace(/^[AB]:\s*/,"")}).join(" "))+'">'+ic("play")+' Écouter tout le dialogue</button>':'';
  var o='<h3 style="margin-top:4px">Challenge oral</h3><div class="card">'+esc(l.challenge)+'</div>'+d;
  var tabs=["Vocabulaire","Grammaire","Pratique","Oral"],panes=[v,g,pr,o];
  return '<div class="lh" style="--mc:'+MC[l.month-1]+'"><a href="#/week/'+l.week+'">'+ic("left")+' Semaine '+l.week+'</a><div class="m">Mois '+l.month+' · Semaine '+l.week+' · Jour '+l.day+'</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.goal.charAt(0).toUpperCase()+l.goal.slice(1))+'</p></div>'+
  '<div class="ltabs">'+tabs.map(function(t,i){return '<button class="'+(i?'':'on')+'">'+t+'</button>'}).join("")+'</div>'+
  panes.map(function(p,i){return '<div class="pane'+(i?'':' on')+'">'+p+'</div>'}).join("")+
  '<button class="btn p full" id="finish" style="margin-top:18px">'+(S.done[id]?'✓ Leçon terminée':'Terminer la leçon (+20 XP)')+'</button>'+
  '<p style="display:flex;justify-content:space-between;margin-top:14px">'+(id>1?'<a href="#/lesson/'+(id-1)+'">← Précédente</a>':'<span></span>')+(id<144?'<a href="#/lesson/'+(id+1)+'">Suivante →</a>':'')+'</p>'
};
R.cards=function(id){
  id=+id;var l=L(id),i=0,flip=false;
  function draw(){var v=l.vocab[i];
    app.innerHTML=back('#/lesson/'+id,'Leçon')+'<p class="mut">Carte '+(i+1)+' sur '+l.vocab.length+'</p>'+
    '<button class="fc" id="fc">'+(flip?esc(v[1])+'<small>'+esc(v[0])+'</small>':esc(v[0])+'<small>Touche pour traduire</small>')+'</button>'+
    '<div class="row" style="margin-top:12px"><button class="btn grow" id="sp">'+ic("vol")+' Écouter</button><button class="btn p grow" id="nx">'+(i<l.vocab.length-1?'Suivante':'Mini-quiz')+'</button></div>';
    document.getElementById("fc").onclick=function(){flip=!flip;draw()};
    document.getElementById("sp").onclick=function(){speak(v[0])};
    document.getElementById("nx").onclick=function(){if(i<l.vocab.length-1){i++;flip=false;draw();speak(l.vocab[i][0])}else location.hash="#/quiz/lesson/"+id};
  }
  draw();speak(l.vocab[0][0]);return null
};
R.review=function(w){
  w=+w;var r=D.reviews[w-1],h=back('#/week/'+w,'Semaine '+w)+'<h1>Révision — semaine '+w+'</h1><p class="mut">'+esc(r.theme)+'</p>';
  Object.keys(r.sections).forEach(function(k,i){var t=r.sections[k];
    if(/Corrigé/.test(k))h+='<details><summary>'+esc(k)+'</summary><p>'+esc(t)+'</p></details>';
    else h+='<div class="card"><b>'+(i+1)+'. '+esc(k)+'</b><p>'+esc(t)+'</p>'+(/Compréhension/.test(k)?'<button class="btn" data-say="'+esc(t.split(" Questions :")[0])+'">'+ic("vol")+' Écouter le texte</button>':'')+'</div>'});
  return h+'<a class="btn p full" href="#/quiz/week/'+w+'">'+ic("target")+' Quiz de la semaine</a>'
};
R.tools=function(){
  var T=[["irr","repeat","Verbes irréguliers","Base, prétérit, participe passé","#d9480f"],["reg","check","Verbes réguliers","Règles du -ed et liste","#2b8a3e"],["adj","layers","Adjectifs","Qualificatifs, possessifs, démonstratifs, numéraux…","#4338ca"],["adv","zap","Adverbes","Manière, fréquence, temps, lieu, degré…","#0b7a75"],["pron","user","Pronoms","12 types de pronoms avec exemples","#c2255c"],["prep","layers","Prépositions","Lieu, temps, mouvement, après verbe et adjectif","#7a4a00"],["themes","book","Vocabulaire par thème","18 thèmes, plus de 350 mots","#2b8a3e"],["sheets","list","Fiches de référence","14 fiches de grammaire","#c2255c"],["toolbox","msg","Boîte à outils","Phrases pour converser","#1b2a57"],["expressions","msg","Expressions anglaises","Plus de 350 expressions classées","#2563eb"],["misc","grid","Bases de l’anglais","Alphabet, nombres, jours, couleurs…","#0b7a75"],["dict","search","Dictionnaire","Plus de 3 000 entrées, favoris et filtres","#0b7a75"]];
  return '<h1>Outils</h1>'+T.map(function(t){return '<a class="les" href="#/tool/'+t[0]+'"><span class="ico" style="--c:'+t[4]+'">'+ic(t[1])+'</span><span class="grow"><b>'+t[2]+'</b><div class="mut">'+t[3]+'</div></span>'+ic("chev",18)+'</a>'}).join('')
};
function filterBox(ph){return '<input type="search" id="q" placeholder="'+ph+'" autocomplete="off">'}
function bindFilter(sel){var q=document.getElementById("q");q.oninput=function(){var v=norm(q.value);document.querySelectorAll(sel).forEach(function(r){r.style.display=norm(r.textContent).indexOf(v)>=0?"":"none"})}}
R.tool=function(k){
  var b=back('#/tools','Outils'),h;
  if(k==="irr"){h=b+'<h1>Verbes irréguliers</h1><p class="mut">'+X.irr.length+' verbes essentiels. Touche '+ic("vol")+' pour écouter les trois formes.</p><a class="btn p full" href="#/quiz/irr">'+ic("target")+' S’entraîner</a><p>'+filterBox("Chercher un verbe…")+'</p><div class="card">'+table(X.irr.map(function(v){return ['<b>'+esc(v.b)+'</b>',esc(v.p),esc(v.pp),esc(v.fr)+' '+sb(v.b+", "+v.p.split("-")[0]+", "+v.pp)]}),['Base','Prétérit','Part. passé','Sens']).replace(/<table>/,'<table class="verb-table">').replace(/<tr><td/g,'<tr class="f"><td')+'</div>';setTimeout(function(){bindFilter("tr.f")});return h}
  if(k==="reg"){h=b+'<h1>Verbes réguliers</h1><div class="card"><b>Règle</b> : prétérit et participe passé = base + <b>-ed</b>.<ul><li>Verbe en -e : + d (live → lived)</li><li>Consonne + y : y → ied (study → studied)</li><li>Consonne-voyelle-consonne courte : on double (stop → stopped)</li></ul>Prononciation : /t/, /d/ ou /id/ (wanted, played, worked).</div><a class="btn p full" href="#/quiz/reg">'+ic("target")+' S’entraîner</a><p>'+filterBox("Chercher un verbe…")+'</p><div class="card">'+table(X.reg.map(function(v){return ['<b>'+esc(v.b)+'</b>',esc(v.p)+' / '+esc(v.p),esc(v.fr)+' '+sb(v.b+", "+v.p)]}),['Base','Prétérit / Part. passé','Sens']).replace(/<table>/,'<table class="verb-table">').replace(/<tr><td/g,'<tr class="f"><td')+'</div>';setTimeout(function(){bindFilter("tr.f")});return h}
  if(k==="adv"){h=b+'<h1>Adverbes</h1><div class="card">Un adverbe modifie un verbe, un adjectif ou un autre adverbe. Beaucoup se forment avec adjectif + <b>-ly</b> (quick → quickly). Irréguliers : good → well, fast → fast, hard → hard.</div>';
    Object.keys(X.adv).forEach(function(c){h+='<h3>'+esc(c)+'</h3><div class="card">'+table(X.adv[c].map(function(v){return enRow(v[0],v[1])}))+'</div>'});return h}
  if(k==="adj"){h=b+'<h1>Adjectifs</h1><div class="card">En anglais, l’adjectif ne change jamais : pas de féminin, pas de pluriel (a tall boy, tall girls).</div>';
    Object.keys(X.adj).forEach(function(c){var a=X.adj[c];h+='<details><summary>'+esc(c)+'</summary><p class="mut">'+esc(a.rule)+'</p>'+table(a.list.map(function(v){return enRow(v[0],v[1])}))+'<p class="row"><span class="grow"><i>'+esc(a.ex)+'</i></span>'+sb(a.ex)+'</p></details>'});return h}
  if(k==="sheets"){h=b+'<h1>Fiches de référence</h1>';D.sheets.forEach(function(s){h+='<details><summary>'+s.n+'. '+esc(s.title)+'</summary><p>'+esc(s.body).replace(/ ; /g,"<br>")+'</p></details>'});return h}
  if(k==="toolbox"){h=b+'<h1>Boîte à outils pour converser</h1>';D.toolbox.forEach(function(t){h+='<h3>'+esc(t.title)+'</h3><div class="card">'+t.phrases.map(function(p){return '<div class="row" style="margin:6px 0"><span class="grow">'+esc(p)+'</span>'+sb(p)+'</div>'}).join('')+'</div>'});return h}
  if(k==="misc"){h=b+'<h1>Bases de l’anglais</h1><p class="mut">Alphabet, nombres, jours, mois, couleurs et repères essentiels.</p>';Object.keys(X.tools).forEach(function(c){var rows=X.tools[c];h+='<details><summary>'+esc(c)+'</summary>'+table(rows.map(function(r){return r.length>1?enRow(r[0],r[1]):['<div class="row"><span class="grow">'+esc(r[0])+'</span>'+sb(r[0].replace(/\(.*\)/,"").replace(/^\d[\d ]*/,""))+'</div>']}))+'</details>'});return h}
  if(k==="dict"){h=b+'<h1>Dictionnaire</h1><p>'+filterBox("Tape un mot en anglais ou en français…")+'</p><div id="res" class="card mut">Commence à taper pour chercher.</div>';
    setTimeout(function(){var all=pool().slice(),add=function(a){a.forEach(function(v){all.push([v[0],v[1]])})};
      X.irr.forEach(function(v){all.push([v.b+" / "+v.p+" / "+v.pp,v.fr])});X.reg.forEach(function(v){all.push([v.b,v.fr])});
      Object.keys(X.adv).forEach(function(c){add(X.adv[c])});Object.keys(X.adj).forEach(function(c){add(X.adj[c].list)});
      var q=document.getElementById("q"),res=document.getElementById("res");
      q.oninput=function(){var v=norm(q.value.trim());if(v.length<2){res.innerHTML="Commence à taper pour chercher.";return}
        var m=all.filter(function(p){return norm(p[0]).indexOf(v)>=0||norm(p[1]).indexOf(v)>=0}).slice(0,60);
        res.innerHTML=m.length?table(m.map(function(p){return enRow(p[0],p[1])})):"Aucun résultat."}});return h}
  return b+"<p>Outil introuvable.</p>"
};
R.tests=function(){
  var h='<h1>Tests</h1><h2>Évaluations mensuelles</h2>';
  D.evals.forEach(function(e){h+='<a class="les" href="#/eval/'+e.month+'"><span class="num'+(S.ev[e.month]!=null?' ok':'')+'">'+e.month+'</span><span class="grow"><b>Évaluation du mois '+e.month+'</b><div class="mut">'+(S.ev[e.month]!=null?'Meilleur score : '+S.ev[e.month]+'/10':'10 questions + expression écrite et orale')+'</div></span></a>'});
  h+='<h2>Épreuves de compétences</h2><a class="les" href="#/listen"><span class="num">♫</span><span class="grow"><b>Compréhension orale</b><div class="mut">3 documents audio et 9 questions</div></span>'+ic("chev",18)+'</a><a class="les" href="#/write"><span class="num">Aa</span><span class="grow"><b>Expression écrite</b><div class="mut">3 sujets progressifs avec grille de critères</div></span>'+ic("chev",18)+'</a><h2>Quiz d’entraînement</h2><a class="btn full" href="#/quiz/irr">'+ic("repeat")+' Verbes irréguliers</a><p></p><a class="btn full" href="#/quiz/reg">'+ic("check")+' Verbes réguliers</a><p></p><a class="btn full" href="#/quiz/all">'+ic("grid")+' Vocabulaire mélangé</a>';
  return h
};
R.eval=function(m){
  m=+m;var e=D.evals[m-1],h=back('#/tests','Tests')+'<h1>Évaluation du mois '+m+'</h1><p class="mut">Travaille sans consulter les leçons : 1 point par bonne réponse.</p><div id="qs">';
  e.q.forEach(function(q,i){h+='<div class="card"><b>'+(i+1)+'.</b> '+esc(q)+'<p><input type="text" data-i="'+i+'" placeholder="Ta réponse" autocomplete="off" autocapitalize="off"></p><div class="mut" id="fb'+i+'"></div></div>'});
  h+='</div><button class="btn p full" id="chk">Corriger</button><div id="sc"></div>'+
  '<h2>Expression écrite</h2><div class="card">'+esc(e.written)+'</div><h2>Expression orale</h2><div class="card">'+esc(e.oral)+'</div>';
  setTimeout(function(){document.getElementById("chk").onclick=function(){
    var pts=0;e.q.forEach(function(q,i){var inp=document.querySelector('[data-i="'+i+'"]'),v=norm(inp.value).replace(/[.?!,]/g,"").replace(/\s+/g," ").trim(),exp=e.a[i],fb=document.getElementById("fb"+i),ok;
      if(/personnelle/i.test(exp))ok=v.length>3;else ok=exp.split(/\s\/\s|\s?\/\s/).some(function(o){return norm(o).replace(/[.?!,]/g,"").replace(/\s+/g," ").trim()===v});
      if(ok)pts++;fb.innerHTML=ok?'<span class="ok-t">✓ Correct</span>':'<span class="ko-t">✗ Réponse attendue :</span> '+esc(exp)});
    document.getElementById("sc").innerHTML='<div class="card center"><div class="score"><div class="ring">'+ring(pts*10)+'<b>'+pts*10+'%</b></div></div><h2>'+pts+' / '+e.q.length+'</h2><p>'+(pts<6?"Reprends les leçons où tu as fait des erreurs et refais les exercices quelques jours plus tard.":pts<9?"Continue en révisant les points fragiles.":"Cherche surtout à utiliser ces structures dans de vraies conversations.")+'</p></div>';
    if(S.ev[m]==null||pts>S.ev[m])S.ev[m]=pts;gain(pts*5);window.scrollTo(0,document.body.scrollHeight)}});
  return h
};
function vocabQs(pairs,n){
  var P=pool(),all=pairs.length>=4?pairs:pairs.concat(P);
  return shuffle(pairs).slice(0,n).map(function(v){var toFr=Math.random()<.5,qi=toFr?0:1,ai=toFr?1:0;
    var wrong=shuffle(P.filter(function(p){return p[ai]!==v[ai]})).slice(0,3).map(function(p){return p[ai]});
    return {q:toFr?'Que signifie « '+v[0]+' » ?':'Comment dit-on « '+v[1]+' » en anglais ?',a:v[ai],o:shuffle(wrong.concat([v[ai]])),say:v[0]}})
}
function verbQs(list,kind,n){
  return shuffle(list).slice(0,n).map(function(v){
    var f=kind==="irr"&&Math.random()<.5?"pp":"p",lab=f==="pp"?"le participe passé":"le prétérit",ans=v[f];
    var wrong=shuffle(list.filter(function(x){return x[f]!==ans&&x.b!==v.b})).slice(0,3).map(function(x){return x[f]});
    return {q:'Quel est '+lab+' de « '+v.b+' » ('+v.fr+') ?',a:ans,o:shuffle(wrong.concat([ans])),say:v.b+", "+ans}})
}
R.quiz=function(kind,arg){
  var qs,title,bk="#/tests";
  if(kind==="lesson"){var l=L(+arg);qs=vocabQs(l.vocab,8);bk="#/lesson/"+arg}
  else if(kind==="week"){var v=[];wkL(+arg).forEach(function(l){v=v.concat(l.vocab)});var s={};v=v.filter(function(x){return s[x[0]]?0:(s[x[0]]=1)});qs=vocabQs(v,10);bk="#/week/"+arg}
  else if(kind==="irr"){qs=verbQs(X.irr,"irr",10);bk="#/tool/irr"}
  else if(kind==="reg"){qs=verbQs(X.reg,"reg",10);bk="#/tool/reg"}
  else qs=vocabQs(pool(),10);
  var n=0,sc=0;
  function ask(){
    if(n>=qs.length)return end();var q=qs[n];
    app.innerHTML=back(bk,"Quitter")+'<p class="mut">Question '+(n+1)+' sur '+qs.length+'</p><h2>'+esc(q.q)+'</h2>'+q.o.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+esc(o)+'</button>'}).join("");
    var lock=false;app.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){if(lock)return;lock=true;var good=q.o[b.dataset.k]===q.a;
      if(good){sc++;b.classList.add("ok");if(q.say)speak(q.say)}else{b.classList.add("ko");app.querySelectorAll(".opt").forEach(function(x){if(q.o[x.dataset.k]===q.a)x.classList.add("ok")})}
      setTimeout(function(){n++;ask()},good?800:1500)}})
  }
  function end(){var pct=Math.round(sc/qs.length*100),key=kind+(arg||"");S.best[key]=Math.max(S.best[key]||0,pct);gain(sc*3);
    app.innerHTML='<div class="score"><div class="ring">'+ring(pct)+'<b>'+pct+'%</b></div></div><h2 class="center">'+sc+' sur '+qs.length+'</h2><p class="center mut">+'+sc*3+' XP. '+(pct>=75?"Excellent travail !":"Révise encore un peu, puis recommence.")+'</p><div class="row"><a class="btn grow" href="'+bk+'">Retour</a><button class="btn p grow" id="again">Recommencer</button></div>';
    document.getElementById("again").onclick=function(){route()}}
  ask();return null
};
R.share=function(){
  var u=appUrl(),t=shareText();
  setTimeout(function(){
    document.getElementById("nat").onclick=function(){nativeShare()};
    document.getElementById("cp").onclick=function(){copyLink(this)};
  });
  return back('#/me','Profil')+'<h1>Partager l’application</h1><p class="mut">Aide tes amis à apprendre l’anglais : envoie-leur le lien.</p>'+
  '<div class="card"><div class="mut">Lien de l’application</div><p style="word-break:break-all"><b>'+esc(u)+'</b></p></div>'+
  '<button class="btn p full" id="nat">'+ic("share")+' Partager</button><p></p>'+
  '<a class="btn full" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(t+" "+u)+'">'+ic("msg")+' Envoyer sur WhatsApp</a><p></p>'+
  '<a class="btn full" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u)+'">'+ic("thumb")+' Facebook</a><p></p>'+
  '<a class="btn full" href="sms:?&body='+encodeURIComponent(t+" "+u)+'">'+ic("mail")+' SMS</a><p></p>'+
  '<button class="btn full" id="cp">'+ic("link")+' Copier le lien</button>'+
  '<p class="mut">Astuce : demande à tes amis d’ouvrir le lien sur Chrome et d’appuyer sur « Installer ».</p>'
};
R.me=function(){
  return '<h1>Profil</h1><div class="card"><b>⭐ '+S.xp+' XP</b> • 🔥 série de '+S.streak+' jour(s)<br>'+doneCount()+' leçons terminées sur 144</div>'+
  '<a class="btn p full" href="#/premium">'+ic("star")+' '+(PK.isPrem&&PK.isPrem()?'Premium activé':'Débloquer le premium')+'</a><p></p><a class="btn full" href="#/share">'+ic("share")+' Partager l’application</a><button class="btn p full pk-install-btn" id="pkInstallApp" type="button" onclick="window.PK_doInstallApp&&window.PK_doInstallApp()">📲 Installer l’application</button><p class="pk-install-tip mut">Ajoute PK English sur ton écran d’accueil pour y accéder hors ligne.</p><h3>Réglages</h3><div class="card"><label>Vitesse de la voix<br><select id="rate"><option value="0.7">Lente</option><option value="0.9">Normale</option><option value="1.1">Rapide</option></select></label><p><label>Thème<br><select id="th"><option value="">Automatique</option><option value="light">Clair</option><option value="dark">Sombre</option></select></label></p><button class="btn" data-say="Hello! Nice to meet you.">'+ic("vol")+' Tester la voix</button></div>'+
  '<h3>Données</h3><button class="btn full" id="rst">Effacer ma progression</button>'+
  '<p class="mut">Contenu : Manuel complet de formation, 6 mois • 24 semaines • 144 leçons. L’application fonctionne hors ligne après la première ouverture.</p>'
};
function appUrl(){return /^https?:/.test(location.protocol)?location.origin+location.pathname.replace(/index\.html$/,""):"https://"}
function shareText(){return "Apprends l’anglais gratuitement avec PK English : 144 leçons, audio, exercices et tests, même sans connexion."}
function nativeShare(){if(navigator.share)navigator.share({title:"PK English",text:shareText(),url:appUrl()}).catch(function(){});else{var b=document.getElementById("cp");if(b)copyLink(b)}}
function copyLink(b){var u=appUrl(),ok=function(){b.textContent="✓ Lien copié"},ko=function(){window.prompt("Copie ce lien :",u)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,ko);else ko()}
function route(){
  var p=(location.hash||"#/").replace(/^#\/?/,"").split("/"),k=p[0]||"home",f=R[k]||R.home,html=(window.PK&&PK.guard&&PK.guard(k,p[1],p[2]))||f(p[1],p[2]);
  var t={home:"home",games:"games",game:"games",path:"path",month:"path",week:"path",lesson:"path",cards:"path",review:"path",tools:"tools",tool:"tools",tests:"tests",eval:"tests",quiz:"tests",me:"me",share:"me",practice:"path",lvl:"tests",placement:"tests",exam:"tests",examens:"tests","exo-pro":"tests","read-pro":"tests","write-pro":"tests",reading:"tests",listen:"tests",write:"tests",settings:"me",notifications:"me",final:"home","phrase-game":"home",guide:"home"}[k]||"home";
  document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.dataset.t===t)});
  if(html!==null&&html!==undefined){app.innerHTML=html;window.scrollTo(0,0)}
  var lt=document.querySelector(".ltabs");if(lt){var bs=lt.querySelectorAll("button"),ps=document.querySelectorAll(".pane");bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x,j){x.classList.toggle("on",i===j);ps[j].classList.toggle("on",i===j)})}})}
  var fin=document.getElementById("finish");if(fin)fin.onclick=function(){var id=+p[1];if(!S.done[id]){S.done[id]=1;gain(20);fin.textContent="✓ Leçon terminée";if(id<144)location.hash="#/lesson/"+(id+1)}};
  var rt=document.getElementById("rate");if(rt){rt.value=String(S.rate);rt.onchange=function(){S.rate=+rt.value;save()}}
  var th=document.getElementById("th");if(th){th.value=S.theme;th.onchange=function(){S.theme=th.value;theme();save()}}
  var rs=document.getElementById("rst");if(rs)rs.onclick=function(){if(rs.dataset.s){Object.keys(S).forEach(function(k){delete S[k]});Object.assign(S,{done:{},best:{},ev:{},lv:{},hist:[],fav:{},proj:{},name:"",xp:0,streak:0,last:"",rate:.9,theme:""});save();theme();stats();route()}else{rs.dataset.s=1;rs.textContent="Appuie encore pour confirmer"}}
}
document.addEventListener("click",function(e){var s=e.target.closest("[data-say]");if(s)speak(s.dataset.say)});
window.addEventListener("hashchange",route);
document.getElementById("nav").innerHTML=[["#/","home","Accueil","home"],["#/path","book","Parcours","path"],["#/tools","tool","Outils","tools"],["#/tests","file","Tests","tests"],["#/me","user","Profil","me"]].map(function(n){return '<a href="'+n[0]+'" data-t="'+n[3]+'">'+ic(n[1])+n[2]+'</a>'}).join("");
window.PK={S:S,D:D,X:X,R:R,app:app,esc:esc,norm:norm,shuffle:shuffle,ic:ic,ring:ring,speak:speak,sb:sb,back:back,L:L,wkL:wkL,gain:gain,save:save,MC:MC};
window.PK.start=function(){theme();stats();route()};
// Installation PWA
var dp,ib=document.getElementById("install");
window.PK_DP=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e;window.PK_DP=e;ib.style.display="flex";var b=document.getElementById("pkInstallApp");if(b){b.style.display="";b.disabled=false}});
function doInstallApp(){
  if(window.PK_DP){window.PK_DP.prompt();window.PK_DP.userChoice.then(function(){ib.style.display="none";window.PK_DP=null;var b=document.getElementById("pkInstallApp");if(b)b.style.display="none"})}
  else if(/iphone|ipad|ipod/i.test(navigator.userAgent)){
    alert("Sur iPhone / iPad : appuie sur le bouton Partager (□↑), puis « Sur l’écran d’accueil ».");
  } else {
    alert("L’installation n’est pas proposée pour le moment. Ouvre l’app dans Chrome ou Edge, ou utilise le menu du navigateur « Installer l’application ».");
  }
}
window.PK_doInstallApp=doInstallApp;
document.addEventListener('click',function(e){var b=e.target.closest('#pkInstallApp');if(!b)return;e.preventDefault();doInstallApp();});

document.getElementById("installBtn").onclick=function(){doInstallApp()};
document.getElementById("closeInstall").onclick=function(){ib.style.display="none"};
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone){document.getElementById("iosTip").textContent="Sur iPhone : Partager, puis « Sur l’écran d’accueil »";document.getElementById("installBtn").style.display="none";ib.style.display="flex"}
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js");
})();
