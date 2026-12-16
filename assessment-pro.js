/* PK English — évaluations complètes Reading, Analysis & Writing */
(function(){
'use strict';
var P=window.PK;if(!P||!P.R)return;var R=P.R,S=P.S,app=P.app,esc=P.esc,ic=P.ic,back=P.back;
var tests=[
{id:'bepc-school',exam:'BEPC',level:'A2',title:'A Day at School',topic:'School life',minutes:15,text:'Last Friday was a special day at our school. Our English teacher organised a reading competition. Each student had to read a short story and answer questions about it. At first, I was nervous because I do not usually speak in front of the class. However, my classmates encouraged me. I read slowly, pronounced the words carefully and tried to understand the story. I did not win the competition, but I received a certificate for my effort. I learned that preparation and practice can help us become more confident.',qs:[['When did the competition take place?','Last Friday',['Last Monday','Yesterday morning','Next week'],'The first sentence gives the date.'],['What did students have to do?','Read a story and answer questions',['Write a long essay','Sing a song','Prepare a science project'],'The second sentence explains the task.'],['Why was the writer nervous?','Speaking in front of the class was unusual',['The teacher was absent','The story was too long','The classroom was empty'],'The writer says they do not usually speak in front of the class.'],['What did the writer learn?','Preparation and practice build confidence',['Winning is the only important thing','Competitions are useless','Reading is always easy'],'The final sentence gives the lesson.']],analysis:['Why was the certificate important to the writer even without winning?','Find one detail that shows the writer made an effort.'],task:'Write 100–120 words about an activity you enjoyed at school. Explain what happened, who took part and what you learned.',analysisModels:['The certificate was important because it recognised the writer’s effort, not only the winner. It showed that practice and courage matter even without first place.','One detail is that the writer read slowly, pronounced the words carefully and tried to understand the story. This shows real effort during the competition.'],writingModel:'Last month our school organised a science exhibition. My classmates and I prepared a small experiment about water purification. At first I was shy, but we practised our presentation together. Many visitors asked questions and we answered carefully. I did not win a prize, yet I felt proud because I improved my English and teamwork. I learned that preparation builds confidence and that success is not only about ranking first.',min:100,max:120},
{id:'bepc-habits',exam:'BEPC',level:'A2–B1',title:'Healthy Habits for Students',topic:'Health and daily habits',minutes:15,text:'Students often have busy days. They attend classes, complete homework and sometimes help their families. For this reason, healthy habits are important. Getting enough sleep can improve concentration, while regular physical activity helps the body remain active. Eating a balanced meal is also useful because the brain needs energy to learn. Small changes can make a difference: preparing school materials in the evening, drinking water during the day and taking short breaks while studying. Students do not need a perfect routine. They need realistic habits that they can maintain over time.',qs:[['Why are healthy habits important for students?','They support learning and well-being',['They remove all homework','They make school days shorter','They replace classroom lessons'],'The text links habits to concentration, energy and activity.'],['What can improve concentration?','Getting enough sleep',['Skipping breakfast','Studying without breaks','Using a phone all night'],'The second sentence names sleep.'],['Which action is suggested?','Preparing school materials in the evening',['Doing homework at midnight','Avoiding physical activity','Eating only one type of food'],'This is one of the small changes listed.'],['What kind of routine does the writer recommend?','A realistic routine that can be maintained',['A perfect and strict routine','A different routine every day','A routine without breaks'],'The last two sentences explain this idea.']],analysis:['Explain why the writer uses the expression “small changes can make a difference”.','Which two habits from the text would be useful for a student? Justify your choices.'],task:'Write 100–130 words about two healthy habits that can help students succeed at school. Explain how to practise them regularly.',analysisModels:['The writer uses “small changes can make a difference” to show that students do not need a perfect plan. Simple daily actions, repeated often, can improve concentration, health and results over time.','Two useful habits are getting enough sleep and preparing school materials in the evening. Sleep improves concentration, and preparing materials reduces stress in the morning so the student starts the day ready to learn.'],writingModel:'Two healthy habits can help students succeed at school. First, sleeping well is essential because a rested mind concentrates better during lessons. Students should try to go to bed at a regular time. Second, taking short breaks while studying prevents tiredness and keeps attention high. For example, after 40 minutes of revision, a five-minute walk helps the brain recover. If these habits become regular, schoolwork feels easier and results often improve.',min:100,max:130},
{id:'bac-tech',exam:'BAC',level:'B1–B2',title:'Technology and Education',topic:'Technology and learning',minutes:18,text:'Digital technology has changed the way students learn. Online dictionaries, educational videos and virtual libraries make information easier to access. A learner can review a difficult lesson several times and work at an individual pace. Nevertheless, access to information does not automatically lead to understanding. Students may become distracted by social networks, or they may accept inaccurate information without checking its source. Teachers therefore have an important role: they can help learners ask relevant questions, compare sources and use digital tools responsibly. Technology is most useful when it supports clear learning objectives rather than replacing effort and critical thinking.',qs:[['What is one advantage of digital tools?','They make learning resources easier to access',['They guarantee perfect results','They remove the need for teachers','They prevent every distraction'],'The first paragraph lists easier access to resources.'],['What does the text say about information?','Access to information does not guarantee understanding',['All online information is accurate','Information is no longer necessary','Students should avoid digital resources'],'This is stated directly in the second paragraph.'],['What role do teachers have?','Helping students evaluate information and use tools responsibly',['Replacing all digital tools','Choosing every student’s opinion','Stopping students from asking questions'],'The teacher’s role is described in the second paragraph.'],['What is the writer’s main position?','Technology is useful when used with clear objectives',['Technology should replace effort','Technology is always harmful','Students learn only through screens'],'The final sentence summarises the writer’s balanced view.']],analysis:['Explain the difference between accessing information and understanding it.','Identify one benefit and one risk of digital learning from the passage.'],task:'Write 180–220 words on the topic: “Digital technology improves education, but students must use it responsibly.” Discuss both sides and give your opinion.',analysisModels:['Accessing information means finding texts, videos or websites quickly. Understanding it means checking the meaning, comparing sources and deciding whether the information is reliable and useful for learning.','One benefit is that digital tools give students access to many resources and flexible study. One risk is distraction or false information if students do not verify what they read online.'],writingModel:'Digital technology improves education when students use it wisely. Online platforms offer lessons, dictionaries and practice exercises that support classroom work. Learners can revise at their own pace and discover authentic English. However, technology also creates risks: social media can waste time, and unverified websites may spread errors. Responsible use means setting study goals, limiting notifications and checking sources before accepting information. In conclusion, digital tools are powerful, but success still depends on the student’s discipline and critical thinking.',min:180,max:220},
{id:'bac-career',exam:'BAC',level:'B2',title:'Education, Skills and Career Choices',topic:'Education and professional life',minutes:20,text:'Choosing a career is rarely a simple decision. Academic results can open doors, but they do not tell the whole story. People also need to recognise their interests, develop practical abilities and understand the realities of the professional world. Internships, projects and conversations with experienced workers can help students connect classroom knowledge with real situations. At the same time, career plans should remain flexible. New technologies and economic changes may transform certain jobs, while creating opportunities in other fields. Rather than following a popular choice without reflection, young people should gather reliable information, evaluate their strengths and remain willing to learn throughout their lives.',qs:[['According to the text, academic results…','Can create opportunities but are not the only factor',['Determine a person’s entire future','Are less useful than popularity','Should be ignored completely'],'The opening paragraph presents grades as one factor among several.'],['How can students understand professional realities?','Through internships, projects and discussions with workers',['By avoiding practical experience','By choosing the first available job','By relying only on examination marks'],'These three activities are listed in the second sentence.'],['Why should career plans remain flexible?','Technology and economic changes can affect jobs',['Every career disappears quickly','Students should change plans every week','Professional skills are no longer useful'],'The third paragraph explains that the job market changes.'],['What does the writer recommend?','Making informed choices and continuing to learn',['Choosing only popular careers','Avoiding new technologies','Depending on academic results alone'],'The final sentence gives the recommendation.']],analysis:['What is the difference between choosing a career because it is popular and choosing it after reflection?','Explain how practical experience can complement academic knowledge.'],task:'Write 200–230 words on the topic: “A successful career depends on more than academic qualifications.” Develop two arguments, give examples and state your position.',analysisModels:['Choosing a career because it is popular follows trends and other people’s opinions. Choosing after reflection means analysing your skills, interests and long-term goals before deciding.','Practical experience, such as internships or projects, helps students apply theory in real situations. It develops soft skills, builds confidence and shows employers that the candidate can work in a team and solve problems.'],writingModel:'A successful career depends on more than academic qualifications. Degrees prove knowledge, but employers also look for communication, adaptability and problem-solving. First, practical experience through internships helps young people understand workplace expectations and apply what they studied. Second, personal qualities such as reliability and curiosity make collaboration easier. For example, a student who leads a school project learns organisation and responsibility. Therefore, qualifications open doors, yet continuous learning and experience turn opportunities into a lasting career.',min:200,max:230},
{id:'final',exam:'FINAL',level:'B2–C1',title:'Final Assessment — Critical Thinking',topic:'Critical thinking and lifelong learning',minutes:22,text:'Modern life exposes people to a constant flow of information. Some messages are accurate, while others contain mistakes, incomplete explanations or opinions presented as facts. Critical thinking helps learners examine a claim before accepting it. They can ask who produced the information, what evidence supports it and whether other reliable sources reach a similar conclusion. This does not mean rejecting every new idea. It means remaining curious while checking facts and recognising uncertainty. In education and professional life, these habits support better decisions because people learn to explain their reasoning instead of simply repeating what they have heard.',qs:[['What problem does the text describe?','People receive information of different levels of reliability',['People have no access to information','All messages are opinions','Reliable sources no longer exist'],'The first two sentences describe the information environment.'],['What should a critical thinker examine?','The source and the evidence behind a claim',['Only the popularity of a message','The length of a video','The number of comments'],'The second paragraph lists questions about source and evidence.'],['Does critical thinking mean rejecting every new idea?','No, it means staying curious and checking facts',['Yes, every new idea is dangerous','Yes, only old information is useful','No, it means accepting everything'],'The text explicitly says it does not mean rejecting every new idea.'],['What is one benefit of critical thinking?','Making better decisions based on reasoning',['Memorising every message','Avoiding all discussions','Agreeing with the majority'],'The final sentence links critical thinking with better decisions.']],analysis:['Explain why a popular message is not automatically reliable.','Describe two questions you would ask before sharing information online.'],task:'Write 220–260 words on the topic: “Critical thinking is an essential skill for students in the digital age.” Develop a clear argument, give examples and conclude with your opinion.',analysisModels:['A popular message is not automatically reliable because popularity measures attention, not accuracy. False claims can spread quickly on social networks before facts are verified.','Before sharing information online, I would ask: Who published this and what is their expertise? Is there evidence from other trustworthy sources? These questions reduce the risk of spreading misinformation.'],writingModel:'Critical thinking is an essential skill for students in the digital age. Every day, learners receive news, opinions and advertisements online. Without analysis, they may accept false information or incomplete arguments. First, critical thinking helps students evaluate sources: they check the author, the date and possible bias. Second, it improves academic work because they compare ideas instead of copying the first result they find. For example, before using a website for a research project, a careful student looks for references and alternative viewpoints. In conclusion, technology multiplies information, but critical thinking turns information into knowledge and protects students from manipulation.',min:220,max:260}
];
var key='pk-assessment-pro-v1',store={answers:{},analysis:{},drafts:{},rubrics:{},results:{}};try{store=Object.assign(store,JSON.parse(localStorage.getItem(key)||'{}'))}catch(_){}
function save(){try{localStorage.setItem(key,JSON.stringify(store))}catch(_){}}
function words(s){var t=(s||'').trim();return t?t.split(/\s+/).length:0}
function card(t,i){return '<a class="assessment-card" href="#/assessment/'+t.id+'"><span class="assessment-tag">'+t.exam+' · '+t.level+'</span><b>'+esc(t.title)+'</b><small>'+esc(t.topic)+' · '+t.minutes+' min</small><span class="assessment-card-foot">'+(store.results[t.id]?'Dernier score : '+store.results[t.id]+'/4':'Compréhension · Analyse · Production')+' <span>→</span></span></a>'}
function hub(){var n=tests.filter(function(t){return store.results[t.id]!=null}).length;return back('#/','Accueil')+'<div class="assessment-hero"><span class="eyebrow">ÉVALUATIONS & EXAMENS</span><h1>Mesurer ton niveau en anglais</h1><p>Des épreuves complètes pour lire, comprendre, analyser et produire un texte en anglais. Les réponses et les brouillons sont conservés sur cet appareil.</p><div class="assessment-stats"><div><b>'+tests.length+'</b><small>épreuves complètes</small></div><div><b>'+n+'/'+tests.length+'</b><small>épreuves évaluées</small></div></div></div><section class="pro-panel"><span class="exam-tag">TEST DIAGNOSTIC</span><h2>Évaluer mon niveau</h2><p class="mut">Un parcours de compréhension et de production pour estimer tes acquis. Le résultat est indicatif et ne remplace pas une certification officielle.</p><a class="btn p full" href="#/assessment/diagnostic">Commencer le test diagnostic</a></section><div class="section-heading"><h2>Pack Examens · BEPC</h2></div>'+tests.filter(function(t){return t.exam==='BEPC'}).map(card).join('')+'<div class="section-heading"><h2>Pack Examens · BAC</h2></div>'+tests.filter(function(t){return t.exam==='BAC'}).map(card).join('')+'<div class="section-heading"><h2>Test final</h2></div>'+card(tests.filter(function(t){return t.id==='final'})[0],0)+'<p class="mut small-note">Les sujets sont des exercices originaux d’entraînement. Ils ne sont pas présentés comme des annales officielles.</p>'}
function diagnostic(){var units=tests.slice(0,3),h=back('#/assessment','Évaluations')+'<div class="assessment-head"><span class="exam-tag">TEST DIAGNOSTIC</span><h1>Évaluer mon niveau</h1><p class="mut">Lis les trois textes et réponds aux questions sans traducteur. Compte environ 20 minutes.</p></div>';units.forEach(function(t,i){h+='<section class="assessment-section"><span class="eyebrow">PARTIE '+(i+1)+' · '+t.level+'</span><h2>'+esc(t.title)+'</h2><article class="assessment-passage">'+t.text.split('\n\n').map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</article>'+t.qs.slice(0,3).map(function(q,j){var id='d'+i+'-'+j,v=(store.answers.diagnostic||{})[id]||'';return '<div class="assessment-question"><b>'+(j+1)+'. '+esc(q[0])+'</b>'+[q[1]].concat(q[2]).map(function(a){return '<label><input type="radio" name="'+id+'" value="'+esc(a)+'" '+(v===a?'checked':'')+'><span>'+esc(a)+'</span></label>'}).join('')+'</div>'}).join('')+'</section>'});h+='<section class="assessment-section"><span class="eyebrow">PRODUCTION ÉCRITE</span><h2>Express your ideas</h2><p>Write 100–150 words about this topic: “What skills do students need to prepare for the future?” Give reasons and examples.</p><textarea id="diagnosticDraft" rows="8" placeholder="Write your answer in English…">'+esc(store.drafts.diagnostic||'')+'</textarea><div class="assessment-wordline"><span id="diagnosticCount">'+words(store.drafts.diagnostic||'')+' mots</span><span>Objectif : 100–150 mots</span></div><div class="assessment-rubric">'+['I answered the topic clearly.','I organised my ideas into paragraphs.','I gave reasons or examples.','I used suitable verb tenses and vocabulary.','I checked spelling and punctuation.'].map(function(x,j){return '<label><input type="checkbox" data-diagnostic-rubric="'+j+'" '+((store.rubrics.diagnostic||[])[j]?'checked':'')+'><span>'+x+'</span></label>'}).join('')+'</div><button class="btn p full" id="submitDiagnostic">Valider mon diagnostic</button><div id="diagnosticResult"></div></section>';return h}
function page(id){var t=tests.filter(function(x){return x.id===id})[0];if(!t)return hub();var ans=store.answers[id]||{},analysis=store.analysis[id]||{},draft=store.drafts[id]||'',rub=store.rubrics[id]||[],prev=store.results[id];
function shuffleOpts(correct,wrongs){var a=[correct].concat(wrongs||[]);for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()* (i+1));var tmp=a[i];a[i]=a[j];a[j]=tmp}return a}
var h=back('#/assessment','Pack Examens')+'<div class="assessment-head"><span class="exam-tag">'+t.exam+' · '+t.level+' · '+t.minutes+' MIN</span><h1>'+esc(t.title)+'</h1><p class="mut">Lis attentivement le texte, puis réalise les quatre étapes de l’épreuve. Tes réponses et ton brouillon sont enregistrés sur cet appareil.</p></div>';
if(prev!=null)h+='<div class="assessment-result" style="margin-bottom:12px"><b>Dernier score compréhension : '+prev+' / '+t.qs.length+'</b><p class="mut">Tu peux revoir les questions, modifier tes réponses et cliquer de nouveau sur « Corriger la compréhension ».</p></div>';
h+='<section class="assessment-section"><span class="eyebrow">01 · READING</span><h2>Read the text carefully</h2><article class="assessment-passage">'+t.text.split('\n\n').map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</article></section>';
h+='<section class="assessment-section"><span class="eyebrow">02 · UNDERSTANDING</span><h2>Comprehension questions</h2><p class="mut">Une seule réponse correcte par question. Clique sur « Corriger la compréhension » pour enregistrer tes choix et voir la correction détaillée.</p>';
h+=t.qs.map(function(q,j){var opts=shuffleOpts(q[1],q[2]);return '<div class="assessment-question" data-qindex="'+j+'"><b>'+(j+1)+'. '+esc(q[0])+'</b>'+opts.map(function(a){return '<label class="assessment-opt"><input type="radio" name="aq'+j+'" value="'+esc(a)+'" '+(ans[j]===a||ans[String(j)]===a?'checked':'')+'><span>'+esc(a)+'</span></label>'}).join('')+'</div>'}).join('');
h+='<button class="btn p full" id="checkAssessment">Corriger la compréhension</button><div id="assessmentFeedback"></div></section>';
h+='<section class="assessment-section"><span class="eyebrow">03 · ANALYSIS</span><h2>Think and analyse</h2><p class="mut">Réponds en anglais. Tes réponses sont enregistrées automatiquement.</p>'+t.analysis.map(function(q,j){return '<label class="assessment-prompt">'+esc(q)+'<textarea data-assessment-analysis="'+j+'" rows="3" placeholder="Answer in English…">'+esc(analysis[j]||analysis[String(j)]||'')+'</textarea></label>'}).join('')+'<p class="mut" id="analysisSaveMsg"></p></section>';
h+='<section class="assessment-section"><span class="eyebrow">04 · WRITING</span><h2>Your writing task</h2><p>'+esc(t.task)+'</p><div class="assessment-target">Objectif : '+t.min+'–'+t.max+' mots</div><textarea id="assessmentDraft" rows="9" placeholder="Write your answer here…">'+esc(draft)+'</textarea><div class="assessment-wordline"><span id="assessmentCount">'+words(draft)+' mots</span><span id="draftAutoMsg">Brouillon sauvegardé automatiquement</span></div><div class="assessment-rubric"><b>Grille d’autoévaluation</b>'+['I answered every part of the task.','My ideas are clear and well organised.','I used examples or explanations.','My grammar and vocabulary are appropriate.','I checked spelling and punctuation.'].map(function(x,j){return '<label><input type="checkbox" data-assessment-rubric="'+j+'" '+(rub[j]?'checked':'')+'><span>'+x+'</span></label>'}).join('')+'</div><button class="btn p full" id="finishAssessment">Enregistrer mon travail et voir le bilan</button><div id="finishAssessmentFeedback"></div></section>';
return h}


/* ---------- Liaison robuste des boutons (délégation d'événements) ---------- */
function currentAssessmentId(){
  var p=(location.hash||'').replace(/^#\/?/,'').split('/');
  if(p[0]!=='assessment')return null;
  return p[1]||null;
}
function normAns(a){var o={};if(!a)return o;Object.keys(a).forEach(function(k){o[+k]=a[k]});return o}

function renderComprehensionFeedback(t,score,a){
  var fb=document.getElementById('assessmentFeedback');if(!fb||!t)return;
  var cards=t.qs.map(function(q,j){
    var ok=a[j]===q[1];
    var explain=q[3]||'Repère dans le texte la phrase qui justifie la réponse.';
    return '<div class="correction-card '+(ok?'is-ok':'is-ko')+'"><div class="correction-status">'+(ok?'✓ Correct':'✗ À revoir')+' · Question '+(j+1)+'</div><p class="correction-q"><b>'+esc(q[0])+'</b></p><p><span class="mut">Ta réponse :</span> '+esc(a[j]||'—')+'</p><p><span class="mut">Bonne réponse :</span> <b>'+esc(q[1])+'</b></p><div class="correction-example"><b>Exemple de correction</b><p>'+esc(explain)+'</p><p class="mut">Réponse modèle : « '+esc(q[1])+' ».</p></div></div>';
  }).join('');
  fb.innerHTML='<div class="assessment-result"><b>Résultat compréhension : '+score+' / '+t.qs.length+'</b><p class="mut">Voici la correction détaillée de chaque question.</p></div>'+cards+'<p class="mut" style="margin-top:10px">Ce score mesure la compréhension écrite. Corrige aussi l’analyse et la rédaction plus bas.</p>';
  t.qs.forEach(function(q,j){
    document.querySelectorAll('input[name="aq'+j+'"]').forEach(function(inp){
      var lab=inp.closest('label');if(!lab)return;
      lab.classList.remove('opt-ok','opt-ko');
      if(inp.value===q[1])lab.classList.add('opt-ok');
      else if(inp.checked&&inp.value!==q[1])lab.classList.add('opt-ko');
    });
  });
}

function doCheckAssessment(){
  var id=currentAssessmentId();if(!id||id==='diagnostic')return;
  var t=tests.filter(function(x){return x.id===id})[0];if(!t)return;
  var score=0,missing=0,a=normAns(store.answers[id]||{});
  t.qs.forEach(function(q,j){
    var el=document.querySelector('input[name="aq'+j+'"]:checked');
    if(!el)missing++;
    else a[j]=el.value;
    if(a[j]===q[1])score++;
  });
  var fb=document.getElementById('assessmentFeedback');
  if(missing){
    if(fb)fb.innerHTML='<p class="read-warning">Réponds aux '+missing+' question(s) restante(s) avant de corriger.</p>';
    return;
  }
  store.answers[id]=a;
  store.results[id]=score;
  save();
  renderComprehensionFeedback(t,score,a);
  var btn=document.getElementById('checkAssessment');
  if(btn)btn.textContent='Revoir / recalculer la correction';
}

function doFinishAssessment(){
  var id=currentAssessmentId();if(!id||id==='diagnostic')return;
  var t=tests.filter(function(x){return x.id===id})[0];if(!t)return;
  var ta=document.getElementById('assessmentDraft');
  var n=words(ta?ta.value:'');
  var out=document.getElementById('finishAssessmentFeedback');
  if(n<t.min){
    if(out)out.innerHTML='<p class="read-warning">Ton texte contient '+n+' mots. Vise au moins '+t.min+' mots avant d’enregistrer le bilan.</p>';
    return;
  }
  store.drafts[id]=ta?ta.value:store.drafts[id]||'';
  var checks=(store.rubrics[id]||[]).filter(Boolean).length;
  var comp=store.results[id];
  save();
  var html='<div class="assessment-result"><b>Bilan enregistré</b><p>Production écrite : <b>'+n+' mots</b> (objectif '+t.min+'–'+t.max+'). Autoévaluation : <b>'+checks+' / 5</b>.</p>'+(comp!=null?'<p>Compréhension : <b>'+comp+' / '+t.qs.length+'</b>.</p>':'<p class="mut">Corrige aussi la compréhension plus haut.</p>')+'</div>';
  html+='<div class="section-heading"><h2>Correction — Analyse</h2></div>';
  (t.analysis||[]).forEach(function(q,j){
    var user=(store.analysis[id]||{})[j]||(store.analysis[id]||{})[String(j)]||'';
    var model=(t.analysisModels&&t.analysisModels[j])||'Développe ta réponse avec une idée claire, une justification tirée du texte et une phrase de conclusion.';
    html+='<div class="correction-card"><div class="correction-status">Question d’analyse '+(j+1)+'</div><p class="correction-q"><b>'+esc(q)+'</b></p><p><span class="mut">Ta réponse :</span> '+(user?esc(user):'<i class="mut">Non rédigée</i>')+'</p><div class="correction-example"><b>Exemple de correction</b><p>'+esc(model)+'</p></div></div>';
  });
  html+='<div class="section-heading"><h2>Correction — Production écrite</h2></div>';
  html+='<div class="correction-card"><div class="correction-status">Sujet d’expression écrite</div><p class="correction-q"><b>'+esc(t.task)+'</b></p><p><span class="mut">Ton texte :</span> '+n+' mots enregistrés</p><div class="correction-example"><b>Exemple de correction (modèle de réponse)</b><p style="white-space:pre-line">'+esc(t.writingModel||'Structure conseillée : introduction, 2 idées avec exemples, conclusion. Vérifie les temps et le nombre de mots.')+'</p><p class="mut">Ne copie pas le modèle : compare la structure et la clarté avec ta rédaction.</p></div></div>';
  html+='<p class="mut">Les exemples aident à comprendre le niveau attendu. Une correction par un enseignant reste utile pour la grammaire fine.</p><a class="btn full" href="#/assessment">Retour au catalogue</a>';
  if(out)out.innerHTML=html;
  var finish=document.getElementById('finishAssessment');
  if(finish){finish.textContent='Travail enregistré ✓';finish.disabled=true;}
}

function doSubmitDiagnostic(){
  var ta=document.getElementById('diagnosticDraft');
  var score=0,total=0,missing=0,a={};
  tests.slice(0,3).forEach(function(t,i){
    t.qs.slice(0,3).forEach(function(q,j){
      var id='d'+i+'-'+j;
      var el=document.querySelector('input[name="'+id+'"]:checked');
      total++;
      if(!el)missing++;
      else a[id]=el.value;
      if(a[id]===q[1])score++;
    });
  });
  var box=document.getElementById('diagnosticResult');
  if(missing){
    if(box)box.innerHTML='<p class="read-warning">Réponds aux '+missing+' question(s) restante(s) avant de valider.</p>';
    return;
  }
  store.answers.diagnostic=a;
  var n=words(ta?ta.value:'');
  if(n<100){
    if(box)box.innerHTML='<p class="read-warning">Ajoute ta production écrite (au moins 100 mots) avant de terminer le diagnostic.</p>';
    return;
  }
  store.drafts.diagnostic=ta?ta.value:store.drafts.diagnostic||'';
  store.results.diagnostic=score;
  save();
  var level=score>=8?'B1–B2 · Intermédiaire avancé':score>=5?'A2–B1 · Élémentaire avancé':'A1–A2 · Débutant / élémentaire';
  var cards='';
  tests.slice(0,3).forEach(function(t,i){
    t.qs.slice(0,3).forEach(function(q,j){
      var id='d'+i+'-'+j;var user=a[id];var ok=user===q[1];var explain=q[3]||'Appuie ta réponse sur le texte.';
      cards+='<div class="correction-card '+(ok?'is-ok':'is-ko')+'"><div class="correction-status">'+(ok?'✓ Correct':'✗ À revoir')+' · '+esc(t.title)+' · Q'+(j+1)+'</div><p class="correction-q"><b>'+esc(q[0])+'</b></p><p><span class="mut">Ta réponse :</span> '+esc(user||'—')+'</p><p><span class="mut">Bonne réponse :</span> <b>'+esc(q[1])+'</b></p><div class="correction-example"><b>Exemple de correction</b><p>'+esc(explain)+'</p><p class="mut">Réponse modèle : « '+esc(q[1])+' ».</p></div></div>';
    });
  });
  if(box)box.innerHTML='<div class="assessment-result"><span class="eyebrow">RÉSULTAT INDICATIF</span><div class="grade">'+score+' / '+total+'</div><h3>Niveau estimé : '+level+'</h3><p>Correction de chaque question de compréhension :</p></div>'+cards+'<div class="correction-card"><div class="correction-status">Production écrite</div><div class="correction-example"><b>Exemple de correction (méthode)</b><p>Introduction claire, 2 arguments avec exemples, conclusion. Objectif 100–150 mots.</p></div></div><p class="mut">Pour confirmer ton niveau, passe aussi les tests de grammaire, vocabulaire et écoute.</p><a class="btn p full" href="#/tests">Voir les autres évaluations</a>';
  var b=document.getElementById('submitDiagnostic');
  if(b)b.disabled=true;
}

function restoreAssessmentUi(){
  var id=currentAssessmentId();if(!id)return;
  if(id==='diagnostic')return;
  var t=tests.filter(function(x){return x.id===id})[0];if(!t)return;
  if(store.results[id]!=null&&store.answers[id]){
    renderComprehensionFeedback(t,store.results[id],normAns(store.answers[id]));
    var check=document.getElementById('checkAssessment');
    if(check)check.textContent='Revoir / recalculer la correction';
  }
}

/* Un seul écouteur global : survit aux re-renders du routeur */
if(!window.__pkAssessmentDelegated){
  window.__pkAssessmentDelegated=true;
  document.addEventListener('click',function(e){
    var t=e.target;
    if(!t)return;
    var btn=t.id?t:t.closest&&t.closest('button, a, label, input');
    var id=(t.id||(btn&&btn.id)||'');
    if(id==='checkAssessment'||(btn&&btn.id==='checkAssessment')){
      e.preventDefault();
      doCheckAssessment();
      return;
    }
    if(id==='finishAssessment'||(btn&&btn.id==='finishAssessment')){
      e.preventDefault();
      doFinishAssessment();
      return;
    }
    if(id==='submitDiagnostic'||(btn&&btn.id==='submitDiagnostic')){
      e.preventDefault();
      doSubmitDiagnostic();
      return;
    }
  },false);

  document.addEventListener('input',function(e){
    var el=e.target;if(!el)return;
    var aid=currentAssessmentId();
    if(el.id==='assessmentDraft'&&aid&&aid!=='diagnostic'){
      store.drafts[aid]=el.value;save();
      var c=document.getElementById('assessmentCount');if(c)c.textContent=words(el.value)+' mots';
      var m=document.getElementById('draftAutoMsg');if(m){m.textContent='Brouillon enregistré ✓';m.style.color='var(--ok,#16834a)';}
      return;
    }
    if(el.id==='diagnosticDraft'){
      store.drafts.diagnostic=el.value;save();
      var c2=document.getElementById('diagnosticCount');if(c2)c2.textContent=words(el.value)+' mots';
      return;
    }
    if(el.getAttribute&&el.getAttribute('data-assessment-analysis')!=null&&aid&&aid!=='diagnostic'){
      store.analysis[aid]=store.analysis[aid]||{};
      store.analysis[aid][el.getAttribute('data-assessment-analysis')]=el.value;save();
      var m2=document.getElementById('analysisSaveMsg');if(m2){m2.textContent='Réponses d’analyse enregistrées ✓';m2.style.color='var(--ok,#16834a)';}
    }
  },false);

  document.addEventListener('change',function(e){
    var el=e.target;if(!el)return;
    var aid=currentAssessmentId();
    if(el.name&&el.name.indexOf('aq')===0&&aid&&aid!=='diagnostic'){
      store.answers[aid]=store.answers[aid]||{};
      store.answers[aid][+el.name.replace('aq','')]=el.value;save();
      return;
    }
    if(el.name&&el.name.charAt(0)==='d'&&aid==='diagnostic'){
      store.answers.diagnostic=store.answers.diagnostic||{};
      store.answers.diagnostic[el.name]=el.value;save();
      return;
    }
    if(el.getAttribute&&el.getAttribute('data-assessment-rubric')!=null&&aid&&aid!=='diagnostic'){
      store.rubrics[aid]=store.rubrics[aid]||[];
      store.rubrics[aid][+el.getAttribute('data-assessment-rubric')]=el.checked;save();
      return;
    }
    if(el.getAttribute&&el.getAttribute('data-diagnostic-rubric')!=null){
      store.rubrics.diagnostic=store.rubrics.diagnostic||[];
      store.rubrics.diagnostic[+el.getAttribute('data-diagnostic-rubric')]=el.checked;save();
    }
  },false);
}

function bindPage(){
  /* Compat : restaure l’UI après rendu du routeur */
  setTimeout(restoreAssessmentUi,0);
  setTimeout(restoreAssessmentUi,60);
}

window.addEventListener('hashchange',function(){
  var p=(location.hash||'').replace(/^#\/?/,'').split('/');
  if(p[0]==='assessment')bindPage();
},false);

var appEl=document.getElementById('app')||(P&&P.app);
if(appEl){
  var obs=new MutationObserver(function(){
    if((location.hash||'').indexOf('assessment')>=0)bindPage();
  });
  obs.observe(appEl,{childList:true});
}
if((location.hash||'').indexOf('assessment')>=0)bindPage();


/* Register real routes so the main router does not fall back to home */
R.assessment=function(id){
  if(!id)return hub();
  if(id==='diagnostic')return diagnostic();
  return page(id);
};
R['assessment-final']=function(){return page('final');};

var oldTests=R.tests;
R.tests=function(){
  return oldTests()+
    '<div class="section-heading"><h2>Épreuve finale avec production écrite</h2></div>'+
    '<a class="continue-row" href="#/assessment/final"><span class="lesson-symbol">Aa</span><span class="grow"><b>Final Assessment · Critical Thinking</b><small>Compréhension, analyse et rédaction B2–C1</small></span>'+ic('chev')+'</a>'+
    '<div class="section-heading"><h2>Épreuves complètes</h2><a href="#/assessment">Tout voir</a></div>'+
    '<a class="continue-row" href="#/assessment"><span class="lesson-symbol">✓</span><span class="grow"><b>Catalogue des épreuves</b><small>BEPC, BAC, diagnostic</small></span>'+ic('chev')+'</a>'+
    '<a class="continue-row" href="#/assessment/diagnostic"><span class="lesson-symbol">◎</span><span class="grow"><b>Évaluer mon niveau</b><small>Compréhension + rédaction · ~20 min</small></span>'+ic('chev')+'</a>'+
    '<a class="continue-row" href="#/placement"><span class="lesson-symbol">A1</span><span class="grow"><b>Test de niveau (grammaire)</b><small>30 questions · A1 → B1</small></span>'+ic('chev')+'</a>'+
    '<a class="continue-row" href="#/placement-pro"><span class="lesson-symbol">CE</span><span class="grow"><b>Test CECRL A1–C1</b><small>28 questions progressives</small></span>'+ic('chev')+'</a>';
};

var oldExamens=R.examens;
R.examens=function(){
  var h=oldExamens?oldExamens():'';
  return h+
    '<section class="pro-panel"><span class="exam-tag">READING &amp; WRITING</span>'+
    '<h3>Épreuves de compréhension et de production</h3>'+
    '<p class="mut">Sujets complets avec questions, analyse et rédaction.</p>'+
    '<a class="btn p full" href="#/assessment">Accéder aux épreuves</a>'+
    '<a class="btn full" href="#/assessment/diagnostic">Évaluer mon niveau</a></section>';
};

})();
