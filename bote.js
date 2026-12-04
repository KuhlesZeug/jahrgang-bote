/* Hohenlayer Bote: Startseite, Ressorts, Suche, Artikel, ePaper. Alles über den Anker in der Adresse. */
(()=>{
WELT.EMB.stadt_schwarz='bilder/stadt.png';
const strip=s=>s.replace(/width="[^"]*" height="[^"]*"/,'');

const RES=['Hohenlay','Mittelrhein','Wirtschaft','Sport'];
const nav=document.getElementById('ressorts');
nav.innerHTML=`<a href="#" data-r="">Startseite</a>`+RES.map(r=>`<a href="#ressort/${r}" data-r="${r}">${r}</a>`).join('')+`<a href="#epaper" data-r="epaper">ePaper</a>`;
const main=document.getElementById('main');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const A=id=>ART.find(a=>a.id===id);
const bild=(a,cls,gr)=>a.bild?`<figure class="${cls||'bild'}"><img src="bilder/${a.bild}.jpg" alt="${esc(a.bu)}" width="1600" height="1067" ${gr?'fetchpriority="high"':'loading="lazy"'} decoding="async"></figure>`:'';
const meta=a=>`<span class="meta"><span class="res">${a.ressort}</span><span>${a.wann}</span></span>`;
const PDF='epaper/Hohenlayer_Bote_Sonderausgabe.pdf';

const suchform=q=>`<form class="suche" id="suche" role="search"><label for="q">Im Archiv suchen</label><div class="feld"><input id="q" type="search" value="${esc(q||'')}" placeholder="Name, Ort, Jahr oder Stichwort" autocomplete="off"><button>Suchen</button></div></form>`;
function bindSuche(){const f=document.getElementById('suche');if(f)f.onsubmit=e=>{e.preventDefault();const q=document.getElementById('q').value.trim();location.hash=q?'suche/'+encodeURIComponent(q):'suche'}}

const epaperBlock=()=>`<section class="epaper" id="epaper" aria-labelledby="ep-h">
<a class="ep-titel" href="${PDF}" download><img src="bilder/epaper_titel.jpg" alt="Titelseite der Sonderausgabe 100 Jahre Falkenrath" width="640" height="921" loading="lazy" decoding="async"></a>
<div class="ep-text"><p class="ep-dach">ePaper</p><h2 id="ep-h">Sonderausgabe: 100 Jahre Sektkellerei Falkenrath</h2>
<p>Vier Seiten zum Jubiläum: die Geschichte des Hauses, die Menschen im Keller, die schweren Jahre und was jetzt auf dem Spiel steht. Dazu Lokales aus Hohenlay.</p>
<a class="knopf" href="${PDF}" download>Ausgabe herunterladen</a><span class="ep-info">PDF, vier Seiten</span></div></section>`;

function start(){
 const auf=A('jubilaeum'),rest=['investor','weinskandal','abfuellanlage'].map(A),klein=['markt','feuerwehr','tus'].map(A);
 main.innerHTML=`
<section class="aufmacher"><a href="#artikel/${auf.id}" class="auf-link">${bild(auf,'auf-bild',1)}
<div class="auf-text"><p class="dach">${auf.dach}</p><h1>${auf.h}</h1><p class="an">${auf.an}</p>${meta(auf)}</div></a></section>
${suchform('')}
<section class="raster" aria-label="Weitere Nachrichten">${rest.map(a=>`<a class="karte" href="#artikel/${a.id}">${bild(a)}<p class="dach">${a.dach}</p><h2>${a.h}</h2><p class="an">${a.an}</p>${meta(a)}</a>`).join('')}</section>
${epaperBlock()}
<div class="unten"><section class="spalte" aria-labelledby="h-lok"><h2 class="rubrik" id="h-lok">Aus Hohenlay</h2>${klein.map(a=>`<a class="zeile mitbild" href="#artikel/${a.id}">${a.bild?`<img class="z-bild" src="bilder/${a.bild}.jpg" alt="" width="1600" height="1073" loading="lazy" decoding="async">`:''}<div><p class="dach">${a.dach}</p><h3>${a.h}</h3><p class="an">${a.an}</p>${meta(a)}</div></a>`).join('')}</section>
<aside class="spalte" aria-labelledby="h-kurz"><h2 class="rubrik" id="h-kurz">Kurz notiert</h2>${KURZ.map(k=>`<p class="kurz">${k}</p>`).join('')}
<h2 class="rubrik" id="h-arch">Aus dem Archiv</h2><a class="zeile" href="#artikel/hagel"><img class="z-archiv" src="bilder/hagel.jpg" alt="" width="1600" height="1073" loading="lazy" decoding="async">${meta(A('hagel'))}<h3>${A('hagel').h}</h3></a></aside></div>`;
 bindSuche();}

function liste(titel,arr,q){
 main.innerHTML=`${suchform(q)}<h1 class="seitentitel">${titel}</h1>
 ${arr.length?`<div class="treffer">${arr.map(a=>`<a class="treff" href="#artikel/${a.id}">${a.bild?`<img src="bilder/${a.bild}.jpg" alt="" width="1600" height="1067" loading="lazy" decoding="async">`:'<span class="ohne"></span>'}<div><p class="dach">${a.dach}</p><h2>${a.h}</h2><p class="an">${a.an}</p>${meta(a)}</div></a>`).join('')}</div>`
 :`<p class="leer">Kein Artikel zu „${esc(q)}“. Versucht es mit einem Namen, einem Ort oder einer Jahreszahl.</p>`}`;
 bindSuche();if(q!=null)document.getElementById('q').focus();}

function suche(q){
 if(!q){liste('Archiv',ART,'');return}
 const w=q.toLowerCase().split(/\s+/).filter(Boolean);
 const tr=ART.filter(a=>{const x=[a.h,a.an,a.dach,a.bu||'',a.ressort,a.t.join(' ')].join(' ').toLowerCase();return w.every(k=>x.includes(k))});
 liste(tr.length?`${tr.length} ${tr.length===1?'Treffer':'Treffer'} für „${esc(q)}“`:'Keine Treffer',tr,q);}

function artikel(a){
 const mehr=ART.filter(x=>x.id!==a.id&&x.ressort===a.ressort).slice(0,3);
 main.innerHTML=`<article class="artikel">
<p class="dach">${a.serie?`<span class="serie">${a.serie}</span>`:a.dach}</p><h1>${a.h}</h1>
<p class="vorspann">${a.an}</p>
<p class="zeile-meta"><span>Von ${AUTOR[a.von]}</span>${meta(a)}</p>
${a.bild?`<figure class="art-bild"><img src="bilder/${a.bild}.jpg" alt="${esc(a.bu)}" width="1600" height="1067" fetchpriority="high" decoding="async"><figcaption>${a.bu} <span>Foto: ${a.bild==='archiv1999'?'Archiv Hohenlayer Bote':'Hohenlayer Bote'}</span></figcaption></figure>`:''}
<div class="text">${a.t.map(p=>`<p>${p}</p>`).join('')}</div></article>
${mehr.length?`<section class="mehr" aria-labelledby="h-mehr"><h2 class="rubrik" id="h-mehr">Mehr aus ${a.ressort}</h2>${mehr.map(x=>`<a class="zeile" href="#artikel/${x.id}"><h3>${x.h}</h3>${meta(x)}</a>`).join('')}</section>`:''}`;}

function aktiv(r){nav.querySelectorAll('a').forEach(x=>x.toggleAttribute('aria-current',x.dataset.r===r))}
function route(){
 const h=decodeURIComponent(location.hash.slice(1));
 if(h.startsWith('artikel/')){const a=A(h.slice(8));if(a){aktiv(a.ressort);artikel(a);scrollTo(0,0);document.title=a.h+', Hohenlayer Bote';return}}
 document.title='Hohenlayer Bote, Nachrichten aus Hohenlay und dem Mittelrheintal';
 if(h.startsWith('ressort/')){const r=h.slice(8);aktiv(r);liste(r,ART.filter(a=>a.ressort===r),null);scrollTo(0,0);return}
 if(h==='suche'||h.startsWith('suche/')){aktiv('');suche(h.slice(6));scrollTo(0,0);return}
 if(h==='epaper'){aktiv('epaper');main.innerHTML=epaperBlock();scrollTo(0,0);return}
 aktiv('');start();if(!h)scrollTo(0,0);}
addEventListener('hashchange',route);route();
})();
