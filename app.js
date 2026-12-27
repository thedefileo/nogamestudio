{
const POST_URL=window.POST_URL||'',$=i=>document.getElementById(i),R=DATA.repos,TAGS=DATA.tags,by=Object.fromEntries(R.map(r=>[r.n,r]));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),short=n=>n.split('/')[1],k=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?Math.round(n/1e3)+'k':n>=1e3?(n/1e3).toFixed(1)+'k':n;
let opened=false;try{opened=localStorage.getItem('ngs-open')==='1'}catch(e){}
const idOf=u=>(String(u).match(/status(?:es)?\/(\d{8,25})/)||[])[1],POST_ID=idOf(POST_URL);
const right=v=>{const m=v.trim().match(/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/(\w+)\/status(?:es)?\/(\d{8,25})(?:[/?#].*)?$/i);return!!m&&(POST_ID?m[2]===POST_ID:m[1].toLowerCase()==='defileo')};
function toGate(){$('top').scrollIntoView();setTimeout(()=>{$('gi')?.focus({preventScroll:true});const p=$('pick');p.classList.remove('shake');void p.offsetWidth;p.classList.add('shake')},450);say('Paste the post link to unlock')}
const guard=x=>{if(!opened&&x.target.closest?.('a[href^="https://github.com"],[data-c],[data-a],#more')){x.preventDefault();x.stopPropagation();toGate()}};
document.addEventListener('click',guard,true);document.addEventListener('auxclick',guard,true);
let gs=1,fol=false;
const gtop=(n,l)=>`<div class="bar">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div><div class="mono" style="display:flex;justify-content:space-between"><span>Step ${n} of 3</span><span>${l}</span></div>`;
function gate(){const P=$('pick'),wrap=x=>P.innerHTML=`<div class="gate" style="display:flex;flex-direction:column;flex:1">${x}</div>`;
 if(gs===1){wrap(gtop(1,'0 of 3 done')+`<h2>Paste the post link</h2><p>Open <a href="${POST_URL||'https://x.com/defileo'}" target="_blank" rel="noopener">${POST_URL?'the post':'my latest post'}</a>, tap Share, then Copy link and paste it here.</p><form id="gfm"><div class="gf"><label class="sr" for="gi">Post link</label><input id="gi" inputmode="url" autocomplete="off" placeholder="x.com/defileo/status/…"><button type="button" class="btn" id="gp">Paste</button></div><div class="er" id="ge" role="alert"></div><button class="btn o" id="gb" disabled>Continue</button></form><ul><li>Links to all 300 repos</li><li>8 starter packs built around real games</li><li>One prompt for your coding agent</li></ul>`);
  const i=$('gi'),chk=()=>{$('ge').textContent='';$('gb').disabled=!i.value.trim()};i.oninput=chk;
  $('gp').onclick=async()=>{try{i.value=await navigator.clipboard.readText();chk()}catch(e){$('ge').textContent='Paste it with Ctrl+V or a long press.'}i.focus()};
  $('gfm').onsubmit=x=>{x.preventDefault();if(!right(i.value)){$('ge').textContent=POST_ID?'That is a different link. Copy it from the post itself.':'That is not a link to a post by @defileo.';return}gs=2;gate();const h=P.querySelector('h2');h.tabIndex=-1;h.style.outline=0;h.focus({preventScroll:true})}}
 else{wrap(gtop(2,'1 of 3 done')+`<h2>Follow @defileo</h2><p>I post AI tools, repos and sites like this one.</p><a class="btn k" id="gf" href="https://x.com/intent/follow?screen_name=defileo" target="_blank" rel="noopener">Follow on X</a><button class="btn o" id="go" ${fol?'':'disabled'}>I follow, open the list</button><button class="lk" id="gk">Back</button><ul><li>You confirm the follow yourself</li><li>Saved on this device</li></ul>`);
  $('gf').onclick=()=>{fol=true;setTimeout(()=>{const b=$('go');if(b)b.disabled=false},600)};$('gk').onclick=()=>{gs=1;gate()};
  $('go').onclick=()=>{opened=true;try{localStorage.setItem('ngs-open','1')}catch(e){}save();draw();pick();pack(pi);say('Unlocked');FX.burst($('pick'))}}}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const OR='#ff6a33',YE='#ffc629',MI='#3ccf9f',BL='#6d9bff',PI='#ff9cc7',LI='#c9b8ff',SK='#7fd6f5',SA='#e9ddd0';
// id: name, colour, 10x10 icon
const C={
engines:['Engines',OR,'..######..|.########.|##.####.##|##.####.##|##########|####..####|##########|.########.|..#.##.#..|..#....#..'],
web2d:['Web and 2D',YE,'##########|#........#|#.#.##.#.#|#........#|##########|#...##...#|#..####..#|#.##..##.#|#........#|##########'],
godot:['Godot',BL,'.#..##..#.|##########|##########|#..####..#|#.#####.##|#..####..#|####..####|##......##|##########|.########.'],
unity:['Unity',SA,'....##....|..######..|##########|#.######.#|#...##...#|#...##...#|#...##...#|##..##..##|..######..|....##....'],
unreal:['Unreal',LI,'#........#|##......##|###....###|####..####|##########|##########|####..####|###....###|##......##|#........#'],
agents:['AI agents',MI,'....##....|....##....|.########.|.#......#.|.#.#..#.#.|##.#..#.##|.#......#.|.#.####.#.|.########.|..##..##..'],
art:['Art and pixels',PI,'.......##.|......####|.....####.|....####..|...####...|..####....|.####.....|.###......|#.#.......|##........'],
shaders:['Shaders and light',YE,'....##....|.#..##..#.|..######..|..######..|##########|##########|..######..|..######..|.#..##..#.|....##....'],
physics:['Physics and movement',SK,'...####...|..######..|.########.|.########.|..######..|...####...|..........|.#.#..#.#.|..........|##########'],
worlds:['Worlds',MI,'....#.....|...###....|..#####...|.#######..|#########.|..........|##.###.###|##.###.###|..........|##########'],
npc:['Characters and story',OR,'##########|#........#|#.######.#|#........#|#.####...#|#........#|##########|..##......|..#.......|..........'],
net:['Multiplayer',BL,'###....###|#.#....#.#|###....###|.#......#.|.########.|....##....|....##....|...####...|...#..#...|...####...'],
audio:['Sound',LI,'....######|....######|....#....#|....#....#|....#....#|....#....#|.####.####|##########|####.####.|.##...##..'],
code:['ECS and tooling',SA,'...####...|.#.####.#.|##########|.###..###.|###....###|###....###|.###..###.|##########|.#.####.#.|...####...'],
learn:['Learning',SK,'####..####|#...##...#|#.#.##.#.#|#...##...#|#.#.##.#.#|#...##...#|#...##...#|####..####|...####...|..........'],
games:['Full games',PI,'##########|.########.|.########.|..######..|...####...|....##....|....##....|...####...|..######..|..........']};
const pathOf=rows=>{let d='';rows.forEach((r,y)=>[...r].forEach((c,x)=>c==='#'&&(d+=`M${x} ${y}h1v1h-1z`)));return d};
const icon=c=>`<svg viewBox="0 0 10 10" shape-rendering="crispEdges" fill="#17161a" aria-hidden="true"><path d="${pathOf(C[c][2].split('|'))}"/></svg>`;
const rng=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/2**32}};
function sprite(n){const f=rng(n),g=[...Array(10)].map((_,y)=>[...Array(6)].map((_,x)=>{const m=Math.hypot((5-x)/5.4,(y-4.6)/5.2);return f()>m*.92-.04}));
 for(let y=3;y<7;y++)g[y][5]=g[y][4]=true;const ey=3+(f()*2|0),ex=3+(f()*2|0);let b='',w='';g.forEach((r,y)=>r.forEach((v,x)=>{if(!v&&!(y===ey&&x===ex))return;const xs=x===5?[5]:[x,10-x];for(const X of xs){if(y===ey&&x===ex)w+=`M${X} ${y}h1v1h-1z`;else b+=`M${X} ${y}h1v1h-1z`}}));
 return`<svg viewBox="0 0 11 10" shape-rendering="crispEdges" aria-hidden="true"><path fill="#17161a" d="${b}"/><path fill="#fff" d="${w}"/></svg>`}
const px=r=>`<span class="px" style="background:${C[r.c][1]}">${sprite(r.n)}</span>`,url=r=>'https://github.com/'+r.n,ext='target="_blank" rel="noopener"';
const say=t=>$('say').textContent=t;
async function copy(t,b){const o=b.dataset.t||(b.dataset.t=b.textContent);let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}b.textContent=ok?'Copied':'Copy failed';say(b.textContent);clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=o,1500)}

