(function(){
"use strict";
var P=window.PK,S=P.S,D=P.D,X=P.X,R=P.R,app=P.app,esc=P.esc,norm=P.norm,shuffle=P.shuffle,ic=P.ic,ring=P.ring,speak=P.speak,sb=P.sb,back=P.back,L=P.L,gain=P.gain,save=P.save;
var PASS=.65,SKILLS=[["vocab","Vocabulaire","book","Mots et traductions"],["gram","Grammaire","file","Phrases à compléter"],["verbs","Verbes","repeat","Formes et temps"],["prep","Prépositions","layers","in, on, at, to…"],["pron","Pronoms","user","I, me, mine, myself…"],["listen","Compréhension orale","vol","Écoute et choisis"],["write","Dictée","list","Écoute et écris"],["read","Lecture","book","Textes et questions"],["order","Ordre des mots","grid","Construis la phrase"],["match","Association","check","Relie les paires"]];
var LV=["Débutant","Intermédiaire","Avancé"],CEFR=["A1","A2","B1"];
var KIND={exam:"Examens",vocab:"Vocabulaire",grammar:"Grammaire",listen:"Écoute",write:"Écriture",order:"Ordre des mots",match:"Association",read:"Lecture",verbs:"Verbes",prep:"Prépositions",pron:"Pronoms"};
/* ---------- utilitaires ---------- */
function clean(w){return String(w).replace(/\s*\(.*?\)/g,"").trim()}
function cmp(s){return norm(s).replace(/[.,!?;:"“”¿]/g,"").replace(/\s+/g," ").trim()}
function rng(l){return l?[(l-1)*48,l*48]:[0,144]}
function pool(l){var r=rng(l),o=[],s={};D.lessons.slice(r[0],r[1]).forEach(function(x){x.vocab.forEach(function(v){var k=v[0].toLowerCase();if(!s[k]){s[k]=1;o.push(v)}})});return o}
function sents(l){var r=rng(l),o=[];D.lessons.slice(r[0],r[1]).forEach(function(x){x.ex.forEach(function(e){o.push(e)})});return o}
function pick(a,n){return shuffle(a).slice(0,n)}
/* ---------- fabrique de questions ---------- */
function qMcq(Pl,n,t){return pick(Pl,n).map(function(v){var toFr=Math.random()<.5,ai=toFr?1:0,ans=clean(v[ai]);
  var wr=pick(Pl.filter(function(p){return clean(p[ai])!==ans}),3).map(function(p){return clean(p[ai])});
  return {k:"mcq",t:t||"vocab",q:toFr?"Que signifie « "+clean(v[0])+" » ?":"Comment dit-on « "+clean(v[1])+" » en anglais ?",a:ans,o:shuffle(wr.concat([ans])),say:v[0]}})}
function qListen(Pl,n){return pick(Pl,n).map(function(v){var ans=clean(v[1]),wr=pick(Pl.filter(function(p){return clean(p[1])!==ans}),3).map(function(p){return clean(p[1])});
  return {k:"mcq",t:"listen",q:"Écoute, puis choisis le sens.",listen:1,say:v[0],a:ans,o:shuffle(wr.concat([ans]))}})}
function qType(Pl,n){return pick(Pl,n).map(function(v){return {k:"type",t:"vocab",q:"Écris en anglais : « "+clean(v[1])+" »",a:[v[0]],say:v[0]}})}
function qDict(Pl,n){return pick(Pl,n).map(function(v){return {k:"dict",t:"write",q:"Écoute et écris le mot.",say:v[0],a:[v[0]]}})}
function qSL(l,n){var S2=sents(l);return pick(S2,n).map(function(e){var wr=pick(S2.filter(function(x){return x[0]!==e[0]}),3).map(function(x){return x[0]});
  return {k:"mcq",t:"listen",q:"Écoute et choisis la phrase entendue.",listen:1,say:e[0],a:e[0],o:shuffle(wr.concat([e[0]]))}})}
function qSD(l,n){return pick(sents(l),n).map(function(e){return {k:"dict",t:"write",q:"Écoute et écris la phrase.",say:e[0],a:[e[0]]}})}
function qOrder(l,n){return pick(sents(l).filter(function(e){var w=e[0].split(" ").length;return w>=3&&w<=9}),n).map(function(e){return {k:"order",t:"order",q:"Remets dans l’ordre : « "+e[2]+" »",words:e[0].split(" "),a:e[0],say:e[0]}})}
function qGap(l,cat,n,kind){var b=D.bank.filter(function(x){return x[0]===l&&x[1]===cat});return pick(b,n).map(function(x){var full=x[2].replace(/___/,x[3]).replace(/\s\(.*\)$/,"");
  return {k:"mcq",t:kind||"grammar",q:"Complète : "+x[2],a:x[3],o:shuffle([x[3]].concat(x[4])),say:full}})}
function qPrepAuto(l,n){var g=D.prep[l===3?6:5],pp=["to","at","for","on","in","of","about","with","from"];
  return pick(g.l.filter(function(p){return !/arrive/.test(p[0])}),n).map(function(p){var w=p[0].split(" "),a=w.pop();return {k:"mcq",t:"prep",q:"Quelle préposition complète : « "+w.join(" ")+" … » ("+p[1]+") ?",a:a,o:shuffle([a].concat(pick(pp.filter(function(x){return x!==a}),3))),say:p[0]}})}
function qPronAuto(l,n){var gs=l===1?[0,1,2,3]:l===2?[4,6,7,5]:[8,9,10,11],it=[];gs.forEach(function(g){D.pron[g].l.forEach(function(p){it.push([p,g])})});
  return pick(it,n).map(function(x){var p=x[0],g=x[1],ans=clean(p[1]),wr=pick(it.filter(function(y){return clean(y[0][1])!==ans}),3).map(function(y){return clean(y[0][1])});
  return {k:"mcq",t:"pron",q:"Que signifie « "+p[0]+" » ?",a:ans,o:shuffle(wr.concat([ans])),say:p[0]}})}
function qVerbs(l,n){var irr=X.irr,list=l===1?irr.slice(0,22):irr,out=[];
  if(l===1){X.reg.slice(0,30).forEach(function(v){out.push({k:"mcq",t:"verbs",q:"Quel est le prétérit de « "+v.b+" » ("+v.fr+") ?",a:v.p,o:null,v:v})});
    list.forEach(function(v){out.push({k:"mcq",t:"verbs",q:"Quel est le prétérit de « "+v.b+" » ("+v.fr+") ?",a:v.p.split("-")[0],o:null,v:v,irr:1})});
    out=pick(out,n);var allp=X.reg.map(function(v){return v.p}).concat(list.map(function(v){return v.p.split("-")[0]}));
    return out.map(function(q){q.o=shuffle([q.a].concat(pick(allp.filter(function(x){return x!==q.a}),3)));q.say=q.v.b+", "+q.a;return q})}
  var f=l===2?"p":"pp";
  return pick(list,n).map(function(v){var ans=v[f].split("-")[0];
    if(l===3&&Math.random()<.5)return {k:"type",t:"verbs",q:"Écris le "+(f==="pp"?"participe passé":"prétérit")+" de « "+v.b+" » ("+v.fr+")",a:v[f].split("-"),say:v.b+", "+v.p.split("-")[0]+", "+v.pp};
    var wr=pick(list.filter(function(x){return x[f]!==v[f]}),3).map(function(x){return x[f].split("-")[0]});
    return {k:"mcq",t:"verbs",q:"Quel est le "+(f==="pp"?"participe passé":"prétérit")+" de « "+v.b+" » ("+v.fr+") ?",a:ans,o:shuffle(wr.concat([ans])),say:v.b+", "+v.p.split("-")[0]+", "+v.pp}})}
function qMatch(Pl,n){var o=[];for(var i=0;i<n;i++){var s=pick(Pl,5);o.push({k:"match",t:"match",q:"Associe chaque mot à sa traduction.",pairs:s.map(function(v){return [clean(v[0]),clean(v[1])]})})}return o}
function qRead(l,n){var T=D.texts.filter(function(t){return t.lvl===l}),o=[];T.forEach(function(t){t.qs.slice(0,n||9).forEach(function(q){o.push({k:"mcq",t:"read",ctx:t.text,ctxTitle:t.title,q:q.q,a:q.a,o:shuffle([q.a].concat(q.o))})})});return o}
var SK={
 vocab:function(l){var p=pool(l);return l===1?[].concat(qMcq(p,6),qListen(p,2),qType(p,2)):l===2?[].concat(qMcq(p,5),qListen(p,2),qType(p,3)):[].concat(qMcq(p,4),qType(p,4),qDict(p,2))},
 gram:function(l){return qGap(l,"Grammaire",10)},
 verbs:function(l){return qVerbs(l,10)},
 prep:function(l){var g=qGap(l,"Prépositions",8,"prep");return g.concat(qPrepAuto(l===1?2:l,10-g.length))},
 pron:function(l){var g=qGap(l,"Pronoms",6,"pron");return g.concat(qPronAuto(l,10-g.length))},
 listen:function(l){return [].concat(qSL(l,5),qListen(pool(l),5))},
 write:function(l){return l===1?qDict(pool(1),8):[].concat(qDict(pool(l),4),qSD(l,4))},
 read:function(l){return qRead(l)},
 order:function(l){return qOrder(l,8)},
 match:function(l){return qMatch(pool(l),3)}
};
/* ---------- moteur de questions ---------- */
function run(cfg){
  var qs=cfg.qs,i=0,score=0,miss=[],kinds={};
  function head(){return back(cfg.back,"Quitter")+'<div class="row"><span class="mut grow">'+cfg.title+' · '+(i+1)+' / '+qs.length+'</span></div><div class="bar" style="margin-bottom:16px"><i style="width:'+Math.round(i/qs.length*100)+'%"></i></div>'}
  function fb(ok,ans,say){var el=document.getElementById("fb");el.className="fb "+(ok?"ok":"ko");el.innerHTML=(ok?"<b>"+ic("check")+" Bravo !</b>":"<b>Réponse attendue :</b> "+esc(ans))+'<button class="btn p full" id="nx" style="margin-top:10px">'+(i<qs.length-1?"Continuer":"Voir le résultat")+'</button>';
    var ex=qs[i].e;if(ex)document.getElementById("fb").insertAdjacentHTML("afterbegin",'<div style="font-weight:500;margin-bottom:6px">'+esc(ex)+'</div>');document.getElementById("nx").onclick=function(){i++;next()};document.getElementById("nx").focus();if(say)speak(say)}
  function mark(q,ok,ans,part){var k=q.t;kinds[k]=kinds[k]||[0,0];kinds[k][1]++;var pts=part!=null?part:(ok?1:0);kinds[k][0]+=pts;score+=pts;if(pts<1)miss.push([q.q,ans])}
  function next(){
    if(i>=qs.length)return done();var q=qs[i];
    var ctx=q.ctx?'<div class="card"><b>'+esc(q.ctxTitle)+'</b><p style="margin:6px 0 0">'+esc(q.ctx)+'</p></div>':"";
    var listen=q.listen?'<button class="btn full" id="pl" style="margin-bottom:12px">'+ic("vol")+' Écouter</button>':"";
    if(q.k==="mcq"){
      app.innerHTML=head()+ctx+listen+'<h2 style="margin-top:0">'+esc(q.q)+'</h2>'+q.o.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+esc(o)+'</button>'}).join("")+'<div id="fb"></div>';
      var lock=0;app.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){if(lock)return;lock=1;var ok=q.o[b.dataset.k]===q.a;b.classList.add(ok?"ok":"ko");
        if(!ok)app.querySelectorAll(".opt").forEach(function(x){if(q.o[x.dataset.k]===q.a)x.classList.add("ok")});mark(q,ok,q.a);fb(ok,q.a,q.say)}});
    }else if(q.k==="type"||q.k==="dict"){
      app.innerHTML=head()+(q.k==="dict"?'<button class="btn full" id="pl" style="margin-bottom:12px">'+ic("vol")+' Écouter</button>':"")+'<h2 style="margin-top:0">'+esc(q.q)+'</h2><input type="text" id="ans" placeholder="Ta réponse" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn p full" id="ck" style="margin-top:12px">Vérifier</button><div id="fb"></div>';
      var inp=document.getElementById("ans"),sent=0;function chk(){if(sent||!inp.value.trim())return;sent=1;inp.disabled=true;document.getElementById("ck").style.display="none";
        var ok=q.a.some(function(a){return cmp(a)===cmp(inp.value)});mark(q,ok,q.a[0]);fb(ok,q.a[0],q.say)}
      document.getElementById("ck").onclick=chk;inp.onkeydown=function(e){if(e.key==="Enter")chk()};if(q.k==="type")inp.focus();
    }else if(q.k==="order"){
      var pool2=shuffle(q.words.map(function(w,k){return {w:w,k:k}})),ans=[];
      (function draw(done){app.innerHTML=head()+'<h2 style="margin-top:0">'+esc(q.q)+'</h2><div class="slot" id="slot">'+(ans.length?ans.map(function(c,j){return '<button class="chp" data-j="'+j+'">'+esc(c.w)+'</button>'}).join(""):'<span class="mut">Touche les mots dans l’ordre</span>')+'</div><div class="bank">'+pool2.map(function(c,j){return '<button class="chp" data-p="'+j+'">'+esc(c.w)+'</button>'}).join("")+'</div><button class="btn p full" id="ck" style="margin-top:14px">Vérifier</button><div id="fb"></div>';
        app.querySelectorAll("[data-p]").forEach(function(b){b.onclick=function(){ans.push(pool2.splice(+b.dataset.p,1)[0]);draw()}});
        app.querySelectorAll("[data-j]").forEach(function(b){b.onclick=function(){pool2.push(ans.splice(+b.dataset.j,1)[0]);draw()}});
        document.getElementById("ck").onclick=function(){if(pool2.length)return;var ok=cmp(ans.map(function(c){return c.w}).join(" "))===cmp(q.a);this.style.display="none";mark(q,ok,q.a);fb(ok,q.a,q.say)}})();
    }else if(q.k==="match"){
      var L1=shuffle(q.pairs.map(function(p,k){return {t:p[0],k:k}})),R1=shuffle(q.pairs.map(function(p,k){return {t:p[1],k:k}})),selL=null,selR=null,err=0,left=q.pairs.length,okk={};
      app.innerHTML=head()+'<h2 style="margin-top:0">'+esc(q.q)+'</h2><div class="mt"><div>'+L1.map(function(c){return '<button class="opt" data-l="'+c.k+'">'+esc(c.t)+'</button>'}).join("")+'</div><div>'+R1.map(function(c){return '<button class="opt" data-r="'+c.k+'">'+esc(c.t)+'</button>'}).join("")+'</div></div><div id="fb"></div>';
      function tryM(){if(selL==null||selR==null)return;var a=app.querySelector('[data-l="'+selL+'"]'),b=app.querySelector('[data-r="'+selR+'"]');
        if(selL===selR){a.classList.add("ok");b.classList.add("ok");a.disabled=b.disabled=true;left--;if(!left){var part=Math.max(0,1-err/q.pairs.length);mark(q,part>=.8,q.pairs.map(function(p){return p.join(" = ")}).join(" ; "),part);fb(part>=.8,q.pairs.map(function(p){return p.join(" = ")}).join(" ; "))}}
        else{err++;a.classList.add("ko");b.classList.add("ko");setTimeout(function(){a.classList.remove("ko");b.classList.remove("ko")},500)}
        a.classList.remove("sel");b.classList.remove("sel");selL=selR=null}
      app.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){app.querySelectorAll("[data-l]").forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");selL=+b.dataset.l;speak(q.pairs[selL][0]);tryM()}});
      app.querySelectorAll("[data-r]").forEach(function(b){b.onclick=function(){app.querySelectorAll("[data-r]").forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");selR=+b.dataset.r;tryM()}});
    }
    var pl=document.getElementById("pl");if(pl){pl.onclick=function(){speak(q.say)};setTimeout(function(){speak(q.say)},250)}
  }
  function done(){
    var pct=Math.round(score/qs.length*100),pass=pct>=PASS*100,msg=pct>=90?"Excellent, tu maîtrises ce niveau.":pass?"Bon travail, objectif atteint.":"Continue : relis la leçon liée puis recommence.";
    gain(Math.round(score*3));
    var kh=Object.keys(kinds).map(function(k){var v=kinds[k],p=Math.round(v[0]/v[1]*100);return '<div class="kr"><span class="grow">'+(KIND[k]||k)+'</span><span class="mut">'+Math.round(v[0]*10)/10+' / '+v[1]+'</span><div class="bar" style="width:70px;margin:0 0 0 10px"><i style="width:'+p+'%"></i></div></div>'}).join("");
    app.innerHTML='<div class="score"><div class="ring">'+ring(pct)+'<b>'+pct+'%</b></div></div><h2 class="center" style="margin-top:0">'+(pass?"Réussi":"À retravailler")+'</h2><p class="center mut">'+msg+'</p><div class="card">'+kh+'</div>'+
      (miss.length?'<details><summary>À revoir ('+miss.length+')</summary>'+miss.map(function(m){return '<p style="margin:8px 0"><span class="mut">'+esc(m[0])+'</span><br><b>'+esc(m[1])+'</b></p>'}).join("")+'</details>':"")+
      '<button class="btn full" id="shr" style="margin-top:14px">Partager mon résultat</button><div class="row" style="margin-top:10px"><a class="btn grow" href="'+cfg.back+'">Retour</a><button class="btn p grow" id="again">Recommencer</button></div>'+(cfg.nextHref&&pass?'<a class="btn p full" style="margin-top:10px" href="'+cfg.nextHref+'">Niveau suivant</a>':"");
    document.getElementById("again").onclick=function(){cfg.redo?cfg.redo():location.reload()};var sh=document.getElementById("shr");if(sh)sh.onclick=function(){if(P.shareResult)P.shareResult(cfg.title.toLowerCase(),pct)};
    if(cfg.onDone)cfg.onDone(pct,kinds);save();
  }
  next();return null
}
P.run=run;P.SK=SK;P.qs={mcq:qMcq,type:qType,dict:qDict,order:qOrder,gap:qGap,sents:sents,pool:pool,clean:clean,cmp:cmp};
/* ---------- centre de tests ---------- */
function stars(p){return p>=95?3:p>=85?2:p>=PASS*100?1:0}
function unlocked(sk,l){return l===1||(P.isPrem()&&(S.lv[sk+(l-1)]||0)>=PASS*100)}
R.tests=function(){
  var pl=S.lv.placement!=null,h='<h1>Tests</h1><p class="mut">Trois niveaux, dix compétences. Réussis un niveau (65 % ou plus) pour débloquer le suivant.</p>'+
  '<a class="cont" style="--mc:#4338ca" href="#/placement"><div class="grow"><span class="t">Test de niveau</span><b>'+(pl?"Dernier résultat : "+S.lv.placementLabel:"Découvre ton niveau en 30 questions")+'</b><span class="m">Grammaire, vocabulaire, écoute, ordre des mots</span></div>'+ic("chev",22)+'</a>'+
  '<h2>Entraînement par compétence</h2>';
  SKILLS.forEach(function(s){h+='<div class="card sk"><div class="row"><span class="ico" style="--c:#14213d">'+ic(s[2])+'</span><span class="grow"><b>'+s[1]+'</b><div class="mut">'+s[3]+'</div></span></div><div class="lvs">'+[1,2,3].map(function(l){var ok=unlocked(s[0],l),b=S.lv[s[0]+l],n=b!=null?stars(b):0;
    return ok?'<a class="lv'+(b!=null&&b>=PASS*100?' done':'')+'" href="#/lvl/'+s[0]+'/'+l+'"><b>'+LV[l-1]+'</b><span>'+CEFR[l-1]+' · '+"★".repeat(n)+"☆".repeat(3-n)+'</span></a>':'<a class="lv lock" href="#/'+(P.isPrem()?'tests':'premium')+'"><b>'+LV[l-1]+'</b><span>'+(P.isPrem()?'Verrouillé':'Premium')+'</span></a>'}).join("")+'</div></div>'});
  h+='<h2>Évaluations mensuelles</h2>';
  D.evals.forEach(function(e){h+='<a class="les" href="#/eval/'+e.month+'"><span class="num'+(S.ev[e.month]!=null?' ok':'')+'">'+e.month+'</span><span class="grow"><b>Évaluation du mois '+e.month+'</b><div class="mut">'+(S.ev[e.month]!=null?'Meilleur score : '+S.ev[e.month]+'/10':'10 questions, expression écrite et orale')+'</div></span>'+ic("chev",18)+'</a>'});
  var fp=S.lv.final;
  h+='<h2>Examen final</h2><a class="cont" style="--mc:#d9480f" href="#/exam"><div class="grow"><span class="t">'+(P.isPrem()?(fp!=null?"Meilleur score : "+fp+" %":"40 questions"):"Premium")+'</span><b>Examen final des 6 mois</b><span class="m">Réussis-le pour obtenir ton certificat</span></div>'+ic("chev",22)+'</a>';
  return h
};
R.lvl=function(sk,l){
  l=+l;var s=SKILLS.filter(function(x){return x[0]===sk})[0];if(!s)return "<p>Test introuvable.</p>";
  if(!unlocked(sk,l))return back("#/tests","Tests")+'<div class="card center"><h2>Niveau verrouillé</h2><p>Réussis d’abord le niveau '+LV[l-2]+' de « '+s[1]+' » (65 % ou plus).</p><a class="btn p full" href="#/lvl/'+sk+'/'+(l-1)+'">Passer ce niveau</a></div>';
  var qs=SK[sk](l);if(!qs.length)return "<p>Pas de questions.</p>";
  function go(){run({title:s[1]+" · "+LV[l-1],qs:SK[sk](l),back:"#/tests",redo:go,nextHref:l<3?"#/lvl/"+sk+"/"+(l+1):null,onDone:function(p){var k=sk+l;S.lv[k]=Math.max(S.lv[k]||0,p)}})}
  return run({title:s[1]+" · "+LV[l-1],qs:qs,back:"#/tests",redo:go,nextHref:l<3?"#/lvl/"+sk+"/"+(l+1):null,onDone:function(p){var k=sk+l;S.lv[k]=Math.max(S.lv[k]||0,p)}})
};
R.placement=function(){
  function build(){var q=[];[1,2,3].forEach(function(l){q=q.concat(qGap(l,"Grammaire",3),qGap(l,"Prépositions",2,"prep"),qGap(l,"Pronoms",1,"pron"),qMcq(pool(l),2),qDict(pool(l),1),qOrder(l,1))});return q}
  return run({title:"Test de niveau",qs:build(),back:"#/tests",redo:function(){R.placement()},onDone:function(p){
    var lab=p>=78?"B1 · Avancé":p>=45?"A2 · Intermédiaire":"A1 · Débutant";
    S.lv.placement=p;S.lv.placementLabel=lab;
    var rec=p>=78?"#/exam":p>=45?"#/lesson/49":"#/lesson/1";
    app.insertAdjacentHTML("beforeend",'<div class="card" style="margin-top:14px"><b>Niveau estimé : '+lab+'</b><p class="mut" style="margin:6px 0 10px">Résultat indicatif basé sur 30 questions de difficulté croissante.</p><a class="btn p full" href="'+rec+'">'+(p>=78?"Passer l’examen final":p>=45?"Commencer au mois 3 (leçon 49)":"Commencer la leçon 1")+'</a></div>')}})
};
R.exam=function(){
  function build(){var q=[].concat(qGap(2,"Grammaire",4),qGap(3,"Grammaire",5),qGap(2,"Prépositions",3,"prep"),qGap(3,"Prépositions",3,"prep"),qGap(2,"Pronoms",2,"pron"),qGap(3,"Pronoms",3,"pron"),qVerbs(2,3),qVerbs(3,3),qMcq(pool(0),4),qType(pool(0),3),qSL(0,3),qSD(3,2),qOrder(0,3),qRead(3,3).slice(0,3));return q}
  return run({title:"Examen final",qs:build(),back:"#/tests",redo:function(){R.exam()},nextHref:null,onDone:function(p){S.lv.final=Math.max(S.lv.final||0,p);if(p>=PASS*100){gain(100);app.insertAdjacentHTML("beforeend",'<a class="btn p full" style="margin-top:10px" href="#/final">Obtenir mon certificat</a>')}}})
};
/* ---------- quiz rapides (anciens liens) ---------- */
R.quiz=function(kind,arg){
  var qs,bk="#/tests",title="Quiz";
  if(kind==="lesson"){var l=L(+arg);var pl=pool(0);qs=pick(l.vocab,Math.min(8,l.vocab.length)).map(function(v){var toFr=Math.random()<.5,ai=toFr?1:0,ans=clean(v[ai]);var wr=pick(pl.filter(function(p){return clean(p[ai])!==ans}),3).map(function(p){return clean(p[ai])});return {k:"mcq",t:"vocab",q:toFr?"Que signifie « "+clean(v[0])+" » ?":"Comment dit-on « "+clean(v[1])+" » en anglais ?",a:ans,o:shuffle(wr.concat([ans])),say:v[0]}});bk="#/lesson/"+arg;title="Mini-quiz"}
  else if(kind==="week"){var v=[];P.wkL(+arg).forEach(function(l){v=v.concat(l.vocab)});qs=qMcq(v.length>=4?v:pool(0),10);bk="#/week/"+arg;title="Quiz de la semaine"}
  else if(kind==="irr"){qs=qVerbs(2,5).concat(qVerbs(3,5));bk="#/tool/irr";title="Verbes irréguliers"}
  else if(kind==="reg"){qs=qVerbs(1,10);bk="#/tool/reg";title="Verbes réguliers"}
  else{qs=qMcq(pool(0),10);title="Vocabulaire mélangé"}
  return run({title:title,qs:qs,back:bk,redo:function(){R.quiz(kind,arg)}})
};
/* ---------- pratique d'une leçon ---------- */
function lessonQs(l){
  var pl=pool(0),q=[],V=l.vocab;
  pick(V,3).forEach(function(v){var toFr=Math.random()<.5,ai=toFr?1:0,ans=clean(v[ai]);var wr=pick(pl.filter(function(p){return clean(p[ai])!==ans}),3).map(function(p){return clean(p[ai])});q.push({k:"mcq",t:"vocab",q:toFr?"Que signifie « "+clean(v[0])+" » ?":"Comment dit-on « "+clean(v[1])+" » en anglais ?",a:ans,o:shuffle(wr.concat([ans])),say:v[0]})});
  l.ex.forEach(function(e){var re=new RegExp(e[1].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i");q.push({k:"type",t:"grammar",q:"Complète : "+e[0].replace(re,"_____")+"  ("+e[2]+")",a:[e[1]],say:e[0]})});
  l.ex.forEach(function(e){if(e[0].split(" ").length>=3)q.push({k:"order",t:"order",q:"Remets dans l’ordre : « "+e[2]+" »",words:e[0].split(" "),a:e[0],say:e[0]})});
  pick(V,2).forEach(function(v){q.push({k:"dict",t:"write",q:"Écoute et écris le mot.",say:v[0],a:[v[0]]})});
  var s=l.ex[0];q.push({k:"mcq",t:"listen",q:"Écoute et choisis la phrase entendue.",listen:1,say:s[0],a:s[0],o:shuffle([s[0]].concat(pick(sents(0).filter(function(x){return x[0]!==s[0]}),3).map(function(x){return x[0]})))});
  return q
}
R.practice=function(id){
  id=+id;var l=L(id);return run({title:"Pratique · leçon "+id,qs:lessonQs(l),back:"#/lesson/"+id,redo:function(){R.practice(id)},onDone:function(p){S.best["p"+id]=Math.max(S.best["p"+id]||0,p);if(p>=PASS*100&&!S.done[id]){S.done[id]=1;gain(20)}}})
};
window.PK.lessonQs=lessonQs;
})();
