/* 保留整张来源网页及原姓名。站内只存公开名册链接、姓名和阅读位置，不复制节目或校队的照片。 */
window.createRosterMedia=({esc,external,icon})=>{
  const w=window, teams=w.HAKONE_TEAMS, people=new Map(),readers=new Map();
  for(const team of teams){
    const url=team.sources.find(v=>v.url.includes('www.ntv.co.jp/hakone/team/')).url;
    team.runners.forEach((r,i)=>{
      const key=team.id+'-'+(i+1);
      people.set(key,{
        key,name:r.name,roman:w.HAKONE_PROFILES[team.id][i].roman,
        url,owner:'日本电视台',team:team.name,top:w.HAKONE_ROSTER_VIEW[team.id][i]-53,
        height:295,pageHeight:10500,runner:'runner/'+team.id+'/'+(i+1),
        label:'12 月 29 日报名 · '+(i<10?(i+1)+' 区':'替补')+' · '+r.year+' 年级'
      });
    });
  }
  for(const [k,v] of Object.entries(w.HAKONE_OTHER_ROSTERS||{}))people.set(k,{key:k,...v});
  const choices={...w.HAKONE_SUBJECTS};
  for(const d of w.HAKONE_CAMPUS)if(d.runners.length&&!choices[d.id])choices[d.id]=d.runners.map(i=>d.team+'-'+i);
  for(const key of Object.keys(w.HAKONE_RUNNER_NOTES))choices['portrait-'+key]||=[key];
  for(const id of Object.keys(w.HAKONE_HISTORY_FACES||{}))choices[id]=w.HAKONE_HISTORY_FACES[id];
  for(const [id,items] of Object.entries(w.HAKONE_SCENE_READERS||{})){
    choices[id]=[...items,...(choices[id]||[]).filter(key=>!items.includes(key))];
  }
  const sourceInfo=p=>`<div class="who-name"><b lang="ja">${esc(p.name)}</b>${p.roman?`<span lang="en">${esc(p.roman)}</span>`:''}</div>
    <p>${esc(p.team)}<br> ${esc(p.label)}</p>
    ${p.runner?`<a class="who-person" href="#${p.runner}">个人成绩与履历 ${icon('right',14)}</a>`:''}`;
  const hint=p=>esc(p.hint||'名册由原站提供，可在框内滚动。若加载失败或位置改变，可点原始名册按姓名查找。');
  function show(keys,profile=false){
    const items=keys?.map(k=>people.get(k)).filter(Boolean);
    if(!items?.length)return '';
    const p=items[0];
    return `<aside class="who${profile?' who-profile':''}" aria-label="人物照片及姓名" data-roster="${items.map(r=>r.key).join(' ')}">
      ${items.length>1?`<div class="who-options" role="group" aria-label="切换人物或场景">${items.map((v,i)=>`<button type="button" lang="ja" data-which="${i}" aria-pressed="${!i}">${esc(v.name)}</button>`).join('')}</div>`:''}
      <div class="who-body">
        <div class="who-page">
          <div class="who-source">${external({name:p.owner+' · '+(p.sourceLabel||'原始名册')+'（站外）',url:p.url})}</div>
          <div class="who-box" tabindex="0" role="region" aria-label="来源页，可上下滚动">
            <div class="who-content"></div>
          </div>
          <div class="who-tools"><button type="button" class="who-reset">${icon('up',14)} 回到本条</button>
          <span class="who-loading" role="status"></span><button type="button" class="who-retry">重新加载</button></div>
        </div>
        <div class="who-details"><span class="who-flag">${esc(p.kind||'人物照片')}</span><div class="who-id" aria-live="polite">${sourceInfo(p)}</div>
          <small>${hint(p)}</small>
        </div>
      </div>
    </aside>`;
  }
  function mount(root){
    for(const state of readers.values()){state.io.disconnect();state.resize.disconnect();state.dispose()}
    readers.clear();
    for(const el of root.querySelectorAll('[data-roster]')){
      const list=el.dataset.roster.split(' ').map(k=>people.get(k));
      const box=el.querySelector('.who-box'),surface=el.querySelector('.who-content');
      const status=el.querySelector('.who-loading');
      let p=list[0],active=false,frame=null,scale=1,timer;
      const dispose=()=>clearTimeout(timer);
      const reset=()=>{
        box.scrollTop=Math.round(p.top*scale);
        box.scrollLeft=Math.round((p.left||0)*scale);
      };
      const fit=()=>{
        const width=p.pageWidth||390;
        scale=Math.min(1,(box.clientWidth||390)/(p.focusWidth||390));
        surface.style.width=Math.ceil(width*scale)+'px';
        surface.style.maxWidth=width+'px';
        surface.style.height=Math.ceil(p.pageHeight*scale)+'px';
        box.style.height=Math.ceil(p.height*scale)+'px';
        if(frame)frame.style.transform='scale('+scale+')';
        reset();
      };
      function load(){
        if(!active)return;
        if(!frame||frame.dataset.page!==p.url){
          const doc=document.createElement('iframe');
          doc.width=p.pageWidth||390;doc.height=p.pageHeight;
          doc.title=p.owner+' · '+p.team+(p.sourceLabel||'原始名册');
          doc.sandbox=p.enableReader?'allow-scripts allow-popups':'allow-popups allow-popups-to-escape-sandbox allow-same-origin';
          doc.referrerPolicy='no-referrer';
          doc.setAttribute('credentialless','');
          doc.dataset.page=p.url;
          dispose();
          status.textContent='正在加载原站照片…';
          timer=setTimeout(()=>{status.textContent='若未显示，可重试'},15000);
          doc.addEventListener('load',()=>{if(doc===frame){dispose();fit();status.textContent=''}},{once:true});
          doc.src=p.url;
          frame=doc;surface.replaceChildren(doc);
        }
        fit();
      }
      function select(i){
        p=list[i];
        el.querySelectorAll('[data-which]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.which===i)));
        el.querySelector('.who-id').innerHTML=sourceInfo(p);
        el.querySelector('.who-flag').textContent=p.kind||'人物照片';
        el.querySelector('.who-details small').innerHTML=hint(p);
        el.querySelector('.who-source').innerHTML=external({name:p.owner+' · '+(p.sourceLabel||'原始名册')+'（站外）',url:p.url});
        load();
      }
      el.querySelectorAll('[data-which]').forEach(btn=>btn.addEventListener('click',()=>select(+btn.dataset.which)));
      el.querySelector('.who-reset').addEventListener('click',reset);
      el.querySelector('.who-retry').addEventListener('click',()=>{frame=null;load()});
      const resize=new ResizeObserver(fit);resize.observe(el.querySelector('.who-page'));
      const io=new IntersectionObserver(items=>{if(items.some(i=>i.isIntersecting)){io.disconnect();active=true;load()}},{rootMargin:'120px'});
      readers.set(el,{io,resize,dispose});fit();io.observe(el);
    }
  }
  return {mount,article:id=>show(choices[id]),profile:key=>show([key],true),choices,people};
};