$('theme').onclick=()=>{const d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;try{localStorage.setItem('ngs-theme',t)}catch(e){}};
$('cStars').textContent=(Math.floor(R.reduce((a,r)=>a+r.s,0)/1e5)/10).toFixed(1)+'M';
$('fan').innerHTML=['godotengine/godot','mrdoob/three.js','aseprite/aseprite','phaserjs/phaser','raysan5/raylib'].map(n=>px(by[n])).join('');

// ---- motion
const FX={
 stopped:{},stop(k){this.stopped[k]=true;$(k).querySelectorAll('button').forEach(b=>b.classList.add('stop'))},
 io:calm?null:new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;FX.io.unobserve(t);t.classList.add('in','on');if(t.classList.contains('rv'))setTimeout(()=>t.classList.remove('rv','in'),1500);t.querySelectorAll('small').forEach(s=>t.closest('.tg')&&FX.roll(s,+s.textContent))}),{rootMargin:'0px 0px -9% 0px'}),
 vio:new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:'100px'}),
 scan(root){root.querySelectorAll('video').forEach(v=>{v.muted=true;this.vio.observe(v)});if(calm)return;root.querySelectorAll('.gm').forEach((x,i)=>{x.classList.add('rv');x.style.setProperty('--d',i%4*.07+'s');this.io.observe(x)})},
 roll(x,to,suf=''){const t0=performance.now(),f=t=>{const u=Math.min(1,(t-t0)/1200);x.textContent=(to%1?(to*(1-(1-u)**4)).toFixed(1):Math.round(to*(1-(1-u)**4)))+suf;if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)},
 burst(el){if(calm)return;const b=el.getBoundingClientRect();for(let i=0;i<70;i++){const p=document.createElement('i'),s=6+Math.random()*10,a=Math.random()*6.283,d=120+Math.random()*340;p.style.cssText=`position:fixed;z-index:60;pointer-events:none;left:${b.left+b.width/2}px;top:${b.top+b.height/2}px;width:${s}px;height:${s}px;background:${[OR,YE,MI,BL,PI][i%5]}`;document.body.append(p);p.animate([{transform:'none'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-120}px) rotate(${Math.random()*500}deg)`,offset:.45,easing:'ease-in'},{transform:`translate(${Math.cos(a)*d*1.2}px,${Math.sin(a)*d+520}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>p.remove()}}};

// ---- games and starter packs
const GM=DATA.games,gby=Object.fromEntries(GM.map(x=>[x.n,x])),gimg=n=>'img/games/'+gby[n].i;
const PK=[
['3D action adventure','Godot','godotengine/tps-demo','A character, a camera and a level with real lighting.','gdquest-demos/godot-4-3d-third-person-controller TokisanGames/Terrain3D ramokz/phantom-camera limbonaut/limboai hi-godot/godot-ai'],
['Open voxel world','Rust','veloren/veloren','Endless terrain, caves and friends in the same world.','bevyengine/bevy avianphysics/avian Auburn/FastNoiseLite jdah/minecraft-weekend JannisX11/blockbench'],
['Planet explorer','Unity','SebLague/Geographical-Adventures','Fly over a round world with oceans and weather.','SebLague/Solar-System wave-harmonic/crest CoplayDev/unity-mcp Cysharp/UniTask ahujasid/mcp-for-blender'],
['3D world in a browser','three.js','brunosimon/folio-2025','Opens from a link, with no install and no store.','mrdoob/three.js dimforge/rapier pmndrs/postprocessing dgreenheck/ez-tree img2threejs/img2threejs'],
['Racing','Godot','KenneyNL/Starter-Kit-Racing','Drift, boost and a track you can rearrange.','BKcore/HexGL jrouwe/JoltPhysics ramokz/phantom-camera hi-godot/godot-ai KilledByAPixel/ZzFX'],
['Strategy and 4X','libGDX','yairm210/Unciv','Turns, tech trees, diplomacy and an AI opponent.','libgdx/libgdx Azgaar/Fantasy-Map-Generator qiao/PathFinding.js OpenTTD/OpenTTD mapeditor/tiled'],
['City builder','Godot','KenneyNL/Starter-Kit-City-Builder','Grid placement, roads and a budget to balance.','CytopiaTeam/Cytopia mxgmn/WaveFunctionCollapse 2shady4u/godot-sqlite hi-godot/godot-ai JannisX11/blockbench'],
['Deep roguelike','Java or Godot','00-Evan/shattered-pixel-dungeon','Procedural floors, items that combine and permadeath.','CleverRaven/Cataclysm-DDA gaea-godot/gaea limbonaut/limboai Orama-Interactive/Pixelorama 0x0funky/agent-sprite-forge']];
const prompt=(rs,what)=>`${what||'I am making a game and want to use these open-source repos.'}

${rs.map(r=>`- ${url(r)} : ${r.b}`).join('\n')}

Before writing code:
1. Read the README and the licence of each repo. Tell me if one does not fit, overlaps with another or limits commercial use.
2. Propose a folder structure and the smallest playable version: one level, one core action, a win and a lose state.

Then build that version, run it, and show me how to play it before adding anything else.`;
const packPrompt=p=>prompt([by[p[2]],...p[4].split(' ').map(n=>by[n])],`I want to make this kind of game: ${p[0].toLowerCase()} (${p[1]}). Study ${url(by[p[2]])} first as the reference for structure and feel. Do not copy its art, names or code unless the licence allows it.`);
function pick(){if(!opened)return gate();$('pick').innerHTML=gtop(3,'3 of 3 done')+`<h2>Open. Pick a game to start from</h2><div class="okg">${[0,1,3,5].map(i=>`<button data-p="${i}"><img src="${gimg(PK[i][2])}" alt="">${PK[i][0]}</button>`).join('')}</div><a class="btn o" href="#all">Browse all 300</a>`;
 $('pick').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pack(+b.dataset.p);$('packs').scrollIntoView()})}
