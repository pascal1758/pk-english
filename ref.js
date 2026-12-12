(function(){
"use strict";
var P=window.PK,S=P.S,D=P.D,X=P.X,R=P.R,app=P.app,esc=P.esc,norm=P.norm,ic=P.ic,speak=P.speak,sb=P.sb,back=P.back,gain=P.gain,save=P.save;
function say(t){return String(t).replace(/\s\/\s/g,", ").replace(/\(.*?\)/g,"").replace(/:.*$/,"")}
function rows(l){return '<table>'+l.map(function(v){return '<tr><td><div style="display:flex;align-items:center;gap:8px"><b class="grow">'+esc(v[0])+'</b>'+sb(say(v[0]))+'</div></td><td>'+esc(v[1])+'</td></tr>'}).join("")+'</table>'}
/* ---------- pages de référence : pronoms, prépositions, thèmes ---------- */
function ref(list,title,intro,b){
  return back(b||"#/tools","Outils")+'<h1>'+title+'</h1><div class="card">'+intro+'</div>'+(list.some(function(g){return g.locked})?'<a class="shr" style="margin:0 0 12px" href="#/premium"><span class="ico">'+ic("lock")+'</span><span class="grow">Débloque tous les groupes avec le premium</span>'+ic("chev",20)+'</a>':'')+list.map(function(g,i){
    if(g.locked)return '<a class="les" href="#/premium"><span class="num">'+ic("lock")+'</span><span class="grow"><b>'+esc(g.t)+'</b><div class="mut">Premium</div></span>'+ic("chev",18)+'</a>';
    return '<details'+(i===0?' open':'')+'><summary>'+esc(g.t)+' <span class="mut">('+g.l.length+')</span></summary><p class="mut">'+esc(g.r)+'</p>'+rows(g.l)+(g.ex?'<p class="row" style="margin-top:12px"><span class="grow"><i>'+esc(g.ex)+'</i></span>'+sb(g.ex)+'</p>':'')+'</details>'}).join("")
}
P.resetDict=function(){DICT=null};
var oldTool=R.tool;
R.tool=function(k){
  if(k==="pron")return ref(D.pron,"Pronoms","Un pronom remplace un nom pour éviter les répétitions. L’anglais en compte <b>"+D.pron.length+" types</b> : personnels, possessifs, réfléchis, démonstratifs, interrogatifs, relatifs, indéfinis et d’autres.");
  if(k==="prep")return ref(D.prep,"Prépositions","Une préposition relie un mot à un autre et précise le lieu, le temps, le mouvement ou la cause. Elles sont regroupées en <b>"+D.prep.length+" catégories</b>, avec les prépositions fixes après verbes et adjectifs.");
  if(k==="themes"){var th=D.themes.map(function(t,i){return {t:t[0],r:"Vocabulaire du thème « "+t[0].toLowerCase()+" ».",l:t[1],locked:!t[1].length}});return ref(th,"Vocabulaire par thème","<b>"+th.length+" thèmes</b> pour enrichir ton vocabulaire au-delà des leçons.")}
  if(k==="dict")return dict();
  var o=oldTool(k);
  if(k==="irr"&&!P.isPrem())o+='<a class="shr" href="#/premium"><span class="ico">'+ic("lock")+'</span><span class="grow">Accès premium : leçons, examens, dictionnaire complet<br><span class="mut">Verbes irréguliers : '+X.irr.length+' déjà disponibles</span></span>'+ic("chev",20)+'</a>';
  return o
};
/* ---------- dictionnaire ---------- */
var DICT=null;
function build(){
  if(DICT)return DICT;var seen={},out=[];
  function add(en,fr,src,c){var k=(en+"|"+fr).toLowerCase();if(seen[k])return;seen[k]=1;out.push({en:en,fr:fr,src:src,c:c})}
  D.lessons.forEach(function(l){l.vocab.forEach(function(v){add(v[0],v[1],"Leçon "+l.id,"lec")})});
  X.irr.forEach(function(v){add(v.b+" / "+v.p+" / "+v.pp,v.fr,"Verbe irrégulier","verb")});
  X.reg.forEach(function(v){add(v.b+" / "+v.p,v.fr,"Verbe régulier","verb")});
  Object.keys(X.adv).forEach(function(c){X.adv[c].forEach(function(v){add(v[0],v[1],"Adverbe · "+c,"adv")})});
  Object.keys(X.adj).forEach(function(c){X.adj[c].list.forEach(function(v){add(v[0],v[1],"Adjectif · "+c,"adj")})});
  Object.keys(X.tools).forEach(function(c){X.tools[c].forEach(function(v){if(v.length>1)add(v[0],v[1],c,"misc")})});
  D.themes.forEach(function(t){t[1].forEach(function(v){add(v[0],v[1],t[0],"theme")})});
  D.pron.forEach(function(g){g.l.forEach(function(v){add(v[0],v[1],"Pronom · "+g.t,"pron")})});
  D.prep.forEach(function(g,gi){if(gi===4)return;g.l.forEach(function(v){add(v[0],v[1],"Préposition · "+g.t,"prep")})});
  out.sort(function(a,b){return norm(a.en).localeCompare(norm(b.en))});
  return (DICT=out)
}
function dict(){
  var E=build(),st={q:"",c:"all",a:"",n:60},cats=[["all","Tout"],["lec","Leçons"],["verb","Verbes"],["adj","Adjectifs"],["adv","Adverbes"],["pron","Pronoms"],["prep","Prépositions"],["theme","Thèmes"],["misc","Outils"],["fav","Favoris"]],az="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  setTimeout(function(){
    var q=document.getElementById("q");q.oninput=function(){st.q=norm(q.value.trim());st.n=60;draw()};
    function chips(){document.getElementById("cs").innerHTML=cats.map(function(c){return '<button class="'+(st.c===c[0]?"on":"")+'" data-c="'+c[0]+'">'+c[1]+'</button>'}).join("");
      document.getElementById("az").innerHTML='<button class="'+(st.a===""?"on":"")+'" data-a="">A–Z</button>'+az.map(function(a){return '<button class="'+(st.a===a?"on":"")+'" data-a="'+a+'">'+a+'</button>'}).join("");
      document.querySelectorAll("[data-c]").forEach(function(b){b.onclick=function(){st.c=b.dataset.c;st.n=60;chips();draw()}});
      document.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){st.a=b.dataset.a;st.n=60;chips();draw()}})}
    function draw(){
      var m=E.filter(function(e){if(st.c==="fav"&&!S.fav[e.en])return false;if(st.c!=="all"&&st.c!=="fav"&&e.c!==st.c)return false;if(st.a&&norm(e.en).charAt(0)!==st.a.toLowerCase())return false;
        return !st.q||norm(e.en).indexOf(st.q)>=0||norm(e.fr).indexOf(st.q)>=0});
      document.getElementById("cnt").textContent=m.length+" entrée"+(m.length>1?"s":"")+" sur "+E.length+(P.isPrem()?"":" (version gratuite, "+D.meta.dictTotal+" avec le premium)");
      var sh=m.slice(0,st.n);
      document.getElementById("rs").innerHTML=sh.length?'<div class="card" style="padding:4px 14px">'+sh.map(function(e,i){return '<div class="vr"><span class="grow"><b>'+esc(e.en)+'</b><span>'+esc(e.fr)+'</span><small class="src">'+esc(e.src)+'</small></span><button class="fav'+(S.fav[e.en]?" on":"")+'" data-f="'+esc(e.en)+'" aria-label="Favori">'+ic("star")+'</button>'+sb(say(e.en))+'</div>'}).join("")+'</div>'+(m.length>st.n?'<button class="btn full" id="more">Afficher plus ('+(m.length-st.n)+')</button>':""):'<div class="card center mut">Aucun résultat. Essaie un autre mot, en anglais ou en français.</div>';
      var mo=document.getElementById("more");if(mo)mo.onclick=function(){st.n+=80;draw()};
      document.querySelectorAll("[data-f]").forEach(function(b){b.onclick=function(){var k=b.dataset.f;if(S.fav[k])delete S.fav[k];else S.fav[k]=1;save();b.classList.toggle("on");if(st.c==="fav")draw()}})}
    chips();draw()});
  return back("#/tools","Outils")+'<h1>Dictionnaire</h1><p class="mut" id="cnt"></p><input type="search" id="q" placeholder="Chercher un mot en anglais ou en français…" autocomplete="off"><div class="chips" id="cs"></div><div class="chips" id="az"></div><div id="rs"></div>'
}
/* ---------- bilan des 6 mois et certificat ---------- */
var CAN=["Me présenter, présenter quelqu’un et parler de ma famille et de mon quotidien","Décrire ma maison et mon quartier, demander et donner un itinéraire","Parler de mes goûts, faire des achats et commander au restaurant","Raconter des événements passés et mes expériences (prétérit, past continuous, present perfect)","Parler de mes projets et faire des hypothèses (going to, will, conditionnels)","Donner des conseils, exprimer l’obligation et poser des questions polies","Téléphoner, écrire un message formel et comprendre un texte simple","Voyager : aéroport, hôtel, imprévus, démarches à l’étranger","Donner mon opinion, argumenter et débattre poliment","Utiliser plus de 900 mots, les verbes irréguliers, les pronoms et les prépositions"];
var STEPS=[["Consolider","Refais les trois niveaux de chaque compétence jusqu’à 85 % ou plus."],["Écouter chaque jour","20 minutes par jour : BBC Learning English, VOA Learning English, podcasts lents."],["Lire chaque semaine","Un texte court ou un livre simplifié (graded reader) par semaine."],["Parler à voix haute","5 minutes par jour : répète des phrases, enregistre-toi, décris ta journée."],["Enrichir le vocabulaire","10 mots nouveaux par jour avec une phrase d’exemple : plus de 3 000 mots en un an."],["Viser un diplôme","TOEIC, IELTS, Cambridge B1 Preliminary ou Linguaskill selon ton projet."]];
var PROJ=[["Ma présentation orale (2 minutes)","Parle sans lire, puis enregistre-toi.","Hello, my name is ... I am ... years old. I am from ... and I study ... In my free time, I like ... In the future, I would like to ..."],["Mon message formel","Écris un courriel de 6 à 8 lignes.","Dear Sir or Madam, I am writing to ask about ... I have studied English for six months. Could you send me more information? Thank you for your help. Kind regards, ..."],["Mon CV en anglais","Écris 5 lignes : profil, études, compétences, langues, loisirs.","Profile: motivated student in surveying. Education: first-year technician course. Skills: measuring, maps, teamwork. Languages: French (native), English (A2). Interests: football, reading."],["Un jeu de rôle de voyage","Joue avec un ami : arrivée à l’hôtel et imprévu.","Good evening, I have a reservation under the name ... Could I have a room with a view? Unfortunately, my flight was delayed. Is breakfast included?"],["Mon plan pour les 6 mois suivants","Écris trois objectifs précis avec une date.","My goal is to pass the TOEIC by June. I will study every day for thirty minutes. I am going to read one book each month."]];
function cert(name,pct){
  var c=document.createElement("canvas");c.width=1600;c.height=1130;var g=c.getContext("2d");
  g.fillStyle="#fff";g.fillRect(0,0,1600,1130);g.fillStyle="#0e1b3d";g.fillRect(0,0,1600,24);g.fillRect(0,1106,1600,24);g.fillStyle="#f25c00";g.fillRect(0,24,1600,10);g.fillRect(0,1096,1600,10);
  g.strokeStyle="#0e1b3d";g.lineWidth=4;g.strokeRect(60,70,1480,990);g.strokeStyle="#f25c00";g.lineWidth=2;g.strokeRect(78,88,1444,954);
  g.textAlign="center";g.fillStyle="#f25c00";g.font="bold 34px Arial,sans-serif";g.fillText("PK  ENGLISH",800,170);
  g.fillStyle="#0e1b3d";g.font="bold 78px Georgia,serif";g.fillText("CERTIFICAT DE RÉUSSITE",800,290);
  g.font="30px Arial,sans-serif";g.fillStyle="#5d6985";g.fillText("Formation « Anglais en 6 mois » · 24 semaines · 144 leçons",800,350);
  g.font="32px Arial,sans-serif";g.fillStyle="#0e1b3d";g.fillText("décerné à",800,470);
  var fs=96;g.font="bold "+fs+"px Georgia,serif";while(g.measureText(name).width>1200&&fs>40){fs-=4;g.font="bold "+fs+"px Georgia,serif"}
  g.fillText(name,800,590);g.strokeStyle="#f25c00";g.lineWidth=3;g.beginPath();g.moveTo(400,625);g.lineTo(1200,625);g.stroke();
  g.font="32px Arial,sans-serif";g.fillText("pour avoir suivi le programme et réussi l’examen final avec "+pct+" %",800,710);
  g.fillStyle="#5d6985";g.font="26px Arial,sans-serif";g.fillText("Niveau visé : A2 du CECRL · évaluation interne PK Numérique, non officielle",800,770);
  var d=new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
  g.fillStyle="#0e1b3d";g.font="30px Arial,sans-serif";g.fillText("Abidjan, le "+d,800,900);
  g.font="bold 28px Georgia,serif";g.fillText("PK Numérique",800,960);g.fillStyle="#5d6985";g.font="22px Arial,sans-serif";g.fillText("Formation et services numériques · Abidjan, Côte d’Ivoire",800,995);
  return c.toDataURL("image/png")
}
R.final=function(){
  var n=Object.keys(S.done).length,fp=S.lv.final,ok=fp!=null&&fp>=65;
  setTimeout(function(){
    document.querySelectorAll("[data-pj]").forEach(function(b){b.checked=!!S.proj[b.dataset.pj];b.onchange=function(){S.proj[b.dataset.pj]=b.checked;save();gain(b.checked?10:0)}});
    var nm=document.getElementById("nm"),im=document.getElementById("cimg"),dl=document.getElementById("cdl"),sh=document.getElementById("csh");
    if(nm){nm.value=S.name||"";var upd=function(){S.name=nm.value.trim();save();if(S.name.length<2){im.style.display="none";dl.style.display=sh.style.display="none";return}
      var u=cert(S.name,fp);im.src=u;im.style.display="block";dl.href=u;dl.download="certificat-pk-english.png";dl.style.display=sh.style.display="flex";
      sh.onclick=function(){fetch(u).then(function(r){return r.blob()}).then(function(b){var f=new File([b],"certificat-pk-english.png",{type:"image/png"});
        if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:"Mon certificat PK English"}).catch(function(){});else window.open(u)})}};
      nm.oninput=upd;if(S.name.length>1)upd()}
  });
  return back("#/","Accueil")+'<h1>Bilan des 6 mois</h1><div class="card"><div class="row"><span class="grow"><b>'+n+' / 144 leçons terminées</b><div class="bar"><i style="width:'+Math.round(n/1.44)+'%"></i></div></span></div></div>'+
  '<h2>Ce que tu sais faire</h2><div class="card">'+CAN.map(function(t){return '<div class="vr"><span class="ico" style="width:28px;height:28px;font-size:16px;--c:#16794c">'+ic("check")+'</span><span class="grow" style="font-size:15px">'+esc(t)+'</span></div>'}).join("")+'</div>'+
  '<h2>Projet de fin de parcours</h2><p class="mut">Cinq réalisations concrètes. Coche chacune quand elle est terminée.</p>'+PROJ.map(function(p,i){return '<details><summary>'+esc(p[0])+'</summary><p>'+esc(p[1])+'</p><p class="row"><span class="grow"><i>'+esc(p[2])+'</i></span>'+sb(p[2])+'</p><label class="row" style="margin-top:8px"><input type="checkbox" data-pj="p'+i+'" style="width:22px;height:22px"> <span>Terminé</span></label></details>'}).join("")+
  '<h2>Certificat</h2>'+(ok?'<div class="card"><b>Félicitations ! Examen final réussi : '+fp+' %.</b><p class="mut">Écris ton nom tel qu’il doit apparaître.</p><input type="text" id="nm" placeholder="Prénom et nom" autocomplete="name"></div><img id="cimg" alt="Certificat" style="display:none;width:100%;border-radius:12px;border:1px solid var(--line);margin-top:12px"><a class="btn p full" id="cdl" style="display:none;margin-top:12px">Télécharger le certificat</a><button class="btn full" id="csh" style="display:none;margin-top:10px">Partager</button>':
   '<div class="card"><b>Certificat verrouillé</b><p class="mut">Réussis l’examen final (65 % ou plus) pour le débloquer.'+(fp!=null?' Ton meilleur score : '+fp+' %.':'')+'</p><a class="btn p full" href="#/exam">Passer l’examen final</a></div>')+
  '<h2>Et après ?</h2>'+STEPS.map(function(s,i){return '<div class="card row"><span class="num">'+(i+1)+'</span><span class="grow"><b>'+s[0]+'</b><div class="mut">'+esc(s[1])+'</div></span></div>'}).join("")
};
})();
