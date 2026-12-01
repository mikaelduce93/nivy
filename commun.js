"use strict";
/* ---------- Connexion à la base (clé publique : elle ne donne accès qu'aux fonctions ouvertes au public) ---------- */
const BASE_URL = "https://ydkytwhtxqmmaobcssqp.supabase.co";
const BASE_CLE = "sb_publishable_Z3L11oXD5vIk2_qTdiqJ7w_a9Sg8a06";

/* ---------- Données fixes de la soirée ---------- */
const DEF = { vip:{chef:true,r1:true,r2:true}, prix:{vip:490,std:390,entree:250}, objectif2:100, cap2:40, cap3:40, consos:2 };
// Croquis d'origine en paysage ; tour() le redresse en portrait pour le téléphone.
function tour(t,H){
  if(t.k==="rond") return {...t,cx:H-t.cy,cy:t.cx};
  const q=t.s; return {...t,x:H-(t.y+t.h),y:t.x,w:t.h,h:t.w,j:t.jh||0,jh:t.j||0,s:{t:q.l||0,b:q.r||0,r:q.t||0,l:q.b||0}};
}
const S1 = [
  {id:"chef",nom:"Table du chef",no:"1",k:"rect",x:165,y:268,w:170,h:44,s:{t:5,b:5,l:1}},
  {id:"r1",nom:"Table 2",no:"2",k:"rond",cx:430,cy:205,r:40,p:6},
  {id:"r2",nom:"Table 3",no:"3",k:"rond",cx:450,cy:350,r:44,p:6},
  {id:"r3",nom:"Table 4",no:"4",k:"rond",cx:275,cy:478,r:46,p:8},
  {id:"t1",nom:"Table 5",no:"5",k:"rect",x:335,y:55,w:170,h:44,j:4,s:{t:4,b:4,l:1}},
  {id:"t2",nom:"Table 6",no:"6",k:"rect",x:580,y:45,w:170,h:44,j:4,s:{t:4,b:4,r:1}},
  {id:"t6",nom:"Table 7",no:"7",k:"rect",x:372,y:492,w:175,h:44,j:5,s:{t:5,b:5,l:1}},
  {id:"t7",nom:"Table 8",no:"8",k:"rect",x:600,y:492,w:170,h:44,j:5,s:{t:5,b:5,l:1,r:1}}
].map(t=>tour(t,580));
const S2 = [
  {no:"",k:"rect",x:150,y:160,w:66,h:92,jh:2,s:{t:1,b:1,l:2,r:2}},
  {no:"",k:"rect",x:290,y:250,w:56,h:86,jh:2,s:{t:1,b:1,l:2,r:2}},
  {no:"",k:"rect",x:175,y:340,w:62,h:80,jh:2,s:{t:1,b:1,l:2,r:2}},
  {no:"",k:"rond",cx:405,cy:190,r:32,p:4},
  {no:"",k:"rond",cx:450,cy:375,r:32,p:4},
  {no:"",k:"rect",x:523,y:150,w:132,h:32,s:{t:2,l:1}},
  {no:"",k:"rect",x:548,y:395,w:124,h:32,s:{b:2,l:1}}
].map(t=>tour(t,520));
const T1 = Object.fromEntries(S1.map(t=>[t.id,t]));
const places = t => t.k==="rond" ? t.p : (t.s.t||0)+(t.s.b||0)+(t.s.l||0)+(t.s.r||0);
const TOTAL1 = S1.reduce((n,t)=>n+places(t),0);

