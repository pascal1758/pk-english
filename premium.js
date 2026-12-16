(function(){
"use strict";
var P=window.PK,S=P.S,D=P.D,X=P.X,R=P.R,app=P.app,esc=P.esc,ic=P.ic,ring=P.ring,speak=P.speak,sb=P.sb,back=P.back,L=P.L,gain=P.gain,save=P.save,shuffle=P.shuffle,norm=P.norm;
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")}
var META=D.meta,PRICE=META.price,ENC=window.PREM||null,PREM=false;
function isPrem(){return PREM}
P.isPrem=isPrem;
function unb64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function b64(u){var s="";for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)}
function wa(msg){return "https://wa.me/"+META.wa+"?text="+encodeURIComponent(msg)}
var BUY=wa("Bonjour, je veux acheter PK English Premium ("+PRICE+" FCFA à vie). Comment puis-je payer ?");
/* ---------- chiffrement ---------- */
async function gunzip(buf){var ds=new DecompressionStream("gzip"),w=ds.writable.getWriter();w.write(buf);w.close();return new Uint8Array(await new Response(ds.readable).arrayBuffer())}
async function openBlob(K){
  var key=await crypto.subtle.importKey("raw",K,"AES-GCM",false,["decrypt"]),b=unb64(ENC.blob);
  var plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},key,b.slice(12));
  var data=JSON.parse(new TextDecoder().decode(await gunzip(new Uint8Array(plain))));
  D.lessons=data.lessons;D.reviews=data.reviews;D.evals=data.evals;X.irr=data.irr;D.pron=data.pron;D.prep=data.prep;D.themes=data.themes;D.bank=data.bank;D.texts=data.texts;D.pack=data.pack;
  PREM=true;if(P.resetDict)P.resetDict()
}
async function keyFromCode(raw){
  var s=String(raw).toUpperCase().replace(/[^A-Z0-9]/g,""),m=/^PK(\d{4})([A-Z0-9]{10})$/.exec(s);
  if(!m||!ENC)throw new Error("format");
  var idx=+m[1],slot=ENC.slots[idx-1];if(!slot)throw new Error("inconnu");
  var enc=new TextEncoder(),base=await crypto.subtle.importKey("raw",enc.encode(m[2]),"PBKDF2",false,["deriveBits"]);
  var salt=unb64(ENC.salt),sfx=enc.encode(String(idx)),sl=new Uint8Array(salt.length+sfx.length);sl.set(salt);sl.set(sfx,salt.length);
  var dk=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:sl,iterations:ENC.iters},base,256);
  var k=await crypto.subtle.importKey("raw",dk,"AES-GCM",false,["decrypt"]),b=unb64(slot);
  return new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},k,b.slice(12)))
}
async function activate(code){var c=window.PK_SUPABASE_CLIENT;if(!c)throw new Error("Connexion requise pour activer un code personnel.");var a=await c.rpc("activate_pk_premium_code",{p_code:String(code).trim()});if(a.error)throw a.error;var K=await keyFromCode(code);await openBlob(K);S.k=b64(K);S.premiumLifetime=true;save()}
/* ---------- écrans premium ---------- */
var BEN=["Les 144 leçons (mois 3 à 6 : passé, futur, conditionnels, anglais professionnel)","Tests niveaux Intermédiaire et Avancé, examen final et certificat","Pack Examens BEPC et BAC : fiches, exercices corrigés, rédactions, examen blanc","Pronoms et prépositions de tous types, verbes irréguliers complets","Dictionnaire complet de plus de "+fmt(META.dictTotal)+" entrées, vocabulaire par thème","Prononciation avec le micro sans limite"];
function buyCard(){return '<div class="card" style="border:2px solid var(--ac)"><div class="row"><span class="grow"><b style="font-size:18px">PK English Premium</b><div class="mut">Offre de lancement</div></span><span class="center"><b style="font-size:26px;display:block;line-height:1">'+fmt(PRICE)+' F</b><span class="mut">à vie</span></span></div><a class="btn p full" style="margin-top:14px" target="_blank" rel="noopener" href="'+BUY+'">Acheter sur WhatsApp</a><a class="btn full" style="margin-top:10px" href="#/premium">J’ai déjà un code</a></div>'}
function paywall(t,sub,prev){return '<div class="lh" style="--mc:#1b2a57"><a href="#/">'+ic("left")+' Accueil</a><div class="m">Contenu premium</div><h1>'+esc(t)+'</h1><p>'+esc(sub)+'</p></div>'+(prev?'<div class="card" style="margin-top:14px"><b>Aperçu gratuit</b><div class="mut" style="margin-top:4px">'+prev+'</div></div>':'')+'<h3>Avec le premium</h3><div class="card">'+BEN.slice(0,4).map(function(b){return '<div class="vr"><span class="ico" style="width:26px;height:26px;font-size:15px;--c:#16794c">'+ic("check")+'</span><span class="grow" style="font-size:15px">'+esc(b)+'</span></div>'}).join("")+'</div>'+buyCard()}
R.premium=function(){
  setTimeout(function(){var b=document.getElementById("act");if(!b)return;
    function go(){var v=document.getElementById("code").value,m=document.getElementById("msg");m.className="fb";m.textContent="Vérification…";b.disabled=true;
      activate(v).then(function(){location.hash="#/premium";route()}).catch(function(){m.className="fb ko";m.innerHTML="<b>Code invalide.</b> Vérifie les lettres et les chiffres, ou écris-nous sur WhatsApp.";b.disabled=false})}
    b.onclick=go;document.getElementById("code").onkeydown=function(e){if(e.key==="Enter")go()}});
  function route(){window.dispatchEvent(new HashChangeEvent("hashchange"))}
  if(PREM)return back("#/me","Profil")+'<div class="score"><div class="ring">'+ring(100)+'<b>'+ic("check",34)+'</b></div></div><h1 class="center">Accès premium activé</h1><p class="center mut">Tout le contenu est débloqué, y compris hors connexion. Bon apprentissage !</p><a class="btn p full" href="#/path">Continuer mes leçons</a><p></p><a class="btn full" href="#/examens">Pack Examens BEPC et BAC</a><p></p><a class="btn full" href="#/share">Partager l’application</a>';
  return back("#/me","Profil")+'<h1>Débloquer le premium</h1><p class="mut">Un seul paiement, accès à vie.</p>'+buyCard().replace('<a class="btn full" style="margin-top:10px" href="#/premium">J’ai déjà un code</a>','')+
   '<h3>Ce que tu obtiens</h3><div class="card">'+BEN.map(function(b){return '<div class="vr"><span class="ico" style="width:26px;height:26px;font-size:15px;--c:#16794c">'+ic("check")+'</span><span class="grow" style="font-size:15px">'+esc(b)+'</span></div>'}).join("")+'</div>'+
   '<h3>Comment ça marche</h3><div class="card"><div class="vr"><span class="num">1</span><span class="grow">Écris-nous sur WhatsApp et paie par Wave, Orange Money ou MTN MoMo.</span></div><div class="vr"><span class="num">2</span><span class="grow">Tu reçois ton code personnel sur WhatsApp.</span></div><div class="vr"><span class="num">3</span><span class="grow">Entre-le ci-dessous : tout se débloque.</span></div></div>'+
   '<h3>J’ai un code</h3><div class="card"><input type="text" id="code" placeholder="PK-0000-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn p full" id="act" style="margin-top:12px">Activer mon accès</button><div id="msg" class="fb"></div></div><p class="mut">Le code est personnel : ne le partage pas. Après activation, l’application fonctionne sans connexion.</p>'
};
/* ---------- garde des routes ---------- */
P.guard=function(k,a,b){
  if(PREM)return null;
  a=+a||a;
  if((k==="lesson"||k==="cards"||k==="practice")&&a>48){var l=L(a);return paywall("Leçon "+a+" · "+l.title,"Les leçons 49 à 144 font partie du premium.",l.prev&&l.prev.length?"Premiers mots : <b>"+esc(l.prev.join(", "))+"</b>…":"")}
  if(k==="quiz"&&((a==="lesson"&&+b>48)||(a==="week"&&+b>12)))return paywall("Quiz premium","Ce quiz fait partie du contenu premium.");
  if(k==="review"&&a>8)return paywall("Révision de la semaine "+a,"Les révisions des semaines 9 à 24 sont premium.");
  if(k==="eval"&&a>2)return paywall("Évaluation du mois "+a,"Les évaluations des mois 3 à 6 sont premium.");
  if(k==="lvl"&&+b>=2)return paywall("Niveau "+(+b===2?"Intermédiaire":"Avancé"),"Les niveaux Intermédiaire et Avancé sont premium.");
  if(k==="exam")return paywall("Examen final et certificat","L’examen final de 40 questions et ton certificat sont premium.");
  return null
};
/* ---------- accueil enrichi ---------- */
function today(){return new Date().toISOString().slice(0,10)}
function dayNo(){return Math.floor(Date.now()/864e5)}
function wotd(){var p=P.qs.pool(1);return p[dayNo()%p.length]}
var oldHome=R.home;
R.home=function(){
  var h=oldHome(),w=wotd(),done=S.daily&&S.daily.d===today();
  var ex='<div class="card row" style="margin-top:14px"><span class="ico" style="--c:#4338ca">'+ic("zap")+'</span><span class="grow"><div class="mut">Mot du jour</div><b style="font-size:18px">'+esc(w[0])+'</b> <span class="mut">· '+esc(w[1])+'</span></span>'+sb(w[0])+'</div>'+
   '<a class="les" href="#/daily"><span class="num'+(done?' ok':'')+'">'+(done?ic("check"):ic("target"))+'</span><span class="grow"><b>Défi du jour</b><div class="mut">'+(done?'Terminé : '+S.daily.p+' %. Reviens demain !':'5 questions, 2 minutes')+'</div></span>'+ic("chev",18)+'</a>'+
   '<a class="les" href="#/examens" style="border:2px solid var(--ac)"><span class="ico" style="--c:#d9480f">'+ic("file")+'</span><span class="grow"><b>Pack Examens BEPC et BAC</b><div class="mut">Fiches, exercices corrigés, rédactions, examen blanc</div></span>'+ic("chev",18)+'</a>'+
   (PREM?'':'<a class="shr" style="margin:8px 0 0;background:var(--navy);color:#fff" href="#/premium"><span class="ico">'+ic("star")+'</span><span class="grow">Débloquer tout : '+fmt(PRICE)+' F à vie<br><span style="font-weight:500;opacity:.85;font-size:13px">Offre de lancement · paiement Mobile Money</span></span>'+ic("chev",20)+'</a>');
  return h.replace('</section>','</section>'+ex)
};
/* ---------- défi du jour ---------- */
function seeded(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function sshuffle(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
R.daily=function(){
  if(S.daily&&S.daily.d===today())return back("#/","Accueil")+'<div class="score"><div class="ring">'+ring(S.daily.p)+'<b>'+S.daily.p+'%</b></div></div><h2 class="center" style="margin-top:0">Défi du jour terminé</h2><p class="center mut">Reviens demain pour un nouveau défi et garde ta série.</p><button class="btn p full" id="shr">Partager mon résultat</button>'+(setTimeout(function(){var b=document.getElementById("shr");if(b)b.onclick=function(){P.shareResult("le défi du jour",S.daily.p)}}),"");
  var r=seeded(dayNo()),pl=P.qs.pool(1),ws=sshuffle(pl,r).slice(0,4),qs=[];
  ws.slice(0,3).forEach(function(v){var wr=sshuffle(pl.filter(function(p){return p[1]!==v[1]}),r).slice(0,3).map(function(p){return P.qs.clean(p[1])});qs.push({k:"mcq",t:"vocab",q:"Que signifie « "+P.qs.clean(v[0])+" » ?",a:P.qs.clean(v[1]),o:shuffle(wr.concat([P.qs.clean(v[1])])),say:v[0]})});
  var lw=ws[3],lw2=sshuffle(pl.filter(function(p){return p[1]!==lw[1]}),r).slice(0,3).map(function(p){return P.qs.clean(p[1])});qs.push({k:"mcq",t:"listen",q:"Écoute, puis choisis le sens.",listen:1,say:lw[0],a:P.qs.clean(lw[1]),o:shuffle(lw2.concat([P.qs.clean(lw[1])]))});
  var gb=sshuffle(D.bank.filter(function(b){return b[0]===1&&b[1]==="Grammaire"}),r)[0];if(gb)qs.push({k:"mcq",t:"grammar",q:"Complète : "+gb[2],a:gb[3],o:shuffle([gb[3]].concat(gb[4])),say:gb[2].replace(/___/,gb[3])});
  return P.run({title:"Défi du jour",qs:qs,back:"#/",redo:function(){R.daily()},onDone:function(p){S.daily={d:today(),p:p};save()}})
};
/* ---------- carte de partage ---------- */
function card(label,pct){
  var c=document.createElement("canvas");c.width=c.height=1080;var g=c.getContext("2d");
  g.fillStyle="#0e1b3d";g.fillRect(0,0,1080,1080);var gr=g.createLinearGradient(0,0,1080,1080);gr.addColorStop(0,"rgba(242,92,0,.9)");gr.addColorStop(1,"rgba(242,92,0,0)");g.fillStyle=gr;g.fillRect(0,0,1080,1080);
  g.fillStyle="#fff";g.textAlign="center";g.font="bold 46px Arial,sans-serif";g.fillText("PK English",540,120);
  g.lineWidth=36;g.strokeStyle="rgba(255,255,255,.25)";g.beginPath();g.arc(540,470,230,0,Math.PI*2);g.stroke();
  g.strokeStyle="#fff";g.lineCap="round";g.beginPath();g.arc(540,470,230,-Math.PI/2,-Math.PI/2+Math.PI*2*pct/100);g.stroke();
  g.font="bold 150px Arial,sans-serif";g.fillText(pct+"%",540,520);
  g.font="bold 54px Arial,sans-serif";var t="Résultat : "+label;while(g.measureText(t).width>940&&t.length>12)t=t.slice(0,-2);g.fillText(t,540,820);
  g.font="40px Arial,sans-serif";g.fillStyle="rgba(255,255,255,.9)";g.fillText(pct>=85?"Excellent ! Et toi, tu fais combien ?":"Et toi, tu fais combien ?",540,885);
  g.font="bold 38px Arial,sans-serif";g.fillStyle="#fff";g.fillText("Apprends l’anglais sur PK English",540,980);g.font="32px Arial,sans-serif";g.fillText(((typeof appUrl==="function"?appUrl():META.url)||"").replace("https://","").replace(/\/$/,""),540,1030);
  return c
}
P.shareResult=function(label,pct){
  var shareLink=(typeof appUrl==="function"?appUrl():(META&&META.url)||location.origin+"/");
  var c=card(label,pct),txt="J’ai obtenu "+pct+" % ("+label+") sur PK English. Et toi ? "+shareLink;
  c.toBlob(function(b){var f=new File([b],"resultat-pk-english.png",{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text:txt,url:shareLink}).catch(function(){});
    else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="resultat-pk-english.png";a.click();window.open("https://wa.me/?text="+encodeURIComponent(txt))}})
};
/* ---------- prononciation ---------- */
function sheet(h){var e=document.getElementById("prs");if(!e){e=document.createElement("div");e.id="prs";e.className="prs";document.body.appendChild(e)}e.innerHTML=h+'<button class="x" onclick="this.parentNode.remove()" aria-label="Fermer">×</button>'}
document.addEventListener("click",function(ev){
  var m=ev.target.closest("[data-mic]");if(!m)return;var target=m.dataset.mic,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){sheet("<b>Micro non disponible</b><p class='mut'>Ouvre l’application avec Chrome pour utiliser la prononciation.</p>");return}
  if(!PREM){var t=today();if(!S.pr||S.pr.d!==t)S.pr={d:t,n:0};if(S.pr.n>=3){sheet("<b>Limite gratuite atteinte</b><p class='mut'>3 essais par jour en version gratuite. Le premium est illimité.</p><a class='btn p full' href='#/premium'>Débloquer le premium</a>");return}S.pr.n++;save()}
  speak(target);sheet("<b>Écoute puis répète</b><p class='mut'>« "+esc(target)+" »</p><p>Parle maintenant…</p>");
  setTimeout(function(){var r=new SR();r.lang="en-US";r.interimResults=false;r.maxAlternatives=1;
    r.onresult=function(e){var said=e.results[0][0].transcript,a=norm(target).replace(/[.,!?]/g,"").split(/\s+/),b=norm(said).replace(/[.,!?]/g,"").split(/\s+/),ok=a.filter(function(w){return b.indexOf(w)>=0}).length,pct=Math.round(ok/a.length*100),miss=a.filter(function(w){return b.indexOf(w)<0});
      sheet("<b>"+pct+" % — "+(pct>=85?"très bien":pct>=60?"bien, répète encore":"à répéter")+"</b><p class='mut'>Tu as dit : « "+esc(said)+" »</p>"+(miss.length?"<p>À travailler : <b>"+esc(miss.join(", "))+"</b></p>":"")+"<button class='btn full' data-say='"+esc(target)+"'>"+ic("vol")+" Réécouter</button>");if(pct>=85)gain(2)};
    r.onerror=function(){sheet("<b>Je n’ai pas entendu</b><p class='mut'>Vérifie le micro et la connexion, puis réessaie.</p>")};
    try{r.start()}catch(e){}},1400)
});
/* ---------- pack examens ---------- */
function packQ(arr){return arr.map(function(q){return {k:"mcq",t:"exam",q:"Complète : "+q.q,a:q.a,o:shuffle([q.a].concat(q.w)),e:q.e,say:q.q.replace(/___/,q.a).replace(/^.*→\s*/,"")}})}
R.examens=function(){
  var pk=D.pack,n=pk.n||{fiches:pk.fiches.length,qs:pk.qs.length,texts:pk.texts.length,writing:pk.writing.length},topics={};
  pk.qs.forEach(function(q){topics[q.topic]=(topics[q.topic]||0)+1});
  var allT=["Temps","Passif","Discours rapporté","Conditionnels","Relatives","Modaux","Connecteurs","Quantité","Wish","Gérondif"];
  var lock=function(t){return '<a class="les" href="#/premium"><span class="num">'+ic("lock")+'</span><span class="grow"><b>'+esc(t)+'</b><div class="mut">Premium</div></span>'+ic("chev",18)+'</a>'};
  var h='<div class="lh" style="--mc:#d9480f"><a href="#/">'+ic("left")+' Accueil</a><div class="m">Préparation aux examens</div><h1>Pack Examens BEPC et BAC</h1><p>Entraînement de type examen : méthode, exercices corrigés, compréhension, expression écrite et examen blanc noté sur 20.</p></div>';
  h+='<h2>Fiches de méthode ('+n.fiches+')</h2>'+pk.fiches.map(function(f,i){return (f.locked&&!PREM)?lock(f.t):'<details'+(i===0?' open':'')+'><summary>'+(i+1)+'. '+esc(f.t)+'</summary><p>'+esc(f.r)+'</p>'+f.ex.map(function(e){return '<div class="vr"><span class="grow"><b>'+esc(e)+'</b></span>'+sb(e)+'</div>'}).join("")+'<p class="mut"><b>Piège :</b> '+esc(f.p)+'</p></details>'}).join("");
  h+='<h2>Exercices corrigés ('+n.qs+')</h2>'+allT.map(function(t){var c=topics[t];return c?'<a class="les" href="#/exo/'+encodeURIComponent(t)+'"><span class="num">'+c+'</span><span class="grow"><b>'+esc(t)+'</b><div class="mut">'+c+' questions avec explication</div></span>'+ic("chev",18)+'</a>':lock(t)}).join("");
  h+='<h2>Compréhension écrite</h2>'+(pk.texts.length?pk.texts.map(function(t,i){return '<a class="les" href="#/lire/'+i+'"><span class="num">'+(i+1)+'</span><span class="grow"><b>'+esc(t.title)+'</b><div class="mut">'+(t.lvl===1?"Niveau BEPC":"Niveau BAC")+' · '+t.qs.length+' questions</div></span>'+ic("chev",18)+'</a>'}).join(""):lock(n.texts+" textes d’entraînement"));
  h+='<h2>Expression écrite</h2><p class="mut">Rédige, enregistre ton brouillon et consulte la correction modèle. Pour une épreuve complète (compréhension + production) avec score, ouvre aussi les <a href="#/assessment">épreuves Reading &amp; Writing</a>.</p>'+(pk.writing.length?pk.writing.map(function(w,i){return '<details><summary>'+esc(w.t)+'</summary><p><b>Sujet :</b> '+esc(w.c)+'</p><p><b>Plan :</b> '+esc(w.plan)+'</p><p class="row"><span class="grow"><i>'+esc(w.model)+'</i></span>'+sb(w.model)+'</p></details>'}).join(""):lock(n.writing+" sujets avec plan et modèle"));
  h+='<h2>Examen blanc</h2>'+(PREM?'<a class="cont" style="--mc:#d9480f" href="#/blanc"><div class="grow"><span class="t">20 questions</span><b>Examen blanc noté sur 20</b><span class="m">Grammaire, verbes et lecture</span></div>'+ic("chev",22)+'</a>':lock("Examen blanc noté sur 20"));
  if(!PREM)h+='<p class="mut" style="margin-top:14px">Ce pack est un entraînement inspiré des sujets d’examen. Complète-le avec le programme officiel et les annales de ton établissement.</p>'+buyCard();
  return h
};
R.exo=function(t){t=decodeURIComponent(t);var qs=D.pack.qs.filter(function(q){return q.topic===t});if(!qs.length)return paywall("Exercices : "+t,"Ces exercices corrigés font partie du pack premium.");
  return P.run({title:t,qs:packQ(qs),back:"#/examens",redo:function(){R.exo(encodeURIComponent(t))}})};
