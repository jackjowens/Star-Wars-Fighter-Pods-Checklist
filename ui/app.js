const $=i=>document.getElementById(i), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const send=m=>chrome.webview.postMessage(JSON.stringify(m));
let S={own:{},custom:[],pics:{}}, ready=false, view='all', cat='', set='', sub='have', openId='';
const CATS=[['chars','Characters'],['vehicles','Vehicles'],['pods','Pods and launchers'],['special','Holograms and specials'],['packs','Sealed packs']];
const SPECIAL=/hologram|santa|snowy|metallic|prototype|concept figure|variant/i;
const catOf=i=>i.type==='vehicle'?'vehicles':i.type==='pod'?'pods':i.type==='product'?'packs':i.type==='special'||SPECIAL.test(i.detail)?'special':'chars';
const all=()=>ITEMS.concat(S.custom), rec=id=>S.own[id]||{}, has=i=>rec(i.id).n>0, setOf=i=>SETS.find(s=>s.id===i.set);
function save(){ if(ready) send({t:'save',data:JSON.stringify(S)}); }
function put(id,p){ const r=S.own[id]={...rec(id),...p}; if(!r.n&&!r.want&&!r.note) delete S.own[id]; save(); }
const photo=i=>S.pics[i.id]?{u:'https://podphotos.example/'+S.pics[i.id],by:'you'}:PH[i.id];
const pic=(i,big)=>{const p=photo(i);return `<div class="pic ${p?'':'none'}">${p?`<img src="${esc(p.u)}" alt="${esc(i.name)}" loading="lazy" referrerpolicy="no-referrer">`:''}${p?.pack?'<span class="tag">Pack photo</span>':''}</div>`};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.parentNode.classList.add('none')},true);
function card(i){ const r=rec(i.id); return `<div class="card ${r.n?'have':''}" data-id="${esc(i.id)}"><button class="open" aria-label="Details for ${esc(i.name)}">${pic(i)}<div class="cap"><b>${esc(i.name)}${r.n>1?' × '+r.n:''}</b><span>${esc([i.num,i.detail].filter(Boolean).join(' · '))}</span></div></button><button class="tick" aria-pressed="${!!r.n}" aria-label="I have ${esc(i.name)}">✓</button>${r.want?'<span class="star">Wanted</span>':''}</div>`; }
const base=()=>all().filter(i=>view==='all'||(sub==='have'?has(i):sub==='want'?rec(i.id).want:rec(i.id).n>1));
function draw(){ const L=base(), q=$('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean), n=c=>L.filter(i=>catOf(i)===c).length;
  $('tabs').innerHTML=(view==='mine'?[['have','Have'],['want','Wanted'],['dupe','Duplicates']].map(([k,t])=>`<button data-sub="${k}" class="${sub===k?'on':''}">${t}</button>`).join('')+'<span style="width:14px"></span>':'')+[['','All'],...CATS].map(([k,t])=>`<button data-c="${k}" class="${cat===k?'on':''}">${t}<small>${k?n(k):L.length}</small></button>`).join('')+`<select id="set" aria-label="Set"><option value="">All sets</option>${SETS.map(s=>`<option value="${s.id}" ${set===s.id?'selected':''}>${esc(s.title)}</option>`).join('')}</select>`;
  let h=''; if(view==='mine'){const A=all(),c=A.filter(has).length;h=`<div class="sum"><strong>${c}</strong><div class="bars">${CATS.map(([k,t])=>{const x=A.filter(i=>catOf(i)===k),y=x.filter(has).length;return `<label>${t}, ${y} of ${x.length}<progress max="${x.length||1}" value="${y}"></progress></label>`}).join('')}</div><span>of ${A.length} collected</span></div>`}
  const F=L.filter(i=>(!set||i.set===set)&&q.every(w=>[i.num,i.name,i.detail,setOf(i).title,rec(i.id).note].join(' ').toLowerCase().includes(w))); let any=false;
  for(const [k,t] of CATS){ if(cat&&cat!==k) continue; const C=F.filter(i=>catOf(i)===k); if(!C.length) continue; any=true; h+=`<h2>${t}</h2>`;
    for(const s of SETS){ const X=C.filter(i=>i.set===s.id); if(X.length) h+=`<h3>${esc(s.title)}<small>${(T=>T.filter(has).length+" of "+T.length)(all().filter(i=>i.set===s.id&&catOf(i)===k))} collected</small></h3>${s.note&&view==='all'?`<p class="note">${esc(s.note)}</p>`:''}<div class="grid">${X.map(card).join('')}</div>`; } }
  if(!any) h+=`<p class="empty">${view==='mine'&&!q.length?({have:'Nothing here yet. Open Everything and press ✓ on the ones you own.',want:'No wanted items yet. Open an item and press Want.',dupe:'No duplicates yet. Open an item and set how many you have.'})[sub]:'Nothing matches. Try another search or set.'}</p>`;
  $('main').innerHTML=h; }
const redraw=()=>{const y=$('main').scrollTop;draw();$('main').scrollTop=y};
document.querySelector('nav').onclick=e=>{const v=e.target.dataset.v;if(!v)return;view=v;cat=set='';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));draw();$('main').scrollTop=0};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.sub)sub=b.dataset.sub;else cat=b.dataset.c;draw();$('main').scrollTop=0};
$('tabs').onchange=e=>{set=e.target.value;draw();$('main').scrollTop=0};$('q').oninput=draw;
$('main').onclick=e=>{const c=e.target.closest('.card');if(!c)return;const id=c.dataset.id;if(e.target.closest('.tick')){put(id,has({id})?{n:0}:{n:1,want:false});redraw()}else{openId=id;detail()}};
function detail(){ const i=all().find(x=>x.id===openId); if(!i) return $('dlg').close(); const r=rec(i.id),p=photo(i);
  $('dlg').innerHTML=`<div class="d">${pic(i)}<div class="side"><h2 id="dn">${esc(i.name)}</h2><p>${esc([i.num,i.detail,setOf(i).title].filter(Boolean).join(' · '))}</p><div class="r"><label>I have <input type="number" id="dq" min="0" max="999" value="${r.n||0}"></label><button class="want ${r.want?'on':''}" data-a="want" aria-pressed="${!!r.want}">Want</button></div><textarea id="dt" rows="3" placeholder="Notes" aria-label="Notes">${esc(r.note)}</textarea><div class="r"><button data-a="file">${p?'Change photo':'Add photo'}</button><button data-a="find">Find a photo online</button>${S.pics[i.id]?'<button data-a="unpic">Remove my photo</button>':''}</div><p>You can also copy an image and press Ctrl+V here.${p&&p.by!=='you'?` Photo: ${p.by}.`:''}</p><div class="r">${i.custom?'<button data-a="del">Remove item</button>':''}<button data-a="close">Done</button></div></div></div>`;
  if(!$('dlg').open) $('dlg').showModal(); }