let pi=0;
$('pl').innerHTML=PK.map((p,i)=>`<button role="tab" data-i="${i}"><img src="${gimg(p[2])}" alt="" loading="lazy"><span>${p[0]}<small>${p[1]}</small></span></button>`).join('');
$('pl').onclick=x=>{const b=x.target.closest('button');if(b){pack(+b.dataset.i);FX.stop('pl')}};
$('pl').onkeydown=x=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[x.key];if(d){x.preventDefault();pack((pi+d+PK.length)%PK.length);$('pl').children[pi].focus()}};
function pack(i){pi=i;const p=PK[i],m=gby[p[2]],rs=p[4].split(' ').map(n=>by[n]).filter(Boolean);[...$('pl').children].forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});
 $('pv').innerHTML=`<a class="im" href="${url(by[p[2]])}" ${ext}><img src="${gimg(p[2])}" alt="${esc(m.t)}"><div><b>${esc(m.t)}</b><span>${esc(m.d)}</span></div></a><div class="pb"><h3>${p[0]}</h3><p>${p[3]}</p><ul class="got">${rs.map((r,i)=>`<li style="--i:${i+2}"><a href="${url(r)}" ${ext}>${px(r)}<span><b>${esc(short(r.n))}</b><small>${esc(r.b)}</small></span></a></li>`).join('')}</ul><div class="act"><button class="btn o" id="pkC" data-c="" style="flex:1">${opened?'Copy agent prompt':'Unlock this pack'}</button><button class="btn" id="pkA" data-a="">Add all to my stack</button></div></div>`;
 $('pkC').onclick=x=>copy(packPrompt(p),x.target);$('pkA').onclick=()=>{[p[2],...rs.map(r=>r.n)].forEach(n=>mine.add(n));save();draw();$('pkA').textContent='Added'}}
let gz='';
$('wh').innerHTML=[['','All '+GM.length],['Large','Large projects'],['Medium','Medium'],['Small','Small, easy to read']].map(([v,t])=>`<button data-z="${v}">${t}</button>`).join('');
function wall(){const v=GM.filter(m=>!gz||m.z===gz);$('wall').innerHTML=v.map((m,i)=>`<a class="gm ${gz?(i?'':'b'):['Veloren','Solar System'].includes(m.t)?'b':['Unciv','Cataclysm DDA','Geographical Adventures','2D space game'].includes(m.t)?'w2':''}" href="${url(by[m.n])}" ${ext}>${m.v?`<video src="clips/${m.v}" poster="img/games/${m.i}" muted loop playsinline preload="none"></video>`:`<img src="img/games/${m.i}" alt="${esc(m.t)}" loading="lazy">`}<span class="z">${m.z}</span><h3>${esc(m.t)}</h3><p>${esc(m.d)}</p><span>${esc(m.e)} · ${k(by[m.n].s)} stars</span></a>`).join('');[...$('wh').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.z===gz));FX.scan($('wall'))}
$('wh').onclick=x=>{const b=x.target.closest('button');if(b){gz=b.dataset.z;wall()}};wall();

// ---- directory
let mine=new Set;try{mine=new Set(JSON.parse(localStorage.getItem('ngs-stack')||'[]').filter(n=>by[n]))}catch(x){}
let cat='',lim=24;
const save=()=>{try{localStorage.setItem('ngs-stack',JSON.stringify([...mine]))}catch(x){}$('dock').hidden=!opened||!mine.size;$('dkN').textContent=mine.size+(mine.size===1?' repo':' repos')};
const list=()=>[...mine].map(n=>by[n]);
$('dkP').onclick=x=>copy(prompt(list()),x.target);$('dkC').onclick=x=>copy(list().map(r=>`git clone --depth 1 ${url(r)}.git`).join('\n'),x.target);$('dkX').onclick=()=>{mine.clear();save();draw()};
const mon=d=>new Date(d+'T12:00').toLocaleDateString('en',{month:'short',year:'numeric'});
function card(r,i){const c=C[r.c];let cov;
 if(gby[r.n])cov=`<a class="cov" tabindex="-1" aria-hidden="true" href="${url(r)}" ${ext} style="background:#17161a url(${gimg(r.n)}) center/cover"></a>`;
 else if(r.i!=null){const a=Math.floor(r.i/12),j=r.i%12;cov=`<a class="cov" tabindex="-1" aria-hidden="true" href="${url(r)}" ${ext} style="background:url(img/shots-${a}.webp) ${j%3*50}% ${Math.floor(j/3)*100/3}%/300% 400%"></a>`}
 else cov=`<a class="cov" tabindex="-1" aria-hidden="true" href="${url(r)}" ${ext} style="background:${c[1]}">${sprite(r.n)}<span class="ci">${icon(r.c)}</span></a>`;
 const on=mine.has(r.n);
 return`<article class="rc" style="--i:${i}">${cov}<div class="rb"><span class="ow">${esc(r.n.split('/')[0])}</span><h3>${esc(short(r.n))}</h3><p>${esc(r.b)}</p><div class="mt"><span><b>${k(r.s)}</b> stars</span>${r.l?`<span>${esc(r.l)}</span>`:''}<span class="${r.lk==='p'?'ok':r.lk==='c'?'cp':''}">${r.k||'Read licence'}</span><span>${mon(r.p)}</span></div><div class="ra"><a class="btn k" href="${url(r)}" ${ext}>${opened?'Open':'Unlock'}</a><button class="btn" data-c="${r.n}" aria-label="Copy link to ${esc(short(r.n))}">Copy</button><button class="btn" data-a="${r.n}" aria-pressed="${on}" aria-label="Add ${esc(short(r.n))} to stack">${on?'✓':'+'}</button></div></div></article>`}
const hay=new Map(R.map(r=>[r,(r.n+' '+r.b+' '+r.l+' '+C[r.c][0]+' '+r.t.map(i=>TAGS[i]).join(' ')).toLowerCase()]));
function draw(){const q=$('q').value.toLowerCase().split(/\s+/).filter(Boolean),L=$('fL').value,l=$('fG').value,t=$('fT').value,s=$('fS').value;
 const v=R.filter(r=>(!cat||r.c===cat)&&(!L||r.lk===L)&&(!l||r.l===l)&&(t===''||r.t.includes(+t))&&q.every(w=>hay.get(r).includes(w)));
 const gi=r=>r.n in gby?GM.indexOf(gby[r.n]):99;v.sort(s==='g'?(a,b)=>gi(a)-gi(b)||b.s-a.s:s==='s'?(a,b)=>b.s-a.s:s==='p'?(a,b)=>b.p.localeCompare(a.p)||b.s-a.s:(a,b)=>short(a.n).localeCompare(short(b.n)));
 $('grid').innerHTML=v.slice(0,opened?lim:8).map((r,i)=>card(r,i<lim-48?0:i%24)).join('')||'<div class="none"><p>No repo matches all of that.</p><br><button class="btn k" id="rst">Clear filters</button></div>';
 if($('rst'))$('rst').onclick=()=>go('');
 $('n').textContent=v.length+(v.length===1?' repo':' repos');$('more').hidden=v.length<=(opened?lim:8);$('more').textContent=opened?`Show more (${v.length-lim} left)`:`Unlock all ${v.length}`;
 document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===cat))}
