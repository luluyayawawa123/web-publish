// 近十届跨届榜按公开的秒数并列，各届原排名仍保留在分棒页。
window.createCourseStats=({archiveUI,esc,more,course,teams})=>{
  const years=window.HAKONE_ARCHIVE.filter(a=>a.edition>=93&&a.edition<=102);
  const all=years.flatMap(a=>archiveUI.schoolRows(a.edition));
  const order=(a,b)=>a.secs-b.secs||a.ed-b.ed||a.i-b.i;
  const records=course.map((_,i)=>all.map(row=>row.splits[i]).filter(s=>s.place>0&&s.secs>0).sort(order));
  const pad=n=>String(n).padStart(2,'0');
  const time=n=>(n>=3600?Math.floor(n/3600)+':':'')+pad(Math.floor(n/60)%60)+':'+pad(n%60);
  const byYear=Object.fromEntries(years.map(y=>[y.edition,y.year]));
  const option=(v,s)=>`<option value="${esc(String(v))}">${esc(s)}</option>`;
  const top=leg=>records[leg-1].filter((r,i,a)=>r.secs<=a[4].secs);
  function table(leg,selected=''){
    const group=records[leg-1];
    const rows=selected==='*'?group:selected?group.filter(s=>s.team===selected):top(leg);
    const label=selected==='*'?'全部学校':selected||'最快五次';
    let place=0;
    const html=rows.map((r,i)=>{
      if(i===0||rows[i-1].secs!==r.secs)place=i+1;
      const delta=r.secs-rows[0].secs;
      return `<tr><td>${place}</td>
        <td><a href="#${archiveUI.athleteURL(r.name)}" lang="ja">${esc(r.name)}</a><small>${esc(r.team)}</small></td>
        <td><a href="#archive/${r.ed}/${leg}" aria-label="${byYear[r.ed]} 年第 ${r.ed} 回 ${leg} 区原表">${byYear[r.ed]}</a></td>
        <td>${time(r.secs)}<small>${delta?'+'+time(delta):'最快'}</small></td></tr>`;
    }).join('');
    return `<table class="decade-table"><caption>${leg} 区 · ${esc(label)} · ${rows.length} 人次</caption>
      <thead><tr><th scope="col">位次</th><th scope="col">选手与学校</th><th scope="col">年份</th><th scope="col">用时</th></tr></thead>
      <tbody>${html}</tbody></table>${rows.length>10?'<button class="outline" data-action="leader-reset">收起全部成绩</button>':''}`;
  }
  function preview(leg){
    const set=window.HAKONE_WATCH[leg-1],id=leg<=5?'out':'back';
    const links=set.focus.map(([tid,name])=>{
      const t=teams.find(t=>t.id===tid),i=t.runners.findIndex(r=>r.name===name);
      return `<a href="#runner/${tid}/${i+1}"><span style="--team:${t.color}" class="team-dot"></span><b lang="ja">${esc(name)}</b> · ${esc(t.short)}${tid==='kanto'?'（参考）':''}</a>`;
    }).join('');
    return `<aside class="course-watch" aria-label="川内优辉的区间观察"><div class="watch-copy">
      <span>元旦访谈 · 川内优辉看 ${leg} 区</span><h2>${esc(set.title)}</h2><p>${esc(set.text)}</p>
      ${more('读'+(leg<=5?'往路':'复路')+'五棒解读','read/kawauchi-'+id)}</div>
      <div class="watch-focus"><b>《体育报知》关注选手</b>${links}<small>以 12 月 29 日预报名为准，赛前仍可换人。</small></div>
    </aside>`;
  }
  function section(leg){
    const group=records[leg-1],schools=[...new Set(group.map(r=>r.team))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
    return `<section class="decade" id="course-leaders" data-leg="${leg}">
      <div class="leader-title"><h2>${leg} 区 · 近十届用时</h2>
      <select id="leader-school" aria-label="近十届区间成绩范围">${option('','最快五次')}${option('*','全部 '+group.length+' 次')}
      ${schools.map(t=>option(t,t)).join('')}</select></div>
      <div id="leader-rows">${table(leg)}</div>
      <p class="footnote">2017 至 2026 年，按人次列正式成绩。同秒并列，差值从所选范围的最快用时算起。点年份看当届名次，点选手查历届履历。${leg===1?'<a href="#archive/102/1">上届川﨑颯的 1:00:38 为参考成绩，未列入此榜。</a>':''}</p>
      ${more('横看十区最快五次与统计口径','read/decade-leaders')}
    </section>`;
  }
  const overview=()=>course.map(c=>`<section class="decade"><div class="leader-title"><h2>${c.leg} 区 · ${c.from}至${c.to}</h2>
    ${more('按学校筛选','course/'+c.leg+'/fastest')}</div>${table(c.leg)}</section>`).join('');
  function filter(field){
    const leg=Number(field.closest('[data-leg]').dataset.leg);
    document.getElementById('leader-rows').innerHTML=table(leg,field.value);
  }
  return {section,preview,overview,filter,records,top};
};