$('dlg').onchange=e=>{if(e.target.id==='dq')put(openId,{n:Math.max(0,Math.min(999,parseInt(e.target.value)||0))});if(e.target.id==='dt')put(openId,{note:e.target.value.trim()})};
$('dlg').onclose=redraw;
$('dlg').onclick=e=>{if(e.target===$('dlg'))return $('dlg').close();const a=e.target.dataset.a,i=all().find(x=>x.id===openId);
  if(a==='close')$('dlg').close();if(a==='want'){put(openId,{want:!rec(openId).want});detail()}if(a==='file')$('file').click();
  if(a==='find')send({t:'open',url:'https://www.bing.com/images/search?q='+encodeURIComponent(`Hasbro Star Wars ${setOf(i).line} ${i.name} ${i.detail}`)});
  if(a==='unpic'){delete S.pics[openId];save();detail()}
  if(a==='del'&&confirm(`Remove "${i.name}" from your list?`)){S.custom=S.custom.filter(x=>x.id!==openId);delete S.own[openId];delete S.pics[openId];save();$('dlg').close()}};
async function setPic(f){ if(!f||!openId)return; const id=openId; try{const b=await createImageBitmap(f),k=Math.min(1,700/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,b.width*k);c.height=Math.max(1,b.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);
  send({t:'photo',id,name:'p'+Date.now()+'.jpg',data:c.toDataURL('image/jpeg',.88).split(',')[1]})}catch(x){say('That file is not an image the app can read.')} }
$('file').onchange=e=>{setPic(e.target.files[0]);e.target.value=''};
document.onpaste=e=>{if(!$('dlg').open)return;const f=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();setPic(f)}};
document.ondragover=document.ondrop=e=>e.preventDefault();
$('add').onclick=()=>{openId='';$('dlg').innerHTML=`<form class="side" id="nf"><h2 id="dn">Add an item</h2><input id="nn" placeholder="Name" aria-label="Name" required maxlength="120"><input id="nd" placeholder="Details, such as pack or colour" aria-label="Details" maxlength="160"><select id="nt" aria-label="Type"><option value="figure">Character</option><option value="vehicle">Vehicle</option><option value="pod">Pod or launcher</option><option value="special">Hologram or special</option><option value="product">Sealed pack</option></select><select id="ns" aria-label="Set">${SETS.map(s=>`<option value="${s.id}" ${s.id===set?'selected':''}>${esc(s.title)}</option>`).join('')}</select><div class="r"><button>Add</button><button type="button" data-a="close">Cancel</button></div></form>`;$('dlg').showModal();
  $('nf').onsubmit=e=>{e.preventDefault();const name=$('nn').value.trim();if(!name)return;const i={id:'c:'+Date.now(),set:$('ns').value,num:'',name,detail:$('nd').value.trim(),type:$('nt').value,custom:true};S.custom.push(i);save();openId=i.id;detail()}};
$('csv').onclick=()=>{const c=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};send({t:'csv',data:[['Set','Number','Name','Detail','Category','Quantity','Wanted','Note'],...all().map(i=>{const r=rec(i.id);return[setOf(i).title,i.num,i.name,i.detail,CATS.find(x=>x[0]===catOf(i))[1],r.n||0,r.want?'Yes':'',r.note||'']})].map(r=>r.map(c).join(',')).join('\r\n')})};
$('bak').onclick=()=>send({t:'folder'});
function say(t){$('msg').textContent=t;$('msg').classList.remove('hide');clearTimeout(say.x);say.x=setTimeout(()=>$('msg').classList.add('hide'),5000)}
chrome.webview.addEventListener('message',e=>{const m=e.data;
  if(m.t==='load'){try{if(m.data)S={...S,...JSON.parse(m.data)};ready=true}catch(x){say('Your saved collection could not be read, so nothing will be overwritten. Press Backups to restore it.')}draw()}
  if(m.t==='say')say(m.data);
  if(m.t==='photo'){const [id,name]=m.data.split('|');S.pics[id]=name;save();if($('dlg').open&&openId===id)detail();else redraw()}});
send({t:'ready'});