const redo=()=>{lim=24;draw()};
$('more').onclick=()=>{lim+=48;draw()};$('q').oninput=redo;['fL','fG','fT','fS'].forEach(i=>$(i).onchange=redo);
$('grid').onclick=x=>{const c=x.target.closest('[data-c]'),a=x.target.closest('[data-a]');if(c)copy('https://github.com/'+c.dataset.c,c);if(a){const n=a.dataset.a,on=!mine.has(n);on?mine.add(n):mine.delete(n);a.setAttribute('aria-pressed',on);a.textContent=on?'✓':'+';save();say(on?'Added':'Removed')}};
function go(c,t=''){cat=c;$('q').value='';$('fL').value=$('fG').value='';$('fT').value=t;redo();$('all').scrollIntoView();const b=document.querySelector(`#chips [data-v="${c}"]`);if(b)$('chips').scrollLeft=b.offsetLeft-$('chips').offsetLeft-20}
const cnt=f=>R.filter(f).length;
$('chips').innerHTML=[['','All'],...Object.entries(C).map(([i,v])=>[i,v[0]])].map(([i,n])=>`<button data-v="${i}">${n} <small>${i?cnt(r=>r.c===i):R.length}</small></button>`).join('');
$('chips').onclick=x=>{const b=x.target.closest('button');if(b){cat=b.dataset.v;redo()}};
{const m={};R.forEach(r=>r.l&&(m[r.l]=(m[r.l]||0)+1));$('fG').innerHTML+=Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([l,n])=>`<option value="${esc(l)}">${esc(l)} (${n})</option>`).join('')}
const tc=TAGS.map((t,i)=>[t,i,cnt(r=>r.t.includes(i))]).sort((a,b)=>b[2]-a[2]);
$('fT').innerHTML+=tc.map(([t,i,n])=>`<option value="${i}">${t} (${n})</option>`).join('');
$('tg').innerHTML=tc.map(([t,i,n])=>`<button data-t="${i}"><span>${t}<small>${n}</small></span><i style="--v:${n/tc[0][2]*100}% 100%"></i></button>`).join('');
$('tg').onclick=x=>{const b=x.target.closest('button');if(b)go('',b.dataset.t)};
$('cg').innerHTML=Object.entries(C).map(([i,v])=>{const rs=R.filter(r=>r.c===i);return`<div class="cc"><button data-v="${i}" style="background:${v[1]}">${icon(i)}<h3>${v[0]}</h3><span>See all ${rs.length}</span></button>${rs.slice(0,4).map(r=>`<a href="${url(r)}" ${ext}>${px(r)}<span>${esc(short(r.n))}<small>${k(r.s)} stars</small></span></a>`).join('')}</div>`}).join('');
$('cg').onclick=x=>{const b=x.target.closest('button');if(b)go(b.dataset.v)};
addEventListener('keydown',x=>{if(x.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){x.preventDefault();$('q').focus()}});
save();draw();pick();pack(0);