/* ---------- Carte des plats d'El Cenador (30 nov. 2026) ---------- */
const CARTE=[
["Entrées","",[["Trilogie de poissons",140],["Tian de crabe à l'avocat",140],["Pastilla aux fruits de mer",120],["Soupe de poissons",130],["Crevettes mayonnaise",145],["Carpaccio de bœuf",140],["Tartare de saumon",145],["Saumon fumé",160],["Salade de tomates et thon",90],["Salade végétarienne",120],["Salade César",140],["Salade de fruits de mer",160],["Salade niçoise",140],["Huîtres gratinées (3)",120],["Poulpe à la gallega",140],["6 escargots de Bourgogne",150],["Foie gras",180]]],
["Tapas chaudes","",[["Palourdes",110],["Crevettes pil-pil",120],["Gratin de la mer",150],["Calamars à la plancha",140],["Calamars (friture)",140],["Adobo",95],["Chipirones",140],["Tataki de thon",120],["Croquettes de poisson ou de bœuf",90],["Patatas bravas",70]]],
["Tapas froides","",[["Ceviche",120],["Anchois marinés",90],["Salade russe",90],["Houmous",90],["Planche El Cenador",230],["Jambon cru",140],["Fromages",175],["Salade de poivrons",90],["Guacamole",90],["Manchego",95]]],
["Poissons entiers et crustacés","Prix aux 100 g. Au gros sel, grillé ou au four, avec 2 accompagnements au choix.",[["Loup bar",90],["Daurade",90],["Turbot",100],["Sole",80],["Homard",120],["Langouste",130],["Langoustine royale",130],["Crevette royale",400],["Araignée de mer",30]]],
["Plateaux de la mer","",[["Parillada royale",1400],["Parillada del mar",900],["Plateau de fruits de mer",650],["Plateau de fruits de mer royale",1450]]],
["Poissons","Servis avec une garniture au choix.",[["Couscous au poisson",195],["Tajine de poisson",195],["Daurade El Cenador",280],["Daurade grillée",260],["Calamars à la provençale",220],["Calamars grillés",220],["Loup bar terre & mer",290],["Médaillon de lotte à la forestière",320],["Steak de thon grillé",240],["Sole meunière",280],["Sole aux amandes",280],["Friture de poissons",260],["Saint-pierre aux crevettes",290],["Pavé de saumon grillé",260],["Turbot à la basquaise",320],["Loup bar grillé",280],["Ailes de raie meunière",190]]],
["Marmites et paëllas","Deux tailles quand deux prix sont indiqués.",[["Arroz de marisco",450],["Arroz de marisco real",750],["Paëlla con tinta de lula","240 · 460"],["Paëlla con mariscos","240 · 460"],["Paëlla con mariscos real","450 · 880"],["Paëlla fideuá con mariscos","240 · 460"]]],
["Viandes","Servies avec une garniture au choix.",[["Suprême de volaille",230],["Confit de canard",270],["Entrecôte",280],["Filet de bœuf El Cenador",340],["Filet de bœuf pica-pau",340],["Filet de bœuf Rossini",410]]],
["Accompagnements","",[["Purée maison (nature, citron ou pesto)",40],["Frites",40],["Mesclun de salades",40],["Légumes sautés à l'ail",40],["Pommes de terre grenaille à l'ail",40],["Riz vénéré",60],["Épinards à la crème",40],["Coquillettes gratinées",50],["Riz basmati à l'ail",40]]],
["Desserts","",[["Fondant au chocolat",80],["Assiette de fruits",75],["Crème brûlée",75],["Coupe de glace",75],["Tarte fine aux pommes",75],["Tarte basque",85],["Duo de profiteroles",90],["Tiramisu",90],["Mousse au chocolat signée Enso",90]]]
];

/* ---------- État partagé ---------- */
let config = JSON.parse(JSON.stringify(DEF));
const estVip = id => !!config.vip[id];

/* ---------- Petits outils ---------- */
const $ = (s,r=document)=>r.querySelector(s);
function poser(e,a,kids,ns){
  if(a) for(const [k,v] of Object.entries(a)){
    if(v==null||v===false) continue;
    if(k==="class"){ ns ? e.setAttribute("class",v) : e.className=v; }
    else if(k.startsWith("on")) e.addEventListener(k.slice(2),v);
    else if(k==="value"&&!ns) e.value=v;
    else if(k==="checked") e.checked=true;
    else e.setAttribute(k, v===true?"":v);
  }
  for(const c of kids.flat(3)){ if(c==null||c===false) continue; e.append(c.nodeType?c:document.createTextNode(String(c))); }
  return e;
}
const h=(t,a,...k)=>poser(document.createElement(t),a,k,false);
const s=(t,a,...k)=>poser(document.createElementNS("http://www.w3.org/2000/svg",t),a,k,true);
const mad = n => Math.round(n).toLocaleString("fr-FR")+" MAD";
const pl = (n,un,pl_) => n+" "+(n>1?(pl_||un+"s"):un);
let tToast=0;
function toast(m){ const t=$("#toast"); t.textContent=m; t.hidden=false; clearTimeout(tToast); tToast=setTimeout(()=>{t.hidden=true;},3200); }

