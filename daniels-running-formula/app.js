'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
  search:'M21 21l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.7L5 21V4a1 1 0 0 1 1-1Z',
  book:'M12 6c-2-2-6-2-10-1v14c4-1 8-1 10 1 2-2 6-2 10-1V5c-4-1-8-1-10 1v14',
  list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  arrow:'M4 12h16m-6-6 6 6-6 6', back:'M20 12H4m6-6-6 6 6 6',right:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',
  timer:'M10 2h4m-2 0v3m6 2 2-2M20 13a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 13l3-4',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  close:'M5 5l14 14M19 5 5 19', check:'m4 12 5 5L20 6', plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  menu:'M3 6h18M3 12h18M3 18h18',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 16v-5m0-4v.6',
  zoom:'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M7 10.5h7M10.5 7v7',
  rotate:'M3 3v6h6M4 8a9 9 0 1 1 0 9',pin:'M3 21h18M5 17v-4M12 17V8M19 17V3',
  calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h3m4 0h3m-10 3h3',
  download:'M3 15v5h18v-5M12 3v13m-5-5 5 5 5-5',
  panel:'M3 4h18v16H3zM10 4v16M6 8h1m-1 4h1',
  moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z'
};
const icon=(n,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`;
const btn=(act,sym,lab,extra='')=>`<button class="icon" data-act="${act}" aria-label="${lab}" title="${lab}" ${extra}>${icon(sym)}</button>`;
const main=$('#main'),dialog=$('#dialog');
const menus={home:'首页',book:'全书目录',plans:'训练计划',tools:'跑步工具',charts:'图表库'};
const toolsList={pace:'VDOT 配速',convert:'配速换算',belt:'跑步机',season:'赛季分期',load:'强度积分',rest:'休整调整',alt:'海拔换算',stress:'压力记录'};
const figs=BOOK.flatMap(d=>d.blocks.filter(b=>b.k==='fig').map(b=>({...b,i:d.i})));
const figById=id=>figs.find(b=>b.p[0]===+id);
const sections=i=>BOOK[i].blocks.filter(b=>b.k==='h2');
const chap=i=>i>=6&&i<=20?pad(i-5):i>=21&&i<=24?'ABCD'[i-21]:'';
const label=i=>i>=6&&i<=20?'第 '+chap(i)+' 章':chap(i)?'附录 '+chap(i):i<6?'卷首':'卷末';
const link=(i,a='')=>'#read/'+i+(a?'/'+a:'');
const opt=(list,v)=>list.map((s,i)=>`<option value="${i}" ${i==v?'selected':''}>${s}</option>`).join('');
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const fmt=x=>Number(x.toFixed(2));
const today=()=>{let d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
let marks,pos,font,night,race,record,unit,log,drafts,done,raceDay,peak;
function loadPreferences(){
 ({marks=[],pos={},font=19,night=false,race=1,record='00:50:00',unit='book',log={},drafts={},done={},raceDay='',peak=64}=store);
 if(!isMap(drafts))drafts={};
 if(!isMap(log))log={};
 if(!Number.isInteger(race)||!races[race]||typeof record!=='string'||estimate(race,clockSeconds(record))===null){race=1;record='00:50:00'}
 if(!['book','km','mile'].includes(unit))unit='book';
 // 初始默认值不算作用户操作，未编辑的标签页退出时不应回写默认值。
 collectPreferences();
 baseline=JSON.stringify(store);
}
loadPreferences();
let toastId;
function toast(s){clearTimeout(toastId);$('#toast').textContent=s;$('#toast').className='on';toastId=setTimeout(()=>$('#toast').className='',2400)}
function collectPreferences(){
  Object.assign(store,{marks,pos,font,night,race,record,unit,log,drafts,done,raceDay,peak});
}
function save(){
  collectPreferences();
  persist();
}
let current='',arg='',anchor='',article=null,scrollTimer,paused=false;
function header(){
  $('#header').innerHTML=`<div class="wrap topbar"><a href="#home" class="brand" aria-label="RunnerLoc 首页"><img src="./assets/runnerloc.png" alt="">RunnerLoc</a>
    <nav>${Object.entries(menus).map(([k,v])=>`<a class="${(current==='read'?'book':current)===k?'active':''}" href="#${k}">${v}</a>`).join('')}</nav>
    <div class="actions"><button class="search-btn" aria-label="搜索全书" data-act="search">${icon('search',18)}<span>搜索全书</span><kbd>Ctrl K</kbd></button>
    ${btn('marks','bookmark','我的书签')}<span class=" mobile">${btn('menu','menu','打开导航')}</span></div></div>${current==='read'?'<div id="progress"></div>':''}`;
}
function heading(en,title,desc=''){return `<div class="heading"><div class="eyebrow">${en}</div><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>`}
const groupList=[['训练原理',6,10],['赛季与体能',11,13],['专项训练',14,20],['附录',21,24],['卷首',0,5],['卷末',25,31]];
function directory(home=false,g=0){
  return `<section class="directory ${home?'wrap':''}"><div class="line"><h2>${home?'全书导览':'按主题阅读'}</h2>${home?`<a class="more" href="#book">全部章节 ${icon('arrow',17)}</a>`:'<button data-act="search" class="more">'+icon('search',16)+' 搜索全书</button>'}</div>
    <div class="tabs">${groupList.map(([s],i)=>`<button class="${i===g?'active':''}" data-group="${i}">${s}</button>`).join('')}${home?'':`<button data-group="-1" class="${g<0?'active':''}">全部</button>`}</div>
    <div class="chapter-list">${(g<0?range(0,31):range(groupList[g][1],groupList[g][2])).map(i=>{
      const d=BOOK[i],ss=sections(i),n=figs.filter(f=>f.i===i).length;
      return `<div class="chapter"><span class="num">${chap(i)||'·'}</span><div><a class="chapter-name" href="${link(i)}">${d.title}</a><div class="mini-links">${ss.map(s=>`<a href="${link(i,s.a)}">${s.t}</a>`).join('')}</div></div>
      <small>${pos[i]?.percent?`已读 ${pos[i].percent}%`:n?`${n} 组图表`:d.size?Math.ceil(d.size/450)+' 分钟':'插页'}</small><a class="icon" href="${link(i)}" aria-label="阅读${d.title}">${icon('arrow')}</a></div>`
    }).join('')}</div></section>`;
}
function home(){
  const last=store.last, has=last!=null&&pos[last];
  return `<section class="hero" aria-label="丹尼尔斯跑步方程式 · 飞翼跑鞋"><div class="wrap"><div class="eyebrow">DANIELS’ RUNNING FORMULA</div>
   <h1>丹尼尔斯<br>跑步方程式<span class="slash"></span></h1>
   <p>杰克·丹尼尔斯 著 <i></i> 第 3 版 <i></i> 互动读本</p>
   <div class="buttons"><a class="primary" href="${has?link(last,pos[last].anchor):'#read/6'}">${icon('book',19)}${has?'继续阅读':'开始阅读'}${icon('arrow',17)}</a><a class="secondary" href="#book">${icon('list',19)}全书目录</a></div>
  </div></section><div class="wrap quick">${pacePanel(true)}</div>${directory(true)}`;
}
function pacePanel(mini=false){
 return `<section class="pace panel ${mini?'compact':''}"><div class="pace-in">
 <div class="line"><h2>${icon('timer',25)} VDOT 配速计算器</h2>${btn('paceInfo','info','如何使用 VDOT')}</div>
 <form id="calc"><label>比赛距离<select name="race" id="race">${opt(races,race)}</select></label>
 <label>完赛时间<input type="text" id="record" name="record" value="${esc(record)}" placeholder="时:分:秒" maxlength="10" autocomplete="off"></label>
 <button class="calculate" type="submit">计算</button></form>
 <div id="feedback" role="status"></div></div>
 <div id="paceResult"></div></section>${mini?'':'<div id="details"></div>'}`;
}
function feedback(msg='',error=false){
 const e=$('#feedback');e.textContent=msg;e.classList.toggle('error',error);
 if(error)noteInvalid();
}
function noteInvalid(){
 const el=$('#localNote');
 if(el&&storage)el.textContent='本次输入无效，未保存';
}
function renderPace(score,manual=false){
 const fixed=Math.round(score),r=rows[fixed-20],vals=paceValues(r,unit);
 const u=unit==='mile'?'英里':'公里';
 $('#paceResult').innerHTML=`<div class="line"><a href="#tools/pace" class="score" title="查看等效成绩与分段用时">VDOT <strong>${manual?fixed:score.toFixed(1)}</strong>${current==='home'?icon('right',16):''}</a>
 <div class="segments small" aria-label="显示单位">${['原表','公里','英里'].map((v,i)=>`<button data-unit="${['book','km','mile'][i]}" class="${unit===['book','km','mile'][i]?'active':''}">${v}</button>`).join('')}</div></div>
 <div class="paces">${vals.map((v,i)=>`<a href="${link(9,sections(9)[i].a)}" style="--zone:${colors[i]}" title="查看${zones[i]}原文"><span><b>${'EMTIR'[i]}</b>${['轻松跑','马拉松跑','门槛跑','间歇跑','重复跑'][i]}</span><strong>${v}</strong><small>/ ${unit==='book'&&i>2?(i===3?'400 米':'200 米'):u}</small></a>`).join('')}</div>`;
 if(!$('#details'))return;
 const eq=manual?r:rowAt(score);
 const slider=$('#scoreSlider');
 const panel=document.createElement('div');
 panel.innerHTML=`<section class="panel detail"><div class="line"><h2>等效比赛成绩</h2><a href="#read/10/fig48" class="more">表 5-1 ${icon('arrow',16)}</a></div>
 <p>${manual?'直接查表':esc(races[race])+' '+esc(record)+' · 相邻成绩线性插值'}，训练配速取 VDOT ${fixed} 档。${fixed<30?'入门表未列出 E 配速。':''}</p>
 <div class="metrics">${races.map((v,i)=>`<div><small>${v}</small><strong>${time(eq[i])}</strong><span>${eq[i]?time(eq[i]/distances[i])+' / 公里':'原表未列'}</span></div>`).join('')}</div>
 <label class="range">按整数查表 <output>${fixed}</output><input id="scoreSlider" type="range" min="20" max="85" step="1" value="${fixed}"></label>
 <small>等效成绩用于比较不同距离的表现。选取近期有代表性的比赛成绩，点击配速可回到相应的训练章节。</small></section>
 <section class="panel detail"><h2>训练分段用时</h2><div class="scroll"><table><thead><tr><th>类型</th>${[200,400,800,1000,1600].map(d=>'<th>'+d+' 米</th>').join('')}</tr></thead><tbody>
 ${[r[4],r[6],r[7],r[8]*2.5,r[9]*5].map((v,i)=>`<tr><th>${'EMTIR'[i]} ${zones[i]}${i?'':'（快端）'}</th>${[.2,.4,.8,1,1.6].map(d=>'<td>'+(v?time(d*v):'—')+'</td>').join('')}</tr>`).join('')}</tbody></table></div>
 <small>按上方配速等比例换算，仅用于计时。单次距离和恢复安排见 <a href="#read/9">第 4 章</a>。</small></section>`;
 if(slider&&manual){
  const live=$('#details');
  $('.metrics',live).replaceWith($('.metrics',panel));
  $('p',live).replaceWith($('p',panel));
  $('output',live).textContent=fixed;
  $('tbody',live).replaceWith($('tbody',panel));
 }else $('#details').replaceChildren(...panel.children);
}
let shownScore=40,manualScore=false;
function savePace(field){
 const slider=manualScore?shownScore:null;
 const title=manualScore?'按整数查表':races[race]+' · '+record;
 const pace=paceValues(rows[Math.round(shownScore)-20],unit)[2];
 remember('pace',{race,record,unit,slider},title,'VDOT '+shownScore.toFixed(1)+' · 门槛跑 '+pace+' / '+(unit==='mile'?'英里':'公里'),field);
}
function bindPace(){
 const calc=$('#calc');if(!calc)return;
 function update(restore=false){
   let r=+$('#race').value,t=clockSeconds($('#record').value),v=estimate(r,t);
   if(v===null){
    feedback(!Number.isFinite(t)?'请按 时:分:秒 或 分:秒 输入，秒数小于 60。':`该距离可查 ${time(rows.at(-1)[r])} 至 ${time(rows[r?10:0][r])}。`,true);
    $('#paceResult').innerHTML='<p class="subtle">请核对输入后重新计算。</p>';if($('#details'))$('#details').innerHTML='';return;
   }
   race=r;record=time(t,true);$('#record').value=record;
   const last=recent('pace')[0]?.values;
   const slide=restore&&last?.race===race&&last.record===record?last.slider:null;
   manualScore=Number.isInteger(slide)&&slide>=20&&slide<=85;
   shownScore=manualScore?slide:v;
   feedback(manualScore?'当前为手动查表，点击计算可切回比赛成绩。':'');
   renderPace(shownScore,manualScore);
   if(!restore)savePace();
 }
 calc.onsubmit=e=>{e.preventDefault();update()};
 $('#race').onchange=()=>{const v=rowAt(shownScore)[$('#race').value];if(v)$('#record').value=time(v,true);update()};
 $('#record').onfocus=e=>e.target.select();
 update(true);
}

const actionMap={16:'tools/stress',40:'tools/belt',41:'tools/belt',42:'tools/convert',43:'tools/convert',45:'tools/pace',46:'tools/pace',48:'tools/pace',50:'tools/pace',52:'tools/pace',54:'tools/load',64:'tools/season',65:'tools/season',81:'tools/alt',171:'tools/rest',178:'tools/convert',182:'tools/convert',184:'tools/convert'};
function actionFor(b){
 let dest=actionMap[b.p[0]]||planRoute(b.p[0]);if(!dest)return '';
 return `<a class="more" href="#${dest}">${dest.startsWith('plans')?'查看训练计划':toolsList[dest.split('/')[1]]} ${icon('arrow',16)}</a>`;
}
function picture(n,title,extra=0){
 const [w,h,deg]=IMAGES[n],angle=(deg+extra)%360,turn=angle%180!==0;
 return `<div class="pic" style="aspect-ratio:${turn?h:w}/${turn?w:h}"><img loading="lazy" decoding="async" src="./book/${n}.jpg" width="${w}" height="${h}" alt="${esc(title)}" style="width:${turn?(w/h*100):100}%;transform:translate(-50%,-50%) rotate(${angle}deg)"></div>`;
}
function plate(b){
 const id=b.p[0];
 if(b.k==='plate')return `<details id="${b.a}" class="art"><summary>原书版头</summary><button data-fig="${id}">${picture(id,b.t)}</button></details>`;
 return `<figure class="${b.k}" id="${b.a}">${b.k==='fig'?`<figcaption><b>${b.t}</b>${actionFor(b)}</figcaption>`:''}
 ${b.p.map((n,i)=>`<button data-fig="${id}" data-page="${i}" class="zoomable" aria-label="放大${b.t} 第${i+1}页">${picture(n,b.t)}<span>${icon('zoom',16)}${b.p.length>1?` ${i+1}/${b.p.length}`:''}</span></button>`).join('')}</figure>`;
}
function aside(i){
 return `<div class="contents"><a class="more" href="#book">${icon('back',16)} 全书目录</a><div class="scroll-toc">${BOOK.map(d=>`<div class="toc-line ${d.i===i?'selected':''}"><a href="${link(d.i)}">${chap(d.i)} ${d.title}</a>
 ${d.i===i?sections(i).map(b=>`<a class="toc-sub" href="${link(i,b.a)}">${b.t}</a>`).join(''):''}</div>`).join('')}</div></div>`;
}
function reader(i){
 const d=BOOK[i];
 const tools={7:'tools/stress',9:'tools/convert',10:'tools/pace',11:'tools/season',12:'plans/fitness',13:'tools/alt',14:'plans/track',15:'plans/track',16:'plans/road',17:'plans/xc',18:'plans/half',19:'plans/marathon',20:'tools/rest',22:'tools/convert',23:'tools/convert'}[i];
 return `<div class="wrap reader"><aside>${aside(i)}</aside><div class="paper">
  <div class="reader-bar"><button class="more" data-act="toc">${icon('list',18)} ${label(i)}</button>
  <div class="actions">${tools?`<a class="more accent" href="#${tools}">${tools.startsWith('plans')?'训练计划':toolsList[tools.split('/')[1]]} ${icon('arrow',16)}</a>`:''}
  <button data-act="font" aria-label="阅读设置">Aa</button>${btn('addMark','bookmark','添加当前位置书签')}</div></div>
  <article style="--font:${font}px"><h1 id="x-3">${d.title}</h1>
  ${d.blocks.map(b=>{
    if(b.p)return plate(b);
    if(b.k==='h1')return '';
    const tag=['h2','h3'].includes(b.k)?b.k:'p';
    return `<${tag} id="${b.a}" class="${b.k}">${b.h}</${tag}>`
  }).join('')}
  </article>
  <div class="neighbors">${[i-1,i+1].map(k=>BOOK[k]?`<a href="${link(k)}"><small>${k<i?'← 上一篇':'下一篇 →'}</small>${BOOK[k].title}</a>`:'<a href="#book">全书目录</a>').join('')}</div>
 </div></div>`;
}
function activeBlock(){
 const list=$$('article > [id]');
 let left=0,right=list.length;
 while(left<right){
  const m=(left+right)>>1;
  if(list[m].getBoundingClientRect().top<165) left=m+1;else right=m;
 }
 return list[Math.max(0,left-1)];
}
function updateRead(){
 if(article==null||paused)return;
 const percent=Math.round(100*Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight-75)));
 const block=activeBlock(); if(!block)return;
 pos[article]={percent,anchor:block.id};store.last=article;
 $('#progress').style.width=percent+'%';
 const s=$$('article h2').filter(el=>el.getBoundingClientRect().top<165).at(-1);
 $$('.toc-sub').forEach(a=>a.classList.toggle('active',s&&a.hash.endsWith('/'+s.id)));
 const mark=marks.some(m=>m.i===article&&m.a===block.id);
 $('[data-act="addMark"]').classList.toggle('marked',mark);
 clearTimeout(scrollTimer);scrollTimer=setTimeout(save,350);
}
window.addEventListener('scroll',updateRead,{passive:true});
window.addEventListener('pagehide',save);
function modal(title,html,cls=''){
 dialog.className=cls;
 dialog.innerHTML=`<div class="modal-title"><h2 id="modal-title">${title}</h2>${btn('close','close','关闭')}</div><div class="modal-body">${html}</div>`;
 dialog.setAttribute('aria-labelledby','modal-title');
 if(!dialog.open)dialog.showModal();
}
function marksView(){
 modal('我的书签',marks.length?marks.map((m,j)=>`<div class="bookmark-row"><a href="${link(m.i,m.a)}"><small>${label(m.i)} · ${BOOK[m.i].title}</small>${esc(m.text)}</a>${btn('del','close','移除书签','data-index="'+j+'"')}</div>`).join(''):'<p class="muted">还没有书签。阅读时点击右上角的书签图标，保存当前段落。</p>');
}
function toggleMark(){
 const block=activeBlock();if(!block)return;
 let idx=marks.findIndex(m=>m.i===article&&m.a===block.id);
 if(idx<0){marks.unshift({i:article,a:block.id,text:(block.textContent.trim()||'原书插图').slice(0,64)});toast('已加入我的书签')}
 else{marks.splice(idx,1);toast('已移除书签')}
 updateRead();save();
}
const norm=s=>s.toLowerCase().replace(/[ \s—–~～-]/g,'');
function search(){
 modal('搜索全书',`<input id="query" aria-label="搜索关键词" type="search" autocomplete="off" placeholder="输入关键词，搜索章节、正文和图表标题"><div id="matches"></div>`,'search-modal');
 const q=$('#query'),results=$('#matches');q.focus();
 q.oninput=()=>{
  const key=norm(q.value);
  if(!key){results.innerHTML=`<p>常用关键词</p><div class="tags">${['VDOT','轻松跑','乳酸门槛','步频','2Q','半程马拉松','恢复'].map(t=>`<button data-term="${t}">${t}</button>`).join('')}</div>`;return}
  const hits=[];
  for(const d of BOOK){
   if(norm(d.title).includes(key))hits.push([d,'',d.title]);
   for(const b of d.blocks){
    if(['h1','plate','photo'].includes(b.k))continue;
    const n=norm(b.t).indexOf(key);
    if(n>=0){
      const start=Math.max(0,n-24),preview=b.t.slice(start,start+96);
      const x=preview.toLowerCase().indexOf(q.value.trim().toLowerCase());
      const hit=x<0?esc(preview):esc(preview.slice(0,x))+'<mark>'+esc(preview.slice(x,x+q.value.trim().length))+'</mark>'+esc(preview.slice(x+q.value.trim().length));
      hits.push([d,b.a,(start?'…':'')+hit+(start+96<b.t.length?'…':'')])
    }
   }
  }
  results.innerHTML=`<p>共 ${hits.length} 处匹配</p>`+hits.map(([d,a,v])=>`<a class="hit" href="${link(d.i,a)}"><small>${label(d.i)} · ${d.title}</small>${v}</a>`).join('');
 };q.oninput();
}
let viewer=null;
function view(id,page=0){
 const b=BOOK.flatMap(d=>d.blocks).find(b=>b.p?.[0]===+id);
 if(!b)return;
 viewer={b,page,zoom:1,turn:0};
 drawView();
}
function drawView(){
 const {b,page,zoom,turn}=viewer;
 modal(b.t,`<div class="viewbar">${btn('prevPic','back','上一张',page?'':'disabled')}<b>${page+1} / ${b.p.length}</b>${btn('nextPic','arrow','下一张',page+1===b.p.length?'disabled':'')}
 <i></i>${btn('minus','minus','缩小')}<button data-act="fit">${Math.round(zoom*100)}%</button>${btn('plus','plus','放大')}${btn('rotate','rotate','旋转')}</div>
 <div class="canvas"><div class="viewimg" style="width:${100*zoom}%">${picture(b.p[page],b.t,turn)}</div></div>`,'viewer');
 const canvas=$('.canvas'),img=$('img',canvas);
 img.loading='eager';img.draggable=false;
 let drag=null;
 canvas.onpointerdown=e=>{if(e.pointerType!=='mouse')return;drag=[e.clientX+canvas.scrollLeft,e.clientY+canvas.scrollTop];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag){canvas.scrollLeft=drag[0]-e.clientX;canvas.scrollTop=drag[1]-e.clientY}};
 canvas.onlostpointercapture=()=>drag=null;
}
function charts(){
 return `<div class="wrap page">${heading('FIGURES & TABLES','图表库','按章节查阅 '+figs.length+' 组图表，点击图片可放大、旋转或翻页。')}
 <div class="filters"><select id="chapterSel" aria-label="章节"><option value="">全部章节</option>${[...new Set(figs.map(b=>b.i))].map(i=>`<option value="${i}">${label(i)} · ${BOOK[i].title}</option>`).join('')}</select>
 <select id="kindSel" aria-label="图表类型"><option value="">全部类型</option><option>图</option><option>表</option></select>
 <input type="search" id="figQuery" placeholder="搜索图表编号或标题"></div><div class="gallery"></div></div>`;
}
function filterCharts(){
 const c=$('#chapterSel').value,k=$('#kindSel').value,q=norm($('#figQuery').value);
 $('.gallery').innerHTML=figs.filter(b=>(!c||c==b.i)&&b.t.startsWith(k)&&norm(b.t).includes(q)).map(b=>`<div class="panel tile"><button data-fig="${b.p[0]}">${picture(b.p[0],b.t)}<span>${icon('zoom',16)} ${b.p.length} 页</span></button><div><h3>${b.t}</h3><div class="line"><a class="more" href="${link(b.i,b.a)}">${label(b.i)} · 原文</a>${actionFor(b)}</div></div></div>`).join('')||'<p>没有匹配的图表。</p>';
}

function toolsPage(k){
 return `<div class="wrap page"><div class="tools-head">${heading('RUNNING TOOLS','跑步工具')}${memoryBar()}</div><div class="tabs">${Object.entries(toolsList).map(([t,v])=>`<a href="#tools/${t}" class="${t===k?'active':''}">${v}</a>`).join('')}</div>${k==='pace'?pacePanel():extraTool(k)}</div>`;
}
function about(){
 return `<div class="wrap page about">${heading('ABOUT','版本与数据说明')}<h2>关于读本</h2><p>据杰克·丹尼尔斯《丹尼尔斯经典跑步训练法：世界最佳跑步教练的跑步公式》第 3 版简体中文 EPUB 整理。各章节保留原文、注释和插图，版头可展开。跑步机表 4-5～4-8、半马表 13-3 及其后配图从书内未关联的资源补回。目录、图表短标题、训练导航与计算工具为网页版编排。</p>
 <p><a href="#read/1">查看原书版权信息</a>　<a href="#read/0">查看原书封面和扉页</a></p>
 <h2>配速和计划</h2><p>根据表 5-1～5-3 查询比赛成绩。相邻成绩之间线性插值，配速取最近整数档。E、M、T 采用每公里用时，I 采用每 400 米用时，R 采用每 200 米用时。公里和英里模式按距离等比例转换，1 英里为 1.609344 公里。原表部分数字有重复和取整差异，可在图表库核对。</p><p>交互课表中的缩写、单位和周次请结合相应章节。训练安排以原书说明为准，计算结果不代表完赛承诺。</p>
 <h2>本机数据</h2><p>阅读进度、书签、计算记录、训练计划和压力日记只保存在本浏览器内。7 个计算工具各保留最近 10 组不同的有效输入，打开时重新计算结果。在「最近计算」里可以恢复旧记录或清空当前工具。VDOT 手动查表不会改变训练计划采用的比赛成绩。</p>
 <p>压力评分按日期自动保存草稿，点「保存当日评分」后才计入趋势图。换设备、换浏览器或从本地文件切换到线上网址时，记录不会同步。清除网站数据会删除记录。</p>
 <h2>图像与字体</h2><p>RunnerLoc 标识沿用同一站点的《跑步的科学》专题。首页的飞翼跑鞋插画由 AI 生成。字体使用 <a href="./assets/Noto-OFL.txt">Noto Sans SC</a> 和 <a href="./assets/Barlow-OFL.txt">Barlow</a>。</p></div>`;
}
function navigate(){
 if(dialog.open)dialog.close();
 edit=null;
 syncLocal();
 let route=location.hash.slice(1).split('/');
 [current,arg,anchor]=route;anchor=anchor||'';
 if(!Object.hasOwn(menus,current)&&!['read','about'].includes(current))current='home';
 article=current==='read'&&/^\d+$/.test(arg)&&BOOK[+arg]?+arg:null;
 if(current==='read'&&article==null)current='book';
 paused=true;
 document.body.classList.toggle('night',article!=null&&night);
 header();
 if(current==='tools'){
  if(!arg)arg=store.lastTool;
  if(!Object.hasOwn(toolsList,arg))arg='pace';
  if(store.lastTool!==arg){store.lastTool=arg;save()}
 }
 main.innerHTML=current==='read'?reader(article):current==='book'?`<div class="wrap page">${heading('CONTENTS','全书目录','15 章 · 4 个附录 · 79 组图表')}${directory(false,-1)}</div>`:current==='tools'?toolsPage(arg):current==='plans'?plansPage(arg,anchor,route[3]):current==='charts'?charts():current==='about'?about():home();
 document.title=(article!=null?BOOK[article].title+' · ':current==='home'?'':(menus[current]||'版本说明')+' · ')+'丹尼尔斯跑步方程式 · RunnerLoc';
 bindPace();
 if(current==='charts'){
  $('#chapterSel').onchange=$('#kindSel').onchange=$('#figQuery').oninput=filterCharts;filterCharts()
 }
 if(current==='tools'&&arg!=='pace')bindTool(arg);
 if(current==='tools')updateMemoryNote(arg);
 if(current==='plans')bindPlans();
 for(const tab of $$('.tabs .active,.plan-nav .active')){
   const container=tab.parentNode;
   if(container.scrollWidth>container.clientWidth)container.scrollLeft=tab.getBoundingClientRect().left-container.getBoundingClientRect().left-24;
 }
 main.focus({preventScroll:true});
 const el=article!=null?document.getElementById(anchor):null;
 window.scrollTo(0,0);
 if(el&&main.contains(el)&&anchor!=='x-3')el.scrollIntoView({block:'start'});
 else if(current==='plans'&&route[3])$('#weekview')?.scrollIntoView();
 if(article!=null){
   const toc=$('.scroll-toc');toc.scrollTop=$('.toc-line.selected').offsetTop-90;
 }
 paused=false;updateRead();
}
const acts={
  close:()=>dialog.close(),search,marks:marksView,top:()=>window.scrollTo(0,0),
  menu:()=>modal('站点导航',Object.entries(menus).map(([k,v])=>`<a class="hit" href="#${k}">${v}</a>`).join('')),
  toc:()=>{modal('全书目录',aside(article));$('.scroll-toc',dialog).scrollTop=$('.selected',dialog).offsetTop-110},
  addMark:toggleMark,del:e=>{marks.splice(+e.dataset.index,1);save();marksView();updateRead()},
  font:()=>modal('阅读设置',`<div class="line">正文字号 <div class="actions">${btn('smaller','minus','减小字号')}<b id="fsize">${font}</b>${btn('larger','plus','增大字号')}</div></div><button class="hit" data-act="night">${icon('moon',18)} 切换至${night?'日间':'夜间'}阅读</button>`),
  smaller:()=>resizeText(-1),larger:()=>resizeText(1),night:()=>{night=!night;document.body.classList.toggle('night',night);save();dialog.close()},
  paceInfo:()=>modal('如何使用 VDOT',`<p>选择近期比赛的距离，输入完赛时间，例如 10 公里 50 分钟可填 50:00。VDOT 用来比较不同项目的表现，并据此查询训练配速。</p><p>结果在原书相邻档位间插值，训练配速取最近整数档。E、M、T 按公里，I 按 400 米，R 按 200 米。点击训练类型可阅读相应章节。</p><a class="hit" href="#tools/pace">查看等效成绩与分段用时 →</a><a class="hit" href="#read/10/fig48">查阅原表 →</a>`),
  prevPic:()=>flip(-1),nextPic:()=>flip(1),fit:()=>zoom(1),minus:()=>zoom(viewer.zoom/1.25),plus:()=>zoom(viewer.zoom*1.25),rotate:()=>{viewer.turn+=90;drawView()}
};
function resizeText(d){
 const b=activeBlock(),before=b.getBoundingClientRect().top;
 font=Math.min(28,Math.max(15,font+d));$('article').style.setProperty('--font',font+'px');$('#fsize').textContent=font;window.scrollBy(0,b.getBoundingClientRect().top-before);save()
}
function flip(d){const p=viewer.page+d;if(p<0||p>=viewer.b.p.length)return;viewer.page=p;viewer.zoom=1;viewer.turn=0;drawView()}
function zoom(v){
 const c=$('.canvas'),old=viewer.zoom;viewer.zoom=Math.max(.5,Math.min(5,v));
 const ratio=viewer.zoom/old,x=c.scrollLeft+c.clientWidth/2,y=c.scrollTop+c.clientHeight/2;
 $('.viewimg').style.width=viewer.zoom*100+'%';$('[data-act=fit]').textContent=Math.round(viewer.zoom*100)+'%';
 c.scrollLeft=x*ratio-c.clientWidth/2;c.scrollTop=y*ratio-c.clientHeight/2;
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(d.act&&acts[d.act])acts[d.act](el);
 if(d.group!=null){
  const offset=$('.directory .tabs').scrollLeft;
  $('.directory').outerHTML=directory(current==='home',+d.group);
  $('.directory .tabs').scrollLeft=offset
 }
 if(d.fig)view(d.fig,+d.page||0);
 if(d.term){$('#query').value=d.term;$('#query').oninput()}
 if(d.unit){unit=d.unit;renderPace(shownScore,manualScore);savePace()}
 if(el.tagName==='A'&&el.hash){
  if(dialog.open)dialog.close();
  if(el.hash==='#main'){e.preventDefault();main.focus();return}
  if(el.hash===location.hash){e.preventDefault();navigate()}
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='scoreSlider'){
   shownScore=+e.target.value;manualScore=true;renderPace(shownScore,true);
   feedback('当前为手动查表，点击计算可切回比赛成绩。');savePace(e.target);
 }
});
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
 if(dialog.open&&dialog.classList.contains('viewer')){
   if(e.key==='ArrowLeft')flip(-1);if(e.key==='ArrowRight')flip(1)
 }
});
window.addEventListener('hashchange',navigate);
if('scrollRestoration' in history)history.scrollRestoration='manual';

function extraTool(k){
 const num=(name,title,v,min,max,step='any')=>`<label>${title}<input name="${name}" type="number" min="${min}" max="${max}" step="${step}" value="${v}" required></label>`;
 const sel=(name,title,names,selected=0)=>`<label>${title}<select name="${name}">${opt(names,selected)}</select></label>`;
 const forms={
 belt:[40,sel('speed','跑步机时速（公里/小时）',beltSpeeds,2)+sel('grade','坡度',range(0,20).map(n=>n+'%'),3),'点选任一格，查看原表给出的等效平地配速。横轴是跑步机时速，纵轴是坡度。'],
 convert:[178,sel('mode','已知条件',['每公里配速','距离和总用时','时速'])+num('dist','距离（公里）',42.195,.001,1000)+'<label id="timeLabel"><span>每公里用时（分:秒）</span><input name="input" type="text" value="5:00" required></label>', '按匀速换算。点击常用距离，查看对应分段及总用时。'],
 season:[65,'<label class="range">可用周数 <output id="weeksOut">18</output><input type="range" min="6" max="24" name="weeks" value="18"></label>','依照图 6-2 中的编号顺序分配训练周数。'],
 load:[54,sel('zone','训练类型',loads.map(l=>l[0]))+sel('level','强度（% VDOT）',[])+num('minutes','持续时间（分钟）',30,0.1,1440),'按表 5-4 每分钟积分乘以持续时间，可累加一次训练的不同段落。'],
 rest:[171,num('before','休整前 VDOT',50,1,100)+num('days','休整天数',28,0,3650,1)+sel('cross','腿部有氧训练',['未进行','有进行'])+num('oldWeight','休整前体重（公斤）',60,1,500)+num('weight','现在体重（公斤）',60,1,500),'按表 15-1 调整体重和休整时间，未列天数在相邻行间插值，72 天起采用末行。'],
 alt:[81,sel('height','海拔（米）',[1000,1500,2000,2250],2)+num('minutes','原比赛用时（分钟）',20,5,30),'按原书表 8-1 的四档海拔估算时间增量，限时长 5～30 分钟，行间使用线性插值。'],
 stress:[16,`<label>记录日期<input type="date" name="day" value="${today()}" required></label>`,'参照表 2-1 对八项状态打分。1 表示很好，5 表示糟糕。草稿自动保留，保存当日评分后才会计入趋势图。']
 };
 const [id,fields,desc]=forms[k],b=figById(id);
 return `<section class="panel detail"><div class="line"><h2>${toolsList[k]}</h2><a class="more" href="${link(b.i,b.a)}">${b.t.split(' ').slice(0,2).join(' ')} 原文 ${icon('arrow',16)}</a></div>
 <p>${desc}</p><form id="toolForm" class="fields">${fields}</form><div id="toolResult" aria-live="polite"></div></section>`;
}
function metrics(pairs){return '<div class="metrics">'+pairs.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')+'</div>'}
function loadSegment([zone,level,t]){
 const [type,start,factors]=loads[zone];
 return {label:type+' '+(start+level*(start===105?5:1))+'%',t,pts:t*factors[level]};
}
function bindTool(k){
 const form=$('#toolForm'),result=$('#toolResult'),el=n=>form.elements.namedItem(n);
 const last=recent(k)[0]?.values||{};
 const pieces=Array.isArray(last.pieces)?last.pieces.filter(p=>Array.isArray(p)&&p.length===3&&
  Number.isInteger(p[0])&&Number.isInteger(p[1])&&loads[p[0]]?.[2][p[1]]&&Number.isFinite(p[2])&&p[2]>=.1&&p[2]<=1440):[];
 function restore(input,value){
  if(typeof value!=='string')return;
  const fallback=input.value;input.value=value;
  if(!input.value||!input.validity.valid)input.value=fallback;
 }
 for(const input of form.elements)restore(input,last[input.name]);
 if(k==='stress'&&store.logView?.today===today())restore(el('day'),store.logView.day);
 form.onsubmit=e=>e.preventDefault();
 function update(e,initial=false){
  const name=e?.target.name;
  if(k==='load'&&(initial||name==='zone')){
    const [,start,factors]=loads[+el('zone').value];
    el('level').innerHTML=opt(factors.map((_,i)=>start+i*(start===105?5:1)+'%'),Math.floor(factors.length/2));
    if(initial)restore(el('level'),last.level);
  }
  if(k==='convert'&&(initial||name==='mode')){
    const mode=+el('mode').value;
    $('#timeLabel span').textContent=['每公里用时（分:秒）','总用时（时:分:秒）','时速（公里/小时）'][mode];
    if(!initial)el('input').value=['5:00',time(+el('dist').value*300,true),'12'][mode];
  }
  if(!form.checkValidity()){noteInvalid();result.innerHTML='<p class="warning">请填写有效数值，核对输入范围。</p>';return}
  const v=Object.fromEntries(new FormData(form));
  function keep(title,summary){
   if(!initial)remember(k,v,title,summary,e?.target);
  }
  if(k==='belt'){
   const pace=beltPaces[v.speed][v.grade];
   beltChart(+v.speed,+v.grade,result);
   keep(beltSpeeds[v.speed]+' 公里/小时 · 坡度 '+v.grade+'%',pace?'等效配速 '+time(pace)+' / 公里':'原表留空');
   return;
  }
  if(k==='convert'){
    const sec=clockSeconds(v.input),d=+v.dist;
    const s=[sec,sec/d,3600/Number(v.input)][+v.mode];
    if(!Number.isFinite(s)||s<30||s>14400){noteInvalid();result.innerHTML='<p class="warning">请核对格式，配速须在每公里 30 秒至 4 小时之间。</p>';return}
    const splits=[.2,.4,.8,1,1.609344,3,5,10,15,20,21.0975,30,35,40,42.195];
    keep(d+' 公里 · '+time(s)+' / 公里','总用时 '+time(d*s,true)+' · '+fmt(3600/s)+' 公里/小时');
    result.innerHTML=metrics([['总用时',time(d*s,true)],['配速 / 公里',time(s)],['公里 / 小时',fmt(3600/s)],['米 / 分钟',fmt(60000/s)]])+
    `<h3>等配速换算</h3><div class="splits">${splits.map(dist=>`<button data-distance="${dist}" class="${d===dist?'active':''}"><span>${dist<1?dist*1000+' 米':dist===1.609344?'1 英里':dist+' 公里'}</span><b>${time(s*dist)}</b></button>`).join('')}</div>`;
    $$('[data-distance]').forEach(b=>b.onclick=()=>{el('dist').value=b.dataset.distance;if(v.mode==='1')el('input').value=time(s*+b.dataset.distance,true);update()});
  }
  if(k==='season'){
    $('#weeksOut').textContent=v.weeks;
    const list=phases(+v.weeks);
    keep('可用 '+v.weeks+' 周','四阶段周数　'+list.join(' / '));
    result.innerHTML=`<div class="phases">${list.map((n,i)=>n?`<span style="flex:${n};background:${colors[i]}">${n} 周</span>`:'').join('')}</div>`+
    list.map((n,i)=>`<div class="phase-row"><b style="color:${colors[i]}">0${i+1}</b><div>${stageNames[i]}</div><span>${n?'第 '+(list.slice(0,i).reduce((s,n)=>s+n,0)+1)+'～'+list.slice(0,i+1).reduce((s,n)=>s+n,0)+' 周':'未分配'}</span></div>`).join('')+'<p>按阶段顺序排列。分配到每段的具体课型见 <a href="#read/11">第 6 章</a>。</p>'
  }
  if(k==='rest'){
    const factor=valueAt(breakTable,+v.days,1+(+v.cross)),adj=v.before*v.oldWeight/v.weight;
    keep('休整 '+v.days+' 天 · '+(+v.cross?'有':'无')+'腿部有氧训练 · '+v.oldWeight+' → '+v.weight+' 公斤','VDOT '+v.before+' → '+(factor*adj).toFixed(1));
    result.innerHTML=metrics([['体重修正后的 VDOT',adj.toFixed(1)],['休整折算系数',factor.toFixed(3)],['调整后的 VDOT',(factor*adj).toFixed(1)]])+'<a class="more" href="#read/20/fig172">查看原书恢复训练的分期与跑量 →</a>';
  }
  if(k==='alt'){
    const table=[[5,1.5,3.75,6,7.75],[10,4.25,12.5,21,25.5],[20,9.75,30,51,61],[30,15.25,47.5,81,96.5]];
    const adds=[1,2,3,4].map(j=>valueAt(table,+v.minutes,j)),add=adds[v.height];
    keep('海拔 '+el('height').selectedOptions[0].text+' 米 · '+v.minutes+' 分钟','预计用时 '+time(v.minutes*60+add)+' · 增加 '+fmt(add)+' 秒');
    result.innerHTML=metrics([['预计增加',fmt(add)+' 秒'],['预计用时',time(v.minutes*60+add)]])+adds.map((a,j)=>`<div class="alt-row">${[1000,1500,2000,2250][j]} 米<div><i style="width:${100*a/adds[3]}%;background:${v.height==j?'var(--carbon)':'var(--steel)'}"></i></div>+ ${fmt(a)} 秒</div>`).join('')
  }
  if(k==='load'){
    const segment=[+v.zone,+v.level,+v.minutes],{label,pts}=loadSegment(segment),list=pieces.map(loadSegment);
    const total=fmt(list.reduce((s,x)=>s+x.pts,0));
    v.pieces=pieces.slice();
    keep(label+' · '+v.minutes+' 分钟','本段 '+fmt(pts)+' 分 · 已加入 '+list.length+' 段共 '+total+' 分');
    result.innerHTML=metrics([['每分钟积分',loads[v.zone][2][v.level]],['本段积分',fmt(pts)],['已加入的总积分',total]])+
    `<div class="line"><button class="primary" id="addSegment">${icon('plus',16)}加入本段</button>${list.length?'<button class="more" id="newWorkout">开始新训练</button>':''}</div>${list.map((p,i)=>`<div class="phase-row">${p.label} · ${p.t} 分钟 <b>${fmt(p.pts)} 分</b>${btn('removeSegment','close','移除此段','data-idx="'+i+'"')}</div>`).join('')}`;
    $('#addSegment').onclick=()=>{pieces.push(segment);update()};
    if(list.length)$('#newWorkout').onclick=()=>{pieces.length=0;update();toast('已开始新训练，上次训练可在最近计算中找回')};
    $$('[data-idx]').forEach(b=>b.onclick=()=>{pieces.splice(+b.dataset.idx,1);update()})
  }
  if(k==='stress'){
    if(!initial){store.logView={today:today(),day:v.day};save()}
    const saved=validScores(log[v.day])?log[v.day]:Array(8).fill(3);
    const scores=validScores(drafts[v.day])?drafts[v.day]:saved;
    const sum=a=>a.reduce((s,n)=>s+n,0);
    result.innerHTML=`<div class="stress">${['昨晚的睡眠','疼痛、生病','训练和恢复','柔韧性','能量和营养','身体压力','心理压力','其他'].map((s,i)=>`<label>${s}<select aria-label="${s}">${opt(['1 很好','2 好','3 一般','4 不太好','5 糟糕'],scores[i]-1)}</select></label>`).join('')}</div>
    <div class="line"><button class="primary" id="saveLog">保存当日评分</button><strong id="sum">合计 ${sum(scores)} 分</strong></div>
    <button id="discardDraft" ${scores===saved?'hidden':''}>放弃这一天的草稿</button>
    <h3 class="week-label">截至所选日期的 14 天</h3><div class="weeks bars">${range(-13,0).map(n=>{const day=dateOffset(v.day,n),score=validScores(log[day])?sum(log[day]):0;return `<button data-day="${day}" title="${day}">${score||'—'}<i style="height:${score*2+2}px"></i>${day.slice(5)}</button>`}).join('')}</div>`;
    const inputs=$$('.stress select'),values=()=>inputs.map(el=>+el.value+1);
    inputs.forEach(el=>el.onchange=()=>{
     const next=values();$('#sum').textContent='合计 '+sum(next)+' 分';
     if(next.every((n,i)=>n===saved[i]))delete drafts[v.day];else drafts[v.day]=next;
     $('#discardDraft').hidden=!drafts[v.day];save();updateMemoryNote(k);
    });
    $('#discardDraft').onclick=()=>{delete drafts[v.day];update()};
    $('#saveLog').onclick=()=>{log[v.day]=values();delete drafts[v.day];update();toast(storage?'已保存当日评分':'仅在本次会话内保存')};
    $$('[data-day]').forEach(b=>b.onclick=()=>{el('day').value=b.dataset.day;update()})
    updateMemoryNote(k);
  }
 }
 form.oninput=update;update(null,true)
}

function beltChart(speed,grade,result){
 const pace=beltPaces[speed][grade],original=speed<6?40:41;
 const prev=$('.heatmap',result),scroll=prev?.scrollLeft||0,top=prev?.scrollTop||0;
 const flag=(speed===4&&grade<12)||(speed===9&&grade===9);
 result.innerHTML=metrics([['时速（公里/小时）',beltSpeeds[speed]],['坡度',grade+'%'],['等效平地配速 / 公里',time(pace)]])+
 `<div class="line"><h3>坡度与等效配速</h3><a class="more" href="#read/9/fig${original}">核对表 4-${original-35} ${icon('arrow',16)}</a></div>
 <p>${!pace?'该组合原表留空。':flag?'此格与相邻列重复或与变化趋势不符，保留原书印值，建议核对原表。':'颜色越深，原表给出的等效平地配速越快。'} 原表 12.9 列前 12 行与 12.1 列相同，16.9 列的 9% 行有异常。</p>
 <div class="scroll heatmap"><table><thead><tr><th>坡度</th>${beltSpeeds.map((s,i)=>`<th class="${i===speed?'accent':''}">${s}</th>`).join('')}</tr></thead>
 <tbody>${range(0,20).map(g=>`<tr><th class="${g===grade?'accent':''}">${g}%</th>${beltPaces.map((r,i)=>`<td>${r[g]?`<button class="${speed===i&&g===grade?'active':''}" data-cell="${i}-${g}" aria-label="时速 ${beltSpeeds[i]}、坡度 ${g}%、配速 ${time(r[g])}" style="--intensity:${.04+.46*(373-r[g])/267}">${time(r[g])}</button>`:'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 const map=$('.heatmap'),cell=$('button.active',map);
 map.scrollLeft=scroll;map.scrollTop=top;
 if(cell&&(cell.offsetLeft<scroll+45||cell.offsetLeft+cell.offsetWidth>scroll+map.clientWidth))map.scrollLeft=cell.offsetLeft-map.clientWidth/2;
 if(cell&&(cell.offsetTop<top+35||cell.offsetTop+cell.offsetHeight>top+map.clientHeight))map.scrollTop=cell.offsetTop-map.clientHeight/2;
 map.onclick=e=>{
  const pair=e.target.dataset.cell;if(!pair)return;
  const [s,g]=pair.split('-');$('[name=speed]').value=s;$('[name=grade]').value=g;
  $('#toolForm').oninput()
 }
}


navigate();