// ---- console demos (240x160)
const cv=$('cv'),X=cv.getContext('2d'),W=240,H=160,K={},rnd=(a,b)=>a+Math.random()*(b-a),box=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x|0,y|0,w,h)};
const HERO=['.####.','######','#.##.#','######','.####.','.#..#.'],hero=(x,y,c='#ff6a33',f=0)=>HERO.forEach((r,j)=>[...r].forEach((p,i)=>{if(p==='#')box(c,x+i,y+j-(f&&j===5?1:0),1,1);else if(j===2)box('#fff',x+i,y+j,1,1)}));
let idle=99;const auto=()=>idle>2.5;
const LV=['..............................','..............................','..............................','..............................','..............................','..............................','.................o............','................####..........','..........o..............o....','.........####...........####..','..............................','....o..............o..........','...###...........####.........','.............###..............','..............................','......o............o......o...','######.###...######..#########','######.###...######..#########','######.###...######..#########','######.###...######..#########'];
const solid=(x,y)=>LV[Math.floor(y/8)]?.[Math.floor(((x%W)+W)%W/8)]==='#';
const D=[
{n:'Movement',tag:'2D',d:'Coyote time and jump buffering make a jump feel fair.',h:'Arrows to run, A to jump',k:[['Jump','j',120,230,175],['Gravity','v',250,800,480]],u:['phaserjs/phaser','kaplayjs/kaplay','KoBeWi/Metroidvania-System'],
 init(){this.p={x:12,y:100,vx:0,vy:0,co:0,bf:0,t:[],g:1};this.got=new Set;this.air=0;this.last=0},a(){this.p.bf=.12},
 step(s){const p=this.p;let dx=(K.right?1:0)-(K.left?1:0);if(auto()){dx=1;const a=p.x+13;if(p.g&&(!solid(a,130)||solid(a,p.y+3)))p.bf=.1}
  if(K.up)p.bf=.12;p.vx+=(dx*78-p.vx)*Math.min(1,s*12);p.vy=Math.min(p.vy+this.v*s,260);p.co-=s;p.bf-=s;
  if(p.bf>0&&p.co>0){p.vy=-this.j;p.co=p.bf=0;this.air=0}
  let nx=p.x+p.vx*s;if(!(solid(nx,p.y)||solid(nx+5,p.y)||solid(nx,p.y+5)||solid(nx+5,p.y+5)))p.x=nx;else p.vx=0;if(p.x>W-4)p.x=-2;if(p.x<-4)p.x=W-5;
  let ny=p.y+p.vy*s;p.g=0;if(p.vy>0&&(solid(p.x+1,ny+6)||solid(p.x+4,ny+6))){p.y=Math.floor((ny+6)/8)*8-6;p.vy=0;p.co=.08;p.g=1;if(this.air>.05)this.last=this.air;this.air=0}else if(p.vy<0&&(solid(p.x+1,ny)||solid(p.x+4,ny)))p.vy=0;else{p.y=ny;this.air+=s}
  if(p.y>H+10){p.y=20;p.vy=0;p.x=12}p.t.push([p.x,p.y]);if(p.t.length>14)p.t.shift();
  LV.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='o'&&Math.hypot(i*8+4-p.x-3,j*8+4-p.y-3)<8)this.got.add(i+','+j)}));if(this.got.size===8)this.got.clear()},
 draw(){box('#241a3a',0,0,W,H);for(let i=0;i<30;i++)box('#4b3a70',i*53%W,i*31%100,1,1);box('#38285a',0,96,W,64);LV.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#'){box(solid(i*8,j*8-4)?'#5b3a4a':'#7a4a50',i*8,j*8,8,8);if(!solid(i*8,j*8-4))box('#3ccf9f',i*8,j*8,8,2)}else if(c==='o'&&!this.got.has(i+','+j))box('#ffc629',i*8+2,j*8+2+Math.sin(T*4+i),4,4)}));
  this.p.t.forEach((t,i)=>{X.globalAlpha=i/60;box('#ff6a33',t[0],t[1],6,6)});X.globalAlpha=1;hero(this.p.x,this.p.y,'#ff6a33',this.p.g&&Math.abs(this.p.vx)>5&&T*10%2>1)},
 r(){return[['Coins',this.got.size+'/8'],['Air time',this.last.toFixed(2)+'s'],['Coyote','80ms']]}},
{n:'Pathfinding',tag:'Pathfinding',d:'A* looks at cells in the order most likely to reach the goal.',h:'Tap to add or remove walls, A for a new goal',k:[['Walls %','w',5,42,26],['Greed','q',0,3,1,.1]],u:['recastnavigation/recastnavigation','qiao/PathFinding.js','limbonaut/limboai'],
 init(){this.g=[...Array(384)].map(()=>Math.random()*100<this.w);this.x=25;this.g[25]=false;this.fx=1;this.fy=1;this.goal()},kn(i){if(i==='w')this.init();else this.solve()},a(){this.goal()},
 goal(){for(let t=0;t<60;t++){do this.e=Math.random()*384|0;while(this.g[this.e]||this.e===this.x);this.solve();if(this.path.length>6)return}},
 solve(){const h=i=>(Math.abs(i%24-this.e%24)+Math.abs((i/24|0)-(this.e/24|0)))*this.q,o=new Map([[this.x,h(this.x)]]),G={[this.x]:0},P={};this.seen=new Map;let n=0;this.path=[];
  while(o.size){let c,m=1e9;for(const[i,f]of o)if(f<m){m=f;c=i}o.delete(c);this.seen.set(c,n++);if(c===this.e){while(c!==this.x){this.path.unshift(c);c=P[c]}break}
   for(const d of[1,-1,24,-24]){const v=c+d;if(v<0||v>383||(d===1&&v%24===0)||(d===-1&&c%24===0)||this.g[v])continue;const c2=G[c]+1;if(G[v]===undefined||c2<G[v]){G[v]=c2;P[v]=c;o.set(v,c2+h(v))}}}this.len=this.path.length;this.t0=T},
 tap(x,y){const i=Math.floor(y/10)*24+Math.floor(x/10);if(i!==this.e&&i!==this.x){this.g[i]=!this.g[i];this.solve()}},
 step(s){if(T-this.t0<.9)return;if(!this.path.length){if(T-this.t0>1.4)this.goal();return}const n=this.path[0],a=n%24-this.fx,b=(n/24|0)-this.fy,l=Math.hypot(a,b),m=s*9;if(l<=m){this.fx=n%24;this.fy=n/24|0;this.x=n;this.path.shift();if(!this.path.length)this.t0=T-.9}else{this.fx+=a/l*m;this.fy+=b/l*m}},
 draw(){box('#14233a',0,0,W,H);const mx=(T-this.t0)/.7*this.seen.size;for(let i=0;i<384;i++){const x=i%24*10,y=(i/24|0)*10;if(this.g[i]){box('#6d9bff',x,y,9,9);box('#3f66bd',x,y+6,9,3)}else if(this.seen.get(i)<mx)box('#1f3a5c',x,y,9,9)}if(T-this.t0>.6)this.path.forEach(i=>box('#ffc629',i%24*10+3,(i/24|0)*10+3,3,3));const e=this.e;box('#ff9cc7',e%24*10+1,(e/24|0)*10+1+Math.sin(T*5),7,7);hero(this.fx*10+2,this.fy*10+1)},
 r(){return[['Checked',this.seen.size],['Path',this.len||'none'],['Greed',this.q===0?'Dijkstra':this.q>1.05?'Fast':'Optimal']]}},
{n:'Caves',tag:'Procedural',d:'Random noise, smoothed by neighbours, turns into a cave.',h:'A for a new cave',k:[['Fill %','f',38,56,46],['Smoothing','m',0,7,5]],u:['mxgmn/WaveFunctionCollapse','gaea-godot/gaea','ondras/rot.js'],
 init(){this.sd=Math.random()*9999|0;this.gen()},kn(){this.gen()},a(){this.init()},
 gen(){const f=rng('c'+this.sd);this.c=[...Array(60*40)].map((_,i)=>{const x=i%60,y=i/60|0,v=f();return x<1||y<1||x>58||y>38||v*100<this.f});this.i=0;this.t=T;this.cnt()},
 cnt(){let o=0,r=0;const s=new Set;this.c.forEach((v,i)=>{if(v)return;o++;if(s.has(i))return;let q=[i],n=0;s.add(i);while(q.length){const c=q.pop();n++;for(const d of[1,-1,60,-60])if(this.c[c+d]===false&&!s.has(c+d)){s.add(c+d);q.push(c+d)}}if(n>20)r++});this.o=Math.round(o/24);this.rm=r},
 step(){if(this.i<this.m&&T-this.t>.28){const c=this.c;this.c=c.map((_,i)=>{const x=i%60,y=i/60|0;let n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const u=x+a,v=y+b;if(u<0||v<0||u>59||v>39||c[v*60+u])n++}return n>4});this.i++;this.t=T;this.cnt()}else if(auto()&&T-this.t>3)this.init()},
 draw(){this.c.forEach((v,i)=>{const x=i%60*4,y=(i/60|0)*4;box(v?(this.c[i+60]===false?'#2c8f70':'#173f38'):'#0f1f22',x,y,4,4);if(!v&&this.c[i-60])box('#0a1517',x,y,4,2)})},
 r(){return[['Open',this.o+'%'],['Rooms',this.rm],['Seed',this.sd]]}},
{n:'Physics',tag:'Physics',d:'Circles pushed apart a few times per frame settle into a pile.',h:'Tap to drop more, arrows tilt the box',k:[['Gravity','v',0,500,220],['Bounce','b',0,.95,.45,.05]],u:['liabru/matter-js','dimforge/rapier','jrouwe/JoltPhysics'],
 init(){this.o=[];for(let i=0;i<34;i++)this.add(rnd(20,220),rnd(-90,60));this.ct=0;this.n=0},add(x,y){if(this.o.length>89)this.o.shift();this.o.push({x,y,vx:rnd(-20,20),vy:0,r:rnd(4,10)|0,c:[OR,YE,PI,SK,MI][Math.random()*5|0]})},a(){for(let i=0;i<5;i++)this.add(rnd(60,180),-10-i*14)},tap(x,y){for(let i=0;i<4;i++)this.add(x+i*3,y-i*3)},
 step(s){this.n+=s;if(auto()&&this.n>1.1){this.n=0;this.add(rnd(60,180),-10);if(Math.random()<.2)this.o.forEach(o=>o.vy-=rnd(40,150))}const tx=((K.right?1:0)-(K.left?1:0))*this.v;this.ct=0;const h=s/3;for(let k=0;k<3;k++){for(const o of this.o){o.vy+=(K.up?-1:1)*this.v*h;o.vx+=tx*h;o.x+=o.vx*h;o.y+=o.vy*h;if(o.x<o.r){o.x=o.r;o.vx=Math.abs(o.vx)*this.b}if(o.x>W-o.r){o.x=W-o.r;o.vx=-Math.abs(o.vx)*this.b}if(o.y>H-6-o.r){o.y=H-6-o.r;o.vy=-Math.abs(o.vy)*this.b;o.vx*=.98}if(K.up&&o.y<o.r){o.y=o.r;o.vy=0}}
  for(let i=0;i<this.o.length;i++)for(let j=i+1;j<this.o.length;j++){const a=this.o[i],b=this.o[j],dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r,q=dx*dx+dy*dy;if(q<m*m&&q>0){if(!k)this.ct++;const d=Math.sqrt(q),nx=dx/d,ny=dy/d,p=(m-d)/2;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const J=-(1+this.b)*rv/2;a.vx-=J*nx;a.vy-=J*ny;b.vx+=J*nx;b.vy+=J*ny}}}}},
 draw(){box('#2a1530',0,0,W,H);for(let i=0;i<12;i++)box('#371d3f',i*20,0,1,H);for(const o of this.o){for(let y=-o.r;y<o.r;y++){const w=Math.round(Math.sqrt(o.r*o.r-(y+.5)**2));box(o.c,Math.round(o.x)-w,Math.round(o.y)+y,w*2,1)}box('#fff',o.x-o.r/2,o.y-o.r/2,2,2);box('#17161a',o.x-1,o.y,1,2);box('#17161a',o.x+2,o.y,1,2)}box('#ff9cc7',0,H-6,W,6)},
 r(){return[['Bodies',this.o.length],['Contacts',this.ct],['Substeps',3]]}},
{n:'Particles',tag:'Particles and VFX',d:'Speed, drag and colour over life decide how a hit feels.',h:'Tap for an explosion',k:[['Amount','m',20,260,120],['Drag','g',0,6,2.4,.1]],u:['effekseer/Effekseer','pmndrs/postprocessing','gdquest-demos/godot-shaders'],
 init(){this.o=[];this.t=0;this.sh=0;this.pk=0},a(){this.tap(rnd(40,200),rnd(40,110))},tap(x,y){this.sh=5;for(let i=0;i<this.m;i++){const a=rnd(0,6.283),v=rnd(10,190)*Math.random()**.4;this.o.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.4,1.3),m:1.3,s:rnd(1,5)|0})}this.o.push({x,y,vx:0,vy:0,l:.12,m:1,s:34,f:1});if(this.o.length>1200)this.o.splice(0,this.o.length-1200)},
 step(s){this.t+=s;if(auto()&&this.t>.75){this.t=0;this.a()}this.sh*=.85;for(const p of this.o){const d=Math.exp(-this.g*s);p.vx*=d;p.vy=p.vy*d+(p.s>2?-18:70)*s;p.x+=p.vx*s;p.y+=p.vy*s;p.l-=s}this.o=this.o.filter(p=>p.l>0);this.pk=Math.max(this.pk,this.o.length)},
 draw(){box('#160f1e',0,0,W,H);X.save();X.translate(rnd(-1,1)*this.sh,rnd(-1,1)*this.sh);for(const p of this.o){const t=p.l/p.m,s=p.f?p.s:Math.max(1,p.s*t+.5|0);box(p.f?'#fff':t>.7?'#fff3c4':t>.45?'#ffc629':t>.22?'#ff6a33':'#7a3350',p.x-s/2,p.y-s/2,s,s)}X.restore()},
 r(){return[['Alive',this.o.length],['Peak',this.pk],['Shake',this.sh.toFixed(1)]]}}];
