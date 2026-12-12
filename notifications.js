/* PK English — Notification system (local reminders + Web Notifications API)
   Works while the app/tab is open or in background on supporting browsers.
   True push when app is fully closed requires a server + VAPID (not in this frontend-only build).
*/
(function(){
'use strict';

var defaults={
  enabled:false,
  wordEnabled:true,
  wordTime:'07:00',
  challengeEnabled:true,
  challengeTime:'17:00',
  remindersEnabled:true,
  reminders:['08:00','13:00','20:00'],
  days:[0,1,2,3,4,5,6],
  sent:{},
  lastPrompt:''
};

function S(){return (window.PK&&PK.S)||{};}
function save(){if(window.PK&&PK.save)PK.save();else try{localStorage.setItem('pke2',JSON.stringify(S()));}catch(e){}}

function prefs(){
  var st=S();
  st.notifications=st.notifications||{};
  var n=st.notifications;
  Object.keys(defaults).forEach(function(k){
    if(n[k]===undefined)n[k]=Array.isArray(defaults[k])?defaults[k].slice():defaults[k];
  });
  if(!Array.isArray(n.reminders)||n.reminders.length<3)n.reminders=['08:00','13:00','20:00'];
  if(!Array.isArray(n.days))n.days=[0,1,2,3,4,5,6];
  n.sent=n.sent||{};
  return n;
}

function today(){
  var d=new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}

function dayNumber(){
  var d=new Date();
  return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}

function permission(){
  if(!('Notification' in window))return 'unsupported';
  return Notification.permission; // granted | denied | default
}

function dailyWord(){
  try{
    if(window.PK&&PK.qs&&PK.qs.pool){
      var list=PK.qs.pool(1);
      if(list&&list.length){var v=list[dayNumber()%list.length];return {en:v[0],fr:v[1]};}
    }
  }catch(_){}
  try{
    var pool=[],D=(window.PK&&PK.D)||window.DATA;
    (D&&D.lessons||[]).forEach(function(l){(l.vocab||[]).forEach(function(v){if(v&&v[0]&&v[1])pool.push(v);});});
    if(pool.length){var x=pool[dayNumber()%pool.length];return {en:x[0],fr:x[1]};}
  }catch(_){}
  return {en:'Consistency',fr:'Régularité'};
}

function nextLessonPath(){
  try{
    var done=(window.PK&&PK.S&&PK.S.done)||{};
    for(var i=1;i<=144;i++)if(!done[i])return './#/lesson/'+i;
  }catch(_){}
  return './#/';
}

function showNotification(title,body,tag,url){
  if(!('Notification' in window)||Notification.permission!=='granted')return Promise.resolve(false);
  var options={
    body:body||'',
    icon:'icon-192.png',
    badge:'icon-192.png',
    tag:tag||('pk-'+Date.now()),
    renotify:!!tag,
    requireInteraction:false,
    data:{url:url||'./#/'}
  };
  if(navigator.serviceWorker&&navigator.serviceWorker.ready){
    return navigator.serviceWorker.ready.then(function(reg){
      return reg.showNotification(title,options);
    }).then(function(){return true;}).catch(function(){
      try{new Notification(title,options);return true;}catch(_){return false;}
    });
  }
  try{new Notification(title,options);return Promise.resolve(true);}catch(_){return Promise.resolve(false);}
}

function fireOnce(key,title,body,url){
  var n=prefs();
  var stamp=today()+'|'+key;
  if(n.sent[stamp])return Promise.resolve(false);
  n.sent[stamp]=1;
  /* prune old keys */
  Object.keys(n.sent).forEach(function(k){if(k.slice(0,10)<today())delete n.sent[k];});
  save();
  return showNotification(title,body,key,url);
}

function checkSchedule(){
  var n=prefs();
  if(!n.enabled)return;
  if(permission()!=='granted')return;
  var now=new Date();
  var day=now.getDay();
  if(n.days.indexOf(day)<0)return;
  var time=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');

  if(n.wordEnabled&&n.wordTime===time){
    var w=dailyWord();
    fireOnce('word','📖 Mot du jour : '+w.en,w.fr+' · Ouvre PK English pour le mémoriser.','./#/');
  }
  if(n.challengeEnabled&&n.challengeTime===time){
    fireOnce('challenge','🎯 Défi du jour','10 questions en 4 étapes pour pratiquer ton anglais (≈ 4 min).','./#/daily');
  }
  if(n.remindersEnabled&&Array.isArray(n.reminders)){
    n.reminders.forEach(function(t,i){
      if(t===time)fireOnce('reminder-'+i,'⏰ C’est l’heure d’apprendre','Quelques minutes sur PK English pour garder ta série.','./#/path');
    });
  }
}

function requestPermission(){
  if(!('Notification' in window))return Promise.resolve('unsupported');
  return Notification.requestPermission().then(function(p){
    var n=prefs();
    if(p==='granted'){n.enabled=true;save();}
    return p;
  });
}

function updatePrefs(partial){
  var n=prefs();
  Object.keys(partial||{}).forEach(function(k){n[k]=partial[k];});
  if(n.enabled&&permission()!=='granted')n.enabled=false;
  save();
  return n;
}

function readFromDom(){
  var n=prefs();
  var map={
    wordEnabled:'np_wordEnabled',
    challengeEnabled:'np_challengeEnabled',
    remindersEnabled:'np_remindersEnabled'
  };
  Object.keys(map).forEach(function(k){
    var el=document.getElementById(map[k]);
    if(el)n[k]=!!el.checked;
  });
  var wt=document.getElementById('np_wordTime');if(wt&&wt.value)n.wordTime=wt.value;
  var ct=document.getElementById('np_challengeTime');if(ct&&ct.value)n.challengeTime=ct.value;
  n.reminders=[0,1,2].map(function(i){
    var el=document.getElementById('np_r'+i);
    return (el&&el.value)||['08:00','13:00','20:00'][i];
  });
  var days=[];
  document.querySelectorAll('.np_day').forEach(function(c){if(c.checked)days.push(+c.value);});
  if(days.length)n.days=days;
  if(permission()==='granted')n.enabled=true;
  save();
  return n;
}

function test(){
  return requestPermission().then(function(p){
    if(p!=='granted')return {ok:false,reason:p};
    return showNotification(
      '✅ PK English',
      'Les notifications fonctionnent sur cet appareil.',
      'pk-test',
      './#/notifications'
    ).then(function(ok){return {ok:ok,reason:p};});
  });
}

function shouldShowPrompt(){
  if(permission()!=='default')return false;
  var n=prefs();
  if(n.lastPrompt===today())return false;
  return true;
}

function markPromptShown(){
  var n=prefs();
  n.lastPrompt=today();
  save();
}

/* Soft banner désactivé sur l’accueil (on garde uniquement la bannière d’installation de l’app).
   Les rappels restent configurables dans Profil > Notifications. */
function maybeBanner(){
  /* Intentionnellement vide : pas de notification « Active les rappels » sur la page d’accueil. */
}

function bindUi(){
  var en=document.getElementById('pkNotifEnable');
  var permEl=document.getElementById('pkNotifPermission');
  function refresh(){
    var p=permission();
    if(permEl){
      permEl.textContent=p==='granted'?'Autorisées sur cet appareil':p==='denied'?'Bloquées dans le navigateur':p==='unsupported'?'Non supportées sur cet appareil':'Non autorisées';
    }
    if(en)en.textContent=p==='granted'?'Activées':'Autoriser';
  }
  refresh();
  if(en)en.onclick=function(){
    requestPermission().then(function(){refresh();});
  };
  var saveBtn=document.getElementById('npSave');
  if(saveBtn)saveBtn.onclick=function(){
    readFromDom();
    checkSchedule();
    alert('Préférences de notifications enregistrées.');
  };
  var testBtn=document.getElementById('npTest');
  if(testBtn)testBtn.onclick=function(){
    test().then(function(r){
      if(!r.ok){
        if(r.reason==='denied')alert('Notifications bloquées. Autorise-les dans les réglages du navigateur.');
        else if(r.reason==='unsupported')alert('Ce navigateur ne prend pas en charge les notifications.');
        else alert('Autorise d’abord les notifications.');
      }
    });
  };
}

/* Public API */
window.PKNotify={
  prefs:prefs,
  permission:permission,
  requestPermission:requestPermission,
  updatePrefs:updatePrefs,
  readFromDom:readFromDom,
  test:test,
  show:showNotification,
  checkSchedule:checkSchedule,
  dailyWord:dailyWord,
  bindUi:bindUi,
  maybeBanner:maybeBanner
};

/* Scheduler: every 20s + on focus */
prefs();
checkSchedule();
setInterval(checkSchedule,20000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)checkSchedule();});
window.addEventListener('focus',checkSchedule);

/* Bind UI when notifications page is shown */
var app=document.getElementById('app');
if(app){
  var mo=new MutationObserver(function(){
    if(location.hash.indexOf('#/notifications')===0)bindUi();
    if(!location.hash||location.hash==='#/'||location.hash==='#')maybeBanner();
  });
  mo.observe(app,{childList:true});
}
window.addEventListener('hashchange',function(){
  if(location.hash.indexOf('#/notifications')===0)setTimeout(bindUi,0);
  if(!location.hash||location.hash==='#/'||location.hash==='#')setTimeout(maybeBanner,50);
});

})();
