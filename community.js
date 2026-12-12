/* PK English V17 — communauté WhatsApp :
   bouton flottant « Groupe » partout, carte professionnelle uniquement sur l’accueil.
   Plus de carte dans le profil ni dans les outils. */
(function(){
"use strict";
var P=window.PK;if(!P)return;
var cfg=window.PK_V13_CONFIG||{};
function url(){
  if(cfg.whatsappGroupUrl)return cfg.whatsappGroupUrl;
  var n=(P.D&&P.D.meta&&P.D.meta.wa)||"";
  return n?"https://wa.me/"+n+"?text="+encodeURIComponent("Bonjour, je veux rejoindre le groupe WhatsApp PK English."):"#/me";
}
function direct(){return !!cfg.whatsappGroupUrl}
var WA='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.03-1.58A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.98.94.97-2.9-.2-.31a8.2 8.2 0 1 1 6.69 3.59Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.3c-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z"/></svg>';
/* Carte sobre et professionnelle (accueil uniquement) */
function card(){
  return '<section class="pk17-wa">'+
    '<div class="pk17-wa-left">'+
      '<div class="pk17-wa-ico">'+WA+'</div>'+
      '<div class="pk17-wa-txt"><b>Groupe WhatsApp</b><span>Exercices, conseils et entraide entre apprenants</span></div>'+
    '</div>'+
    '<a class="pk17-wa-btn" id="pk16WaCard" href="'+url()+'" target="_blank" rel="noopener">Rejoindre</a>'+
  '</section>';
}
function row(){return '<a class="pk-list-row" href="'+url()+'" target="_blank" rel="noopener"><span class="pk-list-ico" style="--c:#25D366">'+WA+'</span><span class="pk-list-txt"><b>Groupe WhatsApp</b></span><i class="pk-chev">›</i></a>'}
P.community={url:url,card:card,row:row,direct:direct,icon:WA};
var R=P.R;
/* accueil : carte sobre + raccourcis, sans injecter ailleurs */
var oh=R.home;R.home=function(){var h=oh.apply(this,arguments);if(typeof h!=="string")return h;
  var quick='<div class="pk16-quick"><a class="pk16-tile" href="#/library"><span>📚</span><b>Bibliothèque</b><small>Toutes les leçons</small></a><a class="pk16-tile" href="#/daily"><span>🎯</span><b>Défi du jour</b><small>10 questions</small></a></div>';
  var i=h.indexOf("</section>");return i<0?h+card()+quick:h.slice(0,i+10)+card()+quick+h.slice(i+10)};
/* profil et outils : plus de carte WhatsApp (uniquement le FAB) */
/* bouton flottant « Groupe » visible partout */
var fab=document.createElement("a");fab.className="pk16-fab";fab.id="pk16Fab";fab.target="_blank";fab.rel="noopener";fab.setAttribute("aria-label","Rejoindre le groupe WhatsApp");fab.innerHTML=WA+'<span>Groupe</span>';document.body.appendChild(fab);
function sync(){fab.href=url();var h=(location.hash||"#/").replace(/^#\/?/,"").split("/")[0]||"home";var show={home:1,path:1,tools:1,tests:1,me:1,library:1,daily:1,games:1,c30:1,guide6:1,express5:1,prononce:1}[h];fab.style.display=show?"flex":"none"}
window.addEventListener("hashchange",sync);sync();
/* lien existant dans Réglages : utilise la même adresse */
var obs=new MutationObserver(function(){var a=document.getElementById("pkWaLink");if(a&&!a.dataset.pk16){a.dataset.pk16="1";a.href=url();a.target="_blank";a.rel="noopener";a.onclick=null}});
obs.observe(document.body,{childList:true,subtree:true});
})();