D.forEach(d=>d.k.forEach(q=>d[q[1]]=q[4]));
let cur,T=0,seen=false,lastT=0,rT=0;
$('dTabs').innerHTML=D.map((d,i)=>`<button role="tab" data-i="${i}">${d.n}</button>`).join('');
function reads(){const v=cur.r(),e=$('dR');if(e.children.length!==3)e.innerHTML='<div><dd></dd><dt></dt></div>'.repeat(3);v.forEach(([l,x],i)=>{e.children[i].children[0].textContent=x;e.children[i].children[1].textContent=l})}
function open(i){cur=D[i];idle=99;cur.init();$('dT').textContent=cur.n;$('dS').textContent=cur.d;$('dH').textContent=cur.h;
 document.querySelectorAll('#dTabs button').forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});
 $('dK').innerHTML=cur.k.map(([n,p,a,b,,s])=>`<div><label for="k-${p}">${n}<output id="o-${p}">${cur[p]}</output></label><input type="range" id="k-${p}" data-p="${p}" min="${a}" max="${b}" step="${s||1}" value="${cur[p]}"></div>`).join('');
 const ti=TAGS.indexOf(cur.tag);$('dU').innerHTML=cur.u.map(n=>`<a href="${url(by[n])}" ${ext}>${esc(short(n))}</a>`).join('')+`<a href="#all" id="dA">All ${cnt(r=>r.t.includes(ti))} tagged ${cur.tag}</a>`;$('dA').onclick=x=>{x.preventDefault();go('',ti)};reads();cur.draw()}
