/* Panel del administrador: genera datos.json con lo que ven los clientes. */
(function(){
 var cs=document.currentScript,keys=(cs.getAttribute('data-keys')||'').split(',').filter(Boolean);
 var box=document.getElementById('adminContent');if(!box)return;
 var p=document.createElement('section');p.className='panel';
 p.innerHTML='<h2>Publicar para los clientes</h2><p class="muted">Los cambios que haces aquí se guardan solo en este equipo. Para que todos los clientes los vean: pulsa el botón, y sube el archivo <b>datos.json</b> a la carpeta principal de tu repositorio en GitHub (Add file → Upload files), reemplazando el anterior. En unos minutos todos verán lo mismo.</p><div class="inline-form"><button type="button" class="gold-btn" id="pubBtn">Descargar datos.json para publicar</button></div><p class="notice" id="pubMsg"></p>';
 box.insertBefore(p,box.firstChild);
 document.getElementById('pubBtn').addEventListener('click',function(){
  var data={};keys.forEach(function(k){try{var v=localStorage.getItem(k);if(v!==null)data[k]=v}catch(e){}});
  var blob=new Blob([JSON.stringify({version:1,savedAt:new Date().toISOString(),data:data})],{type:'application/json'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='datos.json';document.body.appendChild(a);a.click();a.remove();
  document.getElementById('pubMsg').textContent='Archivo generado. Ahora súbelo a GitHub reemplazando datos.json.';
 });
})();
