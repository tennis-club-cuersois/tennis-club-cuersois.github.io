{
const $=i=>document.getElementById(i),jour=new Date();jour.setHours(0,0,0,0);
const d=(a,m,j)=>new Date(a,m-1,j);
// Agenda : [début, fin, date affichée, précision, titre, couleur]
const AG=[
[d(2026,9,26),d(2026,9,26),'26 septembre','Samedi','Doubles adultes','double'],
[d(2026,10,17),d(2026,10,17),'17 octobre','Samedi','Halloween','fete'],
[d(2026,10,19),d(2026,10,31),'19 au 31\u00a0octobre','','Stages loisirs et compétition','stage'],
[d(2026,10,24),d(2026,10,24),'24 octobre','Samedi','Octobre rose, TMC Femmes','tournoi'],
[d(2026,12,19),d(2026,12,19),'19 décembre','Samedi','Boom de Noël','fete'],
[d(2027,2,13),d(2027,2,13),'13 février','Samedi','TMC interne 12-17 ans','tournoi'],
[d(2027,3,1),d(2027,3,5),'1er au 5\u00a0mars','','Stages loisirs et compétition','stage'],
[d(2027,3,27),d(2027,3,27),'27 mars','Samedi','TMC interne 8-12 ans','tournoi'],
[d(2027,4,3),d(2027,4,3),'3 avril','Samedi','Doubles adultes','double'],
[d(2027,4,1),d(2027,5,31),'Avril et mai','','Tournoi interne du TCC','tournoi'],
[d(2027,4,17),d(2027,4,17),'17 avril','Samedi','Pâques','fete'],
[d(2027,4,19),d(2027,4,23),'19 au 23 avril','','Stages loisirs et compétition','stage'],
[d(2027,6,26),d(2027,6,26),'26 juin','Samedi','Fête du tennis','fete']];
const next=AG.find(e=>e[1]>=jour);
const li=e=>{const f=e[1]<jour,n=e===next;return `<li class="${e[5]} ${f?'fini':n?'next':''}"><time>${e[2]}${e[3]?`<small>${e[3]}</small>`:''}</time><b>${e[4]}</b>${f?'<i>Terminé</i>':n?'<i>Prochain rendez-vous</i>':''}</li>`};
$('ag').innerHTML=AG.map(li).join('');
const av=AG.filter(e=>e[1]>=jour).slice(0,4);
$('ag3').innerHTML=(av.length?av:AG.slice(-3)).map(li).join('');
// Stages : [saison, couleur, largeur, [[fin, jours, mois]...]]
const ST=[['Toussaint','terre','',[[d(2026,10,23),'19 au 23','octobre'],[d(2026,10,30),'26 au 30','octobre']]],['Hiver','bleu','un',[[d(2027,3,5),'1er au 5','mars']]],['Printemps','jaune','un',[[d(2027,4,23),'19 au 23','avril']]],['Été','ciel','tout',[[d(2027,7,9),'5 au 9','juillet'],[d(2027,7,30),'26 au 30','juillet'],[d(2027,8,27),'23 au 27','août']]]];
const proch=ST.find(s=>s[3].some(x=>x[0]>=jour));
$('dates').innerHTML=$('dates2').innerHTML=ST.map(s=>{const f=s[3].every(x=>x[0]<jour);return `<li class="${s[1]} ${s[2]} ${f?'fini':''}"><div class="hd"><h3>${s[0]}</h3>${f?'<span class="et">Terminé</span>':s===proch?'<span class="et pr">Prochain stage</span>':''}</div><div class="sem">${s[3].map(x=>`<div class="${x[0]<jour?'ps':''}"><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div></li>`}).join('');
// Choix du cours
const inc='Adhésion et licence comprises.',sel=' Sur sélection des coachs.',T=[
['Moins de 11 ans','Tennis couleur',inc,[['Loisir','1h',260],['Perfectionnement','1h30',300],['Perfectionnement','2h',360],['Compétition','3h',400]]],
['À partir de 11 ans','Ados',inc,[['Loisir','1h',270],['Loisir','1h30',300],['Perfectionnement','2h',360],['Perfectionnement','3h',425],['Compétition','3h30',410]]],
['Adulte','Adultes','Adhésion et licence en plus : 200 € pour un adulte.',[['Loisir','1h30',225],['Perfectionnement','2h',250],['Perfectionnement','3h',315],['Compétition','3h30',340]]]];
let a=0,b=0;
const op=(n,l,s)=>l.map((t,i)=>`<label><input type="radio" id="${n}${i}" name="${n}" value="${i}"${i===s?' checked':''}><span>${t}</span></label>`).join('');
const formules=()=>$('o2').innerHTML=op('niveau',T[a][3].map(x=>`${x[0]}, ${x[1]}`),b);
const montre=()=>{const[,n,m,l]=T[a],x=l[b];$('r1').textContent=n+', '+x[0].toLowerCase();$('r2').textContent=x[1]+' par semaine, toute la saison';$('r3').textContent=x[2]+'\u00a0€';$('r4').textContent=m+(x[0]==='Compétition'?sel:'')};
$('o1').innerHTML=op('age',T.map(t=>t[0]),0);formules();montre();
$('f').addEventListener('change',e=>{if(e.target.name==='age'){a=+e.target.value;b=0;formules()}else b=+e.target.value;montre()});
$('f').addEventListener('submit',e=>e.preventDefault());
// Pages
const nav=$('nav'),menu=$('menu'),ferme=()=>{nav.classList.remove('on');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'};
menu.addEventListener('click',()=>{const o=nav.classList.toggle('on');menu.setAttribute('aria-expanded',o);menu.textContent=o?'Fermer':'Menu'});
const va=clic=>{const h=location.hash.slice(1),p=$('p-'+h)||$('p-accueil');
document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s===p));
nav.querySelectorAll('a').forEach(l=>l.hash==='#'+h?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
ferme();scrollTo(0,0);if(clic===true)p.querySelector('h1').focus({preventScroll:true})};
addEventListener('hashchange',()=>va(true));va();
document.addEventListener('keydown',e=>{if(e.key==='Escape')ferme()});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const v=document.querySelector('video');new IntersectionObserver(([e])=>e.isIntersecting?v.play().catch(()=>{}):v.pause()).observe(v)}
}
