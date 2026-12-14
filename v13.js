/* PK English V13 — Professional structure
   Games, guest home, WhatsApp-style profile, programme before lessons */
(function(){
'use strict';
var P=window.PK;if(!P||!P.R)return;
var R=P.R,S=P.S,D=P.D,X=P.X,esc=P.esc,ic=P.ic,save=P.save,sb=P.sb;
var cfg=window.PK_V13_CONFIG||{};
var MC=P.MC||["#d9480f","#0b7a75","#4338ca","#c2255c","#2b8a3e","#1b2a57"];

/* ══════════════════════════════════════════════════════════
   PROFESSIONAL SEQUENTIAL SPEECH (dialogues without overlap)
   ══════════════════════════════════════════════════════════ */
var _speechToken=0;
function pickVoice(lang){
  try{
    var voices=speechSynthesis.getVoices()||[];
    return voices.find(function(x){return x.lang&&x.lang.toLowerCase().indexOf((lang||'en-US').toLowerCase())===0;})||null;
  }catch(e){return null;}
}
function speakOne(text, opts){
  opts=opts||{};
  return new Promise(function(resolve){
    try{
      if(!window.speechSynthesis){resolve();return;}
      var u=new SpeechSynthesisUtterance(String(text||''));
      u.lang=opts.lang||S.voiceLocale||'en-US';
      u.rate=opts.rate!=null?opts.rate:(S.rate||0.9);
      var v=pickVoice(u.lang);if(v)u.voice=v;
      u.onend=function(){resolve();};
      u.onerror=function(){resolve();};
      speechSynthesis.speak(u);
    }catch(e){resolve();}
  });
}
function speakSequence(parts, opts){
  opts=opts||{};
  var token=++_speechToken;
  try{speechSynthesis.cancel();}catch(e){}
  parts=(parts||[]).map(function(p){return String(p||'').trim();}).filter(Boolean);
  return parts.reduce(function(chain, part){
    return chain.then(function(){
      if(token!==_speechToken)return;
      return speakOne(part, opts).then(function(){
        if(token!==_speechToken)return;
        /* short pause between dialogue turns */
        return new Promise(function(r){setTimeout(r, opts.gap!=null?opts.gap:320);});
      });
    });
  }, Promise.resolve());
}
function speakSmart(text){
  var t=String(text||'').trim();
  if(!t)return;
  /* Multi-sentence / dialogue: speak turn by turn */
  var parts;
  if(t.indexOf(' | ')>=0)parts=t.split(' | ');
  else if(/\n/.test(t))parts=t.split(/\n+/);
  else {
    /* split on sentence end but keep short phrases together */
    parts=t.split(/(?<=[.!?])\s+/).filter(function(x){return x.trim().length;});
    if(parts.length<=1)parts=[t];
  }
  if(parts.length>1)return speakSequence(parts,{gap:380});
  try{speechSynthesis.cancel();}catch(e){}
  return speakOne(t);
}
/* Override global speak used by data-say and games */
P.speak=function(t){speakSmart(t);};
if(typeof window!=='undefined'){
  document.addEventListener('click',function(e){
    var seq=e.target&&e.target.closest&&e.target.closest('[data-say-seq]');
    if(seq){
      e.preventDefault();e.stopPropagation();
      var raw=seq.getAttribute('data-say-seq')||'';
      var parts=[];
      try{parts=JSON.parse(raw);}catch(err){parts=raw.split(' | ');}
      speakSequence(parts,{gap:420});
      return;
    }
    /* Intercept all data-say so TTS is sequential (overrides app.js speak) */
    var s=e.target&&e.target.closest&&e.target.closest('[data-say]');
    if(s){
      e.preventDefault();e.stopPropagation();
      speakSmart(s.getAttribute('data-say')||s.dataset.say||'');
    }
  }, true);
}



function ico(name){
  var paths={
    home:'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
    book:'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
    file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
    user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    vol:'M11 5L6 9H2v6h4l5 4z',
    star:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
    share:'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M8.59 13.51l6.83 3.98 M15.41 6.51l-6.82 3.98',
    search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35',
    repeat:'M17 1l4 4-4 4 M3 11V9a4 4 0 0 1 4-4h14 M7 23l-4-4 4-4 M21 13v2a4 4 0 0 1-4 4H3',
    check:'M20 6L9 17l-5-5',
    zap:'M13 2L3 14h9l-1 8 10-12h-9z',
    layers:'M12 2L2 7l10 5 10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
    list:'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01',
    msg:'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z',
    target:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0z',
    lock:'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z M7 11V7a5 5 0 0 1 10 0v4',
    bell:'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0',
    moon:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
    aa:'M4 20 L12 4 L20 20 M7.5 14 H16.5',
    lang:'M5 8h14 M12 4v4 M8 12c2 4 6 6 10 6',
    info:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 16v-4 M12 8h.01',
    help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3 M12 17h.01',
    trash:'M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    game:'M6 12h4 M14 10v4 M6.5 7h11a3.5 3.5 0 0 1 0 7h-11a3.5 3.5 0 0 1 0-7z',
    cam:'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    play:'M5 3l14 9-14 9z',
    left:'M19 12H5 M12 19l-7-7 7-7'
  };
  var raw=paths[name]||paths.grid;
  return '<svg class="pk-ico" viewBox="0 0 24 24" aria-hidden="true">'+raw.split(' M').map(function(d,i){return '<path d="'+(i?'M':'')+d+'" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>';}).join('')+'</svg>';
}
function pageHead(title,sub){return '<header class="pk-page-head"><div class="pk-page-titles"><h1>'+title+'</h1>'+(sub?'<p class="pk-page-sub">'+sub+'</p>':'')+'</div></header>';}
function sectionTitle(t,href,label){return '<div class="pk-sec-head"><h2>'+t+'</h2>'+(href?'<a href="'+href+'">'+(label||'Tout voir')+'</a>':'')+'</div>';}
function listGroup(html){return '<div class="pk-list">'+html+'</div>';}
function listRow(href,iconName,color,title,sub){
  return '<a class="pk-list-row" href="'+href+'"><span class="pk-list-ico" style="--c:'+color+'">'+ico(iconName)+'</span><span class="pk-list-txt"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><i class="pk-chev">›</i></a>';
}
function toggle(id,on){return '<label class="pk-switch"><input type="checkbox" id="'+id+'" '+(on?'checked':'')+'><span></span></label>';}
function ring(p){var r=26,c=2*Math.PI*r;return '<svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="'+r+'" fill="none" stroke-width="7"/><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+(c*(1-p/100)).toFixed(1)+'"/></svg>';}
function doneCount(){return Object.keys(S.done||{}).length;}
function nextLesson(){for(var i=1;i<=144;i++)if(!S.done[i])return i;return 144;}
function L(id){return D&&D.lessons?D.lessons[id-1]:null;}
function todayYmd(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function dayNo(){var d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);}
function wordOfDay(){
  try{if(P.qs&&P.qs.pool){var p=P.qs.pool(1);if(p&&p.length)return p[dayNo()%p.length];}}catch(e){}
  try{var pool=[];(D.lessons||[]).forEach(function(l){(l.vocab||[]).forEach(function(v){if(v&&v[0]&&v[1])pool.push(v);});});if(pool.length)return pool[dayNo()%pool.length];}catch(e){}
  return ['Consistency','Régularité'];
}

/* ══════════════════════════════════════════════════════════
   GUEST HOME — professional landing before login
   ══════════════════════════════════════════════════════════ */
function guestLanding(){
  return ''+
  '<div class="pk-shell pk-guest">'+
    '<section class="pk-land-hero">'+
      '<div class="pk-land-brand"><span class="mark">PK</span><span>English</span></div>'+
      '<p class="pk-land-kicker">Formation structurée · A1 → C2</p>'+
      '<h1>Apprends l’anglais<br><em>avec un vrai programme</em></h1>'+
      '<p class="pk-land-lead">144 leçons sur 6 mois, outils, jeux, tests et certificat — même hors ligne.</p>'+
      '<div class="pk-land-cta">'+
        '<a class="btn p full" href="#/signup">Créer mon compte</a>'+
        '<a class="btn full" href="#/login">Se connecter</a>'+
      '</div>'+
    '</section>'+

    '<div class="pk-land-metrics">'+
      '<div><b>144</b><span>leçons</span></div>'+
      '<div><b>24</b><span>semaines</span></div>'+
      '<div><b>6</b><span>mois</span></div>'+
      '<div><b>A1–C2</b><span>niveaux</span></div>'+
    '</div>'+

    sectionTitle('Le parcours')+
    listGroup(
      listRow('#/signup','book','#0b7a75','Cours progressifs','6 mois · programme semaine par semaine')+
      listRow('#/signup','grid','#f25c00','Outils de référence','Dictionnaire, grammaire, expressions')+
      listRow('#/signup','game','#c2255c','Jeux d’apprentissage','Vocabulaire, écoute, conversation')+
      listRow('#/signup','file','#4338ca','Tests & examens','Niveaux, BEPC, BAC, certificat')
    )+

    sectionTitle('Niveaux')+
    '<div class="pk-land-levels">'+[['A1','Débutant'],['A2','Élémentaire'],['B1','Intermédiaire'],['B2','Intermédiaire +'],['C1','Avancé'],['C2','Maîtrise']].map(function(x){
      return '<div class="pk-land-lvl"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';
    }).join('')+'</div>'+

    '<p class="pk-footer">Certification interne PK English · ne remplace pas un diplôme officiel CECRL</p>'+
    '<div class="pk-land-cta bottom"><a class="btn p full" href="#/signup">Commencer gratuitement</a></div>'+
  '</div>';
}

/* ══════════════════════════════════════════════════════════
   HOME (logged in)
   ══════════════════════════════════════════════════════════ */
var prevHome=R.home;
R.home=function(){
  var probe=prevHome();
  if(probe&&(probe.indexOf('pk-welcome')>=0||probe.indexOf('Créer mon compte')>=0||probe.indexOf('pk-public-section')>=0||probe.indexOf('pk-guest')>=0)){
    return guestLanding();
  }

  var n=doneCount(),id=nextLesson(),l=L(id)||{title:'Leçon',month:1,week:1,day:1};
  var pct=Math.round(n/1.44);
  var name=(S.name||'').trim();
  var greet=name?('Bonjour, '+esc(name.split(' ')[0])):'Apprends l’anglais';
  var w=wordOfDay();
  var dailyDone=S.daily&&S.daily.d===todayYmd();
  var isPrem=P.isPrem&&P.isPrem();
  /* Continue → programme de la semaine d’abord, pas la leçon directe */
  var weekHref='#/week/'+(l.week||1);

  return ''+
  '<div class="pk-shell pk-home">'+
    '<header class="pk-home-hero">'+
      '<div class="pk-home-greet"><span class="pk-eyebrow">PK English</span><h1>'+greet+'</h1><p>6 mois · 24 semaines · 144 leçons</p></div>'+
      '<a class="pk-continue" href="'+weekHref+'" style="--mc:'+MC[(l.month||1)-1]+'">'+
        '<div class="pk-ring">'+ring(pct)+'<b>'+pct+'%</b></div>'+
        '<div class="pk-continue-txt">'+
          '<span class="pk-pill">Voir le programme</span>'+
          '<b>Semaine '+(l.week||1)+' · '+esc(l.title)+'</b>'+
          '<small>Mois '+l.month+' · puis leçon '+id+'</small>'+
        '</div><i class="pk-chev light">›</i>'+
      '</a>'+
    '</header>'+

    '<div class="pk-stats">'+
      '<div class="pk-stat"><b>'+n+'</b><span>Leçons</span></div>'+
      '<div class="pk-stat"><b>'+(S.xp||0)+'</b><span>Points XP</span></div>'+
      '<div class="pk-stat"><b>'+(S.streak||0)+'</b><span>Série</span></div>'+
    '</div>'+

    sectionTitle('Aujourd’hui')+
    '<div class="pk-daily">'+
      '<div class="pk-wotd"><span class="pk-list-ico" style="--c:#4338ca">'+ico('zap')+'</span><span class="pk-list-txt"><small>Mot du jour</small><b>'+esc(w[0])+'</b><small>'+esc(w[1])+'</small></span>'+(sb?sb(w[0]):'')+'</div>'+
      '<a class="pk-list-row pk-daily-chal" href="#/daily"><span class="pk-list-ico" style="--c:'+(dailyDone?'#16794c':'#f25c00')+'">'+(dailyDone?ico('check'):ico('target'))+'</span><span class="pk-list-txt"><b>Défi du jour</b><small>'+(dailyDone?'Terminé · '+(S.daily.p||0)+' %':'5 questions · ~2 min')+'</small></span><i class="pk-chev">›</i></a>'+
    '</div>'+

    sectionTitle('Accès rapide')+
    '<div class="pk-quick">'+
      [['#/tools','grid','#f25c00','Outils'],['#/games','game','#c2255c','Jeux'],['#/tests','file','#4338ca','Tests'],['#/path','book','#0b7a75','Cours']].map(function(q){
        return '<a class="pk-quick-item" href="'+q[0]+'"><span class="pk-quick-ico" style="--c:'+q[2]+'">'+ico(q[1])+'</span><b>'+q[3]+'</b></a>';
      }).join('')+
    '</div>'+

    '<a class="pk-cta-tools" href="#/tools"><span class="pk-cta-ico">'+ico('grid')+'</span><span class="pk-list-txt"><b>Tous les outils</b><small>Dictionnaire · Grammaire · Expressions</small></span><i class="pk-chev">›</i></a>'+
    '<a class="pk-banner pk-bepc" href="#/examens"><span class="pk-banner-ico">'+ico('file')+'</span><span class="pk-list-txt"><b>Pack Examens BEPC et BAC</b><small>Fiches, exercices, examen blanc</small></span><i class="pk-chev light">›</i></a>'+
    '<a class="pk-cta-tools pk-games-cta" href="#/games"><span class="pk-cta-ico" style="background:#fde8ef;color:#c2255c">'+ico('game')+'</span><span class="pk-list-txt"><b>Jeux d’apprentissage</b><small>Scramble, phrases, écoute, conversation</small></span><i class="pk-chev">›</i></a>'+

    sectionTitle('Outils essentiels','#/tools','Voir tout')+
    '<div class="pk-tool-grid">'+[
      ['irr','repeat','#d9480f','Verbes irréguliers'],['dict','search','#0b7a75','Dictionnaire'],
      ['expressions','msg','#2563eb','Expressions'],['reg','check','#2b8a3e','Verbes réguliers']
    ].map(function(t){return '<a class="pk-tool-card" href="#/tool/'+t[0]+'"><span class="pk-list-ico" style="--c:'+t[2]+'">'+ico(t[1])+'</span><b>'+t[3]+'</b></a>';}).join('')+'</div>'+

    '<a class="pk-banner" href="#/final"><span class="pk-banner-ico">'+ico('star')+'</span><span class="pk-list-txt"><b>Bilan & certificat</b><small>Examen final et attestation</small></span><i class="pk-chev light">›</i></a>'+
    (!isPrem?'<a class="pk-premium-cta" href="#/premium"><span class="pk-list-txt"><b>Débloquer Premium</b><small>Accès à vie · 2 000 F CFA</small></span><i class="pk-chev light">›</i></a>':'')+
    '<a class="pk-list-row pk-list-soft" href="#/share"><span class="pk-list-ico" style="--c:#4338ca">'+ico('share')+'</span><span class="pk-list-txt"><b>Partager l’application</b><small>Invite tes amis</small></span><i class="pk-chev">›</i></a>'+
  '</div>';
};


/* ══════════════════════════════════════════════════════════
   GAMES — professional architecture
   Flow: question → answer required → feedback → next
   ══════════════════════════════════════════════════════════ */
var GAME_LIST=[
  {id:'scramble',icon:'zap',color:'#d9480f',name:'Word Scramble',desc:'Remets les lettres dans le bon ordre.',need:0},
  {id:'sentence',icon:'list',color:'#4338ca',name:'Sentence Builder',desc:'Construis une phrase anglaise.',need:0},
  {id:'guess',icon:'search',color:'#0b7a75',name:'Guess the Word',desc:'Retrouve le mot d’après le sens.',need:12},
  {id:'listening',icon:'vol',color:'#2563eb',name:'Listening Challenge',desc:'Écoute et choisis la traduction.',need:24},
  {id:'conversation',icon:'msg',color:'#c2255c',name:'Real-Life Conversation',desc:'La réponse la plus naturelle.',need:36}
];

var _gameState={answered:false,ok:false};

function gameVocab(){
  var out=[];
  try{(D.lessons||[]).forEach(function(l){(l.vocab||[]).forEach(function(v){if(v&&v[0]&&v[1]&&/^[a-z][a-z -]{1,}$/i.test(v[0])&&v[0].split(' ').length===1)out.push({en:v[0],fr:v[1]});});});}catch(e){}
  return out.length?out:[{en:'student',fr:'étudiant'},{en:'teacher',fr:'professeur'},{en:'book',fr:'livre'},{en:'school',fr:'école'}];
}
function gamePick(){var a=gameVocab();return a[Math.floor(Math.random()*a.length)];}
function gameShuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function gameScramble(w){var a=w.split('');for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}if(a.join('')===w&&a.length>1)a.reverse();return a.join(' · ');}

var CONVO=[
  {q:'Someone says: “How are you today?”',opts:['I’m fine, thank you. And you?','I am 18 years old.','At the bus stop.'],a:0,why:'Réponse naturelle à une question sur ton état.'},
  {q:'You did not understand. What can you say?',opts:['Could you repeat that, please?','I am agree.','See you yesterday.'],a:0,why:'Formulation polie pour demander de répéter.'},
  {q:'You meet someone for the first time.',opts:['Nice to meet you.','I have hungry.','Good night morning.'],a:0,why:'Formule standard pour une première rencontre.'},
  {q:'You want to ask for directions.',opts:['Excuse me, could you tell me the way, please?','I want the direction yesterday.','Where you are go?'],a:0,why:'Demande de chemin polie et correcte.'},
  {q:'At a restaurant, the waiter asks: “Are you ready to order?”',opts:['Yes, I’ll have the chicken please.','I am 20 years old.','The weather is fine.'],a:0,why:'On commande le plat, on ne parle pas d’âge.'}
];

R.games=function(){
  var n=doneCount();
  var isPrem=P.isPrem&&P.isPrem();
  return '<div class="pk-shell pk-games">'+pageHead('Jeux','Réponds avant d’avancer · 1 question à la fois')+
    '<div class="pk-games-summary">'+
      '<div><b>'+n+'</b><span>leçons</span></div>'+
      '<div><b>'+(S.xp||0)+'</b><span>XP</span></div>'+
      '<div><b>'+GAME_LIST.filter(function(g){return isPrem||n>=g.need;}).length+'/'+GAME_LIST.length+'</b><span>ouverts</span></div>'+
    '</div>'+
    sectionTitle('Choisir un jeu')+
    listGroup(GAME_LIST.map(function(g){
      var locked=!isPrem&&n<g.need;
      return '<a class="pk-list-row'+(locked?' pk-locked':'')+'" href="'+(locked?'#/games':'#/game/'+g.id)+'">'+
        '<span class="pk-list-ico" style="--c:'+g.color+'">'+(locked?ico('lock'):ico(g.icon))+'</span>'+
        '<span class="pk-list-txt"><b>'+g.name+'</b><small>'+g.desc+(locked?' · Après '+g.need+' leçons':'')+'</small></span>'+
        (locked?'<span class="pk-val">🔒</span>':'<i class="pk-chev">›</i>')+'</a>';
    }).join(''))+
    '<p class="pk-footer">Chaque manche : lis la consigne → réponds → vois le corrigé → seulement ensuite « Question suivante ».</p>'+
  '</div>';
};

R.game=function(id){
  var n=doneCount();
  var meta=GAME_LIST.filter(function(g){return g.id===id;})[0];
  if(!meta)return R.games();
  if(!(P.isPrem&&P.isPrem())&&n<meta.need){
    return '<div class="pk-shell"><div class="pk-lock-panel"><h2>🔒 Jeu verrouillé</h2><p>Termine '+meta.need+' leçons pour débloquer « '+esc(meta.name)+' ».</p><a class="btn p full" href="#/path">Continuer le parcours</a></div></div>';
  }
  if(id==='sentence'){
    return '<div class="pk-shell">'+pageHead('Sentence Builder',meta.desc)+
      '<p class="mut">Construis des phrases anglaises à partir du français.</p>'+
      '<a class="btn p full" href="#/phrase-game">Commencer</a>'+
      '<a class="btn full" href="#/games">Tous les jeux</a></div>';
  }

  _gameState={answered:false,ok:false,id:id};
  var body='';

  if(id==='conversation'){
    var c=CONVO[Math.floor(Math.random()*CONVO.length)];
    _gameState.item=c;_gameState.mode='convo';
    body='<div class="pk-gq"><p class="pk-gq-label">Situation</p><h2>'+esc(c.q)+'</h2>'+
      '<div class="pk-gq-opts">'+c.opts.map(function(o,i){return '<button type="button" class="pk-gq-opt" data-g-answer="'+i+'">'+esc(o)+'</button>';}).join('')+'</div>'+
      '<div class="pk-gq-feedback" id="pkGameFb" hidden></div></div>';
  } else if(id==='scramble'){
    var w=gamePick();_gameState.item=w;_gameState.mode='scramble';
    body='<div class="pk-gq"><p class="pk-gq-label">Français</p><h2>'+esc(w.fr)+'</h2>'+
      '<p class="pk-scramble">'+esc(gameScramble(w.en))+'</p>'+
      '<input id="pkGameInput" class="pk-gq-input" placeholder="Tape le mot anglais" autocomplete="off" autocapitalize="off">'+
      '<button type="button" class="btn p full" id="pkGameCheck">Valider ma réponse</button>'+
      '<div class="pk-gq-feedback" id="pkGameFb" hidden></div></div>';
  } else if(id==='guess'){
    var w=gamePick();_gameState.item=w;_gameState.mode='guess';
    var opts=gameShuffle([w.en].concat(gameVocab().filter(function(x){return x.en!==w.en;}).slice(0,3).map(function(x){return x.en;})));
    body='<div class="pk-gq"><p class="pk-gq-label">Quel mot anglais ?</p><h2>'+esc(w.fr)+'</h2>'+
      '<div class="pk-gq-opts">'+opts.map(function(o){return '<button type="button" class="pk-gq-opt" data-g-text="'+esc(o)+'">'+esc(o)+'</button>';}).join('')+'</div>'+
      '<div class="pk-gq-feedback" id="pkGameFb" hidden></div></div>';
  } else {
    /* listening */
    var w=gamePick();_gameState.item=w;_gameState.mode='listening';
    var opts=gameShuffle([w.fr].concat(gameVocab().filter(function(x){return x.fr!==w.fr;}).slice(0,3).map(function(x){return x.fr;})));
    body='<div class="pk-gq"><p class="pk-gq-label">Écoute puis choisis</p>'+
      '<button type="button" class="btn p full" id="pkGameListen">▶ Écouter le mot</button>'+
      '<div class="pk-gq-opts" style="margin-top:12px">'+opts.map(function(o){return '<button type="button" class="pk-gq-opt" data-g-text="'+esc(o)+'">'+esc(o)+'</button>';}).join('')+'</div>'+
      '<div class="pk-gq-feedback" id="pkGameFb" hidden></div></div>';
  }

  return '<div class="pk-shell pk-game-play">'+pageHead(meta.name,meta.desc)+body+
    '<div class="pk-game-navigation pk-v13-game-nav">'+
      '<a class="btn" href="#/games">Tous les jeux</a>'+
      '<button type="button" class="btn p" id="pkGameNext" disabled title="Réponds d’abord">Question suivante</button>'+
    '</div>'+
    '<p class="pk-footer" id="pkGameHint">Choisis ou saisis une réponse pour débloquer la question suivante.</p>'+
  '</div>';
};

function gameShowFeedback(ok, correct, why){
  _gameState.answered=true;_gameState.ok=ok;
  var fb=document.getElementById('pkGameFb');
  if(fb){
    fb.hidden=false;
    fb.className='pk-gq-feedback '+(ok?'ok':'ko');
    fb.innerHTML=ok
      ?('<b>✓ Bonne réponse</b>'+(why?'<span>'+esc(why)+'</span>':''))
      :('<b>Pas encore</b><span>Réponse : <b>'+esc(correct)+'</b>'+(why?' — '+esc(why):'')+'</span>');
  }
  document.querySelectorAll('.pk-gq-opt, #pkGameCheck, #pkGameInput').forEach(function(b){b.disabled=true;});
  var next=document.getElementById('pkGameNext');
  if(next){next.disabled=false;next.title='Question suivante';}
  var hint=document.getElementById('pkGameHint');
  if(hint)hint.textContent=ok?'Bien joué — passe à la question suivante.':'Regarde la correction, puis continue.';
  if(ok){
    try{
      S.gameStats=S.gameStats||{};
      var key=(_gameState.id||'')+':'+((_gameState.item&&(_gameState.item.en||_gameState.item.q))||Math.random());
      if(!S.gameStats[key]){S.gameStats[key]=1;if(P.gain)P.gain(5);else{S.xp=(S.xp||0)+5;save();}}
      else save();
    }catch(e){}
  }
}

function bindGameUi(){
  if(!location.hash || location.hash.indexOf('#/game/')!==0)return;
  if(_gameState.bound)return;
  _gameState.bound=true;
  var listen=document.getElementById('pkGameListen');
  if(listen)listen.onclick=function(){if(_gameState.item)speakSmart(_gameState.item.en);};
  document.querySelectorAll('[data-g-answer]').forEach(function(b){
    b.onclick=function(){
      if(_gameState.answered)return;
      var c=_gameState.item;var i=+b.dataset.gAnswer;
      b.classList.add(i===c.a?'ok':'ko');
      gameShowFeedback(i===c.a, c.opts[c.a], c.why);
    };
  });
  document.querySelectorAll('[data-g-text]').forEach(function(b){
    b.onclick=function(){
      if(_gameState.answered)return;
      var c=_gameState.item;
      var correct=_gameState.mode==='guess'?c.en:c.fr;
      var ok=b.dataset.gText===correct;
      b.classList.add(ok?'ok':'ko');
      gameShowFeedback(ok, correct, _gameState.mode==='guess'?'Le mot correspond au sens.':'Associe le son à sa signification.');
    };
  });
  var check=document.getElementById('pkGameCheck');
  if(check)check.onclick=function(){
    if(_gameState.answered)return;
    var ans=((document.getElementById('pkGameInput')||{}).value||'').trim().toLowerCase();
    if(!ans){alert('Écris ta réponse avant de valider.');return;}
    var c=_gameState.item;
    gameShowFeedback(ans===c.en.toLowerCase(), c.en, 'Répète le mot à voix haute pour le mémoriser.');
  };
  var next=document.getElementById('pkGameNext');
  if(next)next.onclick=function(){
    if(!_gameState.answered){alert('Donne une réponse avant d’avancer.');return;}
    _gameState.bound=false;
    if(P.start)P.start();
  };
}


/* ══════════════════════════════════════════════════════════
   PATH
   ══════════════════════════════════════════════════════════ */
R.path=function(){
  var n=doneCount();
  var html='<div class="pk-shell pk-path">'+pageHead('Parcours','6 mois · 24 semaines · 144 leçons')+
    '<div class="pk-path-progress"><div class="pk-path-progress-bar"><i style="width:'+Math.round(n/1.44)+'%"></i></div><span>'+n+'/144</span></div>';
  for(var m=1;m<=6;m++){
    var weeksHtml='';
    for(var w=(m-1)*4+1;w<=m*4;w++){
      var doneW=0;
      try{doneW=(D.lessons||[]).filter(function(l){return l.week===w&&S.done[l.id];}).length;}catch(e){}
      var locked=w>4&&!(P.isPrem&&P.isPrem());
      var title=(D.plan&&D.plan[w-1]&&D.plan[w-1].title)||('Semaine '+w);
      weeksHtml+='<a class="pk-week-card'+(locked?' locked':'')+'" href="#/week/'+w+'">'+
        '<img src="img/semaine-'+(w<10?'0':'')+w+'.jpg" alt="" loading="lazy">'+
        '<div class="pk-week-body"><b>Semaine '+w+'</b><small>'+esc(title)+'</small>'+
        '<div class="pk-week-meta">'+(locked?'🔒 Premium':doneW+'/6 leçons')+'</div>'+
        '<div class="bar"><i style="width:'+Math.round(doneW/6*100)+'%"></i></div></div></a>';
    }
    html+='<div class="pk-month" style="--mc:'+MC[m-1]+'"><div class="pk-month-head"><i></i><h2>Mois '+m+'</h2></div><div class="pk-week-grid">'+weeksHtml+'</div></div>';
  }
  return html+'</div>';
};

/* ══════════════════════════════════════════════════════════
   WEEK = PROGRAMME (before lessons)
   ══════════════════════════════════════════════════════════ */
var prevWeek=R.week;
R.week=function(w){
  w=+w;
  var p=D.plan&&D.plan[w-1];
  var mo=Math.ceil(w/4);
  var lessons=(D.lessons||[]).filter(function(l){return l.week===w;});
  var doneW=lessons.filter(function(l){return S.done[l.id];}).length;
  if(!p)return prevWeek?prevWeek(w):'<p>Semaine introuvable</p>';

  var themes=(p.themes||[]).map(function(t){return '<li>'+esc(t)+'</li>';}).join('');
  var nextOpen=lessons.filter(function(l){return !S.done[l.id];})[0];

  return ''+
  '<div class="pk-shell pk-week">'+
    '<header class="pk-week-hero" style="--mc:'+MC[mo-1]+'">'+
      '<a class="pk-week-back" href="#/path">'+ico('left')+' Parcours</a>'+
      '<div class="pk-week-kicker">Mois '+mo+' · Semaine '+w+'</div>'+
      '<h1>'+esc(p.title)+'</h1>'+
      '<p>'+esc(p.grammar||'')+'</p>'+
      '<div class="pk-week-progress"><span>'+doneW+'/6 leçons</span><div class="bar"><i style="width:'+Math.round(doneW/6*100)+'%"></i></div></div>'+
    '</header>'+

    '<section class="pk-programme">'+
      '<h2>Au programme</h2>'+
      '<ul class="pk-programme-list">'+themes+'</ul>'+
      (p.grammar?'<div class="pk-programme-gram"><b>Grammaire</b><p>'+esc(p.grammar)+'</p></div>':'')+
    '</section>'+

    sectionTitle('Leçons de la semaine')+
    listGroup(lessons.map(function(l){
      var locked=l.locked&&!(P.isPrem&&P.isPrem());
      var done=!!S.done[l.id];
      return '<a class="pk-list-row'+(locked?' pk-locked':'')+'" href="'+(locked?'#/premium':'#/lesson/'+l.id)+'">'+
        '<span class="pk-list-ico" style="--c:'+(done?'#16794c':locked?'#5d6985':MC[mo-1])+'">'+(done?ico('check'):locked?ico('lock'):('<b class="pk-day-num">'+l.day+'</b>'))+'</span>'+
        '<span class="pk-list-txt"><b>'+esc(l.title)+'</b><small>Jour '+l.day+(locked?' · Premium':done?' · Terminée':'')+'</small></span>'+
        '<i class="pk-chev">›</i></a>';
    }).join(''))+

    (nextOpen&&!(nextOpen.locked&&!(P.isPrem&&P.isPrem()))
      ?'<a class="btn p full" style="margin-top:16px" href="#/lesson/'+nextOpen.id+'">Commencer la leçon '+nextOpen.id+' →</a>':'')+

    sectionTitle('Fin de semaine')+
    listGroup(
      listRow('#/review/'+w,'book','#0b7a75','Révision hebdomadaire','Revoir les points clés')+
      listRow('#/quiz/week/'+w,'target','#f25c00','Quiz de la semaine','Évaluer tes acquis')
    )+
  '</div>';
};

/* ══════════════════════════════════════════════════════════
   LESSON — starts with programme / objectives
   ══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════
   LESSON — programme first, sequential dialogue, stronger structure
   ══════════════════════════════════════════════════════════ */
var prevLesson=R.lesson;
R.lesson=function(id){
  id=+id;var l=L(id);
  if(!l)return prevLesson?prevLesson(id):'<p>Leçon introuvable</p>';
  var html=prevLesson(id);

  /* 1) Sequential dialogue: replace "Écouter tout" joined string with data-say-seq */
  if(l.dialogue&&l.dialogue.length){
    var lines=l.dialogue.map(function(x){return String(x).replace(/^[AB]:\s*/,'');});
    var seqAttr=esc(JSON.stringify(lines));
    html=html.replace(
      /data-say="[^"]*"([^>]*>)([^<]*Écouter tout le dialogue)/,
      'data-say-seq="'+seqAttr+'"$1$2'
    );
    /* also mark individual lines with slight pause class */
    html=html.replace(/class="dlg"/,'class="dlg pk-dlg-pro"');
  }

  /* 2) Programme + structure pédagogique en tête */
  if(html.indexOf('pk-lesson-programme')<0){
    var prog=''+
      '<section class="pk-lesson-programme">'+
        '<div class="pk-lesson-prog-head"><span class="pk-eyebrow">Programme de la leçon</span>'+
        '<a class="pk-prog-week-link" href="#/week/'+l.week+'">Semaine '+l.week+'</a></div>'+
        '<p class="pk-lesson-goal"><b>Objectif</b> — '+esc((l.goal||'').charAt(0).toUpperCase()+(l.goal||'').slice(1))+'</p>'+
        '<div class="pk-lesson-parts">'+
          '<span>1. Vocabulaire</span><span>2. Grammaire</span><span>3. Pratique</span><span>4. Oral</span>'+
        '</div>'+
        '<ol class="pk-lesson-steps">'+
          '<li>Lis et écoute le vocabulaire (répète à voix haute).</li>'+
          '<li>Étudie la règle de grammaire et les exemples.</li>'+
          '<li>Fais les exercices de pratique.</li>'+
          '<li>Entraîne-toi à l’oral (challenge + dialogue).</li>'+
        '</ol>'+
      '</section>';
    if(html.indexOf('class="lh"')>=0){
      var i=html.indexOf('class="lh"'), depth=0, started=false;
      for(var j=i;j<html.length;j++){
        if(html.slice(j,j+4)==='<div'){depth++;started=true;}
        if(html.slice(j,j+6)==='</div>'){depth--;if(started&&depth===0){html=html.slice(0,j+6)+prog+html.slice(j+6);break;}}
      }
    }else html=prog+html;
  }

  /* 3) Renfort structure : encadrés méthode sur grammaire / pratique si absents */
  if(html.indexOf('pk-study-tip')<0){
    html=html.replace(
      /(<div class="ltabs">)/,
      '<div class="pk-study-tip"><b>Méthode</b> — Ne passe à l’onglet suivant que lorsque tu peux expliquer la règle avec tes propres mots et citer 2 exemples.</div>$1'
    );
  }

  return html;
};

/* ══════════════════════════════════════════════════════════
   TOOLS / TESTS (keep previous structure)
   ══════════════════════════════════════════════════════════ */
R.tools=function(){
  var groups=[
    {title:'Bases de l’anglais',items:[['misc','grid','#0b7a75','Bases de l’anglais','Alphabet, nombres, jours, couleurs…']]},
    {title:'Grammaire',items:[['irr','repeat','#d9480f','Verbes irréguliers','Base, prétérit, participe'],['reg','check','#2b8a3e','Verbes réguliers','Règles du -ed'],['adj','layers','#4338ca','Adjectifs','Tous types'],['adv','zap','#0b7a75','Adverbes','Manière, temps…'],['pron','user','#c2255c','Pronoms','12 types'],['prep','layers','#7a4a00','Prépositions','Lieu, temps']]},
    {title:'Vocabulaire & expression',items:[['dict','search','#0b7a75','Dictionnaire','+3 000 entrées'],['expressions','msg','#2563eb','Expressions','+350 phrases'],['themes','book','#2b8a3e','Par thème','18 thèmes'],['toolbox','msg','#1b2a57','Boîte à outils','Phrases utiles']]},
    {title:'Référence',items:[['sheets','list','#c2255c','Fiches de grammaire','14 fiches']]}
  ];
  return '<div class="pk-shell">'+pageHead('Outils','Références et pratique')+
    groups.map(function(g){return sectionTitle(g.title)+listGroup(g.items.map(function(t){return listRow('#/tool/'+t[0],t[1],t[2],t[3],t[4]);}).join(''));}).join('')+
    sectionTitle('Évaluation & jeux')+
    listGroup(listRow('#/tests','file','#1b2a57','Tests','Niveaux et compétences')+listRow('#/examens','file','#d9480f','Pack BEPC et BAC','Examens blancs')+listRow('#/games','game','#c2255c','Jeux','Défis ludiques'))+
  '</div>';
};

var prevTests=R.tests;
R.tests=function(){
  var body='';
  try{body=prevTests.apply(this,arguments)||'';}catch(e){}
  body=body.replace(/<h1[^>]*>\s*Tests\s*<\/h1>/i,'');
  var lastPlace=S.lastPlacement;
  return '<div class="pk-shell pk-tests">'+
    pageHead('Tests & évaluations','Positionnement, compétences, examens et certificat')+
    '<div class="pk-test-hero"><div><b>Centre d’évaluation</b><p>Mesure ton niveau, entraîne chaque compétence, prépare BEPC/BAC et l’examen final.</p></div></div>'+
    sectionTitle('1. Évaluer mon niveau')+
    listGroup(
      listRow('#/assessment/diagnostic','target','#f25c00','Évaluer mon niveau (lecture + écrit)','Diagnostic ~20 min')+
      listRow('#/placement','layers','#4338ca','Test de niveau grammaire','30 questions · A1 / A2 / B1')+
      listRow('#/placement-pro','check','#0b7a75','Test CECRL A1–C1','28 questions progressives')+
      (lastPlace?('<div class="pk-list-row pk-list-static"><span class="pk-list-txt"><b>Dernier positionnement</b><small>'+esc(lastPlace.level)+' · '+lastPlace.pct+' %</small></span></div>'):'')
    )+
    sectionTitle('2. Épreuves complètes')+
    listGroup(
      listRow('#/assessment','file','#2563eb','Catalogue Reading & Writing','BEPC, BAC, sujets guidés')+
      listRow('#/assessment/final','star','#c2255c','Final Assessment','Critical thinking · B2–C1')+
      listRow('#/examens','file','#d9480f','Pack BEPC et BAC','Fiches, exercices, examen blanc')
    )+
    sectionTitle('3. Examen final & certificat')+
    listGroup(
      listRow('#/exam','target','#1b2a57','Examen final PK English','Après 87 leçons (60 %)')+
      listRow('#/final','star','#e0a100','Bilan & certificat','Projet, score et attestation')
    )+
    sectionTitle('4. Entraînement détaillé')+
    '<div class="pk-tests-body">'+body+'</div>'+
  '</div>';
};

/* ════
   PROFILE — WhatsApp style (photo, name, fields)
   ══════════════════════════════════════════════════════════ */
var prevMe=R.me;
R.me=function(){
  var base=prevMe.apply(this,arguments)||'';
  if(base.indexOf('pk-auth-card')>=0||(base.indexOf('#/login')>=0&&base.indexOf('Connecte')>=0)){
    return '<div class="pk-shell">'+pageHead('Profil')+base+'</div>';
  }

  /* Try to read values from existing form in base */
  function val(id,def){
    var re=new RegExp('id="'+id+'"[^>]*value="([^"]*)"');
    var m=base.match(re);
    if(m)return m[1];
    var re2=new RegExp('id="'+id+'"[^>]*>([^<]*)</textarea>');
    var m2=base.match(re2);
    return m2?m2[1]:(def||'');
  }
  function selected(id){
    var re=new RegExp('id="'+id+'"[\\s\\S]*?<option[^>]*value="([^"]*)"[^>]*selected');
    var m=base.match(re);
    if(m)return m[1];
    re=new RegExp('id="'+id+'"[\\s\\S]*?<option[^>]*selected[^>]*value="([^"]*)"');
    m=base.match(re);
    return m?m[1]:'';
  }

  var name=val('pkProfileName',S.name||'');
  var username=val('pkUsername','');
  var bio=val('pkBio','');
  var country=val('pkCountry','');
  var city=val('pkCity','');
  var whatsapp=val('pkProfileWhatsapp','');
  var goal=selected('pkGoal')||'communication';
  var level=selected('pkLevel')||'A1';
  var avatar='';
  var av=base.match(/pkAvatarPreview[\s\S]*?<img src="([^"]+)"/);
  if(av)avatar=av[1];
  var email='';
  var em=base.match(/<small>([^<]+@[^<]+)<\/small>/);
  if(em)email=em[1];
  var initial=(name||email||'P').trim().charAt(0).toUpperCase();
  var n=doneCount();
  var isPrem=P.isPrem&&P.isPrem();
  var levels=['Débutant','Élémentaire','Intermédiaire','Intermédiaire avancé','Avancé','Maîtrise'];
  var goals={communication:'Communiquer couramment',studies:'Études et examens',career:'Travail et carrière',travel:'Voyages',personal:'Développement personnel'};

  return ''+
  '<div class="pk-shell pk-profile-wa">'+
    /* WhatsApp-style identity header */
    '<form id="pkProfileForm" class="pk-wa-form">'+
      '<div class="pk-wa-header">'+
        '<label class="pk-wa-avatar" for="pkAvatarFile">'+
          '<span id="pkAvatarPreview" class="pk-wa-avatar-inner">'+(avatar?'<img src="'+esc(avatar)+'" alt="">':'<span>'+esc(initial)+'</span>')+'</span>'+
          '<span class="pk-wa-cam">'+ico('cam')+'</span>'+
          '<input id="pkAvatarFile" type="file" accept="image/png,image/jpeg,image/webp" hidden>'+
        '</label>'+
        '<h1 class="pk-wa-name">'+(esc(name)||'Ton nom')+'</h1>'+
        '<p class="pk-wa-status">'+(esc(email)||'Apprenant PK English')+'</p>'+
        '<p class="pk-wa-meta">'+n+'/144 leçons · '+(S.xp||0)+' XP · série '+(S.streak||0)+'</p>'+
      '</div>'+

      sectionTitle('Infos personnelles')+
      '<div class="pk-list pk-wa-fields">'+
        '<label class="pk-wa-field"><span>Nom</span><input id="pkProfileName" required maxlength="80" value="'+esc(name)+'" placeholder="Prénom et nom"></label>'+
        '<label class="pk-wa-field"><span>Nom d’utilisateur</span><input id="pkUsername" maxlength="24" pattern="[A-Za-z0-9_]{3,24}" value="'+esc(username)+'" placeholder="ex. pascal_kra"></label>'+
        '<label class="pk-wa-field"><span>Bio</span><textarea id="pkBio" maxlength="240" rows="2" placeholder="En quelques mots…">'+esc(bio)+'</textarea></label>'+
        '<label class="pk-wa-field"><span>Pays</span><input id="pkCountry" maxlength="60" value="'+esc(country)+'" placeholder="Côte d’Ivoire"></label>'+
        '<label class="pk-wa-field"><span>Ville</span><input id="pkCity" maxlength="60" value="'+esc(city)+'" placeholder="Yamoussoukro"></label>'+
        '<label class="pk-wa-field"><span>WhatsApp</span><input id="pkProfileWhatsapp" type="tel" value="'+esc(whatsapp)+'" placeholder="+225…"></label>'+
        '<label class="pk-wa-field"><span>Objectif</span><select id="pkGoal">'+
          Object.keys(goals).map(function(k){return '<option value="'+k+'"'+(goal===k?' selected':'')+'>'+goals[k]+'</option>';}).join('')+
        '</select></label>'+
        '<label class="pk-wa-field"><span>Niveau</span><select id="pkLevel">'+
          ['A1','A2','B1','B2','C1','C2'].map(function(x,i){return '<option value="'+x+'"'+(level===x?' selected':'')+'>'+x+' · '+levels[i]+'</option>';}).join('')+
        '</select></label>'+
      '</div>'+
      '<button class="btn p full" type="submit" id="pkSaveProfile" style="margin-top:14px">Enregistrer</button>'+
      '<div id="pkProfileMsg" class="pk-auth-msg" aria-live="polite"></div>'+
    '</form>'+

    sectionTitle('Réglages')+
    listGroup(
      listRow('#/settings','settings','#f25c00','Paramètres','Voix, notifications, apparence')+
      listRow('#/premium','star','#e0a100',isPrem?'Premium activé':'Premium','Accès à vie · 2 000 F CFA')+
      listRow('#/notifications','bell','#c2255c','Notifications','Rappels')+
      '<a class="pk-list-row" href="#" id="pkInstallApp" role="button"><span class="pk-list-ico" style="--c:#0b7a75">📲</span><span class="pk-list-txt"><b>Installer l’application</b><small>Sur l’écran d’accueil · hors ligne</small></span><i class="pk-chev">›</i></a>'
    )+
    sectionTitle('Apprentissage')+
    listGroup(
      listRow('#/path','book','#0b7a75','Parcours','Programme des cours')+
      listRow('#/tools','grid','#2563eb','Outils','Dictionnaire & grammaire')+
      listRow('#/games','game','#c2255c','Jeux','Défis ludiques')+
      listRow('#/tests','file','#4338ca','Tests','Évaluations')+
      listRow('#/examens','file','#d9480f','BEPC & BAC','Pack examens')+
      listRow('#/final','target','#1b2a57','Certificat','Bilan final')
    )+
    '<div class="pk-actions"><button class="btn full" id="pkLogout" type="button">Se déconnecter</button></div>'+
  '</div>';
};

