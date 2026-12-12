/* PK English V16 — Défi du jour restructuré
   10 questions en 4 étapes (vocabulaire, grammaire/verbes, écoute, remise en ordre),
   même défi pour tous les apprenants le même jour, 3 niveaux, série, calendrier de 7 jours et historique. */
(function(){
"use strict";
var P=window.PK;if(!P||!P.SK||!P.run)return;
var S=P.S,R=P.R,esc=P.esc,ic=P.ic,SK=P.SK;
function ymd(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return d}
function seeded(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dayNo(){var d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function log(){if(!S.dailyLog)S.dailyLog={};if(S.daily&&S.daily.d&&S.dailyLog[S.daily.d]==null)S.dailyLog[S.daily.d]=S.daily.p;return S.dailyLog}
function streak(){var L=log(),n=0,i=L[ymd()]!=null?0:1;while(L[ymd(addDays(-i))]!=null){n++;i++}return n}
function bestStreak(){var L=log(),ks=Object.keys(L).sort(),best=0,cur=0,prev=null;ks.forEach(function(k){var t=Date.parse(k+"T00:00:00");cur=(prev!==null&&Math.round((t-prev)/864e5)===1)?cur+1:1;prev=t;if(cur>best)best=cur});return Math.max(best,streak())}
var LEVELS=[["Facile","A1",1],["Moyen","A2",2],["Avancé","B1",3]];
function lvl(){return S.dailyLvl||1}
var DAYS=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];
function build(l){
  var orig=Math.random,r=seeded(dayNo()*10+l),qs=[];Math.random=r;
  try{
    var v=SK.vocab(l),g=SK.gram(l),vb=SK.verbs(l),pp=(l%2?SK.prep(l):SK.pron(l)),ls=SK.listen(l),od=SK.order(l);
    qs=[].concat(
      v.filter(function(q){return q.k==="mcq"&&q.t==="vocab"}).slice(0,3),
      g.slice(0,2),vb.slice(0,1),pp.slice(0,1),
      ls.slice(0,2),od.slice(0,1));
  }finally{Math.random=orig}
  return qs;
}
function phrase(l){var C=window.PK_C30||[];if(!C.length)return null;var r=seeded(dayNo()+7),pool=[];C.forEach(function(x){x.items.forEach(function(it){var w=it[0].split(" ").length;if(/[.?!]$/.test(it[1])&&it[1].split(" ").length>=3&&it[1].split(" ").length<=9)pool.push([it[1],it[0],x.en])})});return pool.length?pool[Math.floor(r()*pool.length)]:null}
function long(){var d=new Date(),m=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],j=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];return j[d.getDay()]+" "+d.getDate()+" "+m[d.getMonth()]}
function stage(i,t,d,n){return '<div class="pk16-stage"><span class="pk16-stage-n">'+i+'</span><span class="grow"><b>'+t+'</b><small>'+d+'</small></span><span class="pk16-chip">'+n+' q.</span></div>'}
R.daily=function(){
  var L=log(),today=ymd(),done=L[today]!=null,l=lvl(),st=streak();
  var week="";for(var i=6;i>=0;i--){var d=addDays(-i),k=ymd(d),v=L[k];week+='<div class="pk16-day'+(v!=null?' on':'')+(i===0?' now':'')+'"><span>'+DAYS[d.getDay()]+'</span><b>'+(v!=null?ic("check"):d.getDate())+'</b></div>'}
  var ph=phrase(l),hist=Object.keys(L).sort().slice(-14);
  var bars=hist.length?hist.map(function(k){var v=L[k];return '<span class="pk16-bar" title="'+k+' : '+v+'%" style="height:'+Math.max(8,v)+'%"></span>'}).join(""):'<p class="mut" style="margin:0">Ton historique apparaîtra ici après ton premier défi.</p>';
  var avg=hist.length?Math.round(hist.reduce(function(a,k){return a+L[k]},0)/hist.length):0;
  var h=P.back("#/","Accueil")+
   '<section class="pk16-hero"><div class="pk16-eyebrow">DÉFI DU JOUR · '+esc(long())+'</div><h1>'+(done?'Défi terminé 🎉':'Ton défi t’attend')+'</h1><p>10 questions, 4 étapes, environ 4 minutes. Le même défi pour tous les apprenants aujourd’hui.</p>'+
   '<div class="pk16-kpis"><div><b>'+st+'</b><span>jours de suite</span></div><div><b>'+bestStreak()+'</b><span>meilleure série</span></div><div><b>'+(done?L[today]+'%':'—')+'</b><span>score du jour</span></div></div></section>'+
   '<div class="pk16-week">'+week+'</div>'+
   '<div class="pk16-levels" role="group" aria-label="Niveau du défi">'+LEVELS.map(function(x){return '<button class="pk16-lv'+(x[2]===l?' on':'')+'" data-pk16="lvl" data-v="'+x[2]+'"><b>'+x[0]+'</b><small>'+x[1]+'</small></button>'}).join("")+'</div>'+
   '<div class="card pk16-card"><h3 style="margin-top:0">Au programme</h3>'+stage(1,"Échauffement vocabulaire","Trois mots à reconnaître",3)+stage(2,"Grammaire et verbes","Phrases à compléter, formes verbales",4)+stage(3,"Écoute","Comprendre l’anglais parlé",2)+stage(4,"Phrase à reconstruire","Remets les mots dans l’ordre",1)+'</div>'+
   (ph?'<div class="card pk16-card"><div class="pk16-eyebrow">PHRASE DU JOUR</div><p class="pk16-phrase" data-say="'+esc(ph[0])+'">'+esc(ph[0])+' <span class="pk16-say">'+ic("zap")+'</span></p><p class="mut" style="margin:0">'+esc(ph[1])+'</p></div>':'')+
   '<button class="btn p full pk16-go" data-pk16="start">'+(done?'Refaire pour s’entraîner':'Commencer le défi')+'</button>'+
   (done?'<p class="mut center" style="margin:8px 0 0">Les points bonus sont attribués une seule fois par jour.</p>':'<p class="mut center" style="margin:8px 0 0">+15 XP à la fin, +10 XP bonus à partir de 80 %.</p>')+
   '<div class="card pk16-card"><div class="row" style="justify-content:space-between;gap:8px"><h3 style="margin:0">Mes 14 derniers défis</h3><span class="pk16-chip">moy. '+avg+'%</span></div><div class="pk16-bars">'+bars+'</div></div>';
  return h;
};
function start(){
  var l=lvl(),qs=build(l);
  var out=P.run({title:"Défi du jour",qs:qs,back:"#/daily",redo:function(){start()},onDone:function(p){
    var t=ymd(),first=log()[t]==null;S.dailyLog[t]=Math.max(p,S.dailyLog[t]||0);S.daily={d:t,p:S.dailyLog[t]};
    if(first){P.gain(15+(p>=80?10:0))}else P.save();
    try{window.PK_cloudSync&&window.PK_cloudSync()}catch(e){}
  }});
  if(typeof out==="string")P.app.innerHTML=out;
  return out;
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-pk16]");if(!b)return;var a=b.dataset.pk16;
  if(a==="lvl"){S.dailyLvl=+b.dataset.v;P.save();P.app.innerHTML=R.daily()}
  else if(a==="start"){start()}});
})();
