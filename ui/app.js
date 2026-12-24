'use strict';
const $=i=>document.getElementById(i), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const send=m=>chrome.webview.postMessage(JSON.stringify(m));
const P={all:'M4 5h7v7H4zM15 5h5v7h-5zM4 16h7v4H4zM15 16h5v4h-5z',mine:'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',want:'M6 4h12v16l-6-4-6 4z',dupe:'M8 8h12v12H8zM4 16V4h12',unk:'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5v.1M3.5 12a8.5 8.5 0 1 0 17 0 8.5 8.5 0 0 0-17 0',set:'M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0M7 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0',find:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5 20 20',tick:'M5 12.5l4.5 4.5L19 7.5',down:'M6 9l6 6 6-6',x:'M6 6l12 12M18 6 6 18',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',figure:'M12 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M5 20c0-4.5 3-6.5 7-6.5s7 2 7 6.5z',vehicle:'M3 14l5-2 3-6h2l3 6 5 2v3H3zM9 17v2M15 17v2',pod:'M12 3.5l7.5 4.3v8.4L12 20.5l-7.5-4.3V7.8zM4.5 12h15',product:'M4 8h16v12H4zM8 8V5h8v3',plus:'M12 5v14M5 12h14',small:'M5 5h4v4H5zM13 5h4v4h-4zM5 13h4v4H5zM13 13h4v4h-4z'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---------- data ---------- */
let S={own:{},custom:[],pics:{},unk:[],ok:{}}, ready=false, backups=[];
const pref=Object.assign({view:'all',size:176,shut:{},sort:'set'},(()=>{try{return JSON.parse(localStorage.ui)}catch{return {}}})());
const keep=()=>{localStorage.ui=JSON.stringify(pref)};
let view=pref.view, cat='', set='', own='', q='', mode='items', openId='', list=[], showRef=false; const pos={};
const CATS=[['chars','Characters'],['vehicles','Vehicles'],['special','Holograms and specials'],['pods','Pods and launchers'],['packs','Sealed packs']];
const SPECIAL=/hologram|santa|snowy|metallic|prototype|concept figure|variant/i;
const catOf=i=>i.type==='vehicle'?'vehicles':i.type==='pod'?'pods':i.type==='product'?'packs':i.type==='special'||SPECIAL.test(i.detail||'')?'special':'chars';
const SET=Object.fromEntries(SETS.map((s,n)=>[s.id,{...s,n}])), CAT=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
const all=()=>ITEMS.concat(S.custom), item=id=>CAT[id]||S.custom.find(i=>i.id===id), rec=id=>S.own[id]||{}, has=i=>rec(i.id).n>0;
const family={}; for(const i of ITEMS){const k=i.same||i.id;(family[k]=family[k]||[]).push(i.id)}
const kin=i=>(family[i.same||i.id]||[]).filter(x=>x!==i.id);
const setName=i=>{const s=SET[i.set];return s?s.title:''};
const counts=i=>i.type!=='product';                                   // sealed packs never count towards completion
function save(){ if(ready) send({t:'save',data:JSON.stringify(S)}); }
function put(id,p){ if(!ready){say('Restore a backup in Settings first. Changes cannot be saved yet.');return} const old=rec(id), r={...old,...p}; if(!old.n&&r.n>0)r.at=Date.now(); if(!r.n)delete r.at; if(!r.n&&!r.want&&!r.note)delete S.own[id];else S.own[id]=r; save(); }
function tally(L){ const T=L.filter(counts),h=T.filter(has).length; return {have:h,total:T.length,left:T.length-h,pct:T.length?h/T.length*100:0}; }
const pct=x=>x>0&&x<1?'<1%':x<100&&x>99?'99%':Math.round(x)+'%';
const bySet=()=>{const m=new Map(SETS.map(s=>[s.id,[]]));for(const i of all())(m.get(i.set)||[]).push(i);return m};

/* ---------- photos ---------- */
const refKey=i=>i.p||(S.ok[i.id]&&i.q)||'';
const pack=i=>i.type==='product';
function pic(i,o={}){ const mine=S.pics[i.id], k=refKey(i), useMine=mine&&!o.ref;
  const src=useMine?'https://podphotos.example/'+mine:k?`photos/${o.big?'full':'thumb'}/${k}.jpg`:'';
  return `<img ${src?`src="${esc(src)}"`:'hidden'} class="${useMine?'mine':''}" alt="${esc(i.name)}" ${o.big?'':'loading="lazy"'} decoding="async" draggable="false"><span class="blank">${ic(i.type==='special'?'figure':i.type)}No photo yet</span>`; }
const noPic=(i,o={})=>!(S.pics[i.id]&&!o.ref)&&!refKey(i);
// A damaged or deleted photo falls back to the placeholder. A damaged thumbnail tries the full photo first.
addEventListener('error',e=>{const t=e.target;if(!t||t.tagName!=='IMG')return;if(t.src.includes('/photos/thumb/')){t.src=t.src.replace('/thumb/','/full/');return}t.closest('.pic')?.classList.add('none')},true);

/* ---------- gallery ---------- */
const capt=t=>t?t[0].toUpperCase()+t.slice(1):'';
const sub=i=>[i.num,capt(i.detail)].filter(Boolean).join(', ')||(SET[i.set]||{}).short||'';
const subH=i=>(i.num?`<i class="num">${esc(i.num)}</i>`:'')+esc(capt(i.detail)||(i.num?'':(SET[i.set]||{}).short));
const ownBtn=i=>{const n=rec(i.id).n||0;return `<button class="own ${n>1?'many':''}" data-a="own" aria-pressed="${n>0}" aria-label="${n>1?`You have ${n} of `:'I have '}${esc(i.name)}" title="${n>1?`${n} in total, ${n-1} spare`:n?'In your collection':'Add to my collection'}">${ic('tick')}${n>1?n:''}</button>`};
const inner=i=>`<button class="pic ${noPic(i)?'none':''}" data-a="open" aria-label="Details for ${esc(i.name)}">${pic(i)}</button><div class="cap"><div><b title="${esc(i.name)}">${rec(i.id).want?ic('want','w'):''}${esc(i.name)}</b><span title="${esc(sub(i))}">${subH(i)}</span></div>${ownBtn(i)}</div>`;
const card=i=>`<div class="card ${has(i)?'have':''}" data-id="${esc(i.id)}">${inner(i)}</div>`;
const inView=i=>view==='mine'?has(i):view==='want'?!!rec(i.id).want:view==='dupe'?rec(i.id).n>1:true;
const OWN={have:has,not:i=>!has(i),want:i=>!!rec(i.id).want,spare:i=>rec(i.id).n>1,nopic:i=>noPic(i),first:i=>!i.same};
const hay=i=>[i.num,i.name,i.detail,setName(i),(SET[i.set]||{}).year,rec(i.id).note].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function match(i){ if(set&&i.set!==set)return false; if(view==='all'&&own&&!OWN[own](i))return false; if(!q)return true; const h=hay(i); return q.split(/\s+/).every(w=>h.includes(w)); }
const VIEWS=[['all','Everything'],['mine','My Collection'],['want','Wanted'],['dupe','Duplicates'],['unk','Unidentified'],['set','Settings']];
const openUnk=()=>S.unk.filter(u=>!u.as);
function nav(){ const A=all(),n={all:A.length,mine:A.filter(has).length,want:A.filter(i=>rec(i.id).want).length,dupe:A.filter(i=>rec(i.id).n>1).length,unk:openUnk().length};
  $('nav').innerHTML=VIEWS.map(([k,t])=>`<button data-v="${k}" class="${view===k?'on':''} ${k==='set'?'end':''}" title="${t}" ${view===k?'aria-current="page"':''}>${ic(k)}<span>${t}</span><em>${n[k]||''}</em></button>`).join(''); }
function bar(){ const T=VIEWS.find(v=>v[0]===view)[1];
  if(view==='unk'||view==='set'){$('bar').innerHTML=`<div class="row" style="height:34px;margin-bottom:16px"><h1>${T}</h1><span class="count" id="count"></span>${view==='unk'?`<button class="btn" data-b="addunk">${ic('plus')}Add a mystery figure</button>`:''}</div>`;return}
  const opt=(v,t,c)=>`<option value="${v}" ${c===v?'selected':''}>${esc(t)}</option>`, lines=[...new Set(SETS.map(s=>s.line))];
  $('bar').innerHTML=`<div class="row"><h1>${T}</h1><span class="count" id="count"></span><div class="search">${ic('find')}<input id="q" class="field" type="search" placeholder="Search" aria-label="Search names, numbers, sets and notes" value="${esc(q)}"></div>
  <select id="fset" class="field ${set?'set':''}" aria-label="Set"><option value="">All sets</option>${lines.map(l=>`<optgroup label="${l}">${SETS.filter(s=>s.line===l).map(s=>opt(s.id,s.title.replace(/^Micro Force (Advent)/,"$1"),set)).join('')}</optgroup>`).join('')}</select>
  ${view==='all'?`<select id="fown" class="field ${own?'set':''}" aria-label="Show">${opt('','Owned or not',own)+opt('have','Owned',own)+opt('not','Not owned',own)+opt('want','Wanted',own)+opt('spare','Spares',own)+opt('first','First releases only',own)+opt('nopic','No photo yet',own)}</select>`:''}
  <select id="fsort" class="field" aria-label="Sort">${opt('set','Sort by set',pref.sort)+opt('name','Sort by name',pref.sort)+opt('new','Recently added',pref.sort)}</select>
  <label class="size" title="Card size">${ic('small')}<input id="fsize" type="range" min="116" max="280" step="4" value="${pref.size}" aria-label="Card size"></label>
  <button class="btn" data-b="add" title="Add an item that is not in the catalogue">${ic('plus')}Add</button></div><div class="tabs" id="tabs"></div>`; }
function tabs(){ const t=$('tabs'); if(!t)return; const L=all().filter(i=>inView(i)&&match(i)), n=c=>L.filter(i=>catOf(i)===c).length;
  t.innerHTML=[['','All types'],...CATS].map(([k,x])=>`<button data-c="${k}" class="${cat===k&&mode==="items"?"on":""}">${x}<small>${k?n(k):L.length}</small></button>`).join('')+`<span class="pin">${q||set||own||cat?`<button class="clear" data-b="clear">Clear filters</button>`:""}${view==="mine"?`<button data-m="items" class="${mode==="items"?"on":""}">Gallery</button><button data-m="prog" class="${mode==="prog"?"on":""}">Progress</button>`:""}</span>`; }
function headBits(L){ const t=tally(L); return t.total?`<span class="n">${t.have} of ${t.total}</span><span class="meter"><i style="width:${t.pct}%"></i></span>`:`<span class="n">${L.filter(has).length} owned</span>`; }
const EMPTY={mine:['Nothing here yet','Open Everything and press the circle beside each item you own.'],want:['No wanted items','Open any item and press Want to keep it here.'],dupe:['No duplicates','Items you have more than one of appear here.']};
function draw(){ document.documentElement.style.setProperty('--col',pref.size+'px'); nav(); tabs();
  if(view==='unk')return drawUnk(); if(view==='set')return drawSet(); if(view==='mine'&&mode==='prog')return drawProg();
  let L=all().filter(i=>inView(i)&&match(i)&&(!cat||catOf(i)===cat)), h=''; const M=$('main'); M.classList.toggle('small',pref.size<140);
  if(pref.sort!=='set'){ L.sort(pref.sort==='name'?(a,b)=>a.name.localeCompare(b.name):(a,b)=>(rec(b.id).at||0)-(rec(a.id).at||0)); if(L.length)h=`<div class="grid" style="padding-top:20px">${L.map(card).join('')}</div>`; }
  else { const full=bySet(), G=new Map(); for(const i of L){if(!G.has(i.set))G.set(i.set,[]);G.get(i.set).push(i)} const out=[];
    for(const s of SETS){const X=G.get(s.id);if(!X)continue;out.push(...X);const shut=pref.shut[s.id]&&!q&&!set;
      h+=`<section class="group ${shut?'shut':''}" data-set="${s.id}"><button class="head" data-a="fold" aria-expanded="${!shut}">${ic('down')}<h2>${esc(s.title)}</h2><span class="y">${esc(s.year||'')}</span>${headBits(full.get(s.id))}</button>${s.note&&view==='all'?`<p class="note">${esc(s.note)}</p>`:''}<div class="grid">${X.map(card).join('')}</div></section>`} L=out; }
  list=L.map(i=>i.id); const pc=L.reduce((a,i)=>a+(rec(i.id).n||0),0);
  $('count').textContent=view==='dupe'?`${L.reduce((a,i)=>a+rec(i.id).n-1,0)} spares across ${L.length} items`:view==='mine'?`${L.length} items, ${pc} pieces`:`${L.length} item${L.length===1?'':'s'}`;
  if(!L.length){const f=q||set||own||cat,e=f?['Nothing matches','Try another search or clear the filters.']:EMPTY[view];h=`<div class="empty"><b>${e[0]}</b>${e[1]}</div>`}
  M.innerHTML=h; }
const redraw=()=>{const y=$('main').scrollTop;draw();$('main').scrollTop=y};
// Update one card and the numbers around it without rebuilding the gallery.
function touch(id){ const i=item(id), c=[...document.querySelectorAll('.card')].find(x=>x.dataset.id===id); nav(); tabs(); if(!i||!c)return;
  c.classList.toggle('have',has(i)); c.innerHTML=inner(i); const g=c.closest('.group'); if(g){const h=g.querySelector('.head');h.querySelectorAll('.n,.meter').forEach(x=>x.remove());h.insertAdjacentHTML('beforeend',headBits(all().filter(x=>x.set===g.dataset.set)))} }
function toggle(id){ const old=S.own[id]?{...S.own[id]}:null; if(rec(id).n>0){put(id,{n:0});if(old.n>1)say(`Removed all ${old.n}`,()=>{S.own[id]=old;save();redraw()})}else put(id,{n:1,want:false}); }
function go(v,o={}){ pos[view]=$('main').scrollTop; view=pref.view=v; keep(); cat=o.cat||'';set=o.set||'';own=o.own||'';q='';mode=o.mode||'items'; bar();draw();$('main').scrollTop=o.set?0:pos[v]||0; if(v==='set')send({t:'backups'}); }

/* ---------- progress ---------- */
function drawProg(){ const A=all(),t=tally(A),C=A.filter(counts),own=A.filter(has),pcs=own.reduce((a,i)=>a+rec(i.id).n,0),spare=own.reduce((a,i)=>a+rec(i.id).n-1,0),packs=own.filter(pack).length,B=bySet();
  const rows=SETS.map(s=>({s,...tally(B.get(s.id))})).filter(r=>r.total), near=rows.filter(r=>r.have&&r.left).sort((a,b)=>b.pct-a.pct||a.left-b.left), near4=near.slice(0,4);
  const line=(r,_,a)=>`<button class="line ${r.have?"top":""}" data-go="${r.s.id}"><span>${esc(a===near4?r.s.title:r.s.short)}</span><span class="meter"><i style="width:${r.pct}%"></i></span><span>${r.have} of ${r.total}</span></button>`;
  const nx=[],seen=new Set(),add=i=>{if(i&&!has(i)&&!seen.has(i.id)&&nx.length<8){seen.add(i.id);nx.push(i)}}; A.filter(i=>rec(i.id).want).forEach(add); near.forEach(r=>B.get(r.s.id).filter(i=>counts(i)&&!has(i)).slice(0,4).forEach(add));
  $('count').textContent=''; list=nx.map(i=>i.id);
  $('main').innerHTML=`<div class="sum"><div><b>${t.have}</b><span>of ${t.total} collected (${pct(t.pct)})</span></div><div><b>${pcs}</b><span>pieces in total</span></div><div><b>${spare}</b><span>spares</span></div><div><b>${t.left}</b><span>still missing</span></div><div><b>${A.filter(i=>rec(i.id).want).length}</b><span>wanted</span></div><div><b>${openUnk().length}</b><span>unidentified</span></div>${packs?`<div><b>${packs}</b><span>sealed packs, not counted above</span></div>`:''}</div>
  <div class="two"><div><h2>By series</h2>${['Fighter Pods','Micro Force'].map(l=>`<div class="sub">${l}</div>${rows.filter(r=>r.s.line===l).map(line).join('')}`).join('')}</div><div><h2>Closest to complete</h2>${near4.map(line).join('')||'<p class="note">Tick some items first.</p>'}<h2>Look for next</h2>${nx.map(i=>`<button class="next" data-open="${esc(i.id)}"><span class="pic ${noPic(i)?'none':''}">${pic(i)}</span><span><b>${esc(i.name)}</b><span>${esc([(SET[i.set]||{}).title,sub(i)].filter(Boolean).join(", "))}${rec(i.id).want?', wanted':''}</span></span></button>`).join('')||'<p class="note">Nothing to suggest yet.</p>'}</div></div>`; }

/* ---------- unidentified ---------- */
function drawUnk(){ const U=openUnk(); $('count').textContent=U.length?`${U.length} waiting for a name`:''; list=[];
  $('main').innerHTML=(U.length?'<p class="intro">Compare each photo with the suggestions. Nothing is added to your collection until you press a button.</p>':'<div class="empty"><b>Nothing to identify</b>Add a photo of a figure you cannot name and it will wait here.</div>')+U.map(u=>`<div class="unk" data-u="${esc(u.id)}"><button class="pic ${u.pic?'':'none'}" data-a="uzoom" aria-label="Enlarge photo"><img ${u.pic?`src="https://podphotos.example/${esc(u.pic)}"`:'hidden'} class="mine" alt="">${`<span class="blank">${ic('figure')}No photo</span>`}</button><div><h2>${esc(u.name||'Unknown figure')}</h2><p>${esc(u.note||'')}</p><div class="cands">${(u.cand||[]).map(item).filter(Boolean).map(i=>`<div class="cand"><button class="pic ${noPic(i,{ref:1})?'none':''}" data-open="${esc(i.id)}">${pic(i,{ref:1})}</button><b>${esc(i.name)}</b><span>${subH(i)}</span><button class="btn" data-is="${esc(i.id)}">This is it</button></div>`).join('')}</div><div class="acts"><button class="link" data-a="upick">Choose from the catalogue</button><button data-a="udel">Remove</button></div></div></div>`).join(''); }
function solve(uid,id){ const u=S.unk.find(x=>x.id===uid), old=S.own[id]?{...S.own[id]}:null; if(!u)return; u.as=id; put(id,{n:(rec(id).n||0)+1,want:false}); redraw(); say(`Added ${item(id).name}`,()=>{delete u.as;if(old)S.own[id]=old;else delete S.own[id];save();redraw()}); }
function picker(uid){ const D=$('dlg'); D.className='pick'; openId=''; D.innerHTML=`<div class="form"><button class="x" data-a="close" aria-label="Close">${ic('x')}</button><h2 id="dn">Which one is it?</h2><input class="field" id="pq" type="search" autofocus placeholder="Search the catalogue" aria-label="Search the catalogue"><div class="res" id="pr"></div></div>`;
  const f=()=>{const w=$('pq').value.trim().toLowerCase().split(/\s+/).filter(Boolean);$('pr').innerHTML=all().filter(i=>counts(i)&&w.every(x=>hay(i).includes(x))).slice(0,60).map(i=>`<button class="next" data-pick="${esc(i.id)}"><span class="pic ${noPic(i)?'none':''}">${pic(i)}</span><span><b>${esc(i.name)}</b><span>${esc([(SET[i.set]||{}).title,sub(i)].join(', '))}</span></span></button>`).join('')||'<p>Nothing matches.</p>'};
  $('pq').oninput=f; f(); $('pr').onclick=e=>{const b=e.target.closest('[data-pick]');if(b){D.close();solve(uid,b.dataset.pick)}}; D.showModal(); }

/* ---------- settings ---------- */
function drawSet(){ const A=all(), none=A.filter(i=>!i.p&&!i.q&&!S.pics[i.id]&&!i.custom), rev=ITEMS.filter(i=>i.q&&!S.ok[i.id]), kb=b=>b.toLocaleString();
  $('count').textContent=''; list=rev.map(i=>i.id);
  $('main').innerHTML=`<div class="sec"><h2>Your data</h2><p>Your collection is saved on this PC after every change. A copy is kept for each day you use the app.</p><div class="acts"><button class="btn" data-b="csv">Export to spreadsheet</button><button class="btn" data-b="folder">Open data folder</button><button class="btn" data-b="backup">Back up now</button></div></div>
  <div class="sec"><h2>Restore a backup</h2>${backups.length?backups.slice(0,12).map(b=>`<div class="bk"><b>${esc(b.when)}</b><span>${b.owned<0?'Cannot be read':`${b.owned} items, ${b.pieces} pieces`}</span><button class="btn" data-restore="${esc(b.name)}" ${b.owned<0?'disabled':''}>Restore</button></div>`).join(''):'<p>No backups yet.</p>'}</div>
  <div class="sec"><h2>Photos to check</h2><p>${rev.length?'These photos might show the right figure, but I could not confirm them. They stay out of the gallery unless you accept them.':'There are no photos waiting to be checked.'}</p><div class="cands">${rev.map(i=>`<div class="cand" data-id="${esc(i.id)}"><button class="pic" data-qz="${esc(i.q)}"><img src="photos/thumb/${esc(i.q)}.jpg" alt=""></button><b>${esc(i.name)}</b><span>${subH(i)}</span><button class="btn" data-ok="${esc(i.id)}">Use photo</button></div>`).join('')}</div></div>
  ${Object.keys(S.ok).length?`<div class="sec"><h2>Photos you accepted</h2>${Object.keys(S.ok).map(item).filter(Boolean).map(i=>`<div class="bk"><b>${esc(i.num)} ${esc(i.name)}</b><button class="btn" data-unok="${esc(i.id)}">Stop using</button></div>`).join('')}</div>`:''}
  <div class="sec"><h2>Catalogue</h2><p>${kb(ITEMS.length)} entries and ${kb(S.custom.length)} of your own. Every photo is stored on this PC, so the app works without the internet. Photos come from HappyBeeps, Coleka and other collector sites. Each item's details show its source.</p><details><summary>${none.length} entries have no trustworthy photo</summary><ul>${none.map(i=>`<li>${esc([i.num,i.name].filter(Boolean).join(' '))}${i.detail?`, ${esc(i.detail)}`:''} (${esc(SET[i.set].title)})</li>`).join('')}</ul></details></div>`; }

/* ---------- details ---------- */
function detail(id){ if(id!==undefined){openId=id;showRef=false} const i=item(openId), D=$('dlg'); if(!i)return D.close(); const r=rec(i.id),s=SET[i.set]||{},mine=S.pics[i.id],k=refKey(i),src=PHOTOS[k],o={big:1,ref:showRef}, at=list.indexOf(i.id), y=D.querySelector('.scroll')?.scrollTop||0;
  const also=kin(i).map(item); D.className='';
  D.innerHTML=`<button class="x" data-a="close" aria-label="Close">${ic('x')}</button><div class="d"><div class="shot"><button class="pic ${noPic(i,o)?'none':''}" data-a="zoom" aria-label="Enlarge photo">${pic(i,o)}</button>${mine&&k?`<div class="which"><button data-a="mine" class="${showRef?'':'on'}">My photo</button><button data-a="ref" class="${showRef?'on':''}">Reference</button></div>`:''}</div>
  <div class="info"><div class="scroll"><h2 id="dn" tabindex="-1" autofocus>${esc(i.name)}</h2><p class="v">${subH(i)}</p>
  <div class="acts1"><button class="btn ${r.n?'main':''}" data-a="own" aria-pressed="${!!r.n}">${ic('tick')}${r.n?'Owned':'I have this'}</button><div class="step" title="How many you have"><button data-a="less" aria-label="One fewer">&minus;</button><input type="number" id="dq" min="0" max="999" value="${r.n||0}" aria-label="How many you have"><button data-a="more" aria-label="One more">+</button></div><button class="btn ${r.want?'on':''}" data-a="want" aria-pressed="${!!r.want}">${ic('want')}${r.want?'Wanted':'Want'}</button></div>
  <dl><dt>Line</dt><dd>${esc(s.line)}</dd><dt>Set</dt><dd>${esc(s.title)}</dd>${s.year?`<dt>Released</dt><dd>${esc(s.year)}</dd>`:''}${r.n>1?`<dt>Spares</dt><dd>${r.n-1}</dd>`:''}${also.length?`<dt>Same figure</dt><dd class="also">${also.slice(0,6).map(a=>`<button data-open="${esc(a.id)}">${esc((SET[a.set]||{}).title)}${a.num?` (${esc(a.num)})`:''}${has(a)?', owned':''}</button>`).join('')}</dd>`:''}${src?`<dt>Photo</dt><dd>${src.page?`<button class="link" data-a="src">${esc(src.by)}</button>`:esc(src.by)}</dd>`:''}</dl>
  ${i.pn?`<p class="warn">${esc(i.pn)}</p>`:''}${i.q&&!S.ok[i.id]?`<p class="warn">There is a possible photo of this that I could not confirm. <button class="link" data-a="review">See it in Settings</button></p>`:''}
  <label class="l" for="dt">Notes</label><textarea id="dt" maxlength="4000">${esc(r.note)}</textarea><div class="mine2"><button class="btn" data-a="file">${mine?'Change my photo':'Add my photo'}</button>${mine?'<button class="btn" data-a="unpic">Remove my photo</button>':''}<p>You can also paste a photo here with Ctrl+V.</p></div></div>
  <div class="foot"><button class="btn" data-a="prev" ${at>0?'':'disabled'} aria-label="Previous item">${ic('prev')}</button><button class="btn" data-a="next" ${at>=0&&at<list.length-1?'':'disabled'} aria-label="Next item">${ic('next')}</button>${at>=0?`${at+1} of ${list.length}`:''}${i.custom?'<button class="del" data-a="del">Delete item</button>':''}</div></div></div>`;
  D.querySelector('.scroll').scrollTop=id===undefined?y:0; if(!D.open)D.showModal(); }
const flush=()=>{const t=$('dt');if(t&&openId&&t.value.trim()!==(rec(openId).note||''))put(openId,{note:t.value.trim()})};
const setN=n=>{flush();n=Math.max(0,Math.min(999,n||0));put(openId,n?{n,want:rec(openId).n?rec(openId).want:false}:{n:0});detail();touch(openId)};
function step(d){ const n=list.indexOf(openId)+d; if(list.indexOf(openId)<0||n<0||n>=list.length)return; flush(); detail(list[n]); }
function zoom(src,dark){ $('zoom').className=dark?'dark':''; $('zoom').innerHTML=`<img src="${esc(src)}" alt="">`; $('zoom').showModal(); }
$('zoom').onclick=()=>$('zoom').close();
$('dlg').addEventListener('change',e=>{if(e.target.id==='dq')setN(parseInt(e.target.value));if(e.target.id==='dt')flush()});
$('dlg').addEventListener('close',()=>{const id=openId;flush();openId='';if(view==='mine'||view==='want'||view==='dupe'||view==='unk'||view==='set'||!ready)redraw();else if(id)touch(id)});
$('dlg').onmousedown=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dlg').onclick=e=>{ const b=e.target.closest('button'); if(!b)return; const a=b.dataset.a,i=item(openId);
  if(a==='close')return $('dlg').close(); if(b.dataset.open){flush();return detail(b.dataset.open)} if(!i)return;
  if(a==='own'){flush();toggle(openId);detail();touch(openId)} if(a==='more')setN((rec(openId).n||0)+1); if(a==='less')setN((rec(openId).n||0)-1);
  if(a==='want'){flush();put(openId,{want:!rec(openId).want});detail();touch(openId)} if(a==='file')$('file').click();
  if(a==='mine'||a==='ref'){flush();showRef=a==='ref';detail()} if(a==='prev')step(-1); if(a==='next')step(1);
  if(a==='src')send({t:'open',url:PHOTOS[refKey(i)].page}); if(a==='review'){$('dlg').close();go('set')}
  if(a==='zoom'&&!b.classList.contains('none')){const m=S.pics[i.id]&&!showRef;zoom(m?'https://podphotos.example/'+S.pics[i.id]:`photos/full/${refKey(i)}.jpg`,m)}
  if(a==='unpic'){flush();const p=S.pics[openId],id=openId;delete S.pics[id];save();detail();say('Removed your photo',()=>{S.pics[id]=p;save();if(openId===id)detail();redraw()})}
  if(a==='del'){const c=i,o=S.own[c.id],p=S.pics[c.id];S.custom=S.custom.filter(x=>x!==c);delete S.own[c.id];delete S.pics[c.id];openId='';save();$('dlg').close();redraw();say(`Deleted ${c.name}`,()=>{S.custom.push(c);if(o)S.own[c.id]=o;if(p)S.pics[c.id]=p;save();redraw()})} };

