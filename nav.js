/* Header drop-down menus. On a touch screen the first tap on a menu title opens its list, a second tap opens the page. Mouse hover and keyboard focus still open it. */
(function(){
var dds=[].slice.call(document.querySelectorAll('header .dd')).filter(function(d){return !d.classList.contains('pcdd')&&d.firstElementChild});
if(!dds.length)return;
var pt='';
function set(d,o){d.classList.toggle('open',o);d.classList.remove('shut');d.firstElementChild.setAttribute('aria-expanded',o?'true':'false')}
dds.forEach(function(d){var a=d.firstElementChild;a.setAttribute('aria-expanded','false');
 a.addEventListener('pointerdown',function(e){pt=e.pointerType||''});
 a.addEventListener('touchstart',function(){if(!pt)pt='touch'},{passive:true});
 a.addEventListener('click',function(e){var t=pt&&pt!=='mouse';pt='';
  if(t&&!d.classList.contains('open')){e.preventDefault();dds.forEach(function(x){if(x!==d)set(x,false)});set(d,true)}});
 d.addEventListener('focusin',function(){if(!d.classList.contains('shut'))a.setAttribute('aria-expanded','true')});
 d.addEventListener('focusout',function(e){if(!d.contains(e.relatedTarget))set(d,false)});
 d.addEventListener('mouseleave',function(){d.classList.remove('shut')});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Esc'){set(d,false);d.classList.add('shut');a.focus()}});
});
document.addEventListener('click',function(e){dds.forEach(function(d){if(!d.contains(e.target)&&d.classList.contains('open'))set(d,false)})});
})();
