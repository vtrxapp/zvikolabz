// Links to sections of the old homepage still work.
(function(){var to={problems:'#services',prototype:'/free-website-prototype',why:'#studio',careers:'/careers',faq:'#questions',contact:'#start'}[location.hash.slice(1)];if(to)location.replace(to)})();
// First visit: the full logo build (2 seconds). Later loads: a half-second version. None if reduced motion is on.
(function(){var r=document.documentElement;if(matchMedia('(prefers-reduced-motion:reduce)').matches||location.hash.length>1&&location.hash!=='#top')return;var s=0;try{s=localStorage.getItem('zl-intro');localStorage.setItem('zl-intro','1')}catch(e){}r.className=s?'i2':'i1';r.style.setProperty('--d',s?'.25s':'1.45s');
// If the page script is slow or fails to load, clear the logo anyway so the page can be used.
setTimeout(function(){if(!window.zlReady)r.classList.remove('i1','i2')},4000)})();
