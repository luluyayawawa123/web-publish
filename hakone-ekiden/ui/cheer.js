/* 一队三处应援地标。资料页保留学联 PDF 的实际顺序，现场页以现场读牌为主。 */
window.createCheerGuide=({teams,teamDot,icon,more,esc,intro,notice,norm,guideSource})=>{
  const {url,places}=window.HAKONE_CHEER;
  const labels=[
    ['1 月 2 日','东京出发','往路 · 大手町方向图'],
    ['1 月 3 日','回到东京','复路 · 大手町方向图'],
    ['1 月 2、3 日','芦之湖畔','五区终点与六区起点附近']
  ];
  const at=(t,k)=>places.find(([page,,,,ids])=>Math.floor((page-1)/2)===k&&ids.includes(t.id));
  const route=t=>'guide/cheer'+(t?'/'+t.id:'');
  const schools=(t,q='')=>{
    const list=teams.filter(d=>[...window.teamTerms(d),...labels.flatMap((_,k)=>at(d,k).slice(1,4))].some(name=>norm(name).includes(norm(q))));
    return list.length?list.map(d=>`<a href="#${route(d)}" ${d===t?'aria-current="true"':''}>${teamDot(d)}${esc(d.short)}</a>`).join(''):'<p>没有匹配的队伍。试试校名或地标，例如“日比谷”。</p>';
  };
  const station=(t,[date,title,hint],k)=>{
    const [page,name,local,pos,ids]=at(t,k);
    return `<section class="cheer-stop">
      <header><time>${date}</time><h3>${title}</h3><p>${hint}</p></header>
      <div><strong>${esc(name)}</strong><small lang="ja">${esc(local)}</small>
        <p>${esc(pos)}</p>${ids.length>1?`<div class="cheer-row">${ids.map(id=>{
          const other=teams.find(d=>d.id===id);
          return other===t?`<b>${other.short}</b>`:`<a href="#${route(other)}">${other.short}</a>`;
        }).join('')}</div>`:''}
        <span>原图第 ${page} 页</span></div></section>`;
  };
  function page(slug){
    const t=teams.find(t=>t.id===slug)||teams.find(t=>t.id==='waseda');
    return `<div class="wrap cheer-page">
      ${intro('到哪里找应援团？','SUPPORTERS','同一支队，东京两天的位置往往相隔几个街区。选学校，先看当天的地标，再对照日文招牌。',more('观赛指南','guide'))}
      <div class="filters cheer-filter"><label>${icon('search',18)}<input type="search" id="cheer-q" placeholder="搜学校或地标，如早大、日比谷" aria-label="搜学校或地标" maxlength="48" autocomplete="off"></label></div>
      <div class="cheer-teams" aria-live="polite">${schools(t)}</div>
      <div class="cheer-title"><h2>${teamDot(t)}${esc(t.name)}</h2>${more('查队员','team/'+t.id)}</div>
      <div class="cheer-grid">${labels.map((l,k)=>station(t,l,k)).join('')}</div>
      <p class="footnote">方位和邻队顺序按学联图面描述。东京往路图的前进方向朝下，复路图朝上。原图有省略路段，不能按图估算距离。</p>
      ${notice('这些是各校应援团的指定位置。普通观众请遵守现场分流，留在人行道内。部分车站出入口临时关闭，出发前请再核对交通安排。')}
      <div class="bottom-nav">${more('六页位置图的中文说明',guideSource({url}))}${more('大手町车站出入口调整','article/otemachi-exits')}</div>
    </div>`;
  }
  if(typeof document!=='undefined')document.addEventListener('input',e=>{
    if(e.target.id!=='cheer-q')return;
    const id=location.hash.split('/')[2]||'waseda';
    document.querySelector('.cheer-teams').innerHTML=schools(teams.find(t=>t.id===id),e.target.value);
  });
  return {page,route};
};