/* ---------- personal photos ---------- */
let photoFor='';
async function setPic(f,id){ if(!f||!id)return; try{const b=await createImageBitmap(f),k=Math.min(1,1400/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,b.width*k);c.height=Math.max(1,b.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);
  send({t:'photo',id,name:'p'+Date.now()+'.jpg',data:c.toDataURL('image/jpeg',.9).split(',')[1]})}catch(x){say('That file is not a photo the app can read.')} }
$('file').onchange=e=>{setPic(e.target.files[0],openId||photoFor);e.target.value=''};
document.onpaste=e=>{if(!$('dlg').open||!openId)return;const f=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();setPic(f,openId)}};
document.ondragover=document.ondrop=e=>e.preventDefault();

/* ---------- forms and events ---------- */
function form(title,body,done){ const D=$('dlg'); openId=''; D.className='slim'; D.innerHTML=`<form class="form"><button type="button" class="x" data-a="close" aria-label="Close">${ic('x')}</button><h2 id="dn">${title}</h2>${body}</form>`; D.querySelector('form').onsubmit=e=>{e.preventDefault();done()}; D.showModal(); D.querySelector("input")?.focus(); }
function addItem(){ form('Add an item',`<input class="field" id="nn" placeholder="Name" aria-label="Name" required maxlength="120"><input class="field" id="nd" placeholder="Details, such as pack or colour" aria-label="Details" maxlength="160"><select class="field" id="nt" aria-label="Type"><option value="figure">Character</option><option value="vehicle">Vehicle</option><option value="pod">Pod or launcher</option><option value="special">Hologram or special</option><option value="product">Sealed pack</option></select><select class="field" id="ns" aria-label="Set">${SETS.map(s=>`<option value="${s.id}" ${s.id===set?'selected':''}>${esc(s.title)}</option>`).join('')}</select><div class="acts"><button type="button" class="btn" data-a="close">Cancel</button><button class="btn main">Add item</button></div>`,()=>{
  const name=$('nn').value.trim(); if(!name)return; const i={id:'c:'+Date.now(),set:$('ns').value,num:'',name,detail:$('nd').value.trim(),type:$('nt').value,custom:true}; S.custom.push(i);save();$('dlg').close();redraw();detail(i.id)}); }
