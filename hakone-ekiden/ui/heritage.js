/* 历届分棒查询与两校累计差。旧表不含发枪时刻，所有累计均为区间用时之和。 */
window.createHeritage=({norm,esc,icon,intro,notice,more,heading,external,originals,yearNav,chronicle,picture,related,schoolURL,official,schools})=>{
  const years=window.HAKONE_ARCHIVE, annual=window.HAKONE_ARCHIVE_RESULTS;
  const archive=window.HAKONE_EARLY, notes=window.HAKONE_RECORD_NOTES;
  const current=window.HAKONE_SPLITS, passing=window.HAKONE_PASSING;
  const winnersPages=[121891,121910,121920,121923,121936,121938,121944,121948,121953,121959];
  const editorialSources={
    ...window.HAKONE_EXTRA_REFERENCES,
    ahn14:{name:'大会个人档案',url:'https://www.hakone-ekiden.jp/record/person.php?rid=750'},
    kato:{name:'加藤的大会索引',url:'https://www.hakone-ekiden.jp/record/person.php?rid=174'},
    results1:{name:'驿传资料站',url:'https://ekiden-results.com/ekiden/hakone/1920/'},
    chuo56:{name:'月陆回顾',url:'https://www.rikujyokyogi.co.jp/archives/123743'},
    soka:{name:'创价大学当届赛报（部分网络访问受限）',url:'https://www.soka.ac.jp/news/2023/01/7950/'},
    ogino89:{name:'学联报名表',url:'https://www.kgrr.org/event/2012/kgrr/89_hakone/kukan-entory.pdf#page=17'},
    ogino90:{name:'学联报名表',url:'https://www.kgrr.org/event/2013/kgrr/90-hakone/90hakone_kukan-entry.pdf#page=18'},
    kgrr98:{name:'学联成绩',url:official[98]},kgrr99:{name:'学联成绩',url:official[99]},
    number6:{name:'Number 回顾',url:'https://number.bunshun.jp/articles/-/846530'},
    story6:{name:'月陆回顾',url:'https://www.rikujyokyogi.co.jp/archives/121683'}
  };
  const seconds=t=>t?t.split(':').reduce((a,x)=>a*60+Number(x),0):null;
  const fmt=n=>n?Math.floor(n/3600)+':'+String(Math.floor(n/60)%60).padStart(2,'0')+':'+String(n%60).padStart(2,'0'):'—';
  const diff=n=>!n?'持平':(n>0?'落后':'领先')+(Math.abs(n)>=60?Math.floor(Math.abs(n)/60)+'分':'')+Math.abs(n)%60+'秒';
  const cache=new Map();
  const exists=ed=>!!archive[ed]||current.some(c=>c.edition===ed);
  function schoolRows(ed){
    if(cache.has(ed))return cache.get(ed);
    const source=ed>=100?current.filter(s=>s.edition===ed).sort((a,b)=>a.leg-b.leg):null;
    const rows=annual[ed].map(({team,jp,time,out,back,rank},i)=>{
      const legs=source?source.map(s=>{
        const idx=s.rows.findIndex(r=>r.team===team),r=s.rows[idx];
        return [r.name,seconds(r.time),r.rank,window.HAKONE_GRADES[ed][s.leg][idx],r.rank?null:'参考'];
      }):archive[ed][i];
      let sum=0;
      const splits=legs.map(([name,secs,place,grade,status],j)=>{
        sum=sum!=null&&secs!=null?sum+secs:null;
        return {ed,team,jp,i,leg:j+1,name,secs,place,grade,status,sum};
      });
      const verified=rank&&sum!=null&&sum===seconds(time)&&splits[4].sum===seconds(out)&&sum-splits[4].sum===seconds(back);
      return {team,i,splits,verified};
    });
    cache.set(ed,rows);
    return rows;
  }
  function records(ed,leg){
    return schoolRows(ed).map(o=>o.splits[leg-1]).sort((a,b)=>(a.place||999)-(b.place||999));
  }
  const earlyUrl=(a,l,legacy=false)=>{
    const old=legacy||(a.edition===2&&[9,10].includes(l))||(a.edition===5&&[4,8,9].includes(l));
    return a.url.replace('tournament-detail.php?',old?'record04.php?sec='+l+'&':'tournament-section.php?section='+l+'&');
  };
  function commentary(a,leg,index){
    const n=(notes[a.edition]||[]).filter(d=>leg?d.l.includes(leg):d.i===index||d.also?.includes(index));
    const citations=new Map();
    const lines=n.map(d=>{
      const links=d.via.map(k=>{
        const ed=a.edition,l=d.l[0];
        const match=k.match(/^event(\d+)-(\d+)$/);
        const obj=editorialSources[k]||(
          k==='college'?{name:d.url.includes('chuo-u')?'中央大学校史':'早大田径队',url:d.url}:
          match?{name:'第 '+match[1]+' 回 '+match[2]+' 区',url:earlyUrl(years.find(y=>y.edition===+match[1]),+match[2])}:
          k.startsWith('winner')?{name:'月陆历届区间赏',url:'https://www.rikujyokyogi.co.jp/archives/'+winnersPages[l-1]}:
          k==='ntv'?{name:'日视名单',url:`https://www.ntv.co.jp/hakone/backnumber/${ed}/team_kukan/${l}.html`}:
          k==='alt'?{name:'大会旧表',url:earlyUrl(a,l,true)}:
          k==='next83'?{name:'第 83 回五区',url:earlyUrl(years.find(v=>v.edition===83),5)}:
          k==='source6'?{name:'第 83 回六区',url:earlyUrl(a,6)}:
          {name:'民间成绩汇编',url:`https://genkimanman.com/ekiden/daigakuekiden/hakoneekiden/teamanking/hakone_teamanking_${String(ed).padStart(3,'0')}.html`});
        if(!citations.has(obj.url))citations.set(obj.url,obj);
        return external(obj);
      });
      return esc(d.text)+(links.length?' '+links.join(' · '):'');
    });
    return lines.length?notice(lines.join('<br>')):'';
  }
  function issues(a){
    const ed=a.edition,items=notes[ed]||[];
    if(!items.length)return '';
    const schools=[...new Set(items.map(n=>n.i))];
    return `<details class="year-notes"><summary>本届资料校勘 · ${items.length} 条说明</summary>
      ${schools.map(i=>`<div><a href="#archive/${ed}/s${i+1}">${annual[ed][i].team} · 分棒与来源 ${icon('right',13)}</a>${items.filter(d=>d.i===i).map(d=>`<p>${esc(d.text)}</p>`).join('')}</div>`).join('')}
      </details>`;
  }
  const athleteURL=name=>'archive/find/'+encodeURIComponent(name);
  const nameLink=name=>name?`<a class="historic-name" href="#${athleteURL(name)}" title="查找${esc(name)}的历届记录" lang="ja">${esc(name)}</a>`:'—';
  function split(a,slug){
    const ed=a.edition,rows=annual[ed],position=Number(slug.slice(1))-1;
    const school=/^s\d+$/.test(slug)?rows[position]:null;
    const leg=school?0:Number(slug);
    if(!school&&(!Number.isInteger(leg)||leg<1||leg>10))return '';
    const filter=school?schoolRows(ed)[position].splits:records(ed,leg);
    const clocks=passing[ed],timed=!!clocks;
    const ambiguous=filter.some(r=>!r.name||r.status==='待考'||(!r.secs&&r.status!=='弃权'));
    const label=school?school.team:leg+' 区 · '+(leg<=5?'往路':'复路');
    const grade=filter.some(r=>r.grade);
    const warnings=commentary(a,leg,position);
    const block=school?schoolRows(ed)[position]:null;
    const rowsWithTimes=filter.filter(r=>r.secs);
    const compare=!!(school?block.verified:filter.some(r=>r.place===1&&r.secs));
    const best=rowsWithTimes.find(r=>r.place===1)?.secs;
    const compareLabel=school?'累计用时':'与区间第一差';
    const sources=leg?[{name:'大会官网 · 第 '+leg+' 区',url:earlyUrl(a,leg)}]:
      [{name:'大会官网 · 全队总表',url:a.url},...filter.map(r=>({name:r.leg+' 区',url:earlyUrl(a,r.leg)}))];
    if(timed)for(const l of (leg?[leg]:[1,2,3,4,5,6,7,8,9,10]))sources.push({name:'学联计时 · '+l+' 区',url:clocks[l-1].url});
    if(ed===84||ed===89)for(const l of (leg?[leg]:filter.map(v=>v.leg))){
      if(ed===84||l===1)sources.push({name:'日视 · '+l+' 区学年',url:`https://www.ntv.co.jp/hakone/backnumber/${ed}/team_kukan/${l}.html`});
    }
    if(official[ed])sources.unshift({name:'关东学联正式成绩',url:official[ed]});
    const campus=window.HAKONE_CAMPUS_GRADES.find(r=>r.ed===ed&&(leg?r.leg===leg:r.i===position));
    if(campus)sources.push({name:'中央大学校史 · 队员学年',url:campus.url});
    const timing=r=>{
      if(!timed)return '';
      const [start,finish,order]=clocks[r.leg-1].xs[r.i];
      return `<td>${order}</td><td>${start}</td><td>${finish}</td>`;
    };
    return `<div class="wrap archive">${yearNav(a,slug)}
      ${intro(label,`${a.year} · 第 ${ed} 回`,school?`${school.rank?'综合第 '+school.rank+' 名':school.status}　${school.time||''}　·　十区间分棒`:`按大会分区记录排列 · ${filter.length} 支队伍`,more('当届总成绩','archive/'+ed))}
      ${leg?chronicle(ed,leg):more('查'+school.team+'历年成绩',schools.route(school.team))}
      ${leg?window.passageLink(ed,leg,icon):''}
      ${school?.noteStory?notice(school.note+' '+more('核对名次与出处','read/'+school.noteStory)):''}
      <p class="footnote">点选手查历届记录，点${school?'区间看所有队伍':'队名看十棒'}。${compare?(school?'累计为本站加总的净用时，含往路和复路，不等同于路上位置。':'时间差按显示用时计算，名次保留大会记录。参考成绩不占正式名次。'):''}${grade?'年级依当届名单列示。':''}</p>
      ${ambiguous?notice('原表部分字段缺失或有冲突。“—”表示无可确认数据。详见表后说明。'):''}
      ${timed?`<p class="footnote">时刻均为日本时间。通过顺序取自学联计时表的到达顺序，包含联合队。* 表示统一或提前出发。</p>
        ${leg?`<div class="passing-order"><button data-crossing="rank" aria-pressed="true">区间名次</button><button data-crossing="road" aria-pressed="false">实际通过顺序</button></div>`:''}`:''}
      <div class="table-wrap"><table class="split-table past-splits" id="past-splits"><thead><tr><th>${school?'区间':'队伍'}</th><th>选手</th><th>区间名次</th><th>区间时间</th>${timed?'<th>通过顺序</th><th>出发</th><th>到达</th>':''}${compare?'<th>'+compareLabel+'</th>':''}${grade?'<th>年级</th>':''}</tr></thead>
      <tbody>${filter.map((r,j)=>`<tr data-rank="${j}" data-road="${timed?clocks[r.leg-1].xs[r.i][2]:j}"><td><a href="#archive/${ed}/${school?r.leg:'s'+(r.i+1)}">${school?r.leg+' 区':r.team}</a></td><td>${nameLink(r.name)}</td><td>${r.place||r.status||'—'}</td><td class="sorted">${fmt(r.secs)}</td>${timing(r)}${compare?`<td>${school?fmt(r.sum):!r.secs||!r.place||r.place===1?'—':diff(r.secs-best)}</td>`:''}${grade?`<td>${r.grade?(typeof r.grade==='number'?r.grade+' 年级':r.grade):'—'}</td>`:''}</tr>`).join('')}</tbody></table></div>
      ${warnings}${leg?picture(ed+'-'+leg):chronicle(ed)}
      ${originals(sources)}
      <div class="bottom-nav">${leg>1?more('上一棒','archive/'+ed+'/'+(leg-1)):more('当届总表','archive/'+ed)}${leg&&leg<10?more('下一棒','archive/'+ed+'/'+(leg+1)):more('历届选手检索','archive/find')}</div>
      </div>`;
  }
  let people;
  const otherNames=new Map();
  for(const [ed,items]of Object.entries(notes))for(const entry of items){
    if(entry.alternate){
      const id=[ed,entry.i,entry.l[0]].join('-');
      otherNames.set(id,[otherNames.get(id),norm(entry.alternate)].filter(Boolean).join('|'));
    }
  }
  function find(term,limit=Infinity){
    if(!term)return [];
    const q=norm(term).replace(/^(新年萨|新田萨|nittahayate|hayatenitta)$/,'新田飒');
    if(!q)return [];
    if(!people)people=years.filter(y=>exists(y.edition)).flatMap(y=>schoolRows(y.edition).flatMap(s=>s.splits.filter(r=>r.name).map(r=>{
      const key=norm(r.name), entry=window.pastTerms.find(v=>v.key===key&&v.team===r.team);
      return {...r,year:y.year,key,terms:entry?.terms,alternate:otherNames.get([r.ed,r.i,r.leg].join('-'))};
    })));
    const found=[];
    for(const r of people){
      if(r.key.includes(q)||r.alternate?.includes(q)||r.terms?.some(s=>s.includes(q))){found.push(r);if(found.length>=limit)break}
    }
    return found;
  }
  function personTable(term,take=40){
    if(!term)return `<p class="footnote">试试 ${['新田颯','文森特','柏原竜二','今井正人','瀬古利彦','佐藤悠基','田澤廉','黒田朝日'].map(n=>nameLink(n)).join('　')}</p>`;
    const found=find(term);
    if(!found.length)return `<p class="footnote">未查到“${esc(term)}”。试试只输入姓氏、改用日文原名或去掉标点。此处只搜出场记录。</p>`;
    const ambiguity=found.some(r=>r.key==='ビンセント')&&new Set(found.filter(r=>r.key==='ビンセント').map(r=>r.team)).size===2;
    const ito=found.length===3&&found.every(r=>r.key===norm('伊藤雅弘')&&r.team==='早稻田大学');
    const distinction=ambiguity?
      `东京国际大学的 ${nameLink('Y. 文森特')} 和国士馆大学的 ${nameLink('R. 文森特')} 是两位选手，历届简表都写作ビンセント。点中译名可分开查询。`:
      ito?'早大两位选手同名。第 58、60 回的伊藤雅弘毕业于东乡高中，第 61 回的伊藤雅弘毕业于鸟取东高中。':'重名、异体字与改姓可能影响结果。';
    return `<p class="footnote">找到 ${found.length} 条姓名匹配的记录。${distinction}点区间查看当届校勘。</p>
      <div class="table-wrap"><table class="past-splits"><thead><tr><th>选手 / 队伍</th><th>年份 / 届次</th><th>区间 / 名次</th><th>用时</th></tr></thead><tbody>
      ${found.slice(0,take).map(r=>`<tr><td>${nameLink(r.name)}<a href="#${schoolURL(r.ed,r.team)}"><small>${r.team}${r.grade?' · '+(typeof r.grade==='number'?r.grade+' 年级':r.grade):''}</small></a></td><td><a href="#archive/${r.ed}">${r.year}<small>第 ${r.ed} 回</small></a></td><td><a href="#archive/${r.ed}/${r.leg}">${r.leg} 区<small>${r.place?'第 '+r.place+' 名':r.status||'—'}</small></a></td><td>${fmt(r.secs)}</td></tr>`).join('')}
      </tbody></table></div>${found.length>take?`<button class="outline" data-past-more="${take+80}">继续显示 · 还剩 ${found.length-take} 条</button>`:''}${related(term,found)}`;
  }
  function athletes(token=''){
    let term='';
    try{term=decodeURIComponent(token).trim().slice(0,45)}catch{}
    return `<div class="wrap archive">${intro('历届选手检索','RUNNER INDEX','查姓名、学校、名次和每棒用时。日本姓名保留原字，可用常见简体字搜索。',more('百届成绩库','archive'))}
      <form id="past-form" class="filters year-filter"><label>${icon('search',16)}<input id="past-runner" type="search" value="${esc(term)}" maxlength="45" placeholder="输入选手姓名或姓氏" aria-label="历届选手姓名"></label><button type="submit">查记录</button></form>
      <div id="past-records" aria-live="polite">${personTable(term)}</div>
      <div class="bottom-nav">${more('分届次读史料','library/6')}${more('各区间第一名','read/awards')}</div></div>`;
  }
  function awards(ed){
    const ids=years.filter(a=>exists(a.edition));
    const a=ids.find(s=>s.edition===Number(ed))||ids[0];
    const rows=Array.from({length:10},(_,i)=>records(a.edition,i+1).filter(r=>r.place===1));
    return `<div class="archive-nav"><select id="award-period" aria-label="区间第一名的届次">${ids.map(x=>`<option value="${x.edition}" ${x===a?'selected':''}>${x.year} 年 · 第 ${x.edition} 回</option>`).join('')}</select>${more('该届总表','archive/'+a.edition)}</div>
      <div class="table-wrap"><table><thead><tr><th>区间</th><th>选手</th><th>队伍</th><th>时间</th></tr></thead><tbody>
      ${rows.map((winners,i)=>(winners.length?winners:[{}]).map(r=>`<tr><td><a href="#archive/${a.edition}/${i+1}">${i+1} 区</a></td><td>${nameLink(r.name)}</td><td>${r.team||'未核定'}</td><td>${fmt(r.secs)}</td></tr>`).join('')).join('')}</tbody></table></div>
      ${issues(a)}`;
  }
  function chart(ed,i,j){
    const rows=schoolRows(ed),left=rows[i],right=rows[j];
    const delta=left.splits.map((r,k)=>r.sum-right.splits[k].sum);
    const span=Math.max(...delta.map(Math.abs),1);
    const bars=delta.map((d,k)=>`<a href="#archive/${ed}/${k+1}" aria-label="${k+1} 区 ${diff(d)}，${left.team}相对${right.team}"><span>${k+1} 区</span>
      <i><b class="${d<=0?'ahead':'behind'}" style="width:${Math.abs(d)*50/span}%"></b></i>
      <strong>${diff(d)}</strong></a>`).join('');
    const peak=delta.map((d,k)=>[Math.abs(d-(delta[k-1]||0)),k]).sort((a,b)=>b[0]-a[0])[0];
    const l=left.splits[peak[1]],r=right.splits[peak[1]],lead=l.secs<r.secs?l:r,trail=lead===l?r:l;
    return `<p><b>${left.team}</b> 相对 <b>${right.team}</b>　·　左侧领先，右侧落后</p>
      <div class="race-bars">${bars}</div>
      ${peak[0]?`<p>单棒差距最大的是<a href="#archive/${ed}/${l.leg}">${l.leg} 区</a>。${lead.team}的${nameLink(lead.name)}用时 ${fmt(lead.secs)}，比${trail.team}的${nameLink(trail.name)}快 ${peak[0]} 秒。</p>`:''}`;
  }
  function compare(a){
    const ed=a.edition;
    if(!exists(ed))return '';
    const options=schoolRows(ed).filter(r=>r.verified);
    if(options.length<2)return '';
    const select=(b,id)=>`<select id="trend-${id}" aria-label="对比学校 ${id}">${options.map(r=>`<option value="${r.i}" ${r===b?'selected':''}>${r.team}</option>`).join('')}</select>`;
    return `<section class="race-trend">${heading('两校逐棒时间差','SPLIT GAP')}
      <div class="trend-controls">${select(options[0],1)}<span>对</span>${select(options[1],2)}</div>
      <div id="trend-chart" data-edition="${ed}" aria-live="polite">${chart(ed,options[0].i,options[1].i)}</div>
      <p class="footnote">每棒结束时的累计净用时差，依据分棒秒数计算。点任一行查该区全表。提前出发会使路面顺序与净成绩不同。仅纳入十棒齐全、能与往路、复路及综合时间核对的正式完赛队。</p>
      </section>`;
  }
  if(typeof document!=='undefined'){
    document.addEventListener('input',e=>{
      if(e.target.id==='past-runner')document.querySelector('#past-records').innerHTML=personTable(e.target.value.trim());
    });
    document.addEventListener('submit',e=>{
      if(e.target.id!=='past-form')return;
      e.preventDefault();const q=document.querySelector('#past-runner').value.trim();
      location.hash=q?athleteURL(q):'archive/find';
    });
    document.addEventListener('click',e=>{
      const order=e.target.closest('[data-crossing]');
      if(order){
        const mode=order.dataset.crossing;
        const grid=document.querySelector('#past-splits tbody');
        document.querySelectorAll('[data-crossing]').forEach(b=>b.setAttribute('aria-pressed',String(b===order)));
        const rows=[...grid.rows].sort((a,b)=>+a.dataset[mode]-+b.dataset[mode]);
        grid.append(...rows);
        grid.closest('.table-wrap').scrollLeft=0;
      }
      const button=e.target.closest('[data-past-more]');
      if(button)document.querySelector('#past-records').innerHTML=personTable(document.querySelector('#past-runner').value.trim(),+button.dataset.pastMore);
    });
    document.addEventListener('change',e=>{
      if(e.target.id==='award-period')location.hash='read/awards/'+e.target.value;
      if(!['trend-1','trend-2'].includes(e.target.id))return;
      const a=document.querySelector('#trend-1'),b=document.querySelector('#trend-2'),target=document.querySelector('#trend-chart');
      if(a.value===b.value){
        const other=e.target===a?b:a;
        other.selectedIndex=other.selectedIndex===0?1:0;
      }
      target.innerHTML=chart(+target.dataset.edition,+a.value,+b.value);
    });
  }
  return {exists,schoolRows,earlyUrl,issues,split,compare,athletes,athleteURL,find,awards};
};
