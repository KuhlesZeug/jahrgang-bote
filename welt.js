/* Die Marken der Spielwelt von „Der letzte Jahrgang“. Jede Einrichtung im Spiel hat Logo, Farben, Schriften, Briefkopf und Stempel.
   Embleme aus Higgsfield (Strichzeichnung mit Transparenz) werden über emblem eingesetzt; fehlt eines, greift die gerechnete Fassung. */
const WELT=(()=>{
const O=ORN,f=n=>(+n).toFixed(1);let uid=0;
const S=(w,h,vb,b)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="${vb}">${b}</svg>`;
const EMB={};            /* key -> Bildadresse */
const emb=(k,x,y,w,h,extra)=>EMB[k]?`<image href="${EMB[k]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" ${extra||''}/>`:'';
const BOD="'Bodoni Moda',Georgia,serif",SPE="'Spectral',Georgia,serif",PLX="'IBM Plex Sans Condensed','Arial Narrow',Arial,sans-serif",COU="'Courier Prime','Courier New',monospace",FRA="'UnifrakturMaguntia','Old English Text MT',serif",CAV="'Caveat','Segoe Script',cursive",PIN="'Pinyon Script',cursive";

/* ---------- Tintenstruktur für Stempel ---------- */
function ink(id,seed){return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="${seed||4}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.1 1.55" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="s"/><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="1" seed="${(seed||4)+7}" result="w"/><feDisplacementMap in="s" in2="w" scale="1.6"/></filter>`}
/* Rundstempel: Umschrift oben und unten, Mitte frei belegbar */
function rund(o){const id='r'+(uid++),c=o.col||'#1d2f55',R=o.R||56;
  return S(o.size||130,o.size||130,'0 0 130 130',`<defs>${ink(id+'f',o.seed)}<path id="${id}a" d="M${65-R+11} 65A${R-11} ${R-11} 0 0 1 ${65+R-11} 65"/><path id="${id}b" d="M${65-R+5} 65A${R-5} ${R-5} 0 0 0 ${65+R-5} 65"/></defs>
<g filter="url(#${id}f)" transform="rotate(${o.rot||0} 65 65)"><circle cx="65" cy="65" r="${R}" fill="none" stroke="${c}" stroke-width="2.6"/><circle cx="65" cy="65" r="${R-3.6}" fill="none" stroke="${c}" stroke-width=".8"/><circle cx="65" cy="65" r="${R-19}" fill="none" stroke="${c}" stroke-width="1.1"/>
<text font-family="${o.font||PLX}" font-size="${o.fs||8.6}" font-weight="700" letter-spacing="${o.ls||1.2}" fill="${c}" text-anchor="middle"><textPath href="#${id}a" startOffset="50%">${o.oben||''}</textPath></text>
<text font-family="${o.font||PLX}" font-size="${o.fs2||7.4}" font-weight="600" letter-spacing="${o.ls2||1.2}" fill="${c}" text-anchor="middle"><textPath href="#${id}b" startOffset="50%">${o.unten||''}</textPath></text>
<path d="M${65-R+7} 65l2.4-2.4 2.4 2.4-2.4 2.4zM${65+R-12} 65l2.4-2.4 2.4 2.4-2.4 2.4z" fill="${c}"/>${o.mitte||''}</g>`)}
/* Kastenstempel: zum Beispiel Eingang, Asservat */
function kasten(o){const id='k'+(uid++),c=o.col||'#1d2f55',w=o.w||150,h=o.h||64;const L=o.zeilen||[];
  return S((w+16)*(o.k||1),(h+16)*(o.k||1),`-8 -8 ${w+16} ${h+16}`,`<defs>${ink(id+'f',o.seed||9)}</defs><g filter="url(#${id}f)" transform="rotate(${o.rot||0} ${w/2} ${h/2})"><rect x="3" y="3" width="${w-6}" height="${h-6}" fill="none" stroke="${c}" stroke-width="2.2"/><rect x="6" y="6" width="${w-12}" height="${h-12}" fill="none" stroke="${c}" stroke-width=".7"/>${L.map((z,i)=>`<text x="${z.x==null?w/2:z.x}" y="${z.y}" font-family="${z.font||PLX}" font-size="${z.fs||11}" font-weight="${z.fw||700}" letter-spacing="${z.ls==null?1:z.ls}" fill="${c}" text-anchor="${z.a||'middle'}">${z.t}</text>`).join('')}${o.extra||''}</g>`)}

/* ---------- 1 Sektkellerei Falkenrath ---------- */
/* Medaillon: Flechtband und Umschrift in Champagner und Tinte, in der Mitte der Falke auf der Rebe in Blutrot */
function falkenrath(size,o){o=o||{};const g=o.gold||'#a8894f',ink=o.ink||'#2a2420',bg=o.bg==null?'#fffdf8':o.bg,id='fa'+(uid++);const key=o.emb||'falke_blut';
  return S(size,size,'0 0 200 200',`<defs><path id="${id}t" d="M26 100A74 74 0 0 1 174 100"/><path id="${id}b" d="M18.5 100A81.5 81.5 0 0 0 181.5 100"/></defs>
${bg==='none'?'':`<circle cx="100" cy="100" r="99" fill="${bg}"/>`}<circle cx="100" cy="100" r="98.2" fill="none" stroke="${g}" stroke-width="1.3"/>
${O.band(100,100,92.6,3.4,52,4,g,.4)}
<circle cx="100" cy="100" r="87.6" fill="none" stroke="${g}" stroke-width=".8"/><circle cx="100" cy="100" r="64.5" fill="none" stroke="${g}" stroke-width=".8"/><circle cx="100" cy="100" r="62.4" fill="none" stroke="${g}" stroke-width=".3"/>
<text font-family="${BOD}" font-size="9.6" font-weight="600" letter-spacing="2.3" fill="${ink}" text-anchor="middle"><textPath href="#${id}t" startOffset="50%">SEKTKELLEREI FALKENRATH</textPath></text>
<text font-family="${BOD}" font-size="7.6" font-weight="500" letter-spacing="2.6" fill="${ink}" text-anchor="middle"><textPath href="#${id}b" startOffset="50%">HOHENLAY AM RHEIN</textPath></text>
<path d="M22 100l3-3 3 3-3 3zM172 100l3-3 3 3-3 3z" fill="${o.akz||'#7d0f16'}"/>
${EMB[key]?emb(key,43,47,114,104):O.wreath(100,100,48,g,11)+`<text x="100" y="121" font-family="${BOD}" font-size="62" font-weight="500" fill="${o.akz||'#7d0f16'}" text-anchor="middle">F</text>`}`)}
function falkenrathWort(w,o){o=o||{};const g=o.gold||'#a8894f',t=o.ink||'#2a2420',r=o.akz||'#7d0f16';return S(w,w*.3,'0 0 300 90',`<text x="150" y="20" font-family="${PIN}" font-size="19" fill="${r}" text-anchor="middle">Sektkellerei</text><text x="150" y="58" font-family="${BOD}" font-size="38" font-weight="500" letter-spacing="5" fill="${t}" text-anchor="middle">FALKENRATH</text><path d="M34 72h48M218 72h48" stroke="${g}" stroke-width=".8"/><path d="M82 72l4-3 4 3-4 3zM210 72l4-3 4 3-4 3z" fill="${r}"/><text x="150" y="75.5" font-family="${BOD}" font-style="italic" font-size="10.5" fill="${g}" text-anchor="middle">seit vier Generationen</text><text x="150" y="88" font-family="${BOD}" font-size="8" letter-spacing="3.2" fill="${t}" text-anchor="middle">HOHENLAY AM RHEIN</text>`)}
/* Hauszeichen mit Falke über der Wortmarke, für Etikett und Briefkopf */
function falkenrathHoch(w,o){o=o||{};const g=o.gold||'#a8894f',t=o.ink||'#2a2420',r=o.akz||'#7d0f16',key=o.emb||'falke_blut';return S(w,w*.94,'0 0 340 320',`${emb(key,60,0,220,188)}<text x="170" y="216" font-family="${PIN}" font-size="27" fill="${r}" text-anchor="middle">Sektkellerei</text><text x="170" y="262" font-family="${BOD}" font-size="40" font-weight="500" fill="${t}" text-anchor="middle" textLength="300" lengthAdjust="spacing">FALKENRATH</text><path d="M20 284h92M228 284h92" stroke="${g}" stroke-width=".9"/><path d="M112 284l4-3 4 3-4 3zM220 284l4-3 4 3-4 3z" fill="${r}"/><text x="170" y="288" font-family="${BOD}" font-style="italic" font-size="12.5" fill="${g}" text-anchor="middle">seit vier Generationen</text><text x="170" y="310" font-family="${BOD}" font-size="10" fill="${t}" text-anchor="middle" textLength="210" lengthAdjust="spacing">HOHENLAY AM RHEIN</text>`)}

/* ---------- 2 Polizei ---------- */
function polizeiSchild(size,o){o=o||{};const c=o.col||'#1d2f55',w=o.inv?'#1d2f55':'#fff',l=o.inv?'#fff':c;
  /* Wappenschild: Turm auf dem Lay über drei Wellen, Eichenzweige. Kein Stern, kein Landeswappen: frei erfunden. */
  let zin='';for(let i=0;i<4;i++)zin+=`M${41+i*5.2} 30h3v4h-3z`;
  return S(size,size*1.16,'0 0 100 116',`<path d="M8 6H92V60C92 92 50 112 50 112C50 112 8 92 8 60Z" fill="${w}" stroke="${l}" stroke-width="3.2"/><path d="M13.5 11.5H86.5V60C86.5 87.5 50 105.5 50 105.5C50 105.5 13.5 87.5 13.5 60Z" fill="none" stroke="${l}" stroke-width=".9"/>
${EMB.polizei?emb('polizei',17,14,66,84):`<path d="${zin}" fill="${l}"/><path d="M40 34h20v30H40z" fill="${l}"/><path d="M47 44h6v9h-6z" fill="${w}"/><path d="M47 44a3 3 0 0 1 6 0" fill="${w}"/><path d="M28 64h44l8 8H20z" fill="${l}"/>
<g fill="none" stroke="${l}" stroke-width="2.3" stroke-linecap="round">${[78,86,94].map((y,i)=>`<path d="M${24+i*5} ${y}q4.5-4 9 0t9 0 9 0 9 0 ${i?0:9} 0${i?'':''}"/>`).join('')}</g>
${O.leaf(26,58,-70,13,3,l)}${O.leaf(24,50,-50,11,2.6,l)}${O.leaf(26,42,-30,9,2.2,l)}${O.leaf(74,58,-110,13,3,l)}${O.leaf(76,50,-130,11,2.6,l)}${O.leaf(74,42,-150,9,2.2,l)}`}`)}
function polizei(w,o){o=o||{};const c='#1d2f55',s='#51607d';
  return S(w,w*.3,'0 0 320 96',`${EMB.polizei_amt?emb('polizei_amt',0,3,100,90):`<g transform="translate(4 4) scale(.76)">${polizeiSchild(100,o).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`}
<text x="108" y="42" font-family="${PLX}" font-size="40" font-weight="700" letter-spacing="3" fill="${c}">POLIZEI</text><path d="M108 51h206" stroke="${c}" stroke-width="2.2"/>
<text x="108" y="67" font-family="${PLX}" font-size="14.5" font-weight="600" fill="${c}">Polizeidirektion Hohenlay</text><text x="108" y="84" font-family="${PLX}" font-size="12.5" font-weight="400" fill="${s}">Kriminalinspektion, Kommissariat 11</text>`)}

/* ---------- 3 Institut für Rechtsmedizin Mittelrhein ---------- */
function irm(w,o){o=o||{};const c='#0f5c63',a='#c0392b',s='#3d6f73';
  return S(w,w*.3,'0 0 320 96',`${emb('irm_petrol',2,2,94,92)}
<text x="108" y="34" font-family="${PLX}" font-size="15" font-weight="400" letter-spacing="1" fill="${s}">INSTITUT FÜR</text><text x="108" y="60" font-family="${PLX}" font-size="27" font-weight="700" fill="${c}">Rechtsmedizin</text><path d="M108 68h60" stroke="${a}" stroke-width="2.6"/><text x="108" y="85" font-family="${PLX}" font-size="13" font-weight="500" fill="${s}">Mittelrhein</text>`)}

/* ---------- 4 Notariat Dr. Wiese ---------- */
function notar(w,o){o=o||{};const c='#2a1a2e',g='#7b5a2a';
  return S(w,w*.3,'0 0 320 96',`${emb('notar_aub',0,10,112,76)}
<text x="124" y="33" font-family="${SPE}" font-size="13" font-weight="500" letter-spacing="4.4" fill="${g}">NOTARIAT</text><text x="123" y="63" font-family="${BOD}" font-size="31" font-weight="500" fill="${c}">Dr. Wiese</text><path d="M124 72h186" stroke="${c}" stroke-width=".8"/><text x="124" y="87" font-family="${SPE}" font-style="italic" font-size="12" fill="${c}">Notar in Hohenlay am Rhein</text>`)}

/* ---------- 5 Hohenlayer Bote ---------- */
function bote(w,o){o=o||{};const c='#111',r='#a3261f';
  return S(w,w*.36,'0 0 420 151',`<path d="M4 6h412" stroke="${c}" stroke-width="1.8"/><path d="M4 9.4h412" stroke="${c}" stroke-width=".5"/>
${emb('stadt_schwarz',148,13,124,65)}
<path d="M4 46h132M284 46h132" stroke="${c}" stroke-width=".5"/><text x="70" y="40" font-family="${SPE}" font-style="italic" font-size="9" fill="${c}" text-anchor="middle">Hohenlay am Rhein</text><text x="350" y="40" font-family="${SPE}" font-style="italic" font-size="9" fill="${c}" text-anchor="middle">Gegründet am Fuß des Lay</text>
<text x="210" y="124" font-family="${FRA}" font-size="54" fill="${c}" text-anchor="middle">Hohenlayer Bote</text>
<path d="M4 135h412" stroke="${r}" stroke-width="2.4"/><text x="4" y="146.5" font-family="${SPE}" font-size="8.6" fill="${c}">Unabhängige Tageszeitung für Hohenlay und das Mittelrheintal</text><text x="416" y="146.5" font-family="${SPE}" font-size="8.6" fill="${c}" text-anchor="end">Einzelpreis 2,40 €</text>`)}

/* ---------- 6 Apotheke am Rheintor ---------- */
function apotheke(w,o){o=o||{};const c='#1f6b4a',a='#b3202a';
  return S(w,w*.3,'0 0 320 96',`${emb('apo_tanne',4,0,86,96)}
<text x="100" y="45" font-family="${BOD}" font-size="30" font-weight="600" fill="${c}">Apotheke</text><text x="101" y="70" font-family="${BOD}" font-style="italic" font-size="21" font-weight="500" fill="${c}">am Rheintor</text><path d="M101 78h118" stroke="${a}" stroke-width="2"/><text x="101" y="91" font-family="${PLX}" font-size="9.6" letter-spacing="1.6" fill="${c}">HOHENLAY AM RHEIN</text>`)}

/* ---------- 7 Eisen Lay ---------- */
function eisenlay(w,o){o=o||{};const c=o.inv?'#fff':'#1a1a1a',a='#e3660f';
  return S(w,w*.3,'0 0 320 96',`<rect x="6" y="12" width="308" height="72" fill="${a}"/><path d="M6 12h308v72H6z" fill="none" stroke="${c}" stroke-width="3"/><g transform="translate(46 48)"><path d="M-22-22h44v44h-44z" fill="${o.inv?'#1a1a1a':'#1a1a1a'}"/><path d="M-13 12l20-20M7-8l5-5 4 4-5 5M-13 12l-3 5 5-3" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-12-12a6 6 0 1 1 8 8l16 16" stroke="${a}" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>
<text x="84" y="50" font-family="${PLX}" font-size="37" font-weight="700" letter-spacing="1" fill="#1a1a1a">EISEN LAY</text><text x="85" y="71" font-family="${PLX}" font-size="13" font-weight="600" fill="#1a1a1a" textLength="216" lengthAdjust="spacing">BAUEN, WERKZEUG, GARTEN</text>`)}

/* ---------- 8 Nordufer Beteiligungen ---------- */
function nordufer(w,o){o=o||{};const c=o.inv?'#f4f1ea':'#22303a',a=o.inv?'#e2b48a':'#a8672f';
  return S(w,w*.3,'0 0 320 96',`<g transform="translate(46 48)"><path d="M-30 22L0-28 30 22" fill="none" stroke="${c}" stroke-width="3.2" stroke-linejoin="miter"/><path d="M-19 22L0-10 19 22" fill="none" stroke="${a}" stroke-width="3.2"/><path d="M-36 30h72" stroke="${c}" stroke-width="3.2"/><path d="M-28 36h56" stroke="${a}" stroke-width="1.4"/></g>
<text x="96" y="50" font-family="${BOD}" font-size="30" font-weight="500" letter-spacing="6.5" fill="${c}">NORDUFER</text><path d="M97 60h210" stroke="${a}" stroke-width="1.4"/><text x="97" y="79" font-family="${PLX}" font-size="12.5" font-weight="500" letter-spacing="4.6" fill="${c}">BETEILIGUNGEN</text>`)}

/* ---------- 9 Winter Rechtsanwälte ---------- */
function winter(w,o){o=o||{};const c=o.inv?'#fff':'#16233b',a=o.inv?'#b9c6dc':'#8a93a3';
  return S(w,w*.3,'0 0 320 96',`<path d="M10 18h3v60h-3zM18 18h1.2v60H18z" fill="${c}"/><text x="32" y="54" font-family="${BOD}" font-size="40" font-weight="500" letter-spacing="1.5" fill="${c}">Winter</text><text x="33" y="76" font-family="${PLX}" font-size="13" font-weight="500" letter-spacing="5" fill="${a}">RECHTSANWÄLTE</text><text x="306" y="76" font-family="${SPE}" font-style="italic" font-size="11" fill="${a}" text-anchor="end">Gesellschaftsrecht, Transaktionen</text>`)}

/* ---------- 10 Feinperlig, Magazin für Schaumwein ---------- */
function feinperlig(w,o){o=o||{};const c=o.inv?'#fff':'#5c1230',a=o.inv?'#f3c9d6':'#c58a2b';let p='';for(let i=0;i<9;i++)p+=`<circle cx="${286+Math.sin(i*1.7)*9}" cy="${78-i*7.4}" r="${1.2+i*.34}" fill="none" stroke="${a}" stroke-width="1.2"/>`;
  return S(w,w*.3,'0 0 320 96',`<text x="8" y="60" font-family="${BOD}" font-style="italic" font-size="56" font-weight="500" fill="${c}">feinperlig</text>${p}<path d="M10 72h250" stroke="${c}" stroke-width=".9"/><text x="10" y="87" font-family="${PLX}" font-size="11.5" font-weight="500" letter-spacing="3.6" fill="${c}">DAS MAGAZIN FÜR SCHAUMWEIN</text>`)}

/* ---------- 11 Kardiowacht ---------- */
function kardio(w,o){o=o||{};const c=o.inv?'#fff':'#1b1f24',a=o.inv?'#ffd0d0':'#d22f3d';
  return S(w,w*.3,'0 0 320 96',`<rect x="8" y="14" width="68" height="68" rx="18" fill="${o.inv?'none':a}" stroke="${o.inv?'#fff':a}" stroke-width="3"/><path d="M16 50h13l6-15 9 30 7-21 4 6h13" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="90" y="52" font-family="${PLX}" font-size="34" font-weight="700" fill="${c}">kardio<tspan fill="${a}">wacht</tspan></text><text x="91" y="73" font-family="${PLX}" font-size="12.5" font-weight="500" letter-spacing="1.2" fill="${c}">Notfallarmband N2 mit Sturzmelder</text>`)}

/* ---------- 12 Luca ---------- */
function luca(w,o){o=o||{};const c=o.inv?'#fff':'#1b1b1b',a='#f0b90b';
  return S(w,w*.3,'0 0 320 96',`<circle cx="48" cy="48" r="38" fill="${a}"/><circle cx="48" cy="48" r="38" fill="none" stroke="${c}" stroke-width="2.4"/><text x="48" y="64" font-family="${CAV}" font-size="54" font-weight="500" fill="#1b1b1b" text-anchor="middle">L.</text><text x="98" y="52" font-family="${CAV}" font-size="42" font-weight="500" fill="${c}">lucafalkenrath</text><path d="M100 60q60 10 190-4" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/><text x="100" y="82" font-family="${PLX}" font-size="12" font-weight="500" letter-spacing="1" fill="${c}">Sekt, Stil, Familie</text>`)}

/* ---------- Stempel je Marke ---------- */
const ST={
 falkenrath:()=>rund({col:'#7d0f16',font:BOD,fs:8.2,ls:1.6,oben:'SEKTKELLEREI FALKENRATH',unten:'HOHENLAY AM RHEIN',seed:3,rot:-6,mitte:emb('falke_blut',41,40,48,42)+`<text x="65" y="92" font-family="${BOD}" font-style="italic" font-size="7" fill="#7d0f16" text-anchor="middle">Kellermeister</text>`}),
 falkenrathLos:()=>kasten({col:'#7d0f16',w:176,h:58,rot:-3,seed:5,zeilen:[{t:'ABFÜLLBUCH',y:20,fs:10,ls:3,font:BOD},{t:'Los L ........ geprüft',y:39,fs:11,fw:500,font:COU,ls:0},{t:'Falkenrath, Hohenlay',y:51,fs:7.5,fw:500,font:BOD,ls:1}]}),
 polizei:()=>rund({col:'#1d2f55',oben:'POLIZEIDIREKTION HOHENLAY',unten:'KRIMINALINSPEKTION',seed:11,rot:8,mitte:emb('polizei_amt',43,44,44,40)}),
 eingang:()=>kasten({col:'#1d2f55',w:150,h:66,rot:-4,seed:8,zeilen:[{t:'EINGEGANGEN',y:21,fs:13,ls:3},{t:'K 11',x:16,a:'start',y:42,fs:15},{t:'Uhrzeit ........',x:136,a:'end',y:42,fs:11,fw:400,font:COU,ls:0},{t:'Az. K11 0719 / Falkenrath',y:56,fs:8,fw:500,font:COU,ls:0}]}),
 asservat:()=>kasten({col:'#b3202a',w:170,h:52,rot:5,seed:14,zeilen:[{t:'ASSERVAT',y:25,fs:19,ls:5},{t:'Nr. ........ gesichert K 11',y:41,fs:8.6,fw:500,font:COU,ls:0}]}),
 irm:()=>kasten({col:'#0f5c63',w:190,h:54,rot:-5,seed:21,zeilen:[{t:'VORLÄUFIGER BEFUND',y:23,fs:12.5,ls:2},{t:'Institut für Rechtsmedizin Mittelrhein',y:38,fs:8,fw:500,ls:.4},{t:'Sektion Nr. ........',y:48,fs:8,fw:400,font:COU,ls:0}]}),
 notar:()=>rund({col:'#6b1420',font:SPE,fs:8,ls:1.8,fs2:7.2,oben:'DR. WIESE · NOTAR',unten:'IN HOHENLAY AM RHEIN',seed:17,rot:-10,mitte:emb('notar_blut',39,47,52,36)}),
 apotheke:()=>kasten({col:'#1f6b4a',w:150,h:50,rot:3,seed:25,zeilen:[{t:'Apotheke am Rheintor',y:21,fs:12,font:BOD,ls:.4},{t:'Hohenlay am Rhein',y:34,fs:8.6,fw:500,ls:1.4},{t:'abgegeben am ........',y:44,fs:7.6,fw:400,font:COU,ls:0}]}),
 bezahlt:()=>kasten({col:'#1a1a1a',w:120,h:44,rot:-7,seed:30,zeilen:[{t:'BEZAHLT',y:24,fs:19,ls:5},{t:'Eisen Lay, Kasse 2',y:37,fs:8,fw:500,ls:.6}]}),
};
const MARKEN=[
 {k:'falkenrath',papier:'#f6f1e7',name:'Sektkellerei Falkenrath',kurz:'Die Kellerei der Familie, 100 Jahre alt. Edel und hell: Creme, Beige und Weiß mit feinen Linien in Champagner. Blutrot nur als Akzent: Falke, Siegel, Schmuckzeile.',logo:(w,o)=>falkenrath(w*.42,o&&o.inv?{bg:'#f6f1e7'}:{}),wort:falkenrathWort,quer:false,
  farben:[['Creme','#f6f1e7'],['Weiß','#fffdf8'],['Beige','#ece2cf'],['Champagner','#b39558'],['Tinte','#2a2420'],['Blutrot','#7d0f16']],schrift:[['Bodoni Moda','Überschriften und Wortmarke',BOD],['Pinyon Script','Schmuckzeilen',PIN],['Spectral','Lesetext',SPE]],
  im:'Einladung, Menükarte, Flaschenetikett, Webseite, Abfüllbuch, Tischkarten, Henriettes Liste',stempel:['falkenrath','falkenrathLos'],invbg:'#ece2cf'},
 {k:'polizei',papier:'#e8ebed',name:'Polizeidirektion Hohenlay',kurz:'Kriminalinspektion, Kommissariat 11. Sachlich, blau, Formulare und Vermerke. Das Wappen ist frei erfunden: Turm auf dem Lay über dem Rhein, Eichenlaub. Kein Stern, kein Landeswappen.',logo:polizei,quer:true,
  farben:[['Amtsblau','#1d2f55'],['Aktengrau','#e8ebed'],['Schriftgrau','#51607d'],['Asservatenrot','#b3202a']],schrift:[['IBM Plex Sans Condensed','Kopf und Formulare',PLX],['Courier Prime','Vermerke und Protokolle',COU]],
  im:'Kommissarin Hartmann, Vermerke, Zettel unter den Tellern, Asservate, Kamerabilder',stempel:['polizei','eingang','asservat'],invbg:'#1d2f55'},
 {k:'irm',papier:'#f6f8f8',name:'Institut für Rechtsmedizin Mittelrhein',kurz:'Dr. Aylin Kaya. Klinisch, ruhig, Petrol mit einem roten Strich.',logo:irm,quer:true,
  farben:[['Petrol','#0f5c63'],['Befundrot','#c0392b'],['Papier','#f6f8f8'],['Text','#1c2b2d']],schrift:[['IBM Plex Sans Condensed','Kopf und Tabellen',PLX],['Courier Prime','Befundtext',COU]],
  im:'Vorläufige Befunde in Akt 3',stempel:['irm'],invbg:'#0f5c63'},
 {k:'notar',papier:'#f7f2e6',name:'Notariat Dr. Wiese',kurz:'Diskret und altmodisch. Aubergine, Messing, Sechseck mit W.',logo:notar,quer:true,
  farben:[['Aubergine','#2a1a2e'],['Messing','#7b5a2a'],['Siegelrot','#6b1420'],['Bütten','#f7f2e6']],schrift:[['Bodoni Moda','Name',BOD],['Spectral','Text und Zusatz',SPE]],
  im:'Stimme des Notars, automatische Mailantwort, Testament, Henriettes Video',stempel:['notar'],invbg:'#2a1a2e'},
 {k:'bote',papier:'#f3efe4',name:'Hohenlayer Bote',kurz:'Die Lokalzeitung. Titel in Fraktur, roter Strich, klassischer Spaltensatz.',logo:bote,quer:true,breit:true,
  farben:[['Druckschwarz','#111111'],['Zeitungsrot','#a3261f'],['Zeitungspapier','#f3efe4']],schrift:[['UnifrakturMaguntia','Titelkopf',FRA],['Bodoni Moda','Schlagzeilen',BOD],['Spectral','Artikel',SPE]],
  im:'Archiv mit Suchfeld, fünf Artikel, Zitat der Kommissarin',stempel:[],invbg:'#111111'},
 {k:'apotheke',papier:'#eef5f0',name:'Apotheke am Rheintor',kurz:'Die Apotheke am Ort. Tannengrün, Torbogen mit Mörser und Blatt. Kein geschütztes Apothekenzeichen.',logo:apotheke,quer:true,
  farben:[['Tannengrün','#1f6b4a'],['Rot','#b3202a'],['Papier','#ffffff']],schrift:[['Bodoni Moda','Name',BOD],['IBM Plex Sans Condensed','Beleg',PLX],['Courier Prime','Kassenzeilen',COU]],
  im:'Apothekenbeleg unter Kims Teller',stempel:['apotheke'],invbg:'#1f6b4a'},
 {k:'eisenlay',papier:'#f4f4f4',name:'Eisen Lay',kurz:'Der Baumarkt am Ort. Laut, orange, fette Schrift.',logo:eisenlay,quer:true,
  farben:[['Signalorange','#e3660f'],['Schwarz','#1a1a1a'],['Bonpapier','#fafafa']],schrift:[['IBM Plex Sans Condensed','alles',PLX],['Courier Prime','Kassenbon',COU]],
  im:'Quittung in Saschas Vertragsmappe',stempel:['bezahlt'],invbg:'#1a1a1a'},
 {k:'nordufer',papier:'#f4f1ea',name:'Nordufer Beteiligungen',kurz:'Der Investor. Kühl, teuer, viel Weißraum, Kupfer auf Schiefer.',logo:nordufer,quer:true,
  farben:[['Schiefer','#22303a'],['Kupfer','#a8672f'],['Kalk','#f4f1ea']],schrift:[['Bodoni Moda','Wortmarke',BOD],['IBM Plex Sans Condensed','Zusatz und Text',PLX]],
  im:'Kaufvertrag, Überweisung an Kim, Absage von Henriette',stempel:[],invbg:'#22303a'},
 {k:'winter',papier:'#eef0f4',name:'Winter Rechtsanwälte',kurz:'Saschas Kanzlei. Nachtblau, schmal, zwei senkrechte Striche.',logo:winter,quer:true,
  farben:[['Nachtblau','#16233b'],['Zinn','#8a93a3'],['Papier','#ffffff']],schrift:[['Bodoni Moda','Name',BOD],['IBM Plex Sans Condensed','Zusatz',PLX],['Spectral','Brieftext',SPE]],
  im:'Vertragsmappe, Kaufvertrag mit Datum von morgen',stempel:[],invbg:'#16233b'},
 {k:'feinperlig',papier:'#fbf7f2',name:'feinperlig',kurz:'Robins Weinmagazin. Bordeaux, kursiv, aufsteigende Perlen.',logo:feinperlig,quer:true,
  farben:[['Bordeaux','#5c1230'],['Honig','#c58a2b'],['Papier','#fbf7f2']],schrift:[['Bodoni Moda kursiv','Titel',BOD],['IBM Plex Sans Condensed','Zeilen',PLX]],
  im:'Robins Presseausweis und Notizbuch',stempel:[],invbg:'#5c1230'},
 {k:'kardio',papier:'#eef2f3',name:'kardiowacht',kurz:'Hersteller des Notfallarmbands. Medizintechnik, rot und schwarz, nüchtern.',logo:kardio,quer:true,
  farben:[['Signalrot','#d22f3d'],['Tiefgrau','#1b1f24'],['Display','#eef2f3']],schrift:[['IBM Plex Sans Condensed','alles',PLX],['Courier Prime','Messwerte',COU]],
  im:'Pulsprotokoll in Akt 3',stempel:[],invbg:'#1b1f24'},
 {k:'luca',papier:'#fff7d6',name:'lucafalkenrath',kurz:'Lucas Profil. Gelb, Handschrift, ein dicker Strich.',logo:luca,quer:true,
  farben:[['Sonnengelb','#f0b90b'],['Schwarz','#1b1b1b'],['Weiß','#ffffff']],schrift:[['Caveat','Name und Sprüche',CAV],['IBM Plex Sans Condensed','Rest',PLX]],
  im:'Profil mit Fotos und Videos, Kommentare',stempel:[],invbg:'#1b1b1b'}];
return{EMB,MARKEN,ST,rund,kasten,falkenrath,falkenrathWort,falkenrathHoch,polizei,polizeiSchild,irm,notar,bote,apotheke,eisenlay,nordufer,winter,feinperlig,kardio,luca,F:{BOD,SPE,PLX,COU,FRA,CAV,PIN}}})();