R.lire=function(i){var t=D.pack.texts[+i];if(!t)return paywall("Compréhension écrite","Les textes d’entraînement font partie du pack premium.");
  return P.run({title:t.title,qs:t.qs.map(function(q){return {k:"mcq",t:"read",ctx:t.text,ctxTitle:t.title,q:q.q||q[0],a:q.a||q[1],o:shuffle([(q.a||q[1])].concat(q.o||q[2]||[])),e:q.e||q[3]||("Relis le passage « "+t.title+" » pour justifier ta réponse.")}}),back:"#/examens",redo:function(){R.lire(i)},onDone:function(p){try{S.examHistory=S.examHistory||[];S.examHistory.unshift({title:t.title,score:p,date:new Date().toISOString()});S.examHistory=S.examHistory.slice(0,20);P.save&&P.save()}catch(_){}}})};
R.blanc=function(){if(!PREM)return paywall("Examen blanc","L’examen blanc noté sur 20 fait partie du pack premium.");
  var qs=packQ(shuffle(D.pack.qs).slice(0,12)).concat(P.SK.verbs(2).slice(0,4),(function(){var o=[];D.pack.texts.forEach(function(t){t.qs.slice(0,2).forEach(function(q){o.push({k:"mcq",t:"read",ctx:t.text,ctxTitle:t.title,q:q.q,a:q.a,o:shuffle([q.a].concat(q.o))})})});return shuffle(o).slice(0,4)})());
  return P.run({title:"Examen blanc",qs:qs,back:"#/examens",redo:function(){R.blanc()},onDone:function(p){var n=Math.round(p/5*10)/10;app.insertAdjacentHTML("beforeend",'<div class="card center" style="margin-top:14px"><div class="mut">Ta note</div><b style="font-size:34px">'+n+' / 20</b><div class="mut">'+(n>=14?"Très bien, continue !":n>=10?"Tu as la moyenne. Retravaille les points ratés.":"En dessous de la moyenne : reprends les fiches de méthode.")+'</div></div>')}})};
/* ---------- démarrage ---------- */
(async function(){
  if(S.k&&ENC){try{await openBlob(unb64(S.k))}catch(e){S.k=""}}
  P.start()
})();
})();