/* SETTINGS + NOTIFICATIONS — keep compact */
R.settings=function(){
  var voice=S.voiceLocale||'en-US',rate=String(S.rate||0.9);
  var isDark=S.theme==='dark'||document.body.classList.contains('pk-dark');
  var fontScale=localStorage.getItem('pk-font-scale')||'100';
  var name=(S.name||'').trim()||'Apprenant';
  return '<div class="pk-shell"><header class="pk-set-head"><a href="#/me" class="pk-back">‹</a><h1>Paramètres</h1><span></span></header>'+
    '<a class="pk-set-profile" href="#/me"><span class="pk-avatar-lg sm">'+(name.charAt(0).toUpperCase())+'</span><span class="pk-list-txt"><b>'+esc(name)+'</b><small>Compte et photo</small></span><i class="pk-chev">›</i></a>'+
    sectionTitle('Préférences')+
    listGroup(
      '<button type="button" class="pk-list-row" id="pkFontBtn"><span class="pk-list-ico" style="--c:#2563eb">'+ico('aa')+'</span><span class="pk-list-txt"><b>Taille de police</b></span><span class="pk-val" id="pkFontVal">'+fontScale+'%</span></button>'+
      '<div class="pk-list-row pk-list-static"><span class="pk-list-ico" style="--c:#4338ca">'+ico('moon')+'</span><span class="pk-list-txt"><b>Mode sombre</b></span>'+toggle('pkDarkToggle',isDark)+'</div>'
    )+
    sectionTitle('Voix')+
    '<div class="pk-card"><label class="pk-field"><span>Accent</span><select id="pkVoiceLocale"><option value="en-US"'+(voice==='en-US'?' selected':'')+'>US</option><option value="en-GB"'+(voice==='en-GB'?' selected':'')+'>UK</option></select></label>'+
    '<label class="pk-field"><span>Vitesse</span><select id="pkVoiceRate"><option value="0.8"'+(rate==='0.8'?' selected':'')+'>Lente</option><option value="0.9"'+(rate==='0.9'?' selected':'')+'>Normale</option><option value="1"'+(rate==='1'?' selected':'')+'>Naturelle</option><option value="1.1"'+(rate==='1.1'?' selected':'')+'>Rapide</option></select></label>'+
    '<button type="button" class="btn full" id="pkVoiceTest">Écouter un exemple</button></div>'+
    sectionTitle('Application')+
    listGroup(listRow('#/premium','star','#f25c00','Premium','2 000 F CFA')+listRow('#/notifications','bell','#c2255c','Notifications','Rappels')+
      '<a class="pk-list-row" href="'+(cfg.whatsappGroupUrl||'#')+'" id="pkWaLink"><span class="pk-list-ico" style="--c:#25D366">'+ico('msg')+'</span><span class="pk-list-txt"><b>Groupe WhatsApp</b></span><i class="pk-chev">›</i></a>'+
      listRow('#/share','share','#4338ca','Partager','Inviter'))+
    sectionTitle('Données')+
    listGroup('<button type="button" class="pk-list-row pk-danger" id="pkResetProgress"><span class="pk-list-ico" style="--c:#b42318">'+ico('trash')+'</span><span class="pk-list-txt"><b>Effacer ma progression</b></span></button>')+
    '<p class="pk-footer">PK English · v13</p></div>';
};

