// 从逐届名录反查同一参赛名称，保留退出、参考和取消资格三种状态。
window.createSchoolArchive=({teams,icon,intro,more,heading,esc,norm,teamDot,schoolURL,empty})=>{
  const cache=new Map(),all=window.HAKONE_ARCHIVE,groups=window.HAKONE_LINEAGE;
  const group=name=>groups.find(g=>g.names.includes(name));
  const route=name=>'archive/school'+(name?'/'+encodeURIComponent(name):'');
  const label=token=>{try{return decodeURIComponent(token||'')}catch{return ''}};
  for(const {year,edition:ed}of all){
    const results=window.HAKONE_ARCHIVE_RESULTS[ed];
    for(const [i,r]of results.entries()){
      const name=r.team;
      if(!cache.has(name)){
        const team=teams.find(t=>t.name===name);
        cache.set(name,{name,jp:r.jp,team,rows:[],key:[name,r.jp,...window.teamTerms(team)].filter(Boolean).map(norm).join('|')});
      }
      const sections=ed<=99?window.HAKONE_EARLY[ed][i].map(([runner,,rank],j)=>({runner,rank,leg:j+1})):
        window.HAKONE_SPLITS.filter(b=>b.edition===ed).map(b=>{
          const v=b.rows.find(t=>t.team===name);return {runner:v.name,rank:v.rank,leg:b.leg};
        });
      const awards=sections.filter(s=>s.rank===1);
      cache.get(name).rows.push({...r,year,ed,awards});
    }
  }
  const schools=[...cache.values()].sort((a,b)=>b.rows.length-a.rows.length||a.name.localeCompare(b.name,'zh'));
  for(const s of schools){
    s.wins=s.rows.filter(t=>t.rank===1).length;
    const ranked=s.rows.filter(t=>t.rank);
    s.best=ranked.length?Math.min(...ranked.map(d=>d.rank)):null;
    s.awards=s.rows.reduce((n,t)=>n+t.awards.length,0);
  }
  function list(val=''){
    const hits=schools.filter(s=>s.key.includes(norm(val)));
    return hits.length?`<div class="byline">${hits.length} 个参赛名称 · 按历史记录条数排列</div><div class="school-hits">
      ${hits.map(s=>`<a href="#${route(s.name)}"><span><strong>${s.team?teamDot(s.team):''}${s.name}</strong><small>${s.rows.at(-1).year}${s.rows.length>1?'–'+s.rows[0].year:''} · ${s.rows.length} 届${s.wins?'　'+s.wins+' 冠':''}</small></span>${icon('right',17)}</a>`).join('')}</div>`:empty('未找到这个参赛名称','请试试校名中的两三个字，或切换日文、中文写法。');
  }
  const index=()=>`<div class="wrap school-index">
    ${intro('按学校查历届成绩','SCHOOL INDEX','从首届到第 102 回，按各届校名和选拔队名分别收录。年代范围只标最早与最晚出场年份。',more('按届次查','archive'))}
    <div class="filters year-filter"><label>${icon('search',16)}<input type="search" id="school-q" placeholder="输入校名或简称，例如明治、东洋" aria-label="按校名搜索" maxlength="40" autocomplete="off"></label></div>
    <div id="school-matches" aria-live="polite">${list()}</div></div>`;
  const chart=rows=>`<div class="school-chart">${rows.slice(0,12).reverse().map(d=>`<a href="#${schoolURL(d.ed,d.team)}" aria-label="${d.rank||'—'} ${d.year} 年${d.rank?'第 '+d.rank+' 名':d.status}，查分棒"><b>${d.rank||'—'}</b>
    <span><i style="--bar-height:${d.rank?Math.max(3,104-d.rank*4):0}%" class="${d.rank===1?'victory':''}"></i></span><small>${d.year}</small></a>`).join('')}</div>`;
  function view(token){
    if(!token)return index();
    const s=cache.get(label(token));
    if(!s)return index();
    const {team,name,rows}=s;
    const cluster=group(name);
    const tableCell=(r,k)=>`<td>${(r[k+'Rank']?'第 '+r[k+'Rank']+' 名':r[k+'Status']||'—')}<small>${r[k]||'—'}</small></td>`;
    const chosen=rows.filter(d=>d.rank===s.best&&s.best);
    const span=rows.length===1?rows[0].year+' 年':rows.at(-1).year+' 至 '+rows[0].year+' 年';
    return `<div class="wrap school-view">
      <div class="archive-nav"><a href="#archive/school">${icon('left',16)} 全部校名</a>
        <select id="school-name" aria-label="切换学校">${schools.map(x=>`<option value="${esc(x.name)}" ${s===x?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
      ${intro(name,'SCHOOL RECORDS',s.jp+' · '+span,team?more('第 103 回阵容','team/'+team.id):more('百届成绩库','archive'))}
      <div class="team-stats">
        <div>以此名称出场<b>${rows.length} 届</b></div>
        <div>综合最好<b>${s.best?'第 '+s.best+' 名':'参考参赛'}</b></div>
        <div>综合冠军<b>${s.wins} 次</b></div>
        <div>已核区间第一<b>${s.awards} 次</b></div>
      </div>
      <p class="footnote">只统计已结束的届次，包含有退赛记录的年份。区间第一按大会记录计入并列，缺项、参考成绩不计。早期有 7 个区间未核定第一名。</p>
      ${cluster?`<div class="school-cross"><b>校名沿革</b>${cluster.names.filter(n=>n!==name).map(n=>more(n,route(n))).join('')}${more('读校史说明','read/lineage-'+cluster.id)}</div>`:''}
      ${rows.length>=3&&s.best?`<section class="school-profile">${heading('近 '+Math.min(rows.length,12)+' 次出场','FINISHES')}
        ${chart(rows)}<p class="footnote">柱越高，综合名次越靠前。横轴只列出场年份，空柱表示无正式名次。点年份可查十名跑者的成绩。</p></section>`:''}
      ${heading('逐届战绩','ALL RESULTS')}
      ${chosen.length?`<div class="school-cross"><b>队史最高名次</b>${chosen.map(d=>more(d.year+' 年',schoolURL(d.ed,name))).join('')}</div>`:''}
      <p class="footnote">点年份进入该校十棒明细，点届次查看当年全部队伍。历届距离和路线有变，早年成绩的校勘请看当届页面。</p>
      <div class="table-wrap"><table class="school-stats"><thead><tr><th>校队 / 当届</th><th>综合</th><th>往路</th><th>复路</th><th>区间第一 · 点看同区对手</th><th>当届故事</th></tr></thead><tbody>${rows.map(d=>`<tr>
        <td><a href="#${schoolURL(d.ed,name)}">${d.year} 年 ${icon('right',13)}</a><small><a href="#archive/${d.ed}">第 ${d.ed} 回</a></small></td>
        <td class="sorted">${d.rank?(d.tied?'并列':'')+'第 '+d.rank+' 名':d.status}<small>${d.time||'—'}</small></td>${tableCell(d,'out')}${tableCell(d,'back')}
        <td>${d.awards.length?d.awards.map(r=>`<a href="#archive/${d.ed}/${r.leg}">${r.leg}区　${esc(r.runner||'姓名待考')}</a>`).join('<br>'):'—'}</td>
        <td><a href="#library/6/${d.ed}">${d.year} 回顾</a></td></tr>`).join('')}</tbody></table></div>
      <div class="bottom-nav">${more('所有学校','archive/school')}${more('查历届选手','archive/find')}</div></div>`;
  }
  if(typeof document!=='undefined'){
    document.addEventListener('input',e=>{if(e.target.id==='school-q')document.querySelector('#school-matches').innerHTML=list(e.target.value)});
    document.addEventListener('change',e=>{if(e.target.id==='school-name')location.hash=route(e.target.value)});
  }
  return {view,schools,route,label};
};
