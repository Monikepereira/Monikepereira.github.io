// Abertura da Home: pera balança e abre ao clicar
(function(){
  var pear=document.getElementById('pear'), stage=document.getElementById('stage');
  var opened=false;
  function wobble(){ if(!pear.classList.contains('landed'))return; if(pear.getAnimations && pear.getAnimations().some(function(a){return a.playState==='running'}))return; pear.classList.remove('swing'); void pear.offsetWidth; pear.classList.add('swing'); }
  var reduce=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer=reduce?null:setInterval(function(){ if(!opened && !document.hidden) wobble(); },5000);
  pear.addEventListener('click',function(){var o=pear.getAttribute('aria-pressed')==='true';pear.setAttribute('aria-pressed',o?'false':'true');opened=true;if(timer){clearInterval(timer);timer=null;}});
  pear.addEventListener('mouseenter',wobble);
  pear.addEventListener('animationend',function(e){ if(e.animationName==='pearFall') pear.classList.add('landed'); if(e.animationName==='swing') pear.classList.remove('swing'); });
  var op=document.querySelector('.opening');
  if('IntersectionObserver' in window){ new IntersectionObserver(function(es){ document.body.classList.toggle('scrolled', !es[0].isIntersecting); },{rootMargin:'-120px 0px 0px 0px'}).observe(stage); }
})();
