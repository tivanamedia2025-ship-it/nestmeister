/* Nestmeister "Mein Zuhause": reads the visitor's home profile from localStorage (this browser only)
   and marks matching guides. Nothing is sent to any server. */
(function(){
  var KEY='nm-home';
  function get(){try{return JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){return null;}}
  function set(v){try{if(v)localStorage.setItem(KEY,JSON.stringify(v));else localStorage.removeItem(KEY);}catch(e){}}
  function tok(t,P){switch(t){
    case'g':return P.o==='garden';case'o':return P.o==='balcony'||P.o==='garden';case'h':return P.t==='house';
    case'f':return P.h==='gas'||P.h==='oil';case'hp':return P.h==='hp';case'p':return P.p==='1';case'np':return P.p!=='1';
    case'e':return P.e==='plan'||P.e==='yes';case'ep':return P.e==='plan';case'he':return P.h==='hp'||P.e==='plan'||P.e==='yes';}return false;}
  function fits(k,P){var R=window.NM_RULES||{},r=R[k];if(!P||r==null||r==='')return false;
    var ts=r.split('+');for(var i=0;i<ts.length;i++){if(!tok(ts[i],P))return false;}return true;}
  function complete(P){return P&&P.t&&P.o&&P.h&&P.p&&P.e;}
  window.NMHome={get:get,set:set,fits:fits,complete:complete,apply:apply};
  function apply(){
    var P=get(),lang=document.documentElement.lang==='de'?'de':'en';
    var label=lang==='de'?'Passt zu Ihrem Zuhause':'Fits your home';
    document.querySelectorAll('[data-k]').forEach(function(el){
      if(el.closest('.mz'))return;
      var b=el.querySelector(':scope > .fit-badge, :scope .fit-slot > .fit-badge');
      var ok=fits(el.getAttribute('data-k'),P);
      el.classList.toggle('fits',ok);
      if(ok&&!b){b=document.createElement(el.tagName==='HEADER'?'a':'span');b.className='fit-badge';
        if(el.tagName==='HEADER')b.href='/'+lang+'/#mein-zuhause';
        b.innerHTML=(window.NMI?NMI('house'):'')+label;
        var slot=el.querySelector('.fit-slot')||el;slot.appendChild(b);}
      else if(!ok&&b)b.remove();
    });
    var f=document.querySelector('.site-header .mz-link');if(f)f.classList.toggle('on',!!complete(P));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(apply,0);});else setTimeout(apply,0);
})();
