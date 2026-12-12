
(function(){
"use strict";
var P=window.PK,R=P.R,esc=P.esc,norm=P.norm,speak=P.speak,sb=P.sb;
var INDEX="https://cdn.jsdelivr.net/gh/MethodoxTech/Multilingualism@main/data/index.json";
var FR="https://cdn.jsdelivr.net/gh/MethodoxTech/Multilingualism@main/data/langs/fr.json";
var DB="pkenglish-dictionary-v1",STORE="cache",CACHE_KEY="en-fr";
var memory=null;
function dbOpen(){return new Promise(function(resolve,reject){if(!window.indexedDB){reject(new Error("IndexedDB indisponible"));return}
 var req=indexedDB.open(DB,1);req.onupgradeneeded=function(){req.result.createObjectStore(STORE)};req.onsuccess=function(){resolve(req.result)};req.onerror=function(){reject(req.error)};});}
function dbGet(){return dbOpen().then(function(db){return new Promise(function(resolve,reject){var r=db.transaction(STORE,"readonly").objectStore(STORE).get(CACHE_KEY);r.onsuccess=function(){resolve(r.result||null)};r.onerror=function(){reject(r.error)};})})}
function dbSet(data){return dbOpen().then(function(db){return new Promise(function(resolve,reject){var tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).put(data,CACHE_KEY);tx.oncomplete=function(){resolve(data)};tx.onerror=function(){reject(tx.error)};})})}
function localEntries(){
 var out=[],seen={};function add(en,fr,pos){var k=norm(en);if(!k||seen[k])return;seen[k]=1;out.push({en:en,fr:fr,pos:pos||"Autre",machine:false})}
 P.D.lessons.forEach(function(l){(l.vocab||[]).forEach(function(v){add(v[0],v[1],"Vocabulaire")})});
 P.X.irr.forEach(function(v){add(v.b,v.fr,"Verbe")});P.X.reg.forEach(function(v){add(v.b,v.fr,"Verbe")});
 Object.keys(P.X.adj).forEach(function(k){P.X.adj[k].list.forEach(function(v){add(v[0],v[1],"Adjectif")})});
 Object.keys(P.X.adv).forEach(function(k){P.X.adv[k].forEach(function(v){add(v[0],v[1],"Adverbe")})});
 (window.PK_DICT_EXTRA||[]).forEach(function(v){add(v[0],v[1],v[2])});
 return out;
}
function load(){if(memory)return Promise.resolve(memory);return dbGet().then(function(cached){if(cached&&cached.length>3000){memory=cached;return cached}
 return Promise.all([fetch(INDEX).then(function(r){if(!r.ok)throw Error("index");return r.json()}),fetch(FR).then(function(r){if(!r.ok)throw Error("fr");return r.json()})]).then(function(res){
  var idx=res[0],fr=res[1],map=Object.create(null),out=[],seen=Object.create(null);
  fr.forEach(function(x){if(x&&x[0]&&x[1])map[x[0]]=x});
  idx.forEach(function(x){if(!x||!x[0]||!x[1]||seen[x[0]])return;var t=map[x[0]];if(!t||!t[1])return;seen[x[0]]=1;out.push({en:x[1],fr:t[1],pos:(x[2]||"").toLowerCase(),category:x[3]||"",machine:!!t[3]})});
  if(out.length<3000)throw Error("couverture insuffisante");
  memory=out;return dbSet(out).catch(function(){return out});
 }).catch(function(){if(cached&&cached.length){memory=cached;return cached}throw Error("Le dictionnaire étendu nécessite une première connexion Internet.")});
 });}
function dictPage(){
 var h=P.back("#/tools","Outils")+'<h1>Dictionnaire anglais–français</h1><p class="mut">Recherche par mot anglais ou français, avec catégorie grammaticale et écoute de la prononciation.</p><div class="card"><input id="dictsearch" type="search" placeholder="Rechercher un mot…" autocomplete="off"><div class="chips" id="dictcats"></div><div class="mut" id="dictstatus">Chargement du dictionnaire étendu…</div></div><div id="dictresults"></div><p class="mut">Données linguistiques : Multilingualism, à partir de Wiktionary. Licence CC BY-SA 4.0. Certaines traductions sont signalées comme automatiques.</p>';
 setTimeout(function(){
  var q=document.getElementById("dictsearch"),cats=document.getElementById("dictcats"),status=document.getElementById("dictstatus"),results=document.getElementById("dictresults"),all=localEntries(),remote=[],cat="Tout",ready=false;
  var categoryList=["Tout","Favoris","Nom","Verbe","Adjectif","Adverbe","Expression"];
  function category(e){var p=(e.pos||"").toLowerCase();if(/noun/.test(p))return"Nom";if(/verb/.test(p))return"Verbe";if(/adjective/.test(p))return"Adjectif";if(/adverb/.test(p))return"Adverbe";if(/phrase|idiom|interjection/.test(p))return"Expression";return"Autre"}
  function drawCats(){cats.innerHTML=categoryList.map(function(c){return '<button class="'+(cat===c?'on':'')+'" data-cat="'+c+'">'+c+'</button>'}).join("");cats.querySelectorAll("button").forEach(function(b){b.onclick=function(){cat=b.dataset.cat;drawCats();draw()}})}
  function draw(){var term=norm(q.value.trim());if(!term&&cat!=="Favoris"){results.innerHTML='<div class="card mut">Saisis un mot pour lancer la recherche, ou choisis Favoris pour revoir tes mots enregistrés.</div>';return}
   if(term.length===1){results.innerHTML='<div class="card mut">Saisis au moins deux caractères.</div>';return}
   var merged=remote.length?remote:all;
   var hits=merged.filter(function(e){var favorite=!!(P.S.fav&&P.S.fav[e.en]);return (cat==="Tout"||(cat==="Favoris"?favorite:category(e)===cat))&& (norm(e.en).indexOf(term)>=0||norm(e.fr).indexOf(term)>=0)}).slice(0,60);
   results.innerHTML=hits.length?'<div class="card">'+hits.map(function(e){return '<div class="vr"><span class="grow"><b>'+esc(e.en)+'</b><span>'+esc(e.fr)+'</span><small class="src">'+esc(e.pos||"Vocabulaire")+(e.machine?' · traduction automatique':'')+'</small></span>'+sb(e.en)+'<button class="fav '+(P.S.fav&&P.S.fav[e.en]?'on':'')+'" data-dict-fav="'+esc(e.en)+'" aria-label="Ajouter aux favoris">'+(P.S.fav&&P.S.fav[e.en]?'★':'☆')+'</button></div>'}).join("")+'</div>':'<div class="card mut">'+(cat==='Favoris'?'Aucun mot favori pour le moment.':'Aucun résultat trouvé. Essaie un autre mot ou vérifie l’orthographe.')+'</div>';
   results.querySelectorAll('[data-dict-fav]').forEach(function(b){b.onclick=function(){P.S.fav=P.S.fav||{};var k=b.dataset.dictFav;P.S.fav[k]=!P.S.fav[k];P.save();draw()}});
  }
  q.oninput=draw;drawCats();draw();
  load().then(function(data){remote=data;ready=true;status.textContent=data.length.toLocaleString("fr-FR")+" entrées disponibles · enregistrées pour les prochaines utilisations hors connexion.";draw()}).catch(function(e){status.textContent=e.message+" Le dictionnaire de base reste disponible.";remote=all;draw()});
 });
 return h;
}
var old=R.tool;R.tool=function(k){if(k==="dict")return dictPage();return old(k)};
})();