function addUnk(){ form('Add a mystery figure',`<input class="field" id="un" placeholder="What does it look like?" aria-label="Description" required maxlength="120"><p>You can choose a photo next.</p><div class="acts"><button type="button" class="btn" data-a="close">Cancel</button><button class="btn main">Choose photo</button></div>`,()=>{const u={id:'u:'+Date.now(),name:$('un').value.trim(),note:'',cand:[]};if(!u.name)return;S.unk.push(u);save();$('dlg').close();photoFor=u.id;$('file').click()}); }
function csv(){ const c=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
  send({t:'csv',data:[['Set','Number','Name','Detail','Category','Quantity','Spares','Wanted','Note'],...all().map(i=>{const r=rec(i.id);return[setName(i),i.num,i.name,i.detail,CATS.find(x=>x[0]===catOf(i))[1],r.n||0,Math.max(0,(r.n||0)-1),r.want?'Yes':'',r.note||'']})].map(r=>r.map(c).join(',')).join('\r\n')}); }
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)};
$('bar').onclick=e=>{ const b=e.target.closest('button'); if(!b)return; const d=b.dataset;
  if(d.c!==undefined){cat=d.c;mode="items";draw();$('main').scrollTop=0} if(d.m){mode=d.m;draw();$('main').scrollTop=0} if(d.b==='add')addItem(); if(d.b==='addunk')addUnk(); if(d.b==='clear'){q=cat=set=own='';bar();draw();$('main').scrollTop=0} };
