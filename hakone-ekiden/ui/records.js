/* 历届官方表和近三届分区成绩。区间名次不能从屏幕显示的整数秒推算。 */
window.createRecords = ({teams,course,champions,icon,more,link,external,heading,intro,notice,empty,esc,norm,teamDot,runnerId,runners,runnerLink,pace})=>{
  const editions=window.HAKONE_ARCHIVE, results=window.HAKONE_ARCHIVE_RESULTS, splits=window.HAKONE_SPLITS;
  const winners=[...new Set(editions.map(a=>a.team))].map(team=>({team,wins:editions.filter(a=>a.team===team).length})).sort((a,b)=>b.wins-a.wins);
  const official={
    100:'https://www.kgrr.org/files/competition/23/40/sogokoshikikiroku.pdf',
    101:'https://www.kgrr.org/files/competition/106/40/ouhukusougoukiroku.pdf',
    102:'https://www.kgrr.org/files/competition/125/40/sougoukiroku.pdf'
  };
  const byRunner=new Map(runners.map(r=>[runnerId(r),r]));
  const state={school:'',term:'',order:'time'};
  function resultsList(){
    const q=norm(state.term).replace(/第|届|回|年/g,'');
    const found=editions.filter(a=>(!state.school||a.team===state.school)&&(!q||
      [String(a.edition),String(a.year),a.team,a.jp,a.edition===1?'筑波大学':''].some(x=>norm(x).includes(q))));
    if(!found.length)return empty('没有找到符合条件的赛事','可输入年份、届次或冠军校名。1941、1942 年及 1944 至 1946 年停办。');
    return `<p class="footnote">共 ${found.length} 届 · 点选一届查看全队成绩</p>
      <div class="year-list">${found.map(a=>{
        const t=teams.find(t=>t.name===a.team);
        return `<a href="#archive/${a.edition}"><b>${a.year}</b><small>第 ${a.edition} 回</small><strong>${t?teamDot(t):''}${a.team}</strong><em>${a.time}</em>${icon('right',16)}</a>`;
      }).join('')}</div>`;
  }
  function archivePage(){
    return `<div class="wrap archive">
      ${intro('百届成绩库','RACE ARCHIVE','1920 至 2026 年，102 届赛事，17 所学校登顶。',more('回到历届成绩','history'))}
      ${heading('夺冠次数','TITLES')}
      <div class="trophies">${winners.map(w=>`<button data-champ="${w.team}" aria-pressed="${state.school===w.team}" style="--length:${w.wins/winners[0].wins*100}%"><span>${w.team}</span><b>${w.wins}</b></button>`).join('')}</div>
      <p class="footnote">点选学校筛选夺冠年份。首届东京高等师范学校是今筑波大学的前身。部分年份曾停办，历届路线与距离也有变化，跨年代的用时不宜直接比较。</p>
      <div class="filters year-filter"><label>${icon('search',17)}<input id="year-q" type="search" value="${esc(state.term)}" aria-label="查找年份、届次或冠军学校" placeholder="年份、届次、冠军校名" maxlength="40"></label>
      <select aria-label="按冠军学校筛选" id="champ-school"><option value="">全部冠军校</option>${winners.map(w=>`<option value="${w.team}" ${state.school===w.team?'selected':''}>${w.team} · ${w.wins} 冠</option>`).join('')}</select><button data-champ="">重置</button></div>
      <div id="year-list">${resultsList()}</div>
      <div class="refs"><b>日文原始记录</b>${external({name:'大会官网 · 历届总表',url:'https://www.hakone-ekiden.jp/record/tournaments.php'})}${external({name:'大会官网 · 夺冠次数',url:'https://www.hakone-ekiden.jp/record/university-wins.php'})}</div></div>`;
  }
  function updateFilter(school,term,scroll){
    state.school=school;state.term=term;
    const q=document.querySelector('#year-q');
    if(q.value!==term)q.value=term;
    document.querySelector('#champ-school').value=school;
    document.querySelectorAll('.trophies button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.champ===school)));
    document.querySelector('#year-list').innerHTML=resultsList();
    if(scroll)document.querySelector('.year-filter').scrollIntoView({block:'start'});
  }
  const yearNav=(a,slug)=>`<div class="archive-nav">
    <a href="#archive">${icon('left',16)} 全部届次</a>
    <select id="select-year" aria-label="切换届次">${editions.map(x=>`<option value="${x.edition}" ${x===a?'selected':''}>${x.year} 年 · 第 ${x.edition} 回</option>`).join('')}</select></div>
    ${a.edition>=100?`<div class="archive-legs" role="group" aria-label="查看当届不同区间">
    <a href="#archive/${a.edition}" ${!slug?'aria-current="page"':''}>全队总表</a>
    ${course.map(c=>`<a href="#archive/${a.edition}/${c.leg}" ${+slug===c.leg?'aria-current="page"':''}>${c.leg} 区</a>`).join('')}</div>`:''}`;
  function timeCell(t,key){
    const prop=s=>key==='time'?s:key+s[0].toUpperCase()+s.slice(1);
    const place=t[prop('rank')];
    const label=place?`${t[prop('tied')]?'并列':''}${place}`:t[prop('status')]||'—';
    return `<td ${state.order===key?'class="sorted"':''}><span>${label}</span>${t[key]||'—'}</td>`;
  }
  function yearTable(a){
    const rank=state.order==='time'?'rank':state.order+'Rank';
    const rows=results[a.edition];
    const sorted=rows.slice().sort((u,v)=>(u[rank]||999)-(v[rank]||999));
    return `<div class="table-wrap"><table class="last years"><thead><tr><th>学校${a.edition>=100?' · 点看分棒':''}</th>${['综合','往路','复路'].map((name,i)=>{
      const key=['time','out','back'][i];
      return `<th><button data-race-order="${key}" aria-pressed="${key===state.order}">${name} ${key===state.order?'↑':'↕'}</button></th>`;
    }).join('')}</tr></thead>
      <tbody>${sorted.map(t=>`<tr><td>${a.edition>=100?`<a href="#archive/${a.edition}/s${rows.indexOf(t)+1}">${t.team} ${icon('right',13)}</a>`:t.team}</td>${['time','out','back'].map(k=>timeCell(t,k)).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function originals(list){
    return `<div class="refs"><b>核对日文原表</b>${list.map(o=>external(o)).join('')}</div>`;
  }
  function summaryPage(a){
    const rows=results[a.edition];
    const noteRows=rows.filter((r,i)=>r.note&&rows.findIndex(o=>o.note===r.note)===i);
    const historical=champions.find(c=>c.edition===a.edition);
    const also=teams.find(t=>t.name===a.team);
    return `<div class="wrap archive">${yearNav(a,'')}
      ${intro(`${a.year} 年 · 第 ${a.edition} 回`,'RACE RESULTS',`综合冠军　${a.team}　${a.time}`,also?more('本届校队档案','team/'+also.id):'')}
      ${historical?`<p class="race-summary">${historical.summary}</p>`:''}
      ${a.note?notice(a.note+' '+link({name:'历史背景',url:a.noteUrl})):''}
      <div class="byline">时间前的数字为各项名次，点表头排序。${a.edition>=100?'点队名查十棒用时，点区间看该棒全体选手。':''}</div>
      <div id="archive-table">${yearTable(a)}</div>
      ${noteRows.length?notice(noteRows.map(r=>r.note+(r.noteUrl?' '+link({name:'校史资料',url:r.noteUrl}):'')).join('<br>')):''}
      ${historical?`<div class="history-source">${historical.sources.filter(s=>!s.url.includes('tournament-detail.php')).map(o=>link(o)).join('')}</div>`:''}
      ${originals([{name:'大会官网 · 综合成绩',url:a.url},{name:'大会官网 · 两日排名',url:a.url.replace('tournament-detail.php','record02.php')},...(official[a.edition]?[{name:'关东学联 · 正式成绩',url:official[a.edition]}]:[])])}
      <div class="bottom-nav">${a.edition>1?`<a href="#archive/${a.edition-1}">${icon('left',16)} 第 ${a.edition-1} 回</a>`:''}${a.edition<102?more(`第 ${a.edition+1} 回`,'archive/'+(a.edition+1)):more('第 103 回赛前报道','news')}</div>
    </div>`;
  }
  const nameLabel=r=>r.runner&&byRunner.has(r.runner)?`<a href="${runnerLink(byRunner.get(r.runner))}">${r.name}</a>`:r.name;
  function splitPage(a,slug){
    const ed=a.edition, rows=results[ed], perLeg=splits.filter(s=>s.edition===ed);
    const school=slug.startsWith('s')?rows[Number(slug.slice(1))-1]:null;
    const block=perLeg.find(o=>o.leg===+slug);
    if(!school&&!block)return summaryPage(a);
    const leg=block?.leg;
    const c=course[leg-1];
    const filter=school?perLeg.map(o=>({...o.rows.find(r=>r.team===school.team),leg:o.leg})):
      block.rows.map(r=>({...r,leg})).sort((x,y)=>(x.rank||1000)-(y.rank||1000));
    const notes=splitNotes(ed,leg,school?.team);
    return `<div class="wrap archive">${yearNav(a,slug)}
      ${intro(school?school.team:`${leg} 区　${c.from} → ${c.to}`,`${a.year} · 第 ${ed} 回`,school?`${school.rank?'综合第 '+school.rank+' 名':school.status}　${school.time}　·　十区间分棒成绩`:`${c.km.toFixed(1)} 公里 · ${leg<=5?'往路':'复路'} · 按区间名次排列`,more('当届总成绩','archive/'+ed))}
      <p class="footnote">出发和到达均为日本当地时间。每公里用时按区间距离折算。并列和同秒异名次按主办方记录保留。可点选手姓名查看本届档案。</p>
      <div class="table-wrap"><table class="split-table"><thead><tr><th>${school?'区间':'队伍'}</th><th>选手</th><th>区间名次</th><th>区间时间</th><th>每公里</th><th>出发</th><th>到达</th></tr></thead>
      <tbody>${filter.map(r=>`<tr><td><a href="#archive/${ed}/${school?r.leg:'s'+(rows.findIndex(t=>t.team===r.team)+1)}">${school?r.leg+' 区':r.team}</a></td><td lang="ja">${nameLabel(r)}</td><td>${r.rank||'参考'}</td><td class="sorted">${r.time}</td><td>${pace(r.time,course[r.leg-1].km)}</td><td>${r.start}</td><td>${r.finish}</td></tr>`).join('')}</tbody></table></div>
      ${notes?notice(notes):''}
      ${originals([{name:'关东学联 · 赛后正式成绩',url:official[ed]},...(block?[{name:'关东学联 · 当日区间计时表',url:block.url}]:[])])}
      <div class="bottom-nav">${school?more('返回当届总表','archive/'+ed):more('查看本届路线及对位','course/'+leg)}</div></div>`;
  }
  function splitNotes(ed,leg,team){
    const items=[];
    const affected=(l,ts)=>leg?leg===l:ts.includes(team);
    if(ed===101&&affected(2,['顺天堂大学','大东文化大学']))items.push('大会查询页的名次与正式表不一致，玉目陸和棟方一楽按学联正式成绩分别列第 16、17 名。');
    if(ed===101&&affected(7,['东洋大学']))items.push('大会查询页将内堀勇列为第 11，学联正式成绩列第 12，此处采用后者。');
    if(ed===101&&affected(5,['法政大学']))items.push('大会个人索引将野田晶斗记为 1:12:19。学联正式表和该棒起止时间均为 1:12:43，与法政大学往路总时间相符。');
    if(affected(ed===101?8:7,['创价大学']))items.push('大会个人索引混列了创价两位选手的成绩。按关东学联成绩表，第 100、102 回七区为石丸惇那，第 101 回八区为石丸修那。');
    if(ed===101&&affected(9,['立教大学']))items.push('大会查询页九区多列了一行國安広人，此处按学联正式表列出各队实际跑者。');
    if((ed===101&&affected(8,['关东学生联合队']))||(ed===102&&affected(7,['关东学生联合队'])))items.push('大会单区查询页遗漏秋吉拓真的参考成绩，按学联计时表补列。');
    if(ed===102&&affected(6,['东京农业大学']))items.push('上届表上登记的梅原悠良，按日本电视台本届档案关联到山内悠良。');
    return items.join('<br>');
  }
  function view(slug,part){
    const a=editions.find(x=>String(x.edition)===slug);
    if(!a)return archivePage();
    return part&&a.edition>=100?splitPage(a,part):summaryPage(a);
  }
  const schoolURL=(ed,school)=>`archive/${ed}/s${results[ed].findIndex(t=>t.team===school)+1}`;
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const d=button.dataset;
    if(d.champ!==undefined)updateFilter(d.champ===state.school?'':d.champ,'',Boolean(d.champ));
    if(d.raceOrder){
      state.order=d.raceOrder;
      document.querySelector('#archive-table').innerHTML=yearTable(editions.find(a=>a.edition===Number(location.hash.split('/')[1])));
      document.querySelector(`[data-race-order="${state.order}"]`).focus({preventScroll:true});
    }
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='year-q')updateFilter(state.school,e.target.value,false);
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='champ-school')updateFilter(e.target.value,state.term,false);
    if(e.target.id==='select-year'){
      const selected=Number(e.target.value);
      const leg=+location.hash.split('/')[2];
      location.hash='archive/'+selected+(leg&&selected>=100?'/'+leg:'');
    }
  });
  return {view,schoolURL,official};
};
