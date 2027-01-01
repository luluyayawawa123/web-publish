/* 赛事全场成绩与箱根报名为两个不同集合。跨赛事选手链接采用学校、所属和报名记录。 */
window.createMeet=({teams,season,esc,norm,icon,more,empty,pad,profileFor,runnerLink,teamPath,teamDot,pace,individualResults})=>{
  const fields=window.HAKONE_FIELDS;
  const union=teams.find(t=>t.id==='kanto'),members=window.HAKONE_UNION_QUALIFIER;
  const byId=id=>teams.find(t=>t.id===id);
  const code=(e,t)=>t.id||'field'+(fields[e.id].indexOf(t)+1);
  const href=(e,t)=>'#season/'+e.id+'/'+code(e,t);
  const summary=e=>`${fields[e.id].length} 队 · ${fields[e.id].reduce((s,t)=>s+t.legs.length,0)} ${e.id==='qualifier'?' 名选手':' 人次分棒'}`;
  const year=g=>g[0]==='M'?'硕士 '+g.slice(1)+' 年级':g[0]==='D'?'博士 '+g.slice(1)+' 年级':g+' 年级';
  function name(e,t,r){
    const team=t.id&&byId(t.id);
    const member=e.id==='qualifier'?members.find(m=>m.rank===r.rank&&m.school===t.jp):null;
    const open=e.id==='all-japan'&&t.jp==='日本学連選抜'&&r.leg===1&&r.name==='小柴裕士郎';
    const profile=team?profileFor(team,r.name):member||open?profileFor(union,r.name):null;
    return profile?`<a href="${runnerLink(profile)}" lang="ja">${esc(r.name)}</a>`:`<span lang="ja">${esc(r.name)}</span>`;
  }
  const qHeaders='<th>总成绩</th><th>个人名次</th><th>计分</th><th>5 km</th><th>10 km</th><th>15 km</th><th>20 km</th><th>年级</th><th>号码</th>';
  const relHeaders='<th>用时</th><th>区间名次</th><th>每公里</th><th>累计用时</th><th>累计名次</th>';
  function person(e,r){
    if(e.id==='qualifier')return `<td>${r.status==='DNF'?'中途退赛':r.status==='DQ'?'超时失格':r.time}</td>
      <td>${r.rank||'—'}</td><td>${r.counted?'计入':'—'}</td>${[0,1,2,3].map(i=>`<td>${r.splits[i]||'—'}</td>`).join('')}<td>${year(r.grade)}</td><td>${r.bib}</td>`;
    return `<td>${r.time}</td><td>${r.rank||'参考'}</td><td>${pace(r.time,e.km[r.leg-1])}</td><td>${r.teamTime}</td><td>${r.teamRank||'参考'}</td>`;
  }
  function teamBlock(e,t,open){
    const q=e.id==='qualifier',school=t.id&&byId(t.id);
    const gap=q&&t.rank===10?'预选线':q&&t.rank===11?'第一支落选队':'';
    return `<details ${open?'open':''}><summary><em>${t.rank?pad(t.rank):'参'}</em><b>${school?teamDot(school):''}${t.name}${gap?'<small>'+gap+'</small>':''}</b><strong>${t.time}</strong>${icon('plus',18)}</summary>
      <p class="footnote">${esc(t.jp)} · ${q?`${t.legs.length} 人出场，前 10 人计分`:t.rank?`第 ${t.rank} 名，${t.legs.length} 个区间`:'团体成绩作参考，区间保留赛事公布的个人名次'}</p>
      <div class="table-wrap"><table><thead><tr><th>选手</th>${q?qHeaders:'<th>区间</th>'+relHeaders}</tr></thead>
      <tbody>${t.legs.map(r=>`<tr><td>${name(e,t,r)}</td>${q?'':`<td>${r.leg} 区 · ${e.km[r.leg-1]} km</td>`}${person(e,r)}</tr>`).join('')}</tbody></table></div>
      ${e.id==='all-japan'&&t.id==='yamanashi'?'<p class="footnote">第四棒在全日本成绩表中作「傅法谷」，按校队记录和箱根报名表写作「傳法谷元」。<a href="#read/ygu-four">查两种写法和依据</a></p>':''}
      <div class="bottom-nav">${school?more(school.name+'档案',teamPath(school)):''}${more('单独打开本队成绩',href(e,t).slice(1))}</div>
      </details>`;
  }
  const chip=(link,title,desc)=>`<a href="#${link}"><b>${title}</b><small>${desc} ${icon('right',14)}</small></a>`;
  function highlights(e){
    const opts=e.id==='qualifier'?
      [['season/qualifier/hosei','法政 10:40:08','第十名拿走最后一张门票'],['season/qualifier/field11','国士馆 10:41:54','差 1 分 46 秒落选'],['season/qualifier/kanto','关东学生联合队','分开查 16 人原校成绩']]:
      e.id==='izumo'?
      [['season/izumo/waseda','早稻田 2:05:56','首棒第七，二棒抢到第一'],['season/izumo/field3','常春藤联盟 2:07:24','第三名的六位跑者'],['season/izumo/aoyama','青山学院','第十一名，逐棒看落差']]:
      [['season/all-japan/waseda','早稻田 5:03:31','从第二区开始保持第一'],['season/all-japan/kokugakuin','国学院','逐棒对照亚军的追赶'],['season/all-japan/field26','日本学联选拔','查小柴裕士郎与七名队友']];
    return '<div class="meet-picks">'+opts.map(args=>chip(...args)).join('')+'</div>';
  }
  function results(e,id='',term='',mode='team',scope='all',limit=50){
    const q=e.id==='qualifier',query=norm(term.trim());
    const all=fields[e.id],included=all.filter(t=>scope==='all'||!!t.id);
    const exact=teams.find(t=>window.teamTerms(t).some(name=>norm(name)===query));
    const teamMatch=t=>!!query&&(exact?t.id===exact.id:[t.name,t.jp,...window.teamTerms(byId(t.id))].some(s=>s&&norm(s).includes(query)));
    const status={DQ:['dq','失格','超时','取消资格'],DNF:['dnf','中途退赛','退赛','弃权']};
    const personMatch=r=>!!query&&!exact&&(norm(r.name).includes(query)||String(r.bib||'')===query||status[r.status]?.includes(query));
    if(mode==='team'){
      const pool=included.filter(t=>!query||teamMatch(t)||t.legs.some(personMatch));
      const group=q&&scope==='all'&&(!query||teamMatch(union)||members.some(personMatch));
      if(!pool.length&&!group)return empty('未找到队伍','可改用大学简称、日文姓名或预选赛号码。');
      return `<p class="footnote">${pool.length?'列出 '+pool.length+' 支队伍。点队名看全队'+(q?'个人分段':'逐棒成绩')+'，带链接的选手可查看本届箱根档案。':''}${q?(group?'关东学生联合队另列原校成绩。':''):'“参”为团体参考成绩。'}</p>
        <div class="season-list">${pool.map((t,i)=>teamBlock(e,t,query?pool.length===1||t.legs.some(personMatch):id?code(e,t)===id:i===0)).join('')}${group?individualResults(id==='kanto'||!!query):''}</div>`;
    }
    const unionQuery=q&&teamMatch(union)&&scope==='all';
    const list=included.flatMap(t=>t.legs.filter(r=>(q||r.leg===Number(mode))&&(!query||teamMatch(t)||personMatch(r)||(unionQuery&&members.some(m=>m.rank===r.rank)))).map(r=>[t,r])).sort((a,b)=>(a[1].rank||900)-(b[1].rank||900));
    if(!list.length)return empty('未找到选手','试试其他学校、姓名或区间。');
    return `<p class="footnote">共 ${list.length} 条 · ${q?'全场个人名次，未获有效名次的两人列在全表末尾。':'按区间名次排列，点队名看全队分棒。'}</p>
      <div class="table-wrap"><table><thead><tr><th>选手</th><th>学校</th>${q?qHeaders:relHeaders}</tr></thead>
      <tbody>${list.slice(0,limit).map(([t,r])=>`<tr><td>${name(e,t,r)}</td><td><a href="${href(e,t)}">${t.name}</a></td>${person(e,r)}</tr>`).join('')}</tbody></table></div>
      ${list.length>limit?`<button class="outline" data-show-field="${limit+100}">继续显示 · 还剩 ${list.length-limit} 条</button>`:''}`;
  }
  function view(e,id){
    const qual=e.id==='qualifier';
    const modes=qual?'<option value="person">按个人名次</option>':e.km.map((km,i)=>`<option value="${i+1}">${i+1} 区 · ${km} km</option>`).join('');
    return `${highlights(e)}
      <div class="meet-fields" data-meet="${e.id}">
        <label>${icon('search',16)}<input type="search" id="meet-q" aria-label="搜索本场选手或学校" maxlength="48" placeholder="姓名、大学${qual?'、号码':''}"></label>
        <select id="meet-mode" aria-label="成绩列表"><option value="team">按队伍</option>${modes}</select>
        <select id="meet-range" aria-label="按是否参加箱根筛选"><option value="all">全部 ${fields[e.id].length} 队</option><option value="hakone">箱根参赛校 · ${e.results.length} 队</option></select>
      </div><div id="meet-results">${results(e,id)}</div>`;
  }
  function update(limit){
    const e=season.find(t=>t.id===document.querySelector('[data-meet]').dataset.meet);
    const val=id=>document.querySelector('#meet-'+id).value;
    document.querySelector('#meet-results').innerHTML=results(e,'',val('q'),val('mode'),val('range'),limit);
  }
  if(typeof document!=='undefined'){
    document.addEventListener('input',e=>{if(e.target.id==='meet-q')update()});
    document.addEventListener('change',e=>{if(['meet-mode','meet-range'].includes(e.target.id))update()});
    document.addEventListener('click',e=>{const b=e.target.closest('[data-show-field]');if(b)update(Number(b.dataset.showField))});
  }
  return {view,summary,href,fields,update};
};
