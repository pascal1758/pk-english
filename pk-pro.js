/* PK English — professional interface, personalisation and strengthened exam pack */
(function(){
'use strict';
var P=window.PK;if(!P)return;var R=P.R,S=P.S,D=P.D,app=P.app,esc=P.esc,ic=P.ic,ring=P.ring,shuffle=P.shuffle,norm=P.norm,back=P.back;

/* ---------- Design system & preferences ---------- */
S.prefs=S.prefs||{theme:S.theme||'system',accent:'teal',font:100,density:'comfortable',layout:'grid',nav:'bottom'};
var accents={teal:'#267568',blue:'#315E91',plum:'#73556F',slate:'#536273'};
function applyPrefs(){var p=S.prefs||{};var root=document.documentElement;root.setAttribute('data-theme',p.theme==='system'?'':p.theme);root.style.setProperty('--ac',accents[p.accent]||accents.teal);root.style.setProperty('--acs',p.accent==='teal'?'#eaf3f1':p.accent==='blue'?'#edf2f8':p.accent==='plum'?'#f4eff4':'#eff2f4');root.style.setProperty('--user-font',(p.font||100)+'%');document.body.setAttribute('data-density',p.density||'comfortable');document.body.setAttribute('data-layout',p.layout||'grid');document.body.setAttribute('data-nav',p.nav||'bottom');}
applyPrefs();
R.settings=function(){var p=S.prefs;return back('#/me','Profil')+'<div class="pro-head"><div class="eyebrow">PERSONNALISATION</div><h1>Paramètres</h1><p class="mut">Configure l’affichage et le confort de lecture.</p></div>'+
'<section class="pro-panel"><h3>Apparence</h3><label class="pro-label">Thème<select id="pTheme"><option value="system">Selon l’appareil</option><option value="light">Clair</option><option value="dark">Sombre</option></select></label><label class="pro-label">Couleur principale<select id="pAccent"><option value="teal">Vert pétrole</option><option value="blue">Bleu ardoise</option><option value="plum">Prune</option><option value="slate">Gris ardoise</option></select></label></section>'+
'<section class="pro-panel"><h3>Lecture et affichage</h3><label class="pro-label">Taille du texte <output id="fontOut">'+p.font+'%</output><input id="pFont" type="range" min="90" max="120" step="5" value="'+p.font+'"></label><label class="pro-label">Espacement<select id="pDensity"><option value="compact">Compact</option><option value="comfortable">Confortable</option><option value="spacious">Aéré</option></select></label><label class="pro-label">Disposition des outils<select id="pLayout"><option value="grid">Grille</option><option value="list">Liste</option></select></label><label class="pro-label">Navigation<select id="pNav"><option value="bottom">Barre inférieure</option><option value="top">Barre supérieure</option></select></label></section>'+
'<section class="pro-panel"><h3>Voix et apprentissage</h3><label class="pro-label">Vitesse de lecture<select id="pRate"><option value="0.7">Lente</option><option value="0.9">Normale</option><option value="1.1">Rapide</option></select></label><p class="mut">Les préférences sont enregistrées sur cet appareil. La progression reste conservée.</p><button class="btn" id="pReset">Réinitialiser les préférences</button></section>'+
'<section class="pro-panel"><h3>Données personnelles</h3><p class="mut">Sauvegarde ta progression dans un fichier ou restaure une sauvegarde précédente.</p><div class="row"><button class="btn grow" id="pExport">Exporter</button><label class="btn grow" for="pImport">Importer</label><input id="pImport" type="file" accept="application/json" hidden></div><div id="pMsg" class="mut" aria-live="polite"></div></section>';
};
function bindSettings(){var el=function(id){return document.getElementById(id)};if(!el('pTheme')||el('pTheme').dataset.bound)return;el('pTheme').dataset.bound='1';el('pTheme').value=S.prefs.theme;el('pAccent').value=S.prefs.accent;el('pFont').value=S.prefs.font;el('fontOut').textContent=S.prefs.font+'%';el('pDensity').value=S.prefs.density;el('pLayout').value=S.prefs.layout;el('pNav').value=S.prefs.nav;el('pRate').value=S.rate;
function update(){S.prefs.theme=el('pTheme').value;S.prefs.accent=el('pAccent').value;S.prefs.font=+el('pFont').value;S.prefs.density=el('pDensity').value;S.prefs.layout=el('pLayout').value;S.prefs.nav=el('pNav').value;S.theme=S.prefs.theme==='system'?'':S.prefs.theme;S.rate=+el('pRate').value;el('fontOut').textContent=S.prefs.font+'%';applyPrefs();P.save()}
['pTheme','pAccent','pFont','pDensity','pLayout','pNav','pRate'].forEach(function(id){el(id).addEventListener('change',update);el(id).addEventListener('input',id==='pFont'?update:function(){})});
 el('pReset').onclick=function(){S.prefs={theme:'system',accent:'teal',font:100,density:'comfortable',layout:'grid',nav:'bottom'};S.theme='';S.rate=.9;P.save();R.settings();app.innerHTML=R.settings();bindSettings();applyPrefs()};
 el('pExport').onclick=function(){var blob=new Blob([JSON.stringify({version:1,progress:{done:S.done,best:S.best,ev:S.ev,lv:S.lv,hist:S.hist,fav:S.fav,xp:S.xp,streak:S.streak,last:S.last,prefs:S.prefs,activity:S.activity,examHistory:S.examHistory,placementHistory:S.placementHistory,lastPlacement:S.lastPlacement},exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='pk-english-sauvegarde.json';a.click();URL.revokeObjectURL(a.href);el('pMsg').textContent='Sauvegarde exportée.'};
 el('pImport').onchange=function(e){var f=e.target.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){try{var o=JSON.parse(rd.result).progress||JSON.parse(rd.result);['done','best','ev','lv','hist','fav','xp','streak','last','prefs','activity','examHistory','placementHistory','lastPlacement'].forEach(function(k){if(o[k]!==undefined)S[k]=o[k]});P.save();applyPrefs();el('pMsg').textContent='Sauvegarde restaurée. Recharge la page pour actualiser toutes les statistiques.'}catch(_){el('pMsg').textContent='Fichier de sauvegarde invalide.'}};rd.readAsText(f)};
}
var oldRoute=P.start; // Keep the existing router and attach settings controls through a delegated event.
document.addEventListener('click',function(e){if(e.target.closest('#pReset')||e.target.closest('#pExport'))return;});
R.me=function(){return '<div class="pro-head"><div class="eyebrow">ESPACE PERSONNEL</div><h1>Mon profil</h1><p class="mut">Retrouve tes résultats et tes préférences.</p></div><section class="pro-panel"><div class="home-stats"><div><strong>'+S.xp+'</strong><span>Points XP</span></div><div><strong>'+S.streak+'</strong><span>Jours de suite</span></div><div><strong>'+Object.keys(S.done||{}).length+'</strong><span>Leçons terminées</span></div></div><a class="continue-row" href="#/settings"><span class="lesson-symbol">'+ic('tool')+'</span><span class="grow"><b>Paramètres et personnalisation</b><small>Thème, disposition, taille du texte, sauvegarde</small></span>'+ic('chev')+'</a><a class="continue-row" href="#/share"><span class="lesson-symbol">'+ic('share')+'</span><span class="grow"><b>Partager PK English</b><small>Inviter un autre apprenant</small></span>'+ic('chev')+'</a><a class="continue-row" href="#" id="pkInstallApp" onclick="event.preventDefault();window.PK_doInstallApp&&window.PK_doInstallApp()"><span class="lesson-symbol">📲</span><span class="grow"><b>Installer l’application</b><small>Sur l’écran d’accueil, utilisable hors ligne</small></span>'+ic('chev')+'</a><a class="continue-row" href="#/premium"><span class="lesson-symbol">'+ic('star')+'</span><span class="grow"><b>'+(P.isPrem&&P.isPrem()?'Accès Premium activé':'Découvrir Premium')+'</b><small>Contenus et parcours supplémentaires</small></span>'+ic('chev')+'</a></section><section class="pro-panel"><h3>Gestion des données</h3><p class="mut">Tu peux exporter ta progression depuis les paramètres. La suppression de la progression est irréversible.</p><button class="btn" id="rst">Effacer ma progression</button></section>'};

/* ---------- Professional dashboard ---------- */
R.home=function(){var n=Object.keys(S.done||{}).length,id=1;while(id<=144&&S.done[id])id++;if(id>144)id=144;var l=P.L(id),pct=Math.round(n/144*100),today=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
return '<div class="home-pro"><div class="home-top"><div><div class="eyebrow">'+esc(today.toUpperCase())+'</div><h1>Ton espace anglais</h1><p class="mut">Un pas régulier, des progrès durables.</p></div><a class="avatar-link" href="#/me" aria-label="Profil">'+ic('user')+'</a></div>'+
'<section class="progress-panel"><div class="progress-copy"><span class="eyebrow">PROGRESSION DU PARCOURS</span><strong>'+pct+'%</strong><span class="mut">'+n+' leçons terminées sur 144</span></div><div class="progress-track"><i style="width:'+pct+'%"></i></div><a class="primary-link" href="#/lesson/'+id+'">'+(n?'Reprendre':'Commencer')+' · Leçon '+id+' <span>→</span></a></section>'+
'<div class="home-stats"><div><strong>'+S.xp+'</strong><span>Points gagnés</span></div><div><strong>'+S.streak+'</strong><span>Jours de suite</span></div><div><strong>'+Object.keys(S.fav||{}).length+'</strong><span>Favoris</span></div></div>'+
'<div class="section-heading"><h2>Apprendre</h2><a href="#/path">Tout le parcours</a></div><a class="continue-row" href="#/lesson/'+id+'"><span class="lesson-symbol">'+ic('book')+'</span><span class="grow"><b>'+esc(l.title)+'</b><small>Leçon '+id+' · Mois '+l.month+' · Semaine '+l.week+'</small></span>'+ic('chev')+'</a>'+
'<div class="section-heading"><h2>Explorer les outils</h2><a href="#/tools">Voir tout</a></div><div class="quick-grid"><a href="#/tool/dict">'+ic('search')+'<b>Dictionnaire</b><small>Mots et définitions</small></a><a href="#/tool/expressions">'+ic('msg')+'<b>Expressions</b><small>Parler naturellement</small></a><a href="#/tests">'+ic('file')+'<b>Évaluations</b><small>Mesurer ton niveau</small></a><a href="#/examens">'+ic('layers')+'<b>Pack examens</b><small>BEPC et BAC</small></a></div>'+
'<div class="section-heading"><h2>Objectif du jour</h2></div><a class="daily-row" href="#/daily"><span>'+ic('target')+'</span><span class="grow"><b>Faire le défi quotidien</b><small>Quelques minutes pour entretenir tes acquis</small></span>'+ic('chev')+'</a></div>';
};

/* ---------- Stronger exam preparation: original exam-style content ---------- */
var Q=[];
function add(topic,level,q,a,w,e,kind){Q.push({topic:topic,level:level,q:q,a:a,w:w,e:e,kind:kind||'grammar'})}
/* V16 : questions supplémentaires (banques de l’entraînement par compétences) */
add("Grammaire essentielle","BEPC","I ___ a student.","am",["is","are","be"],"I s’emploie avec am.");
add("Grammaire essentielle","BEPC","She ___ in Abidjan.","lives",["live","living","lived"],"3e personne du singulier au présent : verbe + s.");
add("Grammaire essentielle","BEPC","They ___ my friends.","are",["is","am","be"],"They va avec are.");
add("Grammaire essentielle","BEPC","___ you speak English?","Do",["Does","Are","Is"],"Question au présent simple avec you : Do.");
add("Grammaire essentielle","BEPC","He ___ not like coffee.","does",["do","is","are"],"He + does not + base verbale.");
add("Grammaire essentielle","BEPC","This is ___ apple.","an",["a","the","any"],"Devant un son voyelle on emploie an.");
add("Grammaire essentielle","BEPC","We ___ football on Sundays.","play",["plays","playing","are play"],"We + base verbale.");
add("Grammaire essentielle","BEPC","There ___ three books on the table.","are",["is","am","be"],"Pluriel : there are.");
add("Grammaire essentielle","BEPC","My sister ___ two brothers.","has",["have","haves","is having"],"3e personne : has.");
add("Grammaire essentielle","BEPC","___ is your name?","What",["Who","Where","When"],"What is your name ? = Comment t’appelles-tu ?");
add("Grammaire essentielle","BEPC","She is ___ teacher.","a",["an","the","some"],"Un métier s’accompagne de a / an.");
add("Grammaire essentielle","BEPC","These ___ my shoes.","are",["is","am","be"],"These est pluriel.");
add("Grammaire essentielle","BEPC","He ___ to school every day.","goes",["go","going","gone"],"Habitude + he : goes.");
add("Grammaire essentielle","BEPC","What time ___ it?","is",["are","does","do"],"What time is it ?");
add("Grammaire essentielle","BEPC","I ___ a cat and two dogs.","have",["has","am","do"],"I have.");
add("Grammaire essentielle","BEPC","They ___ not at home.","are",["is","do","does"],"They are not.");
add("Grammaire essentielle","BEPC","___ she live here?","Does",["Do","Is","Are"],"She + Does + base verbale.");
add("Grammaire essentielle","BEPC","We don’t ___ rice on Monday.","eat",["eats","eating","to eat"],"Après don’t on garde la base verbale.");
add("Grammaire essentielle","BEPC","Look! The baby ___.","is sleeping",["sleeps","sleep","slept"],"Look ! indique une action en cours : présent continu.");
add("Grammaire essentielle","BEPC","My brother is ___ than me.","taller",["tall","more tall","tallest"],"Comparatif court : tall → taller.");
add("Grammaire essentielle","BEPC","I like ___ to music.","listening",["listen","listens","to listening"],"like + verbe en -ing.");
add("Grammaire essentielle","BEPC","Where ___ you from?","are",["is","do","does"],"Where are you from ?");
add("Grammaire essentielle","BEPC","She ___ breakfast at 7.","has",["have","is","does"],"Have = manger/prendre ; she → has.");
add("Grammaire essentielle","BEPC","That ___ my book.","is",["are","am","do"],"That is.");
add("Grammaire essentielle","BEPC","There ___ a pen on the desk.","is",["are","am","do"],"Singulier : there is.");
add("Grammaire essentielle","BEPC","Yesterday I ___ to the market.","went",["go","goes","going"],"Yesterday → prétérit : went.");
add("Grammaire essentielle","BEPC","He can ___ very well.","swim",["swims","swimming","to swim"],"Après can, base verbale sans to.");
add("Grammaire essentielle","BEPC","Please ___ the door.","close",["closes","closing","to closing"],"Impératif : base verbale.");
add("Grammaire essentielle","BEPC","My parents ___ in Yamoussoukro.","live",["lives","living","is live"],"Sujet pluriel : live.");
add("Grammaire essentielle","BEPC","I am ___ than my cousin. (young)","younger",["young","more young","youngest"],"Adjectif court : younger.");
add("Grammaire essentielle","BEPC","___ there a bank near here?","Is",["Are","Do","Does"],"Is there… ?");
add("Grammaire essentielle","BEPC","I ___ TV when you called.","was watching",["watched","watch","am watching"],"Action en cours dans le passé : past continuous.");
add("Grammaire essentielle","BEPC","She has lived here ___ 2019.","since",["for","from","during"],"since + point de départ.");
add("Grammaire essentielle","BEPC","He has lived here ___ five years.","for",["since","from","ago"],"for + durée.");
add("Grammaire essentielle","BEPC","If it rains, we ___ at home.","will stay",["stay","stayed","would stay"],"1er conditionnel : if + présent, will + base.");
add("Grammaire essentielle","BEPC","I’m going to ___ my cousin tomorrow.","visit",["visiting","visited","visits"],"going to + base verbale.");
add("Grammaire essentielle","BEPC","You ___ smoke here. It’s forbidden.","mustn’t",["don’t have to","needn’t","shouldn’t"],"mustn’t exprime l’interdiction.");
add("Grammaire essentielle","BEPC","She is the girl ___ won the prize.","who",["which","whose","where"],"who pour une personne sujet.");
add("Grammaire essentielle","BEPC","This is the car ___ I bought.","which",["who","whose","where"],"which pour une chose.");
add("Grammaire essentielle","BEPC","I have ___ finished my homework.","already",["yet","ago","still"],"already dans une phrase affirmative.");
add("Grammaire essentielle","BEPC","Have you finished ___?","yet",["already","since","ago"],"yet dans une question.");
add("Grammaire essentielle","BEPC","How ___ water do you drink?","much",["many","few","a few"],"Nom indénombrable : much.");
add("Grammaire essentielle","BEPC","How ___ students are in your class?","many",["much","little","a little"],"Nom dénombrable : many.");
add("Grammaire essentielle","BEPC","He ___ to Paris last year.","went",["has gone","goes","was going"],"Last year : prétérit.");
add("Grammaire essentielle","BEPC","They ___ dinner when I arrived.","were having",["had","have","are having"],"Action en cours quand une autre arrive.");
add("Grammaire essentielle","BEPC","I ___ my keys. I can’t find them.","have lost",["lost","was losing","lose"],"Résultat présent : present perfect.");
add("Grammaire essentielle","BEPC","She is ___ than her sister.","more intelligent",["intelligenter","most intelligent","intelligent"],"Adjectif long : more + adjectif.");
add("Grammaire essentielle","BEPC","It’s the ___ film I have ever seen.","best",["better","good","most good"],"Superlatif de good : best.");
add("Grammaire essentielle","BEPC","You ___ see a doctor. You look ill.","should",["must to","can to","would to"],"should donne un conseil.");
add("Grammaire essentielle","BEPC","He asked me ___ I was from.","where",["what","who","which"],"Discours indirect : where.");
add("Grammaire essentielle","BEPC","I used ___ football when I was a child.","to play",["playing","play","to playing"],"used to + base verbale.");
add("Grammaire essentielle","BEPC","She didn’t ___ the answer.","know",["knew","known","knows"],"Après didn’t : base verbale.");
add("Grammaire essentielle","BEPC","There isn’t ___ sugar.","any",["some","a","many"],"Négation : any.");
add("Grammaire essentielle","BEPC","Could you ___ me the way?","tell",["say","speak","talk"],"On tell somebody something.");
add("Grammaire essentielle","BEPC","I’m tired because I ___ all day.","have been working",["work","worked","am work"],"Durée jusqu’à maintenant : present perfect continuous.");
add("Grammaire essentielle","BEPC","The book ___ by a famous author.","was written",["wrote","is writing","has wrote"],"Voix passive : was written.");
add("Grammaire essentielle","BEPC","I’d rather ___ at home tonight.","stay",["to stay","staying","stayed"],"would rather + base verbale.");
add("Grammaire essentielle","BEPC","We’ve known each other ___ ten years.","for",["since","ago","during"],"for + durée.");
add("Grammaire essentielle","BEPC","If I ___ you, I would study more.","were",["am","will be","would be"],"Conseil irréel : If I were you.");
add("Grammaire essentielle","BEPC","He is ___ tall to reach the shelf.","too",["very","enough","so"],"too = trop (sens négatif).");
add("Grammaire essentielle","BEPC","She speaks English ___ than me.","better",["good","more good","best"],"Comparatif de well : better.");
add("Grammaire avancée","BAC","If I ___ rich, I would travel the world.","were",["am","will be","would be"],"Condition irréelle : if + prétérit (were).");
add("Grammaire avancée","BAC","If she had studied, she ___ the exam.","would have passed",["would pass","will pass","had passed"],"3e conditionnel : would have + participe passé.");
add("Grammaire avancée","BAC","I wish I ___ more time.","had",["have","will have","would have"],"wish + prétérit pour un regret présent.");
add("Grammaire avancée","BAC","By the time we arrived, the film ___.","had started",["started","has started","was start"],"Antériorité dans le passé : plus-que-parfait.");
add("Grammaire avancée","BAC","He suggested ___ a taxi.","taking",["to take","take","took"],"suggest + verbe en -ing.");
add("Grammaire avancée","BAC","She is used to ___ early.","getting up",["get up","got up","to get up"],"be used to + -ing.");
add("Grammaire avancée","BAC","The man ___ car was stolen called the police.","whose",["who","which","whom"],"whose exprime la possession.");
add("Grammaire avancée","BAC","He denied ___ the window.","breaking",["to break","break","broke"],"deny + -ing.");
add("Grammaire avancée","BAC","It’s high time we ___ home.","went",["go","will go","are going"],"It’s high time + prétérit.");
add("Grammaire avancée","BAC","Hardly ___ I sat down when the phone rang.","had",["have","did","was"],"Inversion après hardly : had I.");
add("Grammaire avancée","BAC","I’d rather you ___ smoke here.","didn’t",["don’t","won’t","not"],"would rather + sujet + prétérit.");
add("Grammaire avancée","BAC","The report ___ by Friday.","must be finished",["must finish","must be finishing","must has finished"],"Passif avec modal : must be + participe.");
add("Grammaire avancée","BAC","She asked if I ___ help.","needed",["need","will need","am needing"],"Concordance des temps au discours indirect.");
add("Grammaire avancée","BAC","He said he ___ the next day.","would come",["will come","comes","came"],"will devient would.");
add("Grammaire avancée","BAC","Despite ___ tired, he went on working.","being",["he was","to be","is"],"despite + -ing.");
add("Grammaire avancée","BAC","___ it was raining, we went out.","Although",["Despite","Because","So"],"although + sujet + verbe.");
add("Grammaire avancée","BAC","She works hard ___ she can pass.","so that",["so","because of","although"],"so that exprime le but.");
add("Grammaire avancée","BAC","He must ___ the house by now.","have left",["has left","leave","be leaving"],"Déduction sur le passé : must have + participe.");
add("Grammaire avancée","BAC","I regret ___ him the truth.","not telling",["not to tell","don’t tell","no telling"],"regret + -ing = regretter un acte passé.");
add("Grammaire avancée","BAC","Not only ___ late, but he also forgot the documents.","was he",["he was","he is","is he"],"Inversion après not only.");
add("Grammaire avancée","BAC","The more you practise, ___ you become.","the better",["better","the best","best"],"Structure the more… the better.");
add("Grammaire avancée","BAC","I look forward to ___ you.","seeing",["see","saw","to see"],"look forward to + -ing.");
add("Grammaire avancée","BAC","The meeting was put ___ because of the rain.","off",["out","away","up"],"put off = reporter.");
add("Grammaire avancée","BAC","We ran ___ milk, so I went to the shop.","out of",["off","away from","up"],"run out of = ne plus avoir.");
add("Grammaire avancée","BAC","Had I known, I ___ you.","would have told",["would tell","will tell","told"],"Inversion du 3e conditionnel.");
add("Grammaire avancée","BAC","She talks as if she ___ everything.","knew",["knows","will know","has known"],"as if + prétérit pour une situation irréelle.");
add("Grammaire avancée","BAC","The house ___ next year.","will be built",["will build","is building","builds"],"Passif futur.");
add("Grammaire avancée","BAC","He is said ___ a fortune.","to have made",["to make","making","made"],"Structure is said to have + participe.");
add("Grammaire avancée","BAC","No sooner had he left ___ it started to rain.","than",["when","that","then"],"no sooner… than.");
add("Grammaire avancée","BAC","We need someone ___ can speak French.","who",["whose","whom","which"],"who est sujet.");
add("Prépositions et verbes","BEPC","The book is ___ the table.","on",["in","at","to"],"Sur une surface : on.");
add("Prépositions et verbes","BEPC","She lives ___ Abidjan.","in",["on","at","to"],"Ville : in.");
add("Prépositions et verbes","BEPC","I get up ___ 6 o’clock.","at",["in","on","to"],"Heure précise : at.");
add("Prépositions et verbes","BEPC","My birthday is ___ May.","in",["on","at","to"],"Mois : in.");
add("Prépositions et verbes","BEPC","We don’t go to school ___ Sunday.","on",["in","at","to"],"Jour : on.");
add("Prépositions et verbes","BEPC","He comes ___ Ghana.","from",["of","to","at"],"come from = venir de.");
add("Prépositions et verbes","BEPC","Look ___ the picture.","at",["on","to","in"],"look at.");
add("Prépositions et verbes","BEPC","I’m listening ___ music.","to",["at","on","for"],"listen to.");
add("Prépositions et verbes","BEPC","The cat is ___ the box.","in",["on","at","of"],"À l’intérieur : in.");
add("Prépositions et verbes","BEPC","The school is next ___ the market.","to",["at","on","in"],"next to = à côté de.");
add("Prépositions et verbes","BEPC","She is ___ home.","at",["in","on","to"],"at home.");
add("Prépositions et verbes","BEPC","I go ___ school by bus.","to",["at","in","on"],"go to + lieu.");
add("Prépositions et verbes","BEPC","Thank you ___ your help.","for",["to","of","at"],"thank you for.");
add("Prépositions et verbes","BEPC","This gift is ___ you.","for",["to","at","of"],"for = pour.");
add("Prépositions et verbes","BEPC","I live ___ my parents.","with",["at","on","by"],"with = avec.");
add("Prépositions et verbes","BEPC","I’m afraid ___ spiders.","of",["from","at","to"],"afraid of.");
add("Prépositions et verbes","BEPC","She is good ___ maths.","at",["in","on","of"],"good at.");
add("Prépositions et verbes","BEPC","He is interested ___ music.","in",["on","at","for"],"interested in.");
add("Prépositions et verbes","BEPC","We arrived ___ the airport at noon.","at",["in","to","on"],"arrive at un lieu précis.");
add("Prépositions et verbes","BEPC","They arrived ___ Paris yesterday.","in",["at","to","on"],"arrive in une ville.");
add("Prépositions et verbes","BEPC","I’m waiting ___ the bus.","for",["to","at","of"],"wait for.");
add("Prépositions et verbes","BEPC","She depends ___ her parents.","on",["of","from","to"],"depend on.");
add("Prépositions et verbes","BEPC","It’s different ___ mine.","from",["of","to","with"],"different from.");
add("Prépositions et verbes","BEPC","He is married ___ a doctor.","to",["with","by","of"],"married to.");
add("Prépositions et verbes","BEPC","We travel ___ plane.","by",["with","on","in"],"by + moyen de transport.");
add("Prépositions et verbes","BEPC","We walked ___ the forest.","through",["across","between","against"],"through = à travers un milieu fermé.");
add("Prépositions et verbes","BEPC","The shop is open ___ 9 and 5.","between",["among","since","during"],"between deux limites.");
add("Prépositions et verbes","BEPC","She was born ___ 12 March 2005.","on",["in","at","by"],"Date précise : on.");
add("Prépositions et verbes","BEPC","The meeting is ___ Tuesday morning.","on",["in","at","by"],"On + jour (même avec morning).");
add("Prépositions et verbes","BEPC","I’m worried ___ the exam.","about",["of","at","for"],"worried about.");
add("Prépositions et verbes","BAC","I’m fed up ___ waiting.","with",["of","from","about"],"fed up with.");
add("Prépositions et verbes","BAC","She apologised ___ being late.","for",["of","about","to"],"apologise for.");
add("Prépositions et verbes","BAC","He insisted ___ paying.","on",["in","for","at"],"insist on.");
add("Prépositions et verbes","BAC","She’s addicted ___ her phone.","to",["on","of","with"],"addicted to.");
add("Prépositions et verbes","BAC","They congratulated him ___ his success.","on",["for","about","of"],"congratulate sb on.");
add("Prépositions et verbes","BAC","He succeeded ___ passing the exam.","in",["at","on","to"],"succeed in + -ing.");
add("Prépositions et verbes","BAC","I’m looking forward ___ the holidays.","to",["for","at","of"],"look forward to.");
add("Prépositions et verbes","BAC","We prevented him ___ leaving.","from",["of","to","against"],"prevent sb from + -ing.");
add("Prépositions et verbes","BAC","She’s proud ___ her son.","of",["for","about","at"],"proud of.");
add("Prépositions et verbes","BAC","He’s allergic ___ peanuts.","to",["of","with","from"],"allergic to.");
add("Prépositions et verbes","BAC","He is responsible ___ the damage.","for",["of","to","about"],"responsible for.");
add("Prépositions et verbes","BAC","She is jealous ___ her sister.","of",["from","about","to"],"jealous of.");
add("Prépositions et verbes","BAC","He was accused ___ stealing.","of",["for","with","about"],"accused of.");
add("Prépositions et verbes","BAC","It’s a matter ___ time.","of",["for","about","in"],"a matter of.");
add("Prépositions et verbes","BAC","___ my opinion, he is right.","In",["At","On","By"],"in my opinion.");
add("Prépositions et verbes","BAC","He did it ___ purpose.","on",["with","by","in"],"on purpose = exprès.");
add("Prépositions et verbes","BAC","I’m ___ charge of the project.","in",["on","at","under"],"in charge of = responsable de.");
add("Prépositions et verbes","BAC","We are ___ a hurry.","in",["on","at","with"],"in a hurry.");
add("Pronoms et relatifs","BEPC","___ am a student.","I",["Me","My","Mine"],"I est le pronom sujet.");
add("Pronoms et relatifs","BEPC","This is ___ book. (à moi)","my",["me","mine","I"],"my est un adjectif possessif devant le nom.");
add("Pronoms et relatifs","BEPC","She loves ___. (lui)","him",["he","his","himself"],"Complément d’objet : him.");
add("Pronoms et relatifs","BEPC","Give the book to ___. (à elle)","her",["she","hers","herself"],"Après to : pronom complément.");
add("Pronoms et relatifs","BEPC","___ are my friends. (ils)","They",["Them","Their","Theirs"],"They est le sujet.");
add("Pronoms et relatifs","BEPC","That bag is ___. (à toi)","yours",["you","your","yourself"],"yours s’emploie seul.");
add("Pronoms et relatifs","BEPC","Can you help ___? (nous)","us",["we","our","ours"],"Complément : us.");
add("Pronoms et relatifs","BEPC","Where is ___ mother? (ta)","your",["you","yours","yourself"],"your + nom.");
add("Pronoms et relatifs","BEPC","I can see ___. (eux)","them",["they","their","theirs"],"Complément : them.");
add("Pronoms et relatifs","BEPC","The dog wags ___ tail.","its",["it’s","it","his"],"its = son/sa pour un animal ou une chose.");
add("Pronoms et relatifs","BEPC","This is Pascal. ___ is a student.","He",["Him","His","Himself"],"He = sujet masculin.");
add("Pronoms et relatifs","BEPC","These are ___ shoes. (nos)","our",["we","us","ours"],"our + nom.");
add("Pronoms et relatifs","BEPC","Is this pen ___? (à toi)","yours",["your","you","yourself"],"yours seul, sans nom.");
add("Pronoms et relatifs","BEPC","She hurt ___ in the kitchen.","herself",["her","she","hers"],"Réfléchi : herself.");
add("Pronoms et relatifs","BEPC","___ is a cat. (c’est)","It",["They","He","We"],"It pour un animal ou une chose.");
add("Pronoms et relatifs","BEPC","I cut ___ with a knife.","myself",["me","my","mine"],"Réfléchi : myself.");
add("Pronoms et relatifs","BEPC","___ called you this morning. (quelqu’un)","Somebody",["Anybody","Nobody","Everybody"],"Somebody dans une affirmation.");
add("Pronoms et relatifs","BEPC","Is there ___ in the box?","anything",["something","nothing","everything"],"anything dans une question.");
add("Pronoms et relatifs","BEPC","He did it by ___.","himself",["him","his","he"],"by himself = tout seul.");
add("Pronoms et relatifs","BEPC","The house isn’t theirs. It’s ___.","ours",["our","we","us"],"ours = à nous.");
add("Pronoms et relatifs","BEPC","Everyone ___ happy today.","is",["are","am","be"],"Everyone prend un verbe au singulier.");
add("Pronoms et relatifs","BEPC","This is the man ___ I met yesterday.","whom",["whose","which","where"],"whom = complément personne.");
add("Pronoms et relatifs","BEPC","___ of the two bags is yours?","Which",["What","Who","Whose"],"Choix entre deux : which.");
add("Pronoms et relatifs","BEPC","I don’t know ___ phone this is.","whose",["who’s","who","which"],"whose = à qui.");
add("Pronoms et relatifs","BEPC","I have two sisters. ___ are teachers.","Both",["Either","Neither","Each"],"Both = les deux.");
add("Pronoms et relatifs","BEPC","You can choose ___ of them.","either",["neither","both","none"],"either = l’un ou l’autre.");
add("Pronoms et relatifs","BEPC","___ of them knows the answer. (aucun)","None",["Any","Some","All"],"None = aucun.");
add("Pronoms et relatifs","BEPC","The teacher gave ___ a gift. (à nous)","us",["we","our","ours"],"Complément après give.");
add("Pronoms et relatifs","BEPC","There is ___ in the room. It’s empty.","nobody",["anybody","somebody","everybody"],"nobody = personne.");
add("Pronoms et relatifs","BEPC","She is taller than ___. (moi)","me",["I","my","mine"],"Après than, on emploie souvent me.");
add("Pronoms et relatifs","BAC","Neither of the boys ___ here.","is",["are","were","be"],"Neither of + verbe au singulier (usage courant).");
add("Pronoms et relatifs","BAC","They blamed ___ for the mistake.","themselves",["them","their","theirs"],"Réfléchi : themselves.");
add("Pronoms et relatifs","BAC","One should respect ___ parents.","one’s",["his","their","your"],"One → one’s.");
add("Pronoms et relatifs","BAC","The girl ___ I spoke to is Ann.","whom",["whose","which","what"],"whom = personne complément.");
add("Pronoms et relatifs","BAC","There is nothing ___ I can do.","that",["what","who","whose"],"Après nothing : that.");
add("Pronoms et relatifs","BAC","I like both; ___ of them is fine.","either",["any","each other","ones"],"either = l’un ou l’autre.");
add("Pronoms et relatifs","BAC","Everything ___ he said was true.","that",["what","which","who"],"Après everything : that.");
add("Pronoms et relatifs","BAC","The woman, ___ husband is a pilot, lives next door.","whose",["who","whom","which"],"whose = dont le/la.");
add("Pronoms et relatifs","BAC","What I need ___ rest.","is",["are","be","were"],"What I need = sujet singulier.");
add("Pronoms et relatifs","BAC","Each of us ___ responsible.","is",["are","were","be"],"Each + verbe singulier.");
add("Pronoms et relatifs","BAC","Ann and Tom helped each ___.","other",["another","others","self"],"each other = l’un l’autre.");
add("Pronoms et relatifs","BAC","It is ___ who must decide. (toi)","you",["your","yours","yourself"],"Après It is : pronom.");
add("Pronoms et relatifs","BAC","The book, ___ cover is torn, is mine.","whose",["who","that","whom"],"whose + nom.");
add("Pronoms et relatifs","BAC","He has two cars, both of ___ are red.","which",["whom","whose","them"],"both of which.");
add("Pronoms et relatifs","BAC","Someone left ___ umbrella here.","their",["his or her","its","theirs"],"Their est accepté pour someone.");
// Grammar, tenses and aspect
add('Temps et aspects','BEPC','My brother usually ___ to school by bus.','goes',['go','is going','went'],'Une habitude régulière se met au présent simple.');
add('Temps et aspects','BEPC','Listen! Someone ___ at the door.','is knocking',['knocks','knocked','has knocked'],'Listen! signale une action en cours : present continuous.');
add('Temps et aspects','BEPC','We ___ the museum last Saturday.','visited',['have visited','visit','are visiting'],'Last Saturday appelle le prétérit.');
add('Temps et aspects','BAC','By the time we arrived, the film ___.','had started',['has started','started','was starting'],'L’action du film est antérieure à une autre action passée : past perfect.');
add('Temps et aspects','BAC','She has worked here ___ 2021.','since',['for','during','from'],'Since introduit le point de départ.');
add('Temps et aspects','BAC','If you heat ice, it ___.','melts',['will melt','melted','would melt'],'Vérité générale : if + present simple, present simple.');
add('Voix passive','BEPC','The classrooms ___ every morning.','are cleaned',['clean','is cleaned','were cleaning'],'Présent passif pluriel : are + participe passé.');
add('Voix passive','BAC','The new bridge ___ next year.','will be built',['will build','is building','has built'],'Futur passif : will be + participe passé.');
add('Voix passive','BAC','The report must ___ before Friday.','be submitted',['submitted','submit','be submit'],'Après un modal au passif : modal + be + participe passé.');
add('Discours rapporté','BAC','“I am tired,” she said. → She said that she ___ tired.','was',['is','has been','will be'],'Le présent devient généralement prétérit après un verbe introducteur au passé.');
add('Discours rapporté','BAC','“Where do you live?” he asked me. → He asked me where I ___.','lived',['do live','am living','will live'],'Une question indirecte adopte l’ordre sujet-verbe et le recul des temps.');
add('Conditionnels','BEPC','If it rains, we ___ at home.','will stay',['stayed','would stay','stay'],'First conditional : if + présent, will + base verbale.');
add('Conditionnels','BAC','If I had more time, I ___ another language.','would learn',['will learn','learned','would have learned'],'Second conditional : if + prétérit, would + base verbale.');
add('Conditionnels','BAC','If they had left earlier, they ___ the train.','would have caught',['will catch','would catch','had caught'],'Third conditional : if + past perfect, would have + participe passé.');
add('Relatives','BAC','The woman ___ called you is my aunt.','who',['which','whose','where'],'Who renvoie à une personne sujet.');
add('Relatives','BAC','This is the school ___ my mother teaches.','where',['which','who','whose'],'Where introduit un complément de lieu.');
add('Modaux','BEPC','You ___ wear a helmet when riding a motorbike.','must',['might','would','could'],'Must exprime une obligation forte.');
add('Modaux','BAC','You ___ have told me; I could have helped.','should',['must','can','may'],'Should have + participe passé exprime un reproche ou un conseil non suivi.');
add('Modaux','BAC','That ___ be the postman; he comes at this time every day.','must',['can’t','would','shouldn’t'],'Must exprime une déduction très probable.');
add('Connecteurs','BEPC','I was tired, ___ I finished my homework.','but',['because','so','although'],'But marque une opposition entre deux propositions.');
add('Connecteurs','BAC','The road was flooded. ___, the match was postponed.','Therefore',['Nevertheless','Meanwhile','Although'],'Therefore introduit une conséquence logique.');
add('Connecteurs','BAC','You will not improve ___ you practise regularly.','unless',['because','despite','whereas'],'Unless signifie “if not”.');
add('Quantité et comparaison','BEPC','There are ___ students in this class than in the other one.','fewer',['less','little','few'],'Fewer s’emploie avec un nom dénombrable pluriel.');
add('Quantité et comparaison','BAC','This is by far ___ solution we have considered.','the most practical',['more practical','most practical','the practical'],'Superlatif avec the most devant un adjectif long.');
add('Gérondif et infinitif','BAC','She suggested ___ the meeting until Monday.','postponing',['to postpone','postpone','postponed'],'Suggest est suivi du gérondif en -ing.');
add('Gérondif et infinitif','BAC','They decided ___ a new project.','to launch',['launching','launch','launched'],'Decide est suivi de to + base verbale.');
add('Prépositions et expressions','BEPC','The students are interested ___ science.','in',['on','at','for'],'Interested in est la construction correcte.');
add('Prépositions et expressions','BAC','He succeeded ___ solving the problem.','in',['at','to','for'],'Succeed est suivi de in + nom ou gérondif.');
add('Prépositions et expressions','BAC','The meeting was postponed ___ the manager was ill.','because',['because of','although','despite'],'Because introduit une proposition avec sujet et verbe.');
// Vocabulary, functions, transformations and error correction
add('Vocabulaire et fonctions','BEPC','A person who treats sick people is a ___.','doctor',['driver','carpenter','journalist'],'Doctor signifie médecin.');
add('Vocabulaire et fonctions','BEPC','“Could you open the window, please?” expresses ___.','a polite request',['a warning','a refusal','a promise'],'Could you…? est une demande polie.');
add('Vocabulaire et fonctions','BAC','The word “reliable” is closest in meaning to ___.','dependable',['careless','expensive','temporary'],'Reliable signifie digne de confiance, dependable.');
add('Vocabulaire et fonctions','BAC','The opposite of “scarce” is ___.','abundant',['rare','limited','insufficient'],'Scarce signifie rare ou insuffisant ; abundant est son contraire.');
add('Transformation','BEPC','Choose the correct question tag: You are a student, ___?','aren’t you',['are you','don’t you','isn’t it'],'Phrase affirmative avec are : tag négatif aren’t you.');
add('Transformation','BAC','Choose the correct inversion: Never ___ such a beautiful place.','have I seen',['I have seen','I saw','I had saw'],'Après Never en tête, inversion auxiliaire-sujet.');
add('Transformation','BAC','“Despite the rain, they played.” Choose the equivalent sentence.','Although it was raining, they played.',['Because it was raining, they played.','They played so it rained.','They did not play because of the rain.'],'Despite + nom correspond à although + proposition.');
add('Correction d’erreurs','BEPC','Choose the correct sentence.','She doesn’t like coffee.',['She don’t like coffee.','She doesn’t likes coffee.','She not like coffee.'],'Avec does not, le verbe principal reste à la base verbale.');
add('Correction d’erreurs','BAC','Choose the grammatically correct sentence.','Neither of the answers is correct.',['Neither of the answers are correct.','Neither answers is correct.','Neither of answers are correct.'],'Neither of + groupe pluriel prend généralement un verbe au singulier dans l’anglais formel.');
add('Correction d’erreurs','BAC','Choose the correct sentence.','I look forward to hearing from you.',['I look forward to hear from you.','I am looking forward hear from you.','I look forward hearing from you.'],'Dans look forward to, to est une préposition suivie du gérondif.');
add('Prépositions et expressions','BEPC','We arrived ___ the airport at 6 a.m.','at',['in','on','to'],'On arrive at un point précis : at the airport.');
add('Vocabulaire et fonctions','BAC','“To postpone” means to ___.','delay',['cancel forever','speed up','approve'],'Postpone signifie reporter à plus tard.');
add('Vocabulaire et fonctions','BAC','Choose the best response: “I’m sorry I’m late.”','That’s all right.',['You are welcome.','Same to you.','Congratulations.'],'That’s all right est une réponse naturelle à des excuses.');
add('Temps et aspects','BAC','I wish I ___ speak English more fluently.','could',['can','will','have'],'Wish + prétérit/modal passé exprime un souhait présent irréel.');
add('Modaux','BAC','You ___ smoke here; it is forbidden.','mustn’t',['don’t have to','couldn’t have','might not'],'Mustn’t exprime une interdiction.');
add('Connecteurs','BEPC','He studied hard ___ pass the examination.','in order to',['because','although','unless'],'In order to exprime le but et est suivi de la base verbale.');
add('Relatives','BAC','The student ___ project won the prize is in my class.','whose',['who','which','whom'],'Whose exprime la possession.');
add('Quantité et comparaison','BAC','There is ___ information in this report to make a decision.','enough',['many','few','several'],'Information est indénombrable ; enough se place avant le nom.');
add('Gérondif et infinitif','BAC','I am used to ___ up early.','getting',['get','got','to get'],'Be used to + nom ou gérondif : to est une préposition.');
add('Transformation','BAC','Change into reported speech: “We have finished,” they said.','They said they had finished.',['They said they have finished.','They said we finished.','They told they had finish.'],'Present perfect recule généralement au past perfect au discours rapporté.');
add('Correction d’erreurs','BAC','Choose the correct sentence.','If I were you, I would apologise.',['If I was you, I will apologise.','If I am you, I would apologise.','If I were you, I will apologised.'],'Conseil hypothétique : If I were you, I would + base verbale.');


add('Temps et aspects','BEPC','My parents ___ in Yamoussoukro.','live',['lives','living','are live'],'Avec un sujet pluriel, on emploie live au présent simple.');
add('Temps et aspects','BEPC','She ___ her homework every evening.','does',['do','is do','doing'],'À la troisième personne du singulier, do devient does.');
add('Voix passive','BEPC','English ___ in many countries.','is spoken',['speaks','is speaking','spoke'],'Présent passif : is + participe passé.');
add('Conditionnels','BEPC','If you study hard, you ___ good marks.','will get',['got','would got','gets'],'First conditional : if + présent, will + base verbale.');
add('Modaux','BEPC','You ___ be quiet in the library.','should',['might to','must to','can to'],'Should exprime un conseil ou une règle attendue.');
add('Connecteurs','BEPC','I stayed at home ___ I was ill.','because',['but','so that','although'],'Because introduit la cause.');
add('Quantité et comparaison','BEPC','There isn’t ___ milk in the bottle.','much',['many','a few','several'],'Much s’emploie avec un nom indénombrable.');
add('Prépositions et expressions','BEPC','My birthday is ___ 12 June.','on',['at','in','by'],'On s’emploie avec les jours et dates précises.');
add('Vocabulaire et fonctions','BEPC','“How about going to the cinema?” is a ___.','suggestion',['complaint','warning','apology'],'How about + gérondif sert à proposer une activité.');
add('Correction d’erreurs','BEPC','Choose the correct sentence.','They went to school yesterday.',['They go to school yesterday.','They did went to school yesterday.','They have go to school yesterday.'],'Yesterday appelle le prétérit ; après did, le verbe reste à la base verbale.');
add('Transformation','BEPC','Change into the negative: “She likes tea.”','She does not like tea.',['She do not likes tea.','She not likes tea.','She does not likes tea.'],'À la forme négative, does not est suivi de la base verbale.');

var passages=[
{title:'A community library in Koudougou',level:'BEPC',text:'For many years, the young people of Koudougou had no quiet place to read after school. In 2023, a group of volunteers renovated an unused room and turned it into a small community library. Families donated books, while local teachers organised reading sessions every Wednesday. The library is open three afternoons a week. Its main goal is not to replace school, but to help pupils develop the habit of reading and learn how to work independently.',qs:[['What problem did young people face?','They had no quiet place to read.',['They had no school.','They had no teachers.','They had no computers.']],['Who renovated the room?','A group of volunteers.',['The government alone.','A group of tourists.','The pupils’ parents only.']],['When are reading sessions organised?','Every Wednesday.',['Every Monday.','Every Friday.','Every afternoon.']],['What is the library’s main goal?','To encourage reading and independent learning.',['To replace schools.','To sell books.','To organise sports events.']]]},
{title:'Young people and urban transport',level:'BAC',text:'In many growing cities, travelling to school or work takes longer than it did ten years ago. Traffic congestion increases fuel consumption and makes daily journeys stressful. Some cities are responding by improving public transport, creating safe walking routes and encouraging cycling. These measures require investment and careful planning. However, transport experts argue that lasting progress also depends on citizens: respecting traffic rules, sharing vehicles when possible and choosing practical alternatives for short journeys.',qs:[['What is one consequence of traffic congestion?','Higher fuel consumption.',['Lower school attendance only.','More public parks.','Less demand for transport.']],['Which measure is mentioned in the text?','Creating safe walking routes.',['Closing all bus stations.','Removing traffic rules.','Building private airports.']],['What does “lasting progress” mean here?','Improvement that continues over time.',['A temporary change.','A rapid journey.','A financial loss.']],['According to the text, who contributes to progress?','Both authorities and citizens.',['Only transport experts.','Only drivers.','Only students.']]]},
{title:'An internship that changed a student’s plans',level:'BAC',text:'When Amina began her internship at a small engineering office, she expected to spend most of her time observing. Instead, her supervisor gradually entrusted her with practical tasks: checking measurements, organising field notes and preparing short reports. She made mistakes at first, but the team encouraged her to explain her reasoning and verify each result. By the end of the internship, Amina had become more confident. She also understood that technical knowledge must be combined with communication, accuracy and professional responsibility.',qs:[['What did Amina expect at the beginning?','To observe most of the time.',['To manage the office.','To teach the team.','To work abroad immediately.']],['Which task did she perform?','Organising field notes.',['Designing a new city.','Recruiting staff.','Repairing vehicles.']],['How did the team respond to her mistakes?','They encouraged her to explain and verify.',['They dismissed her immediately.','They ignored every mistake.','They stopped giving her tasks.']],['What lesson did she learn?','Technical skills must be combined with other professional skills.',['Only speed matters at work.','Communication is unnecessary.','Internships are only observation.']]]},
{title:'The value of reliable information',level:'BAC',text:'Social media allows information to travel quickly, but speed does not guarantee accuracy. A photograph may be old, a quotation may be taken out of context, and a headline may exaggerate what an article actually says. Before sharing a message, readers should identify its original source, check its date and compare it with independent reports. This habit takes time, yet it protects individuals and communities from rumours and poor decisions.',qs:[['What is the central idea?','Fast information is not always accurate.',['Social media should be banned.','Photographs are always false.','Headlines are more reliable than articles.']],['What should readers check?','The source and the date.',['The number of comments only.','The colour of the website.','The length of the headline only.']],['What does “out of context” suggest?','Presented without the surrounding information.',['Translated into another language.','Published at the right time.','Written by an expert.']],['Why is verification useful?','It helps prevent rumours and poor decisions.',['It makes messages spread faster.','It removes the need to read.','It guarantees popularity.']]]}
,{title:'A school garden project',level:'BEPC',text:'Last term, the pupils of Green Hill School started a small garden behind their classrooms. Their science teacher showed them how to prepare the soil and water young plants. Each class takes care of the garden on a different day. The pupils grow tomatoes, onions and lettuce. They use some vegetables in the school canteen and give the rest to families in the neighbourhood. The project teaches teamwork and respect for the environment.',qs:[['When did the project start?','Last term.',['Last year.','During the holidays.','Next month.']],['Who helped the pupils?','Their science teacher.',['The school doctor.','A bus driver.','A shopkeeper.']],['What do the pupils grow?','Tomatoes, onions and lettuce.',['Rice and maize only.','Apples and oranges.','Coffee and cocoa.']],['What does the project teach?','Teamwork and respect for the environment.',['How to sell computers.','How to build roads.','How to travel abroad.']]]}
,{title:'Preparing for a school competition',level:'BEPC',text:'A group of students decided to take part in an English competition. They met twice a week after classes to practise pronunciation, learn new vocabulary and prepare a short presentation. Their English teacher helped them organise their ideas, but the students did most of the work themselves. On the day of the competition, they were nervous. They spoke clearly, answered the questions and finished in second place. They were pleased because they had improved through regular practice.',qs:[['Why did the students meet after classes?','To prepare for an English competition.',['To organise a football match.','To sell books.','To plan a holiday.']],['How often did they practise?','Twice a week.',['Every day.','Once a month.','Only on Sundays.']],['Who did most of the preparation?','The students themselves.',['Their parents.','The head teacher.','The judges.']],['Why were they pleased?','They had improved through regular practice.',['They won first place.','They did not answer questions.','They missed the competition.']]]}

];
var writing=[
{title:'BEPC — A letter to a friend',level:'BEPC',task:'Write a letter (120–150 words) to a friend who wants to improve their English. Explain three practical activities they can do every week and encourage them to remain consistent.',plan:'Opening and purpose → three realistic suggestions with examples → encouragement → closing formula.',rubric:['Respect the letter format and the recipient','Answer all parts of the task','Use present simple and future forms accurately','Organise ideas with first, then, finally, because','Check spelling, punctuation and word count'],model:'Dear Koffi,\nI was happy to hear that you want to improve your English. I think you should practise a little every day. First, read a short text and write down five useful words. Then, listen to a short conversation and repeat the sentences aloud. Finally, write a few lines about your day. You can also practise with a friend twice a week. Do not worry about making mistakes because they are part of learning. If you remain patient and regular, you will make progress.\nBest wishes,\nA friend'},
{title:'BEPC — Describing a memorable day',level:'BEPC',task:'Write a paragraph (100–130 words) about a memorable day at school. Say when it happened, what you did, who was with you and why you remember it.',plan:'Topic sentence → events in chronological order → feelings → concluding sentence.',rubric:['Use the past simple consistently','Include time expressions','Describe at least two events','Use linking words','Check agreement and verb forms'],model:'Last year, our school organised a cultural day. The event took place on a Friday morning. My classmates and I arrived early to prepare our stand. We presented traditional food, music and clothes from different regions. Many parents came to visit us, and our teachers congratulated the students. I felt proud because we worked together and learned from one another. It was a special day that I will always remember.'},
{title:'BAC — Essay: Education and employment',level:'BAC',task:'Write an argumentative essay (220–260 words): “A good education is the most important condition for getting a good job.” Discuss this statement and give your opinion.',plan:'Introduction: explain the issue and state a position → paragraph 1: qualifications and knowledge → paragraph 2: experience, attitude and skills → conclusion with balanced opinion.',rubric:['Clear introduction and thesis','Two developed arguments with examples','Relevant counterargument or qualification','Logical paragraphing and connectors','Accurate grammar and varied vocabulary','Conclusion answers the question'],model:'Education plays an important role in professional success because it provides knowledge, qualifications and the ability to solve problems. However, a diploma alone does not guarantee employment. Employers also value practical experience, communication, reliability and the ability to work with others. For example, an internship can help a student apply classroom knowledge and understand workplace expectations. In my opinion, education is a strong foundation, but it must be combined with practical skills and a responsible attitude. A successful candidate continues learning throughout their career.'},
{title:'BAC — Formal email: Request for information',level:'BAC',task:'Write a formal email (180–220 words) to the director of a training centre. Ask for information about an English course: schedule, fees, entry requirements and certificate.',plan:'Subject line → formal greeting → purpose → four precise questions → polite closing.',rubric:['Use an appropriate formal register','State the purpose immediately','Ask clear and complete questions','Use polite modal forms','Use paragraphs and a formal closing'],model:'Subject: Request for information about the English course\nDear Sir or Madam,\nI am writing to request further information about your English course. I would be grateful if you could tell me the days and times of the classes. I would also like to know the total fees and whether payment can be made in instalments. Could you please explain the entry requirements? Finally, I would appreciate information about the certificate awarded at the end of the programme.\nThank you for your time and assistance. I look forward to your reply.\nYours faithfully,'},
{title:'BAC — Report: Improving the school environment',level:'BAC',task:'Write a report (200–240 words) for your head teacher suggesting practical ways to improve cleanliness and student participation at school.',plan:'Title and purpose → current situation → findings or problems → recommendations → short conclusion.',rubric:['Use a suitable report structure','Describe problems objectively','Give at least three feasible recommendations','Explain expected benefits','Use formal and precise language'],model:'Report on Improving the School Environment\nPurpose: This report suggests measures to improve cleanliness and student participation.\nCurrent situation: Some classrooms are not cleaned regularly, and waste bins are not always used. Students also have few opportunities to contribute ideas.\nRecommendations: First, the school should place clearly labelled bins in busy areas. Second, each class could organise a weekly cleaning rota. Third, a student committee could collect suggestions and report problems to the administration. Short awareness sessions would explain why these actions matter.\nConclusion: These low-cost measures could create a cleaner environment and encourage students to take responsibility.'},
{title:'BAC — Argumentative essay: Technology at school',level:'BAC',task:'Write an essay (220–260 words): “Digital technology improves learning, but it can also distract students.” Discuss both sides and give your opinion.',plan:'Introduction → benefits with examples → risks with examples → balanced personal position and conclusion.',rubric:['Discuss both sides fairly','Use concrete examples','Use contrast and cause-effect connectors','Avoid repetition','Conclude with a clear personal position'],model:'Digital technology has changed the way students access information. Online dictionaries, educational videos and learning platforms can make lessons more accessible. Students can review a difficult explanation and practise at their own pace. Nevertheless, phones and social networks may distract learners, especially when notifications interrupt their concentration. In addition, not every online source is reliable. I believe technology is useful when it serves a clear learning objective. Students should choose trustworthy resources, limit distractions and combine digital activities with reading, discussion and practical work.'}
];
function mergePack(){var oldPack=D.pack||(D.pack={});if(oldPack.__proMerged)return;var seen={};(oldPack.qs||[]).forEach(function(q){seen[q.q]=1});Q.forEach(function(q){if(!seen[q.q]){(oldPack.qs||(oldPack.qs=[])).push(q);seen[q.q]=1}});oldPack.texts=passages;oldPack.writing=writing;oldPack.fiches=(oldPack.fiches||[]).filter(function(f){return !f.locked});oldPack.fiches=oldPack.fiches.concat([
{t:'Méthode : analyser une consigne',r:'Repère le verbe de consigne (describe, explain, compare, discuss, argue). Souligne le sujet, le destinataire, le type de texte, la longueur demandée et les points obligatoires.',ex:['Describe = donner des caractéristiques et des détails.','Explain = montrer les raisons ou le fonctionnement.','Discuss = examiner plusieurs aspects avant de conclure.'],p:'Ne réponds pas seulement au thème général : traite chaque élément demandé.'},
{t:'Méthode : réussir une compréhension écrite',r:'Lis d’abord le titre et les questions. Fais une première lecture pour comprendre l’idée générale, puis une seconde pour repérer les informations. Réponds avec des phrases complètes lorsque la consigne le demande.',ex:['Main idea = idée principale.','According to the text = réponse fondée sur le texte.','Give a reason = fournir une justification.'],p:'N’ajoute pas une information qui n’est pas soutenue par le texte.'},
{t:'Méthode : construire un paragraphe argumentatif',r:'Un paragraphe efficace contient une idée directrice, une explication, un exemple précis et une phrase de liaison vers la suite.',ex:['Firstly, education develops useful skills.','For example, an internship gives practical experience.','As a result, students understand workplace expectations.'],p:'Une liste d’idées sans explication ni exemple ne constitue pas un argument développé.'},
{t:'Méthode : relire et corriger',r:'Garde quelques minutes pour vérifier les temps, les accords, les articles, les prépositions, l’ordre des mots, l’orthographe et la ponctuation. Vérifie aussi que tu as respecté le nombre de mots.',ex:['She doesn’t work (pas “doesn’t works”).','They have lived here for two years.','I am interested in learning English.'],p:'Ne change pas une phrase correcte au dernier moment sans raison.'}
]);oldPack.n={fiches:oldPack.fiches.length,qs:oldPack.qs.length,texts:passages.length,writing:writing.length};oldPack.__proMerged=true;}
mergePack();
function packQuiz(list,title,backTo,redo,grade){var qs=shuffle(list).map(function(q){return {k:'mcq',t:q.kind==='reading'?'read':'exam',ctx:q.ctx,ctxTitle:q.ctxTitle,q:q.q,a:q.a,o:shuffle([q.a].concat(q.w||[])),e:q.e}});return P.run({title:title,qs:qs,back:backTo,redo:redo,onDone:function(p,k){if(grade){var score=(p/5).toFixed(1);app.insertAdjacentHTML('beforeend','<section class="pro-panel exam-result"><div class="eyebrow">RÉSULTAT</div><div class="grade">'+score+' / 20</div><b>'+(p>=70?'Niveau satisfaisant':p>=50?'Résultat à consolider':'Révisions nécessaires')+'</b><p class="mut">'+p+' % de réussite. Consulte les explications, puis reprends les compétences les moins maîtrisées.</p></section>')}S.examHistory=S.examHistory||[];S.examHistory.unshift({title:title,score:p,date:new Date().toISOString()});S.examHistory=S.examHistory.slice(0,20);P.save()}})}
function readingQuestions(){var a=[];passages.forEach(function(t){t.qs.forEach(function(q){a.push({topic:'Compréhension écrite',level:t.level,q:q[0],a:q[1],w:q[2],e:'Appuie ta réponse sur les informations du texte « '+t.title+' ».',kind:'reading',ctx:t.text,ctxTitle:t.title})})});return a}
R.examens=function(){mergePack();var topics={};Q.forEach(function(q){topics[q.topic]=(topics[q.topic]||0)+1});var total=Q.length,rd=readingQuestions().length;if(!(P.isPrem&&P.isPrem()))return back('#/','Accueil')+'<div class="exam-hero"><div class="eyebrow">CENTRE DE PRÉPARATION</div><h1>Pack Examens BEPC et BAC</h1><p>Un programme renforcé avec banque de questions, textes de compréhension, expression écrite et épreuves blanches.</p><div class="exam-metrics"><div><b>'+total+'</b><span>questions préparées</span></div><div><b>'+passages.length+'</b><span>textes</span></div><div><b>'+writing.length+'</b><span>sujets écrits</span></div></div></div><section class="pro-panel"><h3>Contenu du pack renforcé</h3><p>Deux épreuves blanches distinctes, des exercices corrigés par compétence, des textes de compréhension et des sujets de rédaction avec grilles d’évaluation.</p><a class="btn p full" href="#/premium">Débloquer le pack avec Premium</a></section><p class="mut small-note">Les sujets sont des exercices originaux d’entraînement, et non des annales officielles.</p>';
return '<div class="exam-hero"><div class="eyebrow">CENTRE DE PRÉPARATION</div><h1>Pack Examens</h1><p>Entraînement progressif au format BEPC et BAC : connaissances, analyse de texte et expression écrite.</p><div class="exam-metrics"><div><b>'+total+'</b><span>questions de langue</span></div><div><b>'+passages.length+'</b><span>textes</span></div><div><b>'+writing.length+'</b><span>sujets écrits</span></div></div></div>'+
'<div class="section-heading"><h2>Épreuves blanches</h2></div><div class="exam-card"><div><span class="exam-tag">BEPC · Niveau collège</span><h3>Épreuve d’anglais</h3><p class="mut">30 questions · note sur 20 · grammaire, vocabulaire et compréhension</p></div><button class="btn p full" id="startBepc">Commencer l’épreuve</button></div><div class="exam-card"><div><span class="exam-tag">BAC · Niveau lycée</span><h3>Épreuve approfondie</h3><p class="mut">40 questions · note sur 20 · structures complexes et analyse de textes</p></div><button class="btn p full" id="startBac">Commencer l’épreuve</button></div>'+
'<div class="section-heading"><h2>Fiches de méthode</h2></div>'+((D.pack&&D.pack.fiches)||[]).map(function(f,i){return '<details><summary>'+esc(f.t)+'</summary><p>'+esc(f.r)+'</p>'+(f.ex||[]).map(function(x){return '<p class="mut">'+esc(x)+'</p>'}).join('')+(f.p?'<p><b>Point de vigilance :</b> '+esc(f.p)+'</p>':'')+'</details>'}).join('')+'<div class="section-heading"><h2>Entraînement par compétence</h2></div>'+Object.keys(topics).map(function(t){return '<a class="continue-row" href="#/exo-pro/'+encodeURIComponent(t)+'"><span class="lesson-symbol">'+ic('book')+'</span><span class="grow"><b>'+esc(t)+'</b><small>'+topics[t]+' questions corrigées</small></span>'+ic('chev')+'</a>'}).join('')+
'<div class="section-heading"><h2>Compréhension écrite</h2></div>'+passages.map(function(t,i){return '<a class="continue-row" href="#/read-pro/'+i+'"><span class="lesson-symbol">'+ic('file')+'</span><span class="grow"><b>'+esc(t.title)+'</b><small>'+t.level+' · '+t.qs.length+' questions</small></span>'+ic('chev')+'</a>'}).join('')+
'<div class="section-heading"><h2>Expression écrite</h2></div>'+writing.map(function(w,i){return '<a class="continue-row" href="#/write-pro/'+i+'"><span class="lesson-symbol">'+ic('file')+'</span><span class="grow"><b>'+esc(w.title)+'</b><small>'+w.level+' · sujet, méthode et grille de correction</small></span>'+ic('chev')+'</a>'}).join('')+
'<div class="pro-panel"><h3>Historique des examens</h3>'+((S.examHistory||[]).length?S.examHistory.slice(0,5).map(function(x){return '<div class="history-line"><span class="grow"><b>'+esc(x.title)+'</b><small>'+new Date(x.date).toLocaleDateString('fr-FR')+'</small></span><strong>'+x.score+' %</strong></div>'}).join(''):'<p class="mut">Tes résultats apparaîtront ici après ton premier examen blanc.</p>')+'</div><p class="mut small-note">Ces exercices sont des sujets originaux d’entraînement inspirés des compétences scolaires. Ils ne sont pas des annales officielles ni une garantie de conformité à un sujet précis.</p>';
};
R.exoPro=function(t){mergePack();if(!(P.isPrem&&P.isPrem()))return '<div class="pro-panel"><h2>Contenu Premium</h2><p class="mut">Les exercices approfondis du Pack Examens sont réservés à Premium.</p><a class="btn p full" href="#/premium">Découvrir Premium</a></div>';t=decodeURIComponent(t);var list=Q.filter(function(q){return q.topic===t});return packQuiz(list,t,'#/examens',function(){R.exoPro(encodeURIComponent(t))},false)};
R.readPro=function(i){mergePack();if(!(P.isPrem&&P.isPrem()))return '<div class="pro-panel"><h2>Compréhension écrite Premium</h2><a class="btn p full" href="#/premium">Découvrir Premium</a></div>';var t=passages[+i];if(!t)return back('#/examens','Examens');var list=t.qs.map(function(q){return {topic:'Lecture',level:t.level,q:q[0],a:q[1],w:q[2],e:'Relis le passage et repère la phrase qui justifie la réponse.',kind:'reading',ctx:t.text,ctxTitle:t.title}});return packQuiz(list,t.title,'#/examens',function(){R.readPro(i)},false)};
R.writePro=function(i){if(!(P.isPrem&&P.isPrem()))return '<div class="pro-panel"><h2>Expression écrite Premium</h2><a class="btn p full" href="#/premium">Découvrir Premium</a></div>';var w=writing[+i];if(!w)return back('#/examens','Examens');var key='pk-writing-'+i;return back('#/examens','Pack Examens')+'<div class="pro-head"><span class="exam-tag">'+w.level+'</span><h1>'+esc(w.title)+'</h1><p class="mut">Lis la consigne, rédige ton texte, puis utilise la grille pour t’autoévaluer.</p></div><section class="pro-panel"><h3>Sujet</h3><p>'+esc(w.task)+'</p><h3>Plan conseillé</h3><p>'+esc(w.plan)+'</p></section><section class="pro-panel"><h3>Ta rédaction</h3><textarea id="draft" rows="12" placeholder="Write your answer here…" style="width:100%;padding:13px;border:1px solid var(--line);border-radius:12px;background:var(--sf);color:var(--ink)"></textarea><div class="row" style="justify-content:space-between;margin-top:8px"><span class="mut" id="wordCount">0 mot</span><button class="btn" id="saveDraft">Enregistrer le brouillon</button></div><div id="draftMsg" class="mut"></div></section><section class="pro-panel"><h3>Grille d’autoévaluation</h3>'+w.rubric.map(function(x,j){return '<label class="rubric-row"><input type="checkbox" class="rubric-check"><span>'+esc(x)+'</span></label>'}).join('')+'<p class="mut" id="rubricScore">0 / '+w.rubric.length+' critères vérifiés</p></section><details><summary>Voir un exemple de réponse</summary><p style="white-space:pre-line">'+esc(w.model)+'</p><p class="mut">L’exemple sert de modèle de structure. Ne le recopie pas : développe tes propres idées.</p></details>'};

// Extend route table safely; settings controls are bound after each route render.
var origStart=P.start;P.start=function(){applyPrefs();origStart()};
var origRender=app;var observer=new MutationObserver(function(){if(location.hash.indexOf('#/settings')===0)bindSettings();if(location.hash.indexOf('#/write-pro/')===0)bindWriting()});observer.observe(app,{childList:true});
function bindWriting(){var ta=document.getElementById('draft');if(!ta||ta.dataset.bound)return;ta.dataset.bound='1';var i=+(location.hash.split('/')[2]||0),key='pk-writing-'+i,rubKey='pk-writing-rubric-'+i,stored='';try{stored=localStorage.getItem(key)||''}catch(_){}ta.value=stored;function count(){var n=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;var el=document.getElementById('wordCount');if(el)el.textContent=n+' mot'+(n>1?'s':'');return n}function persist(){try{localStorage.setItem(key,ta.value)}catch(_){}}ta.addEventListener('input',function(){count();persist();var m=document.getElementById('draftMsg');if(m){m.textContent='Brouillon enregistré automatiquement ✓';m.style.color='var(--ok,#16834a)'}});count();var saveBtn=document.getElementById('saveDraft');if(saveBtn)saveBtn.onclick=function(){try{localStorage.setItem(key,ta.value);document.getElementById('draftMsg').textContent='Brouillon enregistré sur cet appareil ✓';document.getElementById('draftMsg').style.color='var(--ok,#16834a)'}catch(_){document.getElementById('draftMsg').textContent='Impossible d’enregistrer ce brouillon.'}};var checks=app.querySelectorAll('.rubric-check');try{var savedRub=JSON.parse(localStorage.getItem(rubKey)||'[]');checks.forEach(function(c,j){if(savedRub[j])c.checked=true})}catch(_){}function updateRubric(){var n=[].filter.call(checks,function(x){return x.checked}).length;var el=document.getElementById('rubricScore');if(el)el.textContent=n+' / '+checks.length+' critères vérifiés';try{localStorage.setItem(rubKey,JSON.stringify([].map.call(checks,function(x){return !!x.checked})))}catch(_){}return n}checks.forEach(function(c){c.onchange=updateRubric});updateRubric();
// Add bilan button if not present
if(!document.getElementById('writingBilan')){var panel=document.createElement('section');panel.className='pro-panel';panel.innerHTML='<button class="btn p full" id="writingBilan">Enregistrer et voir mon bilan</button><div id="writingBilanResult"></div>';ta.closest('section').parentNode.appendChild(panel);document.getElementById('writingBilan').onclick=function(){var n=count();persist();var r=updateRubric();var box=document.getElementById('writingBilanResult');if(n<40){box.innerHTML='<p class="read-warning">Rédige au moins une quarantaine de mots pour un bilan utile (actuellement '+n+').</p>';return}box.innerHTML='<div class="assessment-result"><b>Travail enregistré</b><p>Production : <b>'+n+' mots</b>.</p><p>Autoévaluation : <b>'+r+' / '+checks.length+'</b> critères cochés.</p><p class="mut">Ouvre « Voir un exemple de réponse » pour comparer la structure. La note n’est pas automatique : un enseignant reste la référence pour la correction détaillée.</p></div>';this.textContent='Bilan enregistré ✓'}}
}
var ob2=new MutationObserver(function(){var b=document.getElementById('startBepc');if(b&&!b.dataset.bound){b.dataset.bound='1';b.onclick=function(){var list=shuffle(Q.filter(function(q){return q.level==='BEPC'})).slice(0,25).concat(shuffle(readingQuestions().filter(function(q){return q.level==='BEPC'})).slice(0,5));packQuiz(list,'Épreuve blanche BEPC · 30 questions','#/examens',function(){app.innerHTML=R.examens();window.scrollTo(0,0);setTimeout(function(){var x=document.getElementById('startBepc');if(x)x.click()},20)},true)}}var c=document.getElementById('startBac');if(c&&!c.dataset.bound){c.dataset.bound='1';c.onclick=function(){var list=shuffle(Q.filter(function(q){return q.level==='BAC'})).slice(0,30).concat(shuffle(readingQuestions().filter(function(q){return q.level==='BAC'})).slice(0,10));packQuiz(list,'Épreuve blanche BAC · 40 questions','#/examens',function(){app.innerHTML=R.examens();window.scrollTo(0,0);setTimeout(function(){var x=document.getElementById('startBac');if(x)x.click()},20)},true)}}});ob2.observe(app,{childList:true});
R['exo-pro']=R.exoPro;R['read-pro']=R.readPro;R['write-pro']=R.writePro;
// Route registration is handled by the existing app router; patch its route map via small dispatch wrapper.
var originalHash=window.onhashchange; // router listens with addEventListener, so add a render hook after it.
window.addEventListener('hashchange',function(){},false);
// Patch the central route function by intercepting the existing hashchange event before rendering.
window.addEventListener('hashchange',function(){var h=(location.hash||'').replace(/^#\/?/,'').split('/'),k=h[0],html=null;if(k==='settings')html=R.settings();else if(k==='exo-pro')html=R.exoPro(h[1]||'');else if(k==='read-pro')html=R.readPro(h[1]||0);else if(k==='write-pro')html=R.writePro(h[1]||0);if(html!==null){app.innerHTML=html;window.scrollTo(0,0);if(k==='settings')bindSettings();if(k==='write-pro')bindWriting()}},true);
// Handle direct deep links on first load, including a route opened from a bookmark.
var hash=(location.hash||'').replace(/^#\/?/,'').split('/');if(['settings','exo-pro','read-pro','write-pro'].indexOf(hash[0])>=0){var html=hash[0]==='settings'?R.settings():hash[0]==='exo-pro'?R.exoPro(hash[1]||''):hash[0]==='read-pro'?R.readPro(hash[1]||0):R.writePro(hash[1]||0);app.innerHTML=html;if(hash[0]==='settings')bindSettings();if(hash[0]==='write-pro')bindWriting()}else{window.dispatchEvent(new HashChangeEvent('hashchange'))}

if(!window.__pkWriteDelegated){
  window.__pkWriteDelegated=true;
  document.addEventListener('click',function(e){
    var t=e.target;if(!t)return;
    var id=t.id||(t.closest&&t.closest('button')&&t.closest('button').id)||'';
    if(id==='saveDraft'){
      e.preventDefault();
      var ta=document.getElementById('draft');if(!ta)return;
      var i=+(location.hash.replace(/^#\/?/,'').split('/')[1]||0);
      // hash is write-pro/0 -> parts ['write-pro','0']
      var parts=(location.hash||'').replace(/^#\/?/,'').split('/');
      i=+(parts[1]||0);
      var key='pk-writing-'+i;
      try{localStorage.setItem(key,ta.value);var m=document.getElementById('draftMsg');if(m){m.textContent='Brouillon enregistré sur cet appareil ✓';m.style.color='var(--ok,#16834a)'}}catch(_){var m2=document.getElementById('draftMsg');if(m2)m2.textContent='Impossible d’enregistrer ce brouillon.'}
      return;
    }
    if(id==='writingBilan'){
      e.preventDefault();
      var ta=document.getElementById('draft');if(!ta)return;
      var parts=(location.hash||'').replace(/^#\/?/,'').split('/');
      var i=+(parts[1]||0);
      var key='pk-writing-'+i,rubKey='pk-writing-rubric-'+i;
      try{localStorage.setItem(key,ta.value)}catch(_){}
      var n=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;
      var checks=document.querySelectorAll('.rubric-check');
      var r=[].filter.call(checks,function(x){return x.checked}).length;
      try{localStorage.setItem(rubKey,JSON.stringify([].map.call(checks,function(x){return !!x.checked})))}catch(_){}
      var box=document.getElementById('writingBilanResult');
      if(!box)return;
      if(n<40){box.innerHTML='<p class="read-warning">Rédige au moins une quarantaine de mots pour un bilan utile (actuellement '+n+').</p>';return}
      box.innerHTML='<div class="assessment-result"><b>Travail enregistré</b><p>Production : <b>'+n+' mots</b>.</p><p>Autoévaluation : <b>'+r+' / '+checks.length+'</b> critères cochés.</p><p class="mut">Ouvre « Voir un exemple de réponse » pour comparer la structure.</p></div>';
      var b=document.getElementById('writingBilan');if(b)b.textContent='Bilan enregistré ✓';
    }
  },false);
  document.addEventListener('input',function(e){
    if(!e.target||e.target.id!=='draft')return;
    if((location.hash||'').indexOf('write-pro')<0)return;
    var parts=(location.hash||'').replace(/^#\/?/,'').split('/');
    var i=+(parts[1]||0);
    try{localStorage.setItem('pk-writing-'+i,e.target.value)}catch(_){}
    var n=e.target.value.trim()?e.target.value.trim().split(/\s+/).length:0;
    var el=document.getElementById('wordCount');if(el)el.textContent=n+' mot'+(n>1?'s':'');
    var m=document.getElementById('draftMsg');if(m){m.textContent='Brouillon enregistré automatiquement ✓';m.style.color='var(--ok,#16834a)';}
  },false);
}

})();
