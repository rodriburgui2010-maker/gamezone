const juegos = [
 {id:1,nombre:'Minecraft',genero:'Supervivencia',icono:'⛏️',descripcion:'Explora mundos de bloques, construye y consigue recursos.'},
 {id:2,nombre:'Call of Duty: Modern Warfare',genero:'Acción',icono:'🎯',descripcion:'Juego de acción con campaña y modos multijugador.'},
 {id:3,nombre:'Fortnite',genero:'Acción',icono:'🪂',descripcion:'Compite con otros jugadores y explora diferentes modos.'},
 {id:4,nombre:'EA Sports FC 25',genero:'Deportes',icono:'⚽',descripcion:'Disputa partidos de fútbol y crea tu propio equipo.'},
 {id:5,nombre:'Forza Horizon 5',genero:'Carreras',icono:'🏎️',descripcion:'Conduce coches por un mundo abierto ambientado en México.'},
 {id:6,nombre:'The Legend of Zelda: Breath of the Wild',genero:'Aventura',icono:'🗺️',descripcion:'Explora Hyrule, resuelve puzles y descubre sus secretos.'},
 {id:7,nombre:'Subnautica',genero:'Supervivencia',icono:'🌊',descripcion:'Explora un planeta oceánico y fabrica equipos para sobrevivir.'},
 {id:8,nombre:'Rocket League',genero:'Deportes',icono:'🚗',descripcion:'Combina fútbol y coches en partidos llenos de acción.'},
 {id:9,nombre:'Super Mario Odyssey',genero:'Aventura',icono:'🍄',descripcion:'Viaja por distintos reinos y supera retos de plataformas.'}
];
// Imágenes promocionales de las fichas de Steam y Wikipedia.
const steam = {2:2000950,4:2669320,5:1551360,7:264710,8:252950};
const articulos = {1:'Minecraft',2:'Call of Duty: Modern Warfare (2019 video game)',3:'Fortnite',4:'EA Sports FC 25',5:'Forza Horizon 5',6:'The Legend of Zelda: Breath of the Wild',7:'Subnautica',8:'Rocket League',9:'Super Mario Odyssey'};
const imagenes = {};
const pendientes = {};
function portada(j){
 if(!pendientes[j.id]) pendientes[j.id]=fetch('https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',titles:articulos[j.id],prop:'pageimages',piprop:'thumbnail',pithumbsize:'600',pilicense:'any',redirects:'1',format:'json',origin:'*'})).then(r=>r.json()).then(d=>Object.values(d.query.pages)[0].thumbnail?.source || '').catch(()=> '');
 return pendientes[j.id];
}
function cargarImagen(j, contenedor){
 const img=document.createElement('img'); img.alt='Imagen de '+j.nombre; img.hidden=true;
 contenedor.appendChild(img);
 img.onload=()=>{img.hidden=false;contenedor.querySelector('span').hidden=true;};
 let alternativa=false;
 const buscarAlternativa=()=>{if(alternativa)return;alternativa=true;portada(j).then(url=>{if(url)img.src=url;});};
 img.onerror=()=>{img.hidden=true;contenedor.querySelector('span').hidden=false;buscarAlternativa();};
 if(j.id===1)img.src='imagenes/minecraft.webp';else if(j.id===3)img.src='imagenes/fortnite.webp';else if(steam[j.id])img.src='https://cdn.cloudflare.steamstatic.com/steam/apps/'+steam[j.id]+'/header.jpg';else buscarAlternativa();
}
let favoritos = [];
try { const guardados = JSON.parse(localStorage.getItem('gamezone-favoritos') || '[]'); if(Array.isArray(guardados)) favoritos=guardados.filter(id=>juegos.some(j=>j.id===id)); } catch(e) {}
let soloFavoritos=false;
const buscar=document.getElementById('buscar');
const genero=document.getElementById('genero');
const catalogo=document.getElementById('catalogo');
const botonFavoritos=document.getElementById('favoritos');
function mostrarJuegos(){
 const texto=buscar.value.trim().toLowerCase();
 const filtrados=juegos.filter(j=>j.nombre.toLowerCase().includes(texto)&&(!genero.value||j.genero===genero.value)&&(!soloFavoritos||favoritos.includes(j.id)));
 catalogo.innerHTML='';
 document.getElementById('resultados').textContent=filtrados.length+' videojuegos encontrados';
 botonFavoritos.textContent='♥ Favoritos ('+favoritos.length+')';
 botonFavoritos.setAttribute('aria-pressed',soloFavoritos);
 if(!filtrados.length){catalogo.textContent='No hay videojuegos que coincidan con tu búsqueda.';return;}
 filtrados.forEach(j=>{
 const tarjeta=document.createElement('article');tarjeta.className='juego';
 tarjeta.innerHTML=`<div class="arte"><span aria-hidden="true">${j.icono}</span></div><div class="contenido"><span class="etiqueta">${j.genero}</span><h2>${j.nombre}</h2><p>${j.descripcion}</p><button aria-pressed="${favoritos.includes(j.id)}">${favoritos.includes(j.id)?'♥ Quitar de favoritos':'♡ Añadir a favoritos'}</button></div>`;
 cargarImagen(j,tarjeta.querySelector('.arte'));
 tarjeta.querySelector('button').addEventListener('click',()=>cambiarFavorito(j.id));catalogo.appendChild(tarjeta);
 });
}
function cambiarFavorito(id){
 if(favoritos.includes(id)) favoritos=favoritos.filter(f=>f!==id);else favoritos.push(id);
 try{localStorage.setItem('gamezone-favoritos',JSON.stringify(favoritos));}catch(e){}
 mostrarJuegos();
}
buscar.addEventListener('input',mostrarJuegos);
genero.addEventListener('change',mostrarJuegos);
botonFavoritos.addEventListener('click',()=>{soloFavoritos=!soloFavoritos;mostrarJuegos();});
mostrarJuegos();