R.notifications=function(){
  var n=(window.PKNotify&&PKNotify.prefs)?PKNotify.prefs():(S.notifications||{});
  var times=n.reminders||['08:00','13:00','20:00'];
  var perm=('Notification'in window)?Notification.permission:'unsupported';
  return '<div class="pk-shell pk-notif-page">'+
    '<header class="pk-set-head"><a href="#/settings" class="pk-back">‹</a><h1>Notifications</h1><span></span></header>'+
    '<p class="pk-page-sub" style="margin:0 0 14px">Rappels locaux pour le mot du jour, le défi et tes heures d’étude.</p>'+

    listGroup(
      '<div class="pk-list-row pk-list-static">'+
        '<span class="pk-list-ico" style="--c:#c2255c">'+ico('bell')+'</span>'+
        '<span class="pk-list-txt"><b>Notifications sur cet appareil</b><small id="pkNotifPermission">'+(
          perm==='granted'?'Autorisées':perm==='denied'?'Bloquées dans le navigateur':perm==='unsupported'?'Non supportées':'Non autorisées'
        )+'</small></span>'+
        '<button type="button" class="btn p sm" id="pkNotifEnable">'+(perm==='granted'?'Activées':'Autoriser')+'</button>'+
      '</div>'
    )+

    sectionTitle('Types de rappels')+
    listGroup(
      [['Mot du jour','Un nouveau mot anglais','wordEnabled'],
       ['Défi du jour','5 questions quotidiennes','challengeEnabled'],
       ['Rappels d’étude','Aux heures choisies','remindersEnabled']].map(function(x){
        return '<label class="pk-list-row pk-list-static"><span class="pk-list-txt"><b>'+x[0]+'</b><small>'+x[1]+'</small></span>'+
          toggle('np_'+x[2],n[x[2]]!==false)+'</label>';
      }).join('')
    )+

    sectionTitle('Horaires')+
    '<div class="pk-card pk-times">'+
      '<label class="pk-field"><span>Mot du jour</span><input type="time" id="np_wordTime" value="'+(n.wordTime||'07:00')+'"></label>'+
      '<label class="pk-field"><span>Défi du jour</span><input type="time" id="np_challengeTime" value="'+(n.challengeTime||'17:00')+'"></label>'+
      times.map(function(t,i){return '<label class="pk-field"><span>Rappel '+(i+1)+'</span><input type="time" id="np_r'+i+'" value="'+t+'"></label>';}).join('')+
    '</div>'+

    sectionTitle('Jours actifs')+
    '<div class="pk-card"><div class="pk-weekdays">'+
      ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'].map(function(d,i){
        return '<label><input type="checkbox" value="'+i+'" class="np_day" '+((n.days||[0,1,2,3,4,5,6]).indexOf(i)>=0?'checked':'')+'><span>'+d+'</span></label>';
      }).join('')+
    '</div></div>'+

    '<div class="pk-actions">'+
      '<button type="button" class="btn p full" id="npSave">Enregistrer les préférences</button>'+
      '<button type="button" class="btn full" id="npTest">Envoyer une notification de test</button>'+
    '</div>'+
    '<p class="pk-footer">Les rappels sont déclenchés quand l’application (ou l’onglet) est ouverte ou récente. Pour des alertes même app fermée, un service Push serveur (VAPID) est nécessaire.</p>'+
  '</div>';
};

