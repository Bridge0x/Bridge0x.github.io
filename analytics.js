/* Google Analytics 4, loaded only after the visitor accepts. */
(function(){
  var ID='G-S9HGQBZY73',KEY='cookie-consent',DAYS=180,off='ga-disable-'+ID,started=false,box;
  var it=/^it/i.test(navigator.language||'');
  var T=it?{t:'Cookie di statistica',p:'Uso Google Analytics per capire quante persone visitano il sito. Si attiva solo se accetti.',y:'Accetta',n:'Rifiuta',x:'Chiudi e rifiuta',i:'Informativa privacy',c:'Preferenze cookie'}
    :{t:'Analytics cookies',p:'I use Google Analytics to see how many people visit this site. It only runs if you accept.',y:'Accept',n:'Decline',x:'Close and decline',i:'Privacy policy',c:'Cookie preferences'};
  function read(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&Date.now()-v.at<DAYS*864e5)return v.ok}catch(e){}return null}
  function save(ok){try{localStorage.setItem(KEY,JSON.stringify({ok:ok,at:Date.now()}))}catch(e){}}
  function gtag(){window.dataLayer.push(arguments)}
  function start(){
    window[off]=false;if(started)return;started=true;
    window.dataLayer=window.dataLayer||[];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:DAYS*86400});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  function stop(){
    window[off]=true;
    var h=location.hostname.replace(/^www\./,'');
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(/^_ga/.test(n))['','; domain='+h,'; domain=.'+h].forEach(function(d){document.cookie=n+'=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'+d});
    });
  }
  function choose(ok){save(ok);if(ok)start();else stop();if(box){box.remove();box=null}}
  function ask(){
    if(box)return;
    box=document.createElement('section');box.className='ck';box.setAttribute('aria-label',T.t);
    box.innerHTML='<button class="ck-x" type="button" aria-label="'+T.x+'" title="'+T.x+'">×</button><b>'+T.t+'</b><p>'+T.p+' <a href="/privacy/">'+T.i+'</a></p><div><button type="button" data-ok="0">'+T.n+'</button><button type="button" data-ok="1">'+T.y+'</button></div>';
    box.querySelector('.ck-x').onclick=function(){choose(false)};
    box.querySelectorAll('[data-ok]').forEach(function(b){b.onclick=function(){choose(b.getAttribute('data-ok')==='1')}});
    document.body.appendChild(box);
  }
  var css=document.createElement('style');
  css.textContent='.ck{position:fixed;z-index:50;left:16px;bottom:16px;width:min(380px,calc(100vw - 32px));padding:18px;background:var(--card);color:var(--fg);border:1px solid var(--line);border-radius:16px;box-shadow:0 20px 50px -20px rgba(0,0,0,.6);font:400 14px/1.5 Inter,system-ui,sans-serif;text-align:left}.ck b{font-weight:600;font-size:15px}.ck p{margin:4px 0 14px;color:var(--muted)}.ck a{color:var(--accent);text-decoration:underline}.ck div{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ck div button{padding:11px;border-radius:10px;border:1px solid var(--fg);background:var(--fg);color:var(--bg);font:500 14px Inter,system-ui,sans-serif;cursor:pointer}.ck button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.ck-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;background:none;color:var(--muted);font-size:22px;line-height:1;cursor:pointer}.ck-links{margin-top:16px;font-size:.8rem;color:var(--muted)}.ck-links a{margin:0 8px}';
  document.head.appendChild(css);
  var nav=document.querySelector('footer nav');
  if(!nav){nav=document.createElement('p');nav.className='ck-links';(document.querySelector('.card .body')||document.body).appendChild(nav)}
  [['/privacy/','Privacy'],['#cookies',T.c]].forEach(function(l){
    var a=document.createElement('a');a.href=l[0];a.textContent=l[1];
    if(l[0]==='#cookies')a.onclick=function(e){e.preventDefault();ask()};
    nav.appendChild(a);
  });
  addEventListener('message',function(e){
    if(e.origin==='https://calendly.com'&&e.data&&e.data.event==='calendly.event_scheduled'&&started&&!window[off])gtag('event','generate_lead',{method:'calendly'});
  });
  var c=read();if(c===true)start();else if(c===null)ask();
})();
