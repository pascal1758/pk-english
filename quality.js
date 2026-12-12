/* PK English — Quality improvements for existing learning tools */
(function(){
 "use strict";
 var P=window.PK;if(!P)return;
 // Keep daily vocabulary deterministic and use the same lesson vocabulary as the daily challenge.
 // Add a small, honest learning-data summary to the existing analytics screen.
 var oldAnalytics=P.R.analytics;
 if(oldAnalytics){P.R.analytics=function(){
  var html=oldAnalytics(),S=P.S,levels=S.lv||{},labels={vocab:"Vocabulaire",gram:"Grammaire",verbs:"Verbes",prep:"Prépositions",pron:"Pronoms",listen:"Écoute",write:"Écriture",read:"Lecture",order:"Ordre des mots",match:"Associations"};
  var rows=Object.keys(labels).map(function(k){var vals=[1,2,3].map(function(n){return levels[k+n]}).filter(function(v){return typeof v==="number"});if(!vals.length)return null;var best=Math.max.apply(Math,vals);return '<div class="history-line"><span class="grow"><b>'+labels[k]+'</b><small>'+vals.length+' niveau(x) évalué(s)</small></span><strong>'+best+'%</strong></div>'}).filter(Boolean).join('');
  var panel='<section class="pro-panel"><h3>Résultats par compétence</h3>'+(rows||'<p class="mut">Les résultats par compétence apparaîtront après tes premiers tests.</p>')+'</section>';
  return html.replace('</section><a class="btn full" href="#/calendar">Voir le calendrier d’apprentissage</a>',panel+'</section><a class="btn full" href="#/calendar">Voir le calendrier d’apprentissage</a>');
 };}
})();