/* ---------- Dessin des salles ---------- */
function sieges(t){
  const a=[], d=15;
  if(t.k==="rond"){ for(let i=0;i<t.p;i++){ const g=(-90+360*i/t.p)*Math.PI/180; a.push([t.cx+(t.r+d)*Math.cos(g),t.cy+(t.r+d)*Math.sin(g)]); } }
  else{ const q=t.s;
    for(let i=0;i<q.t;i++) a.push([t.x+t.w*(i+.5)/q.t,t.y-d]);
    for(let i=0;i<q.r;i++) a.push([t.x+t.w+d,t.y+t.h*(i+.5)/q.r]);
    for(let i=0;i<q.b;i++) a.push([t.x+t.w*(i+.5)/q.b,t.y+t.h+d]);
    for(let i=0;i<q.l;i++) a.push([t.x-d,t.y+t.h*(i+.5)/q.l]);
  }
  return a;
}
// Vue agrandie d'une table, places numérotées ; etat(i) rend "libre", "pris" ou "choisi"
function zoomTable(t,cat,etat,surSiege){
  const pts=sieges(t), xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]);
  const x0=Math.min(...xs)-15, y0=Math.min(...ys)-15, w=Math.max(...xs)+15-x0, hh=Math.max(...ys)+15-y0;
  const v=s("svg",{viewBox:x0+" "+y0+" "+w+" "+hh,class:"zoom",style:"width:"+Math.round(Math.min(300,w*2.1))+"px",role:"group","aria-label":"Places de "+t.nom});
  const g=s("g",{class:"tb "+cat});
  g.append(t.k==="rond" ? s("circle",{class:"forme",cx:t.cx,cy:t.cy,r:t.r}) : s("rect",{class:"forme",x:t.x,y:t.y,width:t.w,height:t.h,rx:6}));
  g.append(s("text",{class:"no",x:t.k==="rond"?t.cx:t.x+t.w/2,y:(t.k==="rond"?t.cy:t.y+t.h/2)+8,"text-anchor":"middle"},t.no));
  pts.forEach(([x,y],i)=>{ const e=etat(i), p=s("g",{class:"place "+e},s("circle",{cx:x.toFixed(1),cy:y.toFixed(1),r:11}),s("text",{x:x.toFixed(1),y:(y+3.6).toFixed(1),"text-anchor":"middle"},i+1));
    if(e!=="pris"&&surSiege){ p.setAttribute("tabindex","0"); p.setAttribute("role","button"); p.setAttribute("aria-pressed",String(e==="choisi")); p.setAttribute("aria-label","Place "+(i+1));
      p.addEventListener("click",()=>surSiege(i)); p.addEventListener("keydown",ev=>{ if(ev.key==="Enter"||ev.key===" "){ ev.preventDefault(); surSiege(i); } }); }
    else p.setAttribute("aria-label","Place "+(i+1)+(e==="pris"?" prise":""));
    g.append(p); });
  v.append(g); return v;
}
function dessinTable(t,cat,pris,surClic,o={}){
  const estPris = pris instanceof Set ? i=>pris.has(i) : i=>i<pris, nPris = pris instanceof Set ? pris.size : pris;
  const p=places(t), cx=t.k==="rond"?t.cx:t.x+t.w/2, cy=t.k==="rond"?t.cy:t.y+t.h/2;
  const g=s("g",{class:"tb "+cat+(nPris>=p&&cat!=="neutre"?" pleine":"")+(o.sel?" sel":"")+(o.appel?" appel":"")});
  g.append(t.k==="rond" ? s("circle",{class:"forme",cx:t.cx,cy:t.cy,r:t.r}) : s("rect",{class:"forme",x:t.x,y:t.y,width:t.w,height:t.h,rx:6}));
  if(t.j) for(let i=1;i<t.j;i++){ const x=t.x+t.w*i/t.j; g.append(s("line",{class:"joint",x1:x,y1:t.y+3,x2:x,y2:t.y+t.h-3})); }
  if(t.jh) for(let i=1;i<t.jh;i++){ const y=t.y+t.h*i/t.jh; g.append(s("line",{class:"joint",x1:t.x+3,y1:y,x2:t.x+t.w-3,y2:y})); }
  sieges(t).forEach(([x,y],i)=>g.append(s("circle",{class:"sg"+(estPris(i)?" pris":""),cx:x.toFixed(1),cy:y.toFixed(1),r:8})));
  if(o.libres){   // page client : le chiffre dans la table est le nombre de places libres
    g.append(s("text",{class:"no",x:cx,y:cy+8,"text-anchor":"middle"},nPris>=p?"×":String(p-nPris)));
  } else if(t.no){
    const compte=surClic&&!o.sansCompte;
    g.append(s("text",{class:"no",x:cx,y:compte?cy-1:cy+8,"text-anchor":"middle"},t.no));
    if(compte) g.append(s("text",{class:"cpt",x:cx,y:cy+17,"text-anchor":"middle"},nPris+"/"+p));
  }
  if(surClic){
    g.setAttribute("tabindex","0"); g.setAttribute("role","button");
    g.setAttribute("aria-label",t.nom+", "+(cat==="vip"?"VIP":"normale")+", "+(o.libres?(nPris>=p?"complète":pl(p-nPris,"place")+" "+(p-nPris>1?"libres":"libre")+" sur "+p):o.sansCompte?pl(p,"place"):nPris+" places prises sur "+p));
    if(o.sansCompte) g.setAttribute("aria-pressed",String(!!o.sel));
    g.addEventListener("click",()=>surClic(t.id));
    g.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); surClic(t.id); } });
  }
  return g;
}
function planConcert(surClic,o={}){
  const v=s("svg",{viewBox:"0 0 580 800",role:"group","aria-label":"Plan de la salle du concert"});
  v.append(
    s("rect",{class:"mur",x:1,y:1,width:578,height:798,rx:8}),
    s("polygon",{class:"zone",points:"579,1 579,300 440,300 415,105 140,105 140,1"}),
    s("text",{x:505,y:160,"text-anchor":"middle","font-size":22},"BAR"),
    s("rect",{class:"piste",x:150,y:540,width:280,height:135,rx:14}),
    s("text",{x:290,y:614,"text-anchor":"middle","font-size":17},"PISTE"),
    s("rect",{class:"zone scene",x:225,y:700,width:130,height:90,rx:6}),
    s("text",{x:290,y:752,"text-anchor":"middle","font-size":19},"SCÈNE"),
    s("path",{class:"mur",d:"M1 110 A70 70 0 0 1 1 250"}),
    s("text",{x:12,y:185,"font-size":13},"ENTRÉE"),
    s("text",{x:6,y:578,"font-size":10},"← ÉCRAN")
  );
  for(const t of S1) v.append(dessinTable(t, surClic?(estVip(t.id)?"vip":"std"):"neutre", surClic&&o.pris?o.pris(t):0, surClic, {sansCompte:!o.pris,sel:o.sel===t.id,libres:!!o.libres,appel:o.appel===t.id}));
  return v;
}
function planEcran(){
  const v=s("svg",{viewBox:"0 0 520 800",role:"img","aria-label":"Plan de la salle écran"});
  v.append(
    s("rect",{class:"mur",x:1,y:1,width:518,height:798,rx:8}),
    s("rect",{class:"zone",x:450,y:60,width:40,height:500,rx:6}), s("text",{x:476,y:310,"text-anchor":"middle","font-size":18,transform:"rotate(90 470 310)"},"BAR"),
    s("rect",{class:"zone",x:450,y:575,width:40,height:115,rx:6}), s("text",{x:470,y:638,"text-anchor":"middle","font-size":13},"WC"),
    s("text",{x:468,y:752,"text-anchor":"middle","font-size":11},"TERRASSE ↓"),
    s("rect",{class:"zone",x:140,y:36,width:230,height:16,rx:3}),
    s("text",{x:255,y:26,"text-anchor":"middle","font-size":12},"BIBLIOTHÈQUE"),
    s("rect",{x:70,y:742,width:320,height:12,rx:3,fill:"var(--rose)"}),
    s("text",{x:230,y:780,"text-anchor":"middle","font-size":18,fill:"var(--rose)"},"TV"),
    s("rect",{class:"piste",x:158,y:540,width:150,height:130,rx:14}),
    s("text",{x:233,y:611,"text-anchor":"middle","font-size":16},"PISTE"),
    s("path",{class:"mur",d:"M50 380v70M35 388v54M20 396v38"}),
    s("text",{x:36,y:370,"text-anchor":"middle","font-size":10},"ESCALIER")
  );
  for(const t of S2) v.append(dessinTable(t,"neutre",0,null));
  return v;
}
const heure = d => new Date(d).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit",timeZone:"Africa/Casablanca"});
const jourHeure = d => new Date(d).toLocaleString("fr-FR",{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit",timeZone:"Africa/Casablanca"});