let wait; $('bar').addEventListener('input',e=>{ if(e.target.id==='q'){clearTimeout(wait);const v=e.target.value;wait=setTimeout(()=>{q=v.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();mode='items';draw();$('main').scrollTop=0},140)}
  if(e.target.id==='fsize'){pref.size=+e.target.value;keep();document.documentElement.style.setProperty('--col',pref.size+'px');$('main').classList.toggle('small',pref.size<140)} });
$('bar').addEventListener('change',e=>{const t=e.target;if(t.id==='fset')set=t.value;else if(t.id==='fown')own=t.value;else if(t.id==='fsort'){pref.sort=t.value;keep()}else return;if(t.id!=='fsort')t.classList.toggle('set',!!t.value);mode='items';draw();$('main').scrollTop=0});
$('main').onclick=e=>{ const b=e.target.closest('button'); if(!b)return; const d=b.dataset, c=b.closest('.card'), u=b.closest('.unk');
  if(c&&d.a==='own'){toggle(c.dataset.id);if(inView(item(c.dataset.id))&&!own)touch(c.dataset.id);else redraw();[...document.querySelectorAll('.card')].find(x=>x.dataset.id===c.dataset.id)?.querySelector('.own')?.focus({preventScroll:true})}
  else if(c&&d.a==='open')detail(c.dataset.id); else if(d.open)detail(d.open);
  else if(d.a==='fold'){const g=b.closest('.group'),s=g.dataset.set;pref.shut[s]=!pref.shut[s];if(!pref.shut[s])delete pref.shut[s];keep();g.classList.toggle('shut',!!pref.shut[s]);b.setAttribute('aria-expanded',!pref.shut[s])}
  else if(d.go)go('all',{set:d.go}); else if(u&&d.is)solve(u.dataset.u,d.is); else if(u&&d.a==='upick')picker(u.dataset.u);
  else if(u&&d.a==='uzoom'){const x=S.unk.find(x=>x.id===u.dataset.u);if(x.pic)zoom('https://podphotos.example/'+x.pic,true)}
  else if(u&&d.a==='udel'){const n=S.unk.findIndex(x=>x.id===u.dataset.u),x=S.unk.splice(n,1)[0];save();redraw();say('Removed',()=>{S.unk.splice(n,0,x);save();redraw()})}
  else if(d.qz)zoom(`photos/full/${d.qz}.jpg`); else if(d.ok){S.ok[d.ok]=1;save();redraw()} else if(d.unok){delete S.ok[d.unok];save();redraw()}
  else if(d.b==='csv')csv(); else if(d.b==='folder')send({t:'folder'}); else if(d.b==='backup')send({t:'backup'});
  else if(d.restore){const x=backups.find(y=>y.name===d.restore);form('Restore this backup?',`<p>Your collection will go back to ${esc(x.when)}, with ${x.owned} items and ${x.pieces} pieces. Your current collection is backed up first.</p><div class="acts"><button type="button" class="btn" data-a="close">Cancel</button><button class="btn main">Restore</button></div>`,()=>{$('dlg').close();send({t:'restore',name:x.name})})} };