$('dTabs').onclick=x=>{const b=x.target.closest('button');if(b){open(+b.dataset.i);FX.stop('dTabs')}};
$('dTabs').onkeydown=x=>{const d=x.key==='ArrowRight'?1:x.key==='ArrowLeft'?-1:0;if(d){const i=(D.indexOf(cur)+d+5)%5;open(i);$('dTabs').children[i].focus()}};
$('dK').oninput=x=>{const p=x.target.dataset.p;cur[p]=+x.target.value;$('o-'+p).textContent=x.target.value;cur.kn?.(p);if(calm){cur.draw();reads()}};
const press=(n,on)=>{idle=0;FX.stop('dTabs');if(on){if(n==='a')cur.a();if(n==='b')cur.init()}K[n]=on};
document.querySelectorAll('.con [data-k]').forEach(b=>{const n=b.dataset.k;b.onpointerdown=x=>{x.preventDefault();b.setPointerCapture(x.pointerId);press(n,true)};b.onpointerup=b.onpointercancel=()=>press(n,false);b.onclick=x=>{if(!x.detail){press(n,true);setTimeout(()=>press(n,false),160)}};b.oncontextmenu=x=>x.preventDefault()});
const KM={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',' ':'a',a:'a',b:'b',x:'a'};
cv.onkeydown=x=>{const n=KM[x.key];if(n){x.preventDefault();if(!x.repeat)press(n,true)}};cv.onkeyup=x=>{const n=KM[x.key];if(n)press(n,false)};cv.onblur=()=>{for(const i in K)K[i]=false};
cv.onpointerdown=x=>{idle=0;const b=cv.getBoundingClientRect(),a=(x.clientX-b.left)/b.width*W,c=(x.clientY-b.top)/b.height*H;cur.tap?cur.tap(a,c):cur.a()};

// ---- three cards
const BN=[['agents','Agents that build','Skills and MCP servers for your editor',MI],['art','Pixels and models','Editors, converters and asset tools',PI],['net','Play together','Servers, rooms and rollback',BL]];
$('ben').innerHTML=BN.map(([c,t,s,b])=>`<button data-v="${c}" style="background:${b}"><canvas width="120" height="84"></canvas><h3>${t}</h3><span>${s} · ${cnt(r=>r.c===c)} repos</span></button>`).join('');
$('ben').onclick=x=>{const b=x.target.closest('button');if(b)go(b.dataset.v)};
const bc=[...$('ben').querySelectorAll('canvas')].map(c=>c.getContext('2d')),I='#17161a';
function bento(t){let c=bc[0];c.clearRect(0,0,120,84);const f=(k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};
 {const p=t*.5%1,s=(t*.5|0)%4;f(I,16,12,88,14);f('#fff',20,18,Math.min(60,p*110),2);if(p*110<60||t*3%1<.5)f(OR,21+Math.min(60,p*110),16,2,6);for(let i=0;i<24;i++){const n=(i*7)%24/24,on=p>.35+n*.4,x=i%8*11+16,h=[0,1,3,2][s],y=74-(i/8|0)*11;if((i/8|0)<=((i%8*5+s*3)%3)){const d=on?0:-40;if(on)f([OR,YE,'#fff',I][(i+s)%4],x,y+d,10,10)}}}
 c=bc[1];c.clearRect(0,0,120,84);{const n=['fox','slime','ghost','knight'][(t/2.4|0)%4],p=t/2.4%1,r=rng('b'+n),cols=[I,OR,'#fff',BL];f('#ffffff66',28,8,64,64);let i=0;for(let y=0;y<8;y++)for(let x=0;x<4;x++){const v=r();if(v>Math.hypot(3.5-x,y-3.5)/5.4&&i/32<p*1.5){const k=y===3&&x===2?'#fff':cols[v*17%2|0];f(k,28+x*8,8+y*8,8,8);f(k,28+(7-x)*8,8+y*8,8,8)}i++}const q=Math.min(31,p*48|0);f(I,28+q%4*8+7,8+(q/4|0)*8+7,3,3);f(I,28+q%4*8+10,8+(q/4|0)*8+10,6,3);f(I,28+q%4*8+10,8+(q/4|0)*8+10,3,6)}
 c=bc[2];c.clearRect(0,0,120,84);{const pos=u=>[13+13*Math.sin(u*1.7),26-Math.abs(Math.sin(u*3))*16],H2=(x,y,k)=>HERO.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')f(k,x+i*1.5,y+j*1.5,2,2)}));for(const[o,lag]of[[6,0],[66,.28]]){f(I,o,12,48,48);f('#33303a',o+3,49,42,8);const a=pos(t),b=pos(t-lag);if(lag){c.globalAlpha=.3;H2(o+3+a[0],14+a[1],'#fff');c.globalAlpha=1}H2(o+3+b[0],14+b[1],lag?YE:OR)}for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;f('#fff',54+u*10,66,3,3)}f(I,8,68,40,3);f(I,70,68,40,3)}}

open(0);bento(1.6);
new IntersectionObserver(v=>{seen=v[0].isIntersecting}).observe($('demo'));
function loop(n){requestAnimationFrame(loop);const s=Math.min(.034,(n-lastT)/1000);lastT=n;if(!seen||document.hidden)return;if(calm&&idle>3)return;T+=s;idle+=s;for(const i in K)if(K[i])idle=0;cur.step(s);cur.draw();if(!calm)bento(T);if(n-rT>140){rT=n;reads()}}
requestAnimationFrame(loop);

// ---- headings split into words, reveals, counters
document.querySelectorAll('.sp').forEach(x=>{let n=0;const cut=node=>{[...node.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const i=document.createElement('i'),b=document.createElement('b');b.textContent=w;b.style.setProperty('--n',n++);i.append(b);f.append(i)});c.replaceWith(f)}else cut(c)})};cut(x);if(FX.io)FX.io.observe(x)});
document.querySelectorAll('.px,.cc>button').forEach((x,i)=>x.style.setProperty('--b',-(i*.37%1.1)+'s'));
{const w=document.querySelector('.word');w.innerHTML=[...w.textContent].map((c,i)=>`<i style="--n:${i}">${c}</i>`).join('')}
if(!calm){document.querySelectorAll('.wh,.pl button,.pv,.stage,.ben button,.find,.cc,.tg button,.faq details').forEach(x=>{x.classList.add('rv');x.style.setProperty('--d',[...x.parentNode.children].indexOf(x)%4*.07+'s');FX.io.observe(x)});
 const dd=document.querySelectorAll('.count dd');setTimeout(()=>{FX.roll(dd[0],300);FX.roll(dd[1],parseFloat(dd[1].textContent),'M');FX.roll(dd[2],16)},500);
 // starter packs and demos move on by themselves until someone touches them
 const seenIn={};for(const k of['packs','demo'])new IntersectionObserver(e=>seenIn[k]=e[0].isIntersecting,{threshold:.35}).observe($(k));$('pl').style.setProperty('--t','7s');$('dTabs').style.setProperty('--t','9s');
 let a=0,b=0,hov=false;$('packs').onpointerenter=()=>hov=true;$('packs').onpointerleave=()=>hov=false;
 setInterval(()=>{if(document.hidden)return;if(innerWidth>1000&&seenIn.packs&&!FX.stopped.pl&&!hov&&(a+=.5)>=7){a=0;const y=scrollY;pack((pi+1)%PK.length);scrollTo(0,y)}if(seenIn.demo&&!FX.stopped.dTabs&&(b+=.5)>=9){b=0;open((D.indexOf(cur)+1)%D.length)}},500);
 // tilt
 for(const id of['wall','ben'])$(id).addEventListener('pointermove',x=>{const c=x.target.closest('.gm,.ben button');if(!c||x.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),k=c.classList.contains('b')?5:10;c.style.transform=`perspective(1000px) rotateY(${((x.clientX-r.left)/r.width-.5)*k}deg) rotateX(${(.5-(x.clientY-r.top)/r.height)*k}deg) scale(1.02)`}),$(id).addEventListener('pointerout',x=>{const c=x.target.closest('.gm,.ben button');if(c&&!c.contains(x.relatedTarget))c.style.transform=''})}
