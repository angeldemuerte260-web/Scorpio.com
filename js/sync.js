/* Sincroniza los datos publicados por el administrador (datos.json) con los visitantes.
   - Visitante (cliente): se cargan los datos publicados y se reemplazan los locales de esos campos.
   - Administrador (dispositivo donde inició sesión): se respetan sus datos locales. */
(function(){
 var cs=document.currentScript,base=cs.src.slice(0,cs.src.lastIndexOf('/')+1);
 var keys=(cs.getAttribute('data-keys')||'').split(',').filter(Boolean);
 var next=(cs.getAttribute('data-next')||'').split(',').filter(Boolean);
 function run(){next.forEach(function(n){var s=document.createElement('script');s.src=base+n;s.async=false;document.body.appendChild(s)})}
 var admin=false;try{admin=localStorage.getItem('pub_admin')==='1'}catch(e){}
 if(admin||!window.fetch){run();return}
 fetch(base+'../datos.json?v='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
  var d=(j&&j.data)||{};
  keys.forEach(function(k){try{if(typeof d[k]==='string')localStorage.setItem(k,d[k]);else localStorage.removeItem(k)}catch(e){}});
 }).catch(function(){}).then(run);
})();