addEventListener('keydown',e=>{ const typing=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName); if($('zoom').open)return;
  if((e.ctrlKey&&e.key==='f')||(e.key==='/'&&!typing)){if($('q')&&!$('dlg').open){e.preventDefault();$('q').focus();$('q').select()}else if(e.ctrlKey)e.preventDefault()}
  if($('dlg').open&&openId&&!typing){if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)} });
const MSG=$('msg');
function say(t,undo){ const m=MSG; m.innerHTML=esc(t)+(undo?'<button>Undo</button>':''); if(undo)m.querySelector('button').onclick=()=>{undo();m.classList.remove('on')}; ($('dlg').open?$('dlg'):document.body).append(m); m.classList.add('on'); clearTimeout(say.x); say.x=setTimeout(()=>m.classList.remove('on'),undo?7000:4000); }
function load(d){ try{ const x=d?JSON.parse(d):{}; if(!x||typeof x!=='object'||Array.isArray(x))throw 0; S={...x,own:x.own||{},custom:x.custom||[],pics:x.pics||{},unk:x.unk||[],ok:x.ok||{}}; ready=true; }
  catch(e){ ready=false; view='set'; send({t:'backups'}); say('Your saved collection could not be read. Nothing has been overwritten. Restore a backup below.'); }
  bar(); draw(); }
chrome.webview.addEventListener('message',e=>{ const m=e.data;
  if(m.t==='load')load(m.data); if(m.t==='say')say(m.data); if(m.t==='restored'){load(m.data);send({t:'backups'});if(ready)say('Backup restored')}
  if(m.t==='backups'){backups=JSON.parse(m.data);if(view==='set'&&!$('dlg').open)redraw()}
  if(m.t==='photo'){ const n=m.data.lastIndexOf('|'),id=m.data.slice(0,n),f=m.data.slice(n+1),u=S.unk.find(x=>x.id===id); if(u)u.pic=f;else S.pics[id]=f; save(); if($('dlg').open&&openId===id){flush();showRef=false;detail()}else redraw(); } });
send({t:'ready'});
