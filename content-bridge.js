/* PK English V16 — relie le contenu extrait des PDF au reste de l'application :
   dictionnaire (PK_DICT_EXTRA) et jeu « Construire la phrase » (PK_PHRASES). */
(function(){
"use strict";
var C30=window.PK_C30||[],C6=window.PK_C6M||[],CJ=window.PK_CJE||[];
var dict=[],seen={};
function add(en,fr,pos){en=String(en||"").trim();fr=String(fr||"").trim();if(!en||!fr)return;var k=en.toLowerCase();if(seen[k])return;seen[k]=1;dict.push([en,fr,pos])}
C30.forEach(function(l){l.items.forEach(function(it){var en=it[1],w=en.split(/\s+/).length;if(w<=4&&!/[.!?]$/.test(en)&&!/\//.test(en))add(en,it[0],"Vocabulaire")})});
C6.forEach(function(s){s.blocks.forEach(function(b){if(b.t==="table"&&b.head.length>=2&&/anglais/i.test(b.head[0])&&/fran/i.test(b.head[1])){b.rows.forEach(function(r){if(r[0]&&r[1]&&r[0].length<40)add(r[0].replace(/\.\.\.$/,""),r[1].replace(/\.\.\.$/,""),"Expression")})}})});
CJ.forEach(function(e){if(e.fr)add(e.en.charAt(0)+e.en.slice(1).toLowerCase(),e.fr,"Expression")});
window.PK_DICT_EXTRA=dict;
/* Jeu de phrases : on ajoute les phrases courtes des leçons bilingues */
var ph=window.PK_PHRASES||[],have={};ph.forEach(function(p){have[p.en.toLowerCase()]=1});var added=0;
C30.forEach(function(l){var lv=l.n<=33?"A1":l.n<=66?"A2":"B1";l.items.forEach(function(it){var en=it[1],w=en.split(/\s+/).length;if(w>=3&&w<=9&&/[.!?]$/.test(en)&&!/\(|\//.test(en)&&!have[en.toLowerCase()]&&it[0].length<80){have[en.toLowerCase()]=1;ph.push({level:lv,fr:it[0],en:en});added++}})});
window.PK_PHRASES=ph;
window.PK_CONTENT_STATS={dictionary:dict.length,phrasesAdded:added,lessons30:C30.length,pairs30:C30.reduce(function(a,l){return a+l.items.length},0),sections6:C6.length,lessons5:(window.PK_C5M||[]).length,pron:CJ.length};
})();