function bindSettings(){
  var v=document.getElementById('pkVoiceLocale');if(v)v.onchange=function(){S.voiceLocale=v.value;save();};
  var r=document.getElementById('pkVoiceRate');if(r){r.value=String(S.rate||0.9);r.onchange=function(){S.rate=+r.value;save();};}
  var t=document.getElementById('pkVoiceTest');
  if(t)t.onclick=function(){try{var u=new SpeechSynthesisUtterance('Hello! Welcome to PK English.');u.lang=S.voiceLocale||'en-US';u.rate=S.rate||0.9;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}};
  var fontBtn=document.getElementById('pkFontBtn');
  if(fontBtn)fontBtn.onclick=function(){var scales=['90','100','110','120'],cur=localStorage.getItem('pk-font-scale')||'100',next=scales[(scales.indexOf(cur)+1)%scales.length];localStorage.setItem('pk-font-scale',next);document.documentElement.style.setProperty('--pk-font-scale',(next/100));var val=document.getElementById('pkFontVal');if(val)val.textContent=next+'%';};
  var dark=document.getElementById('pkDarkToggle');
  if(dark)dark.onchange=function(){document.body.classList.toggle('pk-dark',dark.checked);S.theme=dark.checked?'dark':'light';save();};
  var wa=document.getElementById('pkWaLink');
  if(wa){if(cfg.whatsappGroupUrl){wa.target='_blank';wa.rel='noopener';}else{wa.href=(window.PK&&PK.community&&PK.community.url())||'#/me';wa.target='_blank';wa.rel='noopener';}}
  var rst=document.getElementById('pkResetProgress');
  if(rst)rst.onclick=function(){if(!confirm('Effacer la progression ?'))return;S.done={};S.best={};S.ev={};S.lv={};S.hist=[];S.xp=0;S.streak=0;S.last='';save();if(P.stats)P.stats();location.hash='#/me';};
}
function bindNotifications(){
  if(window.PKNotify&&PKNotify.bindUi)PKNotify.bindUi();
  else{
    /* fallback minimal */
    var en=document.getElementById('pkNotifEnable');if(!en)return;
    function status(){var p=('Notification'in window)?Notification.permission:'unsupported';var el=document.getElementById('pkNotifPermission');if(el)el.textContent=p==='granted'?'Autorisées':p==='denied'?'Bloquées':'Non autorisées';en.textContent=p==='granted'?'Activées':'Autoriser';}
    status();
    en.onclick=async function(){if('Notification'in window){await Notification.requestPermission();status();if(Notification.permission==='granted'&&window.PK&&PK.S){PK.S.notifications=PK.S.notifications||{};PK.S.notifications.enabled=true;if(PK.save)PK.save();}}};
    var saveBtn=document.getElementById('npSave');
    if(saveBtn)saveBtn.onclick=function(){if(window.PKNotify)PKNotify.readFromDom();else alert('Enregistré.');};
    var test=document.getElementById('npTest');
    if(test)test.onclick=function(){if(window.PKNotify)PKNotify.test();};
  }
}

