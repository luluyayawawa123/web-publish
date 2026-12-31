/* 按原始网址关联中文资料。先生成站内页，再将外站原文列在文末。 */
window.createLibrary = ({icon,intro,saveBtn,external,esc,more,notice,empty,norm,course,teams,runners,runnerLink,runnerId,news,season,archiveUI,rosterTable,inside,photoSource,sources,entryNote,teamDot,edition})=>{
  const W=window, docs=new Map(), paths=new Map(), titles=new Map();
  const categories=['全部','规程公告','新闻访谈','队伍资料','影像导看','观赛交通','史料回顾','成绩数据'];
  const home='https://www.hakone-ekiden.jp/';
  const pathOf=url=>url.split('#')[0];
  // 用原网址生成短路径。资料重排不会使收藏过的链接失效。
  function shortId(url){
    let id=0;
    for(const ch of url)id=(Math.imul(31,id)+ch.charCodeAt(0))>>>0;
    return 'd'+id.toString(36);
  }
  function add(url,category,doc){
    const key=pathOf(url);
    const id=doc.id||shortId(key);
    if(titles.has(doc.title)){
      const old=docs.get(titles.get(doc.title));
      if(JSON.stringify(old.paragraphs)===JSON.stringify(doc.paragraphs)){
        paths.set(key,'read/'+old.id);
        old.origins.push(key);
        return;
      }
    }
    if(docs.has(id))throw new Error('资料短链接重复 '+id);
    paths.set(key,'read/'+id);
    titles.set(doc.title,id);
    docs.set(id,{...doc,id,url:key,category,origins:[key],search:norm([doc.title,...doc.paragraphs,doc.note||''].join(' '))});
  }
  const alias=(url,route)=>paths.set(pathOf(url),route);
  const maps=[[W.HAKONE_RULES,1],[W.HAKONE_GUIDEBOOK,5],[W.HAKONE_TRAVEL,5],[W.HAKONE_PRESS,2],[W.HAKONE_BACKGROUND,6],[W.HAKONE_VIDEOS,4]];
  for(const [data,cat]of maps)for(const [url,d]of Object.entries(data||{}))add(url,cat,d);
  function lineup(t){
    const team=runners.filter(r=>r.team===t);
    const id='members-'+t.id;
    add(photoSource(t).url,3,{id,title:t.name+' · 十六人名册',action:'在日本电视台查看照片（站外）',
      paragraphs:[`队伍原名　${t.jp}。${t.summary}`,'点姓名查看每名跑者的成绩和经历。姓名保留报名用字，罗马字与日视页面一致，方便对照选手照片。'],
      render:()=>`<div class="table-wrap"><table><thead><tr><th>选手</th><th>报名</th><th>学年</th><th>罗马字</th><th>毕业高中</th><th>近三届出场</th></tr></thead><tbody>${team.map(r=>`<tr><td><a href="${runnerLink(r)}" lang="ja">${r.name}</a></td><td>${r.leg?r.leg+' 区':'替补'}</td><td>${r.year} 年级</td><td>${r.roman}</td><td lang="ja">${r.school}</td><td>${r.history.length} 次</td></tr>`).join('')}</tbody></table></div>`,
      related:[['team/'+t.id,'全队分析和成绩'],['read/voices-'+t.id,'队员问答']],note:entryNote
    });
    const info=inside(t);
    add(info.url,3,{id:'voices-'+t.id,title:t.name+' · 队员赛前问答',
      paragraphs:[`教练　${info.coach||'未列'}　　队长　${info.captain||'未列'}`,...info.snippets.map(s=>s.name+'　'+s.story)],
      note:'中文摘编自《月刊陸上競技》赛前名鉴，另对照 12 月 29 日分区报名表。想跑的区间与教练安排可能不同。',
      related:[['team/'+t.id,'队伍资料'],['read/'+id,'十六人名册'],['inside','其他队伍问答']]
    });
  }
  for(const t of teams)lineup(t);
  add('https://www.ntv.co.jp/hakone/team/',3,{
    id:'profiles',title:'日本电视台 · 21 支队伍的选手资料',
    paragraphs:['日本电视台按照参赛队伍介绍每位选手。下方选一所大学，查看本站整理的姓名、读音、毕业高中、报名区间和近三届参赛经历。'],
    related:teams.map(t=>['read/members-'+t.id,t.name])
  });
  add(sources.entry.url,7,{id:'entry',title:'第 103 回 · 12 月 29 日分区报名表',
    paragraphs:[entryNote,'每队十棒，每棒一人，另有六名替补。下表按队伍分组，列出学年、5000 米、10000 米和半马个人最好成绩。横线表示没有列出该项成绩。'],
    related:[['runners','按姓名、区间和学年筛选'],['duel','两名选手对比'],['compare','队伍数据对比']],
    render:()=>`<div class="inside-list">${teams.map(t=>`<details data-school="${t.id}"><summary>${teamDot(t)}${t.name} ${icon('plus',16)}</summary>${rosterTable(runners.filter(r=>r.team===t),false)}</details>`).join('')}</div>`
  });
  alias(home+'_assets/2026/c5e67c2046e30bb4a762f49d9874b6cb912503a1.pdf','read/entry');
  add(home+'course/',7,{id:'records',title:'十区路线与大会区间纪录',
    paragraphs:['往路从东京大手町跑到芦之湖，复路回到大手町。原路线历经变动，大会为每一区间分别划定纪录统计的起点。下表为第 103 回比赛前的纪录。'],
    render:()=>`<div class="table-wrap"><table><thead><tr><th>区间</th><th>距离</th><th>用时</th><th>选手</th><th>学校</th><th>年份</th><th>统计起点</th></tr></thead><tbody>${course.map(c=>`<tr><td><a href="#course/${c.leg}">${c.leg} 区 · ${c.from} → ${c.to}</a></td><td>${c.km.toFixed(1)} km</td><td>${c.record.time}</td><td>${c.record.name}</td><td>${c.record.team}</td><td>${c.record.year}</td><td>第 ${[55,59,55,93,93,91,62,55,59,75][c.leg-1]} 回</td></tr>`).join('')}</tbody></table></div>`,
    related:[['course','看地形与交接'],['archive/102','上届各区成绩']]
  });
  add(home+'record/tournament-awards.php',7,{id:'awards',title:'区间赏 · 近三届各区最快选手',
    paragraphs:['区间赏授予每一区间内用时最短的正式参赛选手。点区间查看当年完整名次与用时。不同区间的距离、地形各异。'],
    render:()=>[102,101,100].map(ed=>`<h2>${ed+1924} 年 · 第 ${ed} 回</h2><div class="table-wrap"><table><thead><tr><th>区间</th><th>选手</th><th>队伍</th><th>成绩</th></tr></thead><tbody>${W.HAKONE_SPLITS.filter(s=>s.edition===ed).flatMap(s=>s.rows.filter(r=>r.rank===1).map(r=>`<tr><td><a href="#archive/${ed}/${s.leg}">${s.leg} 区</a></td><td>${r.name}</td><td>${r.team}</td><td>${r.time}</td></tr>`)).join('')}</tbody></table></div>`).join(''),
    related:[['read/records','十区纪录'],['archive','完整成绩库']]
  });
  for(const e of season){
    const id='event-'+e.id;
    const [year,month,day]=e.date.split('-').map(Number);
    add(e.source,7,{id,title:`${e.name} · 本届箱根参赛校成绩`,
      paragraphs:[`${year} 年 ${month} 月 ${day} 日。以下仅列第 103 回箱根参赛校，保留在该场比赛的原始排名。`,
        e.id==='qualifier'?'每校前十名的半马成绩相加决定学校排名。点校名查看每名选手的分段用时。':'各队按所有区间的累计时间排名。点校名查看分棒名单、每棒成绩与累计排名。'],
      render:()=>`<div class="table-wrap"><table><thead><tr><th>学校</th><th>名次</th><th>总用时</th></tr></thead><tbody>${e.results.map(r=>`<tr><td><a href="#season/${e.id}/${r.id}">${teams.find(t=>t.id===r.id).name}</a></td><td>${r.rank}</td><td>${r.time}</td></tr>`).join('')}</tbody></table></div>`,
      related:[['season/'+e.id,'查看全部分段成绩']]
    });
    docs.get(id).origins.push(e.sourceLineup||e.sourceIndividuals);
    alias(e.sourceLineup||e.sourceIndividuals,'read/'+id);
  }
  alias('https://daigaku-ekiden.com/files/2026_result.pdf','read/event-all-japan');
  alias('https://www.izumo-ekiden.jp/assets/pdf/record2026.pdf','read/event-izumo');
  alias('https://www.kgrr.org/files/competition/147/40/103yosen_teamresult.pdf','read/event-qualifier');
  for(const a of W.HAKONE_ARCHIVE){
    alias(a.url,'archive/'+a.edition);
    alias(a.url.replace('tournament-detail.php','record02.php'),'archive/'+a.edition);
    if(archiveUI.official[a.edition])alias(archiveUI.official[a.edition],'archive/'+a.edition);
  }
  for(const s of W.HAKONE_SPLITS){
    const page=`archive/${s.edition}/${s.leg}`;
    const tn={100:103,101:104,102:106}[s.edition];
    alias(s.url,page);
    alias(`${home}record/tournament-section.php?section=${s.leg}&tn=${tn}`,page);
  }
  for(const t of teams)for(const s of t.sources){
    if(!s.url.includes('record03.php?tn=106')||paths.has(s.url))continue;
    alias(s.url,archiveUI.schoolURL(102,t.name));
  }
  alias(home+'record/tournament-university.php?tn=106&university_id=45',archiveUI.schoolURL(102,'山梨学院大学'));
  W.HAKONE_ELEVATION.forEach(e=>add(e.url,7,{id:'altitude-'+e.leg,title:`${e.leg} 区海拔 · ${course[e.leg-1].from}至${course[e.leg-1].to}`,
    paragraphs:[e.landmark,'下面按大会图形列出沿线取样点。想看连续变化，可以到赛道页拖动海拔图。'],
    render:()=>`<div class="elev-list">${e.points.map(([km,h])=>`<span>${km.toFixed(1)} km <b>约 ${h} 米</b></span>`).join('')}</div>`,
    note:'里程与高度均按图估读，只作观赛参考。'+(e.leg===5?'大会文字称最高点在 16.2 公里，图形估读为 16.7 公里。':''),related:[['course/'+e.leg,'查看可拖动海拔图']]
  }));
  let filter='';
  const list=[...docs.values()];
  const resolve=s=>{
    if(s.url.startsWith(sources.entry.url+'#page=')){
      const team=teams[Number(s.url.split('=')[1])-1];
      if(team)return 'read/entry/'+team.id;
    }
    return paths.get(pathOf(s.url));
  };
  function anchor(s,cls=''){
    const url=resolve(s);
    return url?`<a href="#${url}" class="${cls}">${esc(s.name)} ${icon('right',15)}</a>`:external(s,cls);
  }
  const owner=url=>{
    const host=new URL(url).hostname.replace(/^www\./,'');
    return ({'ntv.co.jp':'日本电视台','news.ntv.co.jp':'日视新闻','kgrr.org':'关东学联','hakone-ekiden.jp':'箱根驿传官网','rikujyokyogi.co.jp':'月刊陸上競技','joqr.co.jp':'文化放送','hochi.news':'体育报知','nikkansports.com':'日刊体育','sponichi.co.jp':'体育日本','yomiuri.co.jp':'读卖新闻','iuau.jp':'日本学生陆上竞技联盟','tver.jp':'TVer','help.tver.jp':'TVer 帮助中心','aoyama.ac.jp':'青山学院大学','waseda.jp':'早稻田大学','toyo.ac.jp':'东洋大学'})[host]||host;
  };
  function libraryRows(category){
    const term=norm(filter);
    const matches=list.filter(doc=>(!category||category===doc.category)&&(!term||doc.search.includes(term)||norm(owner(doc.url)).includes(term)));
    return matches.length?`<div class="byline">找到 ${matches.length} 份中文资料</div><div class="doc-list">${matches.map(d=>`<a href="#read/${d.id}"><small>${categories[d.category]} · ${owner(d.url)}</small><b>${esc(d.title)}</b>${icon('right',16)}</a>`).join('')}</div>`:empty('没有找到资料','试试更短的关键词，或切换到全部分类。');
  }
  const selectedCategory=s=>Number.isInteger(+s)&&+s>0&&+s<categories.length?+s:0;
  function view(slug){
    const cat=selectedCategory(slug);
    return `<div class="wrap library">${intro('中文资料库','READ IN CHINESE','从赛前采访、官方规程到影像导看。每份中文资料末尾均可核对原文。',more('查历届成绩','archive'))}
      <div class="library-categories">${categories.map((v,i)=>`<a href="#library/${i}" ${cat===i?'aria-current="page"':''}>${v}</a>`).join('')}</div>
      <div class="filters"><label>${icon('search',18)}<input type="search" id="doc-q" value="${esc(filter)}" aria-label="搜索中文资料" placeholder="搜队伍、人物、规则或地点" maxlength="60"></label></div>
      <div id="library-rows">${libraryRows(cat)}</div></div>`;
  }
  if(typeof document!=='undefined')document.addEventListener('input',e=>{
    if(e.target.id!=='doc-q')return;
    filter=e.target.value;
    document.querySelector('#library-rows').innerHTML=libraryRows(selectedCategory(location.hash.split('/')[1]));
  });
  function read(id,school){
    const d=docs.get(id);if(!d)return '';
    const related=[...(d.related||[])];
    if(id==='watch')related.push(['read/ntv','日本电视台专题'],['article/broadcast-guide','直播观赛指南']);
    for(const word of d.attachments||[]){
      const other=list.find(o=>o.url.endsWith(word));if(other)related.push(['read/'+other.id,other.title]);
    }
    if(id==='traffic')for(const other of list.filter(o=>W.HAKONE_TRAVEL?.[o.url]))related.push(['read/'+other.id,other.title]);
    if(id==='tver')related.push([paths.get('https://help.tver.jp/hc/ja/articles/5106803908633'),'TVer 地区限制细则']);
    const video=d.category===4;
    if(video){
      const leg=Number(d.title.match(/(\d+)\s*区/)?.[1]);
      if(leg>0&&leg<=10)related.push(['course/'+leg,'第 '+leg+' 区赛道解析']);
    }
    for(const n of news.filter(n=>n.sources.some(s=>resolve(s)==='read/'+id)).slice(0,4))related.push(['article/'+n.id,n.title]);
    const moreReads=[...new Map(related.filter(([path])=>path))];
    return `<div class="wrap docs-wrap">
      <div class="crumb"><a href="#library">${icon('left',16)}中文资料库</a><span>/</span><a href="#library/${d.category}">${categories[d.category]}</a></div>
      <article class="source-doc">
        <div class="meta"><b>${video?'中文导看':d.category===7?'数据整理':'中文摘编'}</b><i></i>${owner(d.url)}</div>
        <h1>${esc(d.title)}</h1>
        <div class="article-actions">${saveBtn('read/'+d.id+(d.id==='entry'&&teams.some(t=>t.id===school)?'/'+school:''),true)}<button data-action="share">${icon('link',17)}复制链接</button></div>
        <div class="prose">${d.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
        ${d.render?d.render():''}
        ${d.note?notice(esc(d.note)):''}
        ${moreReads.length?`<div class="doc-related"><h2>站内延伸阅读</h2>${moreReads.map(([route,name])=>`<a href="#${route}">${esc(name)} ${icon('right',16)}</a>`).join('')}</div>`:''}
        <div class="refs original"><b>外部来源</b>${d.origins.map((url,i)=>external({url,name:d.action||(video?'到日视播放原片（站外）':`查看日文原文${d.origins.length>1?' '+(i+1):''} · ${owner(url)}`)})).join('')}</div>
        <div class="bottom-nav">${more('浏览其他中文资料','library/'+d.category)}</div>
      </article>
    </div>`;
  }
  return {anchor,resolve,view,read,docs,list};
};