addEventListener('scroll',()=>{$('prog').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`},{passive:true});

// ---- drifting pixels behind the hero, pushed by the pointer
{const c=$('bits'),x=c.getContext('2d'),P=[];let w,h,q,mx=-999,my=-999,vis=true;const cs=[OR,YE,MI,BL,PI,LI];
 const size=()=>{const r=c.getBoundingClientRect();q=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;c.width=w*q;c.height=h*q;P.length=0;for(let i=0;i<Math.min(70,w/20);i++)P.push({x:Math.random()*w,y:Math.random()*h,s:[5,7,9,12][Math.random()*4|0],v:8+Math.random()*20,c:cs[i%6],a:.25+Math.random()*.5,k:0,l:0})};
 const paint=s=>{x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,w,h);for(const p of P){const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<120&&d){p.k+=dx/d*60*s*(1-d/120)*8;p.l+=dy/d*60*s*(1-d/120)*8}p.k*=.92;p.l*=.92;p.x+=p.k*s*6;p.y+=(p.l*6-p.v)*s;if(p.y<-20){p.y=h+10;p.x=Math.random()*w}x.globalAlpha=p.a*Math.min(1,(h-p.y)/90,Math.max(0,p.y/140));x.fillStyle=p.c;x.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}x.globalAlpha=1};
 size();addEventListener('resize',size);document.querySelector('.hero').addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
 if(calm)paint(0);else{let l=0;const f=t=>{requestAnimationFrame(f);const s=Math.min(.04,(t-l)/1000);l=t;if(vis&&!document.hidden)paint(s)};requestAnimationFrame(f)}}

// ---- the parade: repo creatures walk, hop over blocks and hit coins
{const c=$('par'),x=c.getContext('2d'),HH=206,GY=150,L=['godotengine/godot','mrdoob/three.js','bevyengine/bevy','aseprite/aseprite','phaserjs/phaser','raysan5/raylib','ahujasid/mcp-for-blender','blender/blender','pixijs/pixijs','Anuken/Mindustry','libgdx/libgdx','Tonejs/Tone.js','CoplayDev/unity-mcp','mapeditor/tiled','erincatto/box2d','gabrielecirulli/2048','renpy/renpy','BabylonJS/Babylon.js','heroiclabs/nakama','a16z-infra/ai-town','mxgmn/WaveFunctionCollapse','OpenTTD/OpenTTD','veloren/veloren','love2d/love','LMMS/lmms','skypjack/entt'].map(n=>by[n]).filter(Boolean);
 let w,q,T0=0,vis=true,px0=-999,py0=-999;const U=6,GAP=168,WL=L.length*GAP;
 const grab=(r)=>{const m=[...sprite(r.n).matchAll(/fill="(#\w+)" d="([^"]*)"/g)],g=[];for(const[,f,d]of m)for(const[,a,b]of d.matchAll(/M(\d+) (\d+)/g))g.push([+a,+b,f]);return g};
 const A=L.map((r,i)=>({r,g:grab(r),x:i*GAP,y:0,vy:0,c:C[r.c][1],ph:i*1.7,z:1}));
 const blocks=[];for(let i=0;i<L.length;i++)if(i%3===1)blocks.push({x:i*GAP+GAP*.52,k:i%2});const coins=[];for(let i=0;i<L.length;i++)if(i%3!==1)coins.push({x:i*GAP+GAP*.5,t:-9});const pops=[];
 const size=()=>{q=Math.min(2,devicePixelRatio||1);w=c.clientWidth;c.width=w*q;c.height=HH*q};size();addEventListener('resize',()=>{size();if(calm)draw(0)});
 const wrap=(v,m)=>((v%m)+m)%m,sx=(v,o)=>wrap(v-o,WL)-GAP;
 function draw(s){T0+=s;const cam=T0*26,dark=document.documentElement.dataset.theme==='dark',ink=dark?'#f6f4f2':'#17161a',R0=(a,b,W,H2,f)=>{x.fillStyle=f;x.fillRect(Math.round(a),Math.round(b),W,H2)};x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,w,HH);
  const gx=cam*.6;for(let i=-1;i<w/24+1;i++){const X=i*24-wrap(gx,24),n=Math.floor((i*24+gx)/24+.5);R0(X,GY,24,8,n%2?'#3ccf9f':'#46dcab');R0(X,GY+8,24,6,dark?'#3a2b33':'#d9b8a0');if(wrap(n*7,5)===0)R0(X+8,GY-4,4,4,'#3ccf9f')}
  for(const b of blocks){const X=sx(b.x,-0+gx);for(let k=0;k<=b.k;k++){R0(X+k*0,GY-26-k*26,26,26,OR);R0(X,GY-26-k*26,26,5,'#ff8d63');R0(X+4,GY-17-k*26,4,4,'#c93c06');R0(X+18,GY-10-k*26,4,4,'#c93c06')}}
  for(const m of coins){const X=sx(m.x,gx),u=T0-m.t;if(u<2.6)continue;const f=Math.abs(Math.cos(T0*4+m.x)),W=Math.max(4,Math.round(18*f/2)*2);R0(X+9-W/2,GY-104+Math.sin(T0*3+m.x)*4,W,20,YE);if(W>8)R0(X+9-W/2+3,GY-100+Math.sin(T0*3+m.x)*4,3,12,'#fff3c4')}
  x.textAlign='center';let hit=null;
  A.forEach((a,i)=>{const wx=a.x+T0*(42*a.z-0)-0;const X=sx(a.x+T0*(34+a.z*14),gx),W=11*U*.82,cx=X+W/2,u=U*.82;
   let fl=0;for(const b of blocks){const d=sx(b.x,gx)-X;if(d<W-8&&d>-18)fl=b.k?-52:-26}if(!calm&&a.y>=fl-.5&&a.vy>=0){for(const b of blocks){const d=sx(b.x,gx)-X;if(a.y===0&&d>=W-8&&d<W+5){a.vy=b.k?-430:-345;break}}for(const m of coins){const d=sx(m.x,gx)-cx;if(Math.abs(d)<5&&T0-m.t>2.6&&(i+Math.floor(T0))%2)a.vy=-360}}
   a.vy+=980*s;if(calm)fl=0;{const o=a.y;a.y+=a.vy*s;if(a.vy>0&&a.y>=fl&&o<=fl+6){a.y=fl;a.vy=0}else if(a.y>=0){a.y=0;a.vy=0}}
   for(const m of coins)if(T0-m.t>2.6&&Math.abs(sx(m.x,gx)+9-cx)<26&&GY+a.y-10*u-10<GY-86&&a.y<-20){m.t=T0;pops.push({x:m.x+9,t:T0,y:GY-94})}
   if(X<-GAP+20||X>w+40)return;const air=a.y!==fl,st=Math.floor(T0*7+a.ph)%2,by0=GY+a.y-10*u-6+(air?0:st*2);
   if(Math.abs(px0-cx)<W/2+8&&py0>by0-8&&py0<GY+6)hit=a;
   const on=hit===a;R0(cx-W/2+8+(air?-3:st*6),GY+a.y-7,9,7,ink);R0(cx+W/2-17+(air?3:-st*6),GY+a.y-7,9,7,ink);
   for(const[gx2,gy2,f]of a.g){x.fillStyle=f==='#fff'||f==='#ffffff'?'#fff':on?ink:a.c;x.fillRect(Math.round(X+gx2*u),Math.round(by0+gy2*u),Math.ceil(u),Math.ceil(u))}
   x.font=`${on?650:550} 14px Onest,sans-serif`;const nm=short(a.r.n);x.fillStyle=on?ink:dark?'#aaa6b0':'#5f5c66';if(x.measureText(nm).width<GAP-20)x.fillText(nm,cx,GY+34);if(on){x.font='500 13px GMono,monospace';x.fillText(k(a.r.s)+' stars',cx,GY+52)}});
  for(let i=pops.length;i--;){const p=pops[i],u=T0-p.t;if(u>.9){pops.splice(i,1);continue}x.globalAlpha=1-u/.9;x.font='16px Pix,monospace';x.fillStyle=ink;x.fillText('+1',sx(p.x,gx),p.y-u*22);for(let j=0;j<8;j++){const g=j*.785;R0(sx(p.x,gx)+Math.cos(g)*u*60-3,p.y+20+Math.sin(g)*u*60,6,6,j%2?YE:OR)}x.globalAlpha=1}
  c.style.cursor=hit?'pointer':'default';return hit}
 c.onpointermove=e=>{const r=c.getBoundingClientRect();px0=e.clientX-r.left;py0=e.clientY-r.top};c.onpointerleave=()=>px0=-999;
 c.onclick=e=>{c.onpointermove(e);const a=draw(0);if(!a)return;a.vy=-420;if(!opened)return setTimeout(toGate,520);const l=document.createElement('a');l.href=url(a.r);l.target='_blank';l.rel='noopener';document.body.append(l);l.click();l.remove()};
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
 if(calm)draw(0);else{let l=0;const f=t=>{requestAnimationFrame(f);const s=Math.min(.034,(t-l)/1000);l=t;if(vis&&!document.hidden)draw(s)};requestAnimationFrame(f)}}
}