/* speak handled by sequential engine above */

var nav=document.getElementById('nav');
if(nav){
  nav.innerHTML=[['#/','home','Accueil','home'],['#/path','book','Cours','path'],['#/games','zap','Jeux','games'],['#/tests','file','Tests','tests'],['#/me','user','Profil','me']].map(function(x){
    return '<a href="'+x[0]+'" data-t="'+x[3]+'">'+ic(x[1])+'<small>'+x[2]+'</small></a>';
  }).join('');
}

var bar=document.getElementById('bar');
if(bar&&!bar.querySelector('.pk-guide-top')){
  bar.classList.add('pk-topbar-v13');
  var guide=document.createElement('a');guide.href='#/guide';guide.className='pk-guide-top';guide.textContent='Guide';bar.appendChild(guide);
}

var start=P.start;
P.start=function(){
  start();
  if(location.hash.indexOf('#/settings')===0)bindSettings();
  if(location.hash.indexOf('#/notifications')===0)bindNotifications();
  if(location.hash.indexOf('#/game/')===0){_gameState.bound=false;setTimeout(bindGameUi,0);}
  var fs=localStorage.getItem('pk-font-scale');if(fs)document.documentElement.style.setProperty('--pk-font-scale',(fs/100));
  if(S.theme==='dark')document.body.classList.add('pk-dark');
  else if(S.theme==='light')document.body.classList.remove('pk-dark');
  var k=(location.hash||'#/').replace(/^#\/?/,'').split('/')[0]||'home';
  var map={home:'home',games:'games',game:'games','phrase-game':'games',path:'path',month:'path',week:'path',lesson:'path',cards:'path',review:'path',tools:'home',tool:'home',tests:'tests',eval:'tests',quiz:'tests',examens:'tests',me:'me',settings:'me',notifications:'me',share:'me',premium:'me',final:'tests',exam:'tests',assessment:'tests',placement:'tests','placement-pro':'tests',lvl:'tests',guide:'home',daily:'home'};
  var t=map[k]||'home';
  document.querySelectorAll('#nav a').forEach(function(a){a.classList.toggle('on',a.dataset.t===t);});
};

if('serviceWorker'in navigator&&location.protocol.indexOf('http')===0){
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(function(reg){reg.update().catch(function(){});}).catch(function(){});
}

/* Re-render after all overrides */
if(P.start)P.start();
})();
