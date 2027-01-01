/* 按原始网址关联中文资料。先生成站内页，再将外站原文列在文末。 */
window.createLibrary = ({rosterMedia,icon,intro,saveBtn,external,esc,more,notice,empty,norm,course,teams,runners,runnerLink,runnerId,news,season,archiveUI,rosterTable,inside,photoSource,sources,entryNote,teamDot,edition})=>{
  const W=window, docs=new Map(), paths=new Map(), titles=new Map();
  const categories=['全部','规程公告','新闻访谈','队伍资料','影像导看','观赛交通','史料回顾','成绩数据','人物特写'];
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
    const references=doc.references||[];
    const labels={...doc.labels,...Object.fromEntries(references.map(([name,link])=>[link,name]))};
    const origins=[...new Set([key,...references.map(r=>r[1])])];
    docs.set(id,{...doc,id,url:key,category,origins,labels,search:norm([doc.title,...doc.paragraphs,doc.note||''].join(' '))});
  }
  const alias=(url,route)=>paths.set(pathOf(url),route);
  if(W.HAKONE_AGEO){
    add(W.HAKONE_AGEO.url,7,{id:'ageo-results',title:'第 39 届上尾城市半马 · 大学男子组 394 人成绩',
      paragraphs:['2026 年 11 月 22 日，帝京大学松尾航希以 1:00:27 赢下大学男子组，创价大学山口翔輝以 1:00:29 获得第二。两人用时相差两秒。','松尾的四个 5 公里分段为 14:22、14:23、14:30、14:07。最后 1.0975 公里用时 3:05。这里用的是比赛正式计时，另列为参考的净计时为 1:00:25。'],
      note:'正式表第 369 名山本菖蒲的 10 公里累计计时大于终点成绩，该行省略分段。第 39 名中村蓮与箱根报名表的中村漣同校同音，原表用字有别，本站不据此自动合并。',
      related:[['season/ageo','查询全部选手及 5 公里分段'],['article/ageo-half','读最后半圈的反超经过']]});
  }
  const maps=[[W.HAKONE_RULES,1],[W.HAKONE_GUIDEBOOK,5],[W.HAKONE_TRAVEL,5],[W.HAKONE_PRESS,2],[W.HAKONE_BACKGROUND,6],[W.HAKONE_VIDEOS,4]];
  for(const [data,cat]of maps)for(const [url,d]of Object.entries(data||{}))add(url,cat,d);
  for(const item of W.HAKONE_LINEAGE){
    const doc={id:'lineage-'+item.id,title:item.title,paragraphs:item.paragraphs,
      related:item.names.map(name=>['archive/school/'+encodeURIComponent(name),'查'+name+'的历届成绩'])};
    add(item.url,3,doc);
    if(item.second)add(item.second,3,doc);
  }
  function lineup(t){
    const team=runners.filter(r=>r.team===t);
    const id='members-'+t.id;
    add(photoSource(t).url,3,{id,title:t.name+' · 十六人名册',action:'在日本电视台查看照片（站外）',
      paragraphs:[`队伍原名　${t.jp}。${t.summary}`,'点姓名查看每名跑者的成绩和经历。姓名保留报名用字，罗马字与日视页面一致，方便对照选手照片。'],
      render:()=>`<div class="table-wrap"><table><thead><tr><th>选手</th><th>报名</th><th>学年</th><th>罗马字</th><th>毕业高中</th><th>近三届出场</th></tr></thead><tbody>${team.map(r=>`<tr><td><a href="${runnerLink(r)}" lang="ja">${r.name}</a></td><td>${r.leg?r.leg+' 区':'替补'}</td><td>${r.year} 年级</td><td>${r.roman}</td><td lang="ja">${r.school}</td><td>${r.history.length} 次</td></tr>`).join('')}</tbody></table></div>`,
      related:[['team/'+t.id,'全队分析和成绩'],['read/voices-'+t.id,'队员问答']],note:entryNote
    });
    const info=inside(t);
    const playerId='voices-'+t.id;
    add(info.url,3,{id:playerId,title:t.name+' · 队员赛前问答与履历',
      paragraphs:[`教练　${info.coach||'未列'}　　队长　${info.captain||'未列'}`,...info.snippets.map(s=>s.name+'　'+(s.kind==='履历'?'〔履历〕':'')+s.story)],
      note:'问答摘编自《月刊陸上競技》赛前名鉴，另对照 12 月 29 日分区报名表。想跑的区间与教练安排可能不同。标有“履历”的部分依据其他公开记录整理。',
      related:[['team/'+t.id,'队伍资料'],['read/'+id,'十六人名册'],['inside/'+t.id,'按队浏览人物']]
    });
    const doc=docs.get(playerId);
    doc.voiceTeam=t;
    doc.labels={[info.url]:'《月刊陸上競技》 · 赛前名鉴'};
    for(const s of info.snippets.filter(v=>v.url&&v.url!==info.url)){
      if(!doc.origins.includes(s.url))doc.origins.push(s.url);
      if(!paths.has(pathOf(s.url)))alias(s.url,'read/'+playerId);
      doc.labels[s.url]=(doc.labels[s.url]?doc.labels[s.url]+'、':(s.source||'履历资料')+' · ')+s.name;
    }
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
  const alternateEntry=home+'_assets/2026/c5e67c2046e30bb4a762f49d9874b6cb912503a1.pdf';
  alias(alternateEntry,'read/entry');
  const entry=docs.get('entry');
  entry.origins.push(alternateEntry);
  entry.labels={[entry.url]:'关东学联 · 分区报名表 PDF',[alternateEntry]:'大会官网 · 分区报名表 PDF'};
  add(home+'course/',7,{id:'records',title:'十区路线与大会区间纪录',
    paragraphs:['往路从东京大手町跑到芦之湖，复路回到大手町。原路线历经变动，大会为每一区间分别划定纪录统计的起点。下表为第 103 回比赛前的纪录。'],
    render:()=>`<div class="table-wrap"><table><thead><tr><th>区间</th><th>距离</th><th>用时</th><th>选手</th><th>学校</th><th>年份</th><th>统计起点</th></tr></thead><tbody>${course.map(c=>`<tr><td><a href="#course/${c.leg}">${c.leg} 区 · ${c.from} → ${c.to}</a></td><td>${c.km.toFixed(1)} km</td><td>${c.record.time}</td><td>${c.record.name}</td><td>${c.record.team}</td><td>${c.record.year}</td><td>第 ${[55,59,55,93,93,91,62,55,59,75][c.leg-1]} 回</td></tr>`).join('')}</tbody></table></div>`,
    related:[['course','看地形与交接'],['archive/102','上届各区成绩']]
  });
  add(home+'record/tournament-awards.php',7,{id:'awards',title:'区间赏 · 历届各区第一名',
    paragraphs:['按当届分区表列出第一名，并列时全部保留。点区间查看该棒全表和校勘说明，点姓名查历届记录。历年规则及距离有变化，成绩不宜直接跨年比较。'],
    render:ed=>archiveUI.awards(ed),
    related:[['read/records','十区纪录'],['archive','完整成绩库']]
  });
  for(const e of season){
    const id='event-'+e.id;
    const [year,month,day]=e.date.split('-').map(Number);
    const field=W.HAKONE_FIELDS[e.id];
    add(e.source,7,{id,title:`${e.name} · 全部队伍成绩`,
      paragraphs:[`${year} 年 ${month} 月 ${day} 日。下表收录当场 ${field.length} 队，名次按赛事原表列出。`,
        e.id==='qualifier'?'每校前十名的半马成绩相加决定学校排名。点校名查看每名选手的分段用时。关东学生联合队的 16 名选手当时分属不同大学，另列个人表。':'各队按所有区间的累计时间排名。点校名查看分棒名单、每棒成绩与累计排名。',...(e.id==='all-japan'?['另有东京国际大学的小柴裕士郎代表日本学联选拔，在 9.5 公里的一区用时 28:15，排区间第 22 名。他随后进入本届箱根的关东学生联合队。全日本大学驿传承认选拔队的个人区间计时，团体成绩作参考。箱根的联合队在两项中都只列参考。']:[])],
      render:()=>`<div class="table-wrap"><table><thead><tr><th>学校</th><th>名次</th><th>总用时</th></tr></thead><tbody>${field.map((r,i)=>`<tr><td><a href="#season/${e.id}/${r.id||'field'+(i+1)}">${r.name}</a></td><td>${r.rank||'参考'}</td><td>${r.time}</td></tr>`).join('')}</tbody></table></div>`,
      related:[['season/'+e.id,'查看全部分段成绩']]
    });
    const doc=docs.get(id),second=e.sourceLineup||e.sourceIndividuals;
    doc.origins.push(second);
    doc.labels={[e.source]:e.name+' · 学联成绩单',[second]:e.sourceIndividuals?'关东学联 · 个人名次与分段':'日本学联 · 分棒出场名单'};
    if(e.id==='qualifier')docs.get(id).related.push(['season/qualifier/kanto','查联合队 16 人的原校、名次和分段']);
    if(e.id==='all-japan')docs.get(id).origins.push('https://www.iuau.jp/jigyo/2026/zennichi.pdf#page=2');
    if(e.id==='all-japan')docs.get(id).related.push(['runner/kanto/7','小柴裕士郎的选手档案']);
    alias(e.sourceLineup||e.sourceIndividuals,'read/'+id);
  }
  for(const [event,url,name]of [
    ['all-japan','https://daigaku-ekiden.com/files/2026_result.pdf','全日本大学驿传官网 · 逐棒成绩 PDF'],
    ['izumo','https://www.izumo-ekiden.jp/assets/pdf/record2026.pdf','出云驿传官网 · 赛后汇总 PDF'],
    ['qualifier','https://www.kgrr.org/files/competition/147/40/103yosen_teamresult.pdf','关东学联 · 预选赛 45 队总成绩 PDF']
  ]){
    const doc=docs.get('event-'+event);
    alias(url,'read/'+doc.id);
    if(!doc.origins.includes(url))doc.origins.push(url);
    doc.labels[url]=name;
  }
  for(const a of W.HAKONE_ARCHIVE){
    alias(a.url,'archive/'+a.edition);
    alias(a.url.replace('tournament-detail.php','record02.php'),'archive/'+a.edition);
    if(W.HAKONE_EARLY?.[a.edition])for(let l=1;l<=10;l++){
      const page='archive/'+a.edition+'/'+l;
      for(const pre of ['tournament-section.php?section=','record04.php?sec=']){
        alias(a.url.replace('tournament-detail.php?',pre+l+'&'),page);
      }
    }
    if(archiveUI.official[a.edition])alias(archiveUI.official[a.edition],'archive/'+a.edition);
    for(const [j,s] of (W.HAKONE_PASSING?.[a.edition]||[]).entries())alias(s.url,'archive/'+a.edition+'/'+(j+1));
  }
  for(const s of W.HAKONE_SPLITS){
    const page=`archive/${s.edition}/${s.leg}`;
    const tn={100:103,101:104,102:106}[s.edition];
    alias(s.url,page);
    alias(`${home}record/tournament-section.php?section=${s.leg}&tn=${tn}`,page);
  }
  for(const a of W.HAKONE_ARCHIVE.filter(v=>v.edition>=100)){
    for(const t of W.HAKONE_ARCHIVE_RESULTS[a.edition]){
      for(const s of archiveUI.teamSources?.(a,t.team)||[]){
        const path=archiveUI.schoolURL(a.edition,t.team);
        alias(s.url,path);
        alias(s.url.replace(/university_id=(\d+)&tn=(\d+)/,'tn=$2&university_id=$1'),path);
      }
    }
  }
  W.HAKONE_ELEVATION.forEach(e=>add(e.url,7,{id:'altitude-'+e.leg,title:`${e.leg} 区海拔 · ${course[e.leg-1].from}至${course[e.leg-1].to}`,
    paragraphs:[e.landmark,'下面按大会图形列出沿线取样点。想看连续变化，可以到赛道页拖动海拔图。'],
    render:()=>`<div class="elev-list">${e.points.map(([km,h])=>`<span>${km.toFixed(1)} km <b>约 ${h} 米</b></span>`).join('')}</div>`,
    note:'里程与高度均按图估读，只作观赛参考。'+(e.leg===5?'最高点里程采用大会文字标注的约 16.2 公里。':''),related:[['course/'+e.leg,'查看可拖动海拔图']]
  }));
  const memory=W.createChronicle({norm,esc,icon,external,more,archiveUI});
  const stats=W.createCourseStats({archiveUI,esc,more,course,teams});
  add(W.HAKONE_LEADERS.url,7,{...W.HAKONE_LEADERS,render:stats.overview});
  memory.register(docs,paths);
  // 一份比赛成绩可出现在不同人物稿中。原始 URL 不能用作人物稿的主键。
  for(const [key,feature] of Object.entries(W.HAKONE_RUNNER_NOTES)){
    const [,tid,index]=key.match(/^(.+)-(\d+)$/);
    const t=teams.find(t=>t.id===tid),r=t.runners[Number(index)-1];
    const id='portrait-'+key,origins=[...new Set(feature.sources.map(s=>s.url))];
    const labels=Object.fromEntries(feature.sources.map(s=>[s.url,s.name]));
    const names=[r.name,...(W.HAKONE_ALIASES[key]||[])];
    const subject=t.name+' · '+r.name;
    docs.set(id,{...feature,id,category:8,url:origins[0],origins,labels,subject,
      search:norm([feature.title,...feature.paragraphs,...window.teamTerms(t),...names,feature.note].join(' ')),
      related:[[`runner/${tid}/${index}`,r.name+'的成绩与档案'],[`read/voices-${tid}/${index}`,'读队员赛前问答与履历'],['team/'+tid,t.name+'全队资料'],['library/8','更多选手故事']]});
    for(const u of origins)if(!paths.has(pathOf(u)))alias(u,'read/'+id);
  }
  for(const item of W.HAKONE_CAMPUS){
    const t=teams.find(t=>t.id===item.team);
    const names=item.runners.flatMap(i=>[t.runners[i-1].name,...(W.HAKONE_ALIASES[t.id+'-'+i]||[])]);
    const related=[
      ...item.runners.map(i=>['runner/'+t.id+'/'+i,t.runners[i-1].name+'的成绩与档案']),
      ...(item.related||[]),['team/'+t.id,t.name+'全队资料'],['inside','更多队内故事与问答']
    ];
    const subject=t.name+' · '+item.date.slice(5).replace('-',' 月 ')+' 日';
    add(item.url,2,{...item,subject,related,campus:true,labels:{[item.url]:'体育报知 · '+item.date+' 采访原文'}});
    docs.get(item.id).search+='|'+norm([...window.teamTerms(t),...names,'队内生活 跑道之外'].join('|'));
  }
  let filter='',priorCategory=-1;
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
    return ({'jma.go.jp':'日本气象厅','ntv.co.jp':'日本电视台','news.ntv.co.jp':'日视新闻','kgrr.org':'关东学联','hakone-ekiden.jp':'箱根驿传官网','rikujyokyogi.co.jp':'月刊陸上競技','joqr.co.jp':'文化放送','hochi.news':'体育报知','nikkansports.com':'日刊体育','sponichi.co.jp':'体育日本','yomiuri.co.jp':'读卖新闻','iuau.jp':'日本学生陆上竞技联盟','tver.jp':'TVer','help.tver.jp':'TVer 帮助中心','aoyama.ac.jp':'青山学院大学','waseda.jp':'早稻田大学','toyo.ac.jp':'东洋大学','4years.asahi.com':'朝日 4years.','josai.ac.jp':'城西大学','jaaf.or.jp':'日本田联','nodai.ac.jp':'东京农业大学','nodai-track-field.jp':'东京农大长跑队','proudblue.kanagawa-u.ac.jp':'神奈川大学校刊','ekiden.kanagawa-u.ac.jp':'神奈川大学驿传队'})[host]||host;
  };
  const highlights={
    1:['d16t3z9h','de8x01a','dqcbtrj','d141xcji'],
    2:['watch-ten','watch-schools','seko-forecast','watanabe-forecast'],
    3:['profiles','voices-kanto','members-kokugakuin','lineage-kanagawa'],
    4:['d6ivw0v','drkanxz','d5f6uqe','dunm0nn'],
    5:['watch','traffic','results','tver'],
    6:['nitta-break','m87-osako','h61-ito','c1-mogi'],
    7:['entry','awards','event-qualifier','ageo-results'],
    8:['portrait-aoyama-14','portrait-kokugakuin-2','portrait-juntendo-4','portrait-aoyama-8']
  };
  const startPages=[2,6,8,7,3,1,5,4].map(category=>{
    const group=list.filter(d=>d.category===category);
    const first=highlights[category].map(k=>docs.get(k)).filter(d=>d?.category===category);
    return {category,group,first};
  });
  const shelf=items=>`<div class="doc-list">${items.map(d=>{
    const byline=d.subject||(d.category===6&&d.edition?memory.splitHeading(d):categories[d.category]+' · '+owner(d.url));
    return `<a href="#read/${d.id}"><small>${esc(byline)}</small><b>${esc(d.title)}</b>${icon('right',16)}</a>`;
  }).join('')}</div>`;
  function libraryRows(category){
    const term=norm(filter);
    if(category===6)return memory.index(list,location.hash.split('/')[2],term);
    if(!category&&!term)return `<div class="byline">共 ${list.length} 份中文资料 · 按栏目选读</div>
      ${startPages.map(({category:c,group,first})=>`<section class="library-shelf">
        <header><h2>${categories[c]}</h2>${more('全部 '+group.length+' 份','library/'+c)}</header>
        ${shelf(first)}
      </section>`).join('')}`;
    const matches=list.filter(doc=>(!category||category===doc.category)&&(!term||memory.matches(doc,term)||norm(owner(doc.url)).includes(term)));
    const ordered=category===2&&!term?[...new Set([...startPages[0].first,...matches])]:matches;
    return matches.length?`<div class="byline">找到 ${matches.length} 份中文资料</div>${shelf(ordered)}`:empty('没有找到资料','试试更短的关键词，或切换到全部分类。');
  }
  const selectedCategory=s=>Number.isInteger(+s)&&+s>0&&+s<categories.length?+s:0;
  function view(slug,token){
    const cat=selectedCategory(slug);
    if(cat!==priorCategory)filter='';
    priorCategory=cat;
    return `<div class="wrap library">${cat===6?intro('史料回顾','RACE STORIES','精选历届赛况和人物。按届次、区间查故事，成绩库另收逐校分棒。',more('百届成绩库','archive')):cat===8?intro('人物特写','RUNNER STORIES','从高中驿传、地方赛事和队员手记，认识本届报名的年轻选手。',more('全体队员问答与履历','inside')):intro('中文资料库','READ IN CHINESE','从赛前采访、官方规程到影像导看。每份中文资料末尾均可核对原文。',more('查历届成绩','archive'))}
      <div class="library-categories">${categories.map((v,i)=>`<a href="#library/${i}" ${cat===i?'aria-current="page"':''}>${v}</a>`).join('')}</div>
      <div class="filters library-tools"><label>${icon('search',18)}<input type="search" id="doc-q" value="${esc(filter)}" aria-label="搜索中文资料" placeholder="${cat===6?'搜新田飒、99 回、种子席位…':'搜队伍、人物、规则或地点'}" maxlength="60"></label>${cat===6?memory.toolbar(list,token):''}</div>
      <div id="library-rows">${libraryRows(cat)}</div></div>`;
  }
  if(typeof document!=='undefined')document.addEventListener('input',e=>{
    if(e.target.id!=='doc-q')return;
    filter=e.target.value;
    document.querySelector('#library-rows').innerHTML=libraryRows(selectedCategory(location.hash.split('/')[1]));
  });
  if(typeof document!=='undefined')document.addEventListener('click',e=>{
    if(!e.target.closest('[data-action="reset-memory"]'))return;
    filter='';
    if(location.hash==='#library/6'){
      document.querySelector('#doc-q').value='';
      document.querySelector('#library-rows').innerHTML=libraryRows(6);
    }else location.hash='library/6';
  });
  function paragraph(d,p,i){
    if(d.subheads?.[i])return `<h2>${esc(d.subheads[i])}</h2><p>${esc(p)}</p>`;
    if(d.voiceTeam&&i>0){
      const [name,...text]=p.split('　');
      const r=runners.find(r=>r.team===d.voiceTeam&&r.name===name);
      if(r)return `<p class="voice-note" data-voice="${r.index+1}"><a href="${runnerLink(r)}" lang="ja">${esc(name)} ${icon('right',13)}</a>${esc(text.join('　'))}</p>`;
    }
    return `<p>${esc(p)}</p>`;
  }
  function read(id,school){
    const d=docs.get(id);if(!d)return '';
    const related=[...(d.related||[])];
    if(d.id==='traffic')related.unshift(['read/hakone-transit','登山电车与箱根巴士临时时刻']);
    if(d.url===W.HAKONE_CHEER.url)related.unshift(['guide/cheer','按校名、日文招牌或地标查应援位置']);
    const historical=d.category===6&&d.edition;
    if(historical){
      if(d.edition>=74){
        const matched=d.origins.map(url=>url.match(/backnumber\/(\d+)\/(?:tsuka|kojin|sogou)\/(\d{3})\.html/)).find(m=>m&&+m[1]===d.edition);
        const l=matched?Number(matched[2].slice(0,2)):d.legs?.length===1?d.legs[0]:0;
        if(l&&W.HAKONE_TIMING_POINTS[d.edition]?.[l])related.unshift(['passage/'+d.edition+'/'+l+(matched?'-'+matched[2]:''),d.id==='nitta-break'?'从蒲田到鹤见 · 比较新田颯和富田峻平的分段用时':l+' 区 · 查沿途计时和选手对比']);
      }
      if(d.id==='nitta-break')related.push(['gallery/99/tomita-bridge','看一区开场实拍 · 明治的蓝带与联合队的白带']);
      else if(d.edition===99)related.push(['gallery/99','第 99 回实拍 · 首尾两棒与应援']);
      related.push(['archive/'+d.edition,'第 '+d.edition+' 回 · 逐校总表']);
      for(const l of d.legs||[])related.push(['archive/'+d.edition+'/'+l,l+' 区 · 本届各队成绩']);
      for(const s of memory.links(list,d.edition).filter(x=>x!==d).sort((a,b)=>Number(b.legs?.some(l=>d.legs?.includes(l))||0)-Number(a.legs?.some(l=>d.legs?.includes(l))||0)).slice(0,3)){
        related.push(['read/'+s.id,s.title]);
      }
      related.push([memory.route(d.edition,0),'浏览这一届的全部故事']);
    }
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
        <div class="meta"><b>${video?'中文导看':d.category===7?'数据整理':historical?'史料回顾':d.campus?'跑道之外':d.subject?'人物特写':'中文摘编'}</b><i></i>${historical?memory.splitHeading(d):esc(d.subject||owner(d.url))}</div>
        <h1>${esc(d.title)}</h1>
        <div class="article-actions">${saveBtn('read/'+d.id+(d.id==='entry'&&teams.some(t=>t.id===school)?'/'+school:''),true)}<button data-action="share">${icon('link',17)}复制链接</button></div>
        ${d.summary?`<p class="memory-lead">${esc(d.summary)}</p>`:''}
        ${rosterMedia?.article(d.id)||''}
        ${historical?memory.closeup(d.id):''}
        <div class="prose">${d.paragraphs.map((p,i)=>paragraph(d,p,i)+(historical&&i===(d.id==='nitta-break'?2:0)?memory.articleTop(d):'')).join('')}</div>
        ${d.id==='nitta-break'?memory.handover():''}
        ${d.id==='nitta-break'?W.passageLink(99,1,icon):''}
        ${d.render?d.render(school):''}
        ${d.note?notice(esc(d.note)):''}
        ${historical&&/区间纪录|区新纪录|刷新.{0,6}纪录|改写.{0,6}纪录|上山纪录|下山纪录|破.{0,3}纪录/.test([d.title,...d.paragraphs].join(' '))&&!/历届原表/.test(d.note)?'<p class="footnote">历史报道中的纪录沿用当届赛事口径。路线、距离和统计范围曾有变化，全年代成绩表中可能另有更短用时。</p>':''}
        ${d.origins.some(url=>/ageocity-marathon\.com|help\.tver\.jp/.test(url))?'<p class="footnote">部分网络打开下方原文时可能超时或遇到访问验证。</p>':''}
        ${moreReads.length?`<div class="doc-related"><h2>${d.id==='watch-schools'?'按号码读校队专栏':d.id==='watch-ten'?'逐区选读':'站内延伸阅读'}</h2>${moreReads.map(([route,name])=>`<a href="#${route}">${esc(name)} ${icon('right',16)}</a>`).join('')}</div>`:''}
        <div class="refs original"><b>外部来源（多为日文）</b>${d.origins.map((url,i)=>external({url,name:d.labels?.[url]||d.action||(video?'到日视播放原片（站外）':`查看日文原文${d.origins.length>1?' '+(i+1):''} · ${owner(url)}`)})).join('')}</div>
        <div class="bottom-nav">${historical?more('第 '+d.edition+' 回 · 史料回顾',memory.route(d.edition,0)):more('浏览其他中文资料','library/'+d.category)}</div>
      </article>
    </div>`;
  }
  const title=slug=>selectedCategory(slug)?categories[selectedCategory(slug)]:'中文资料库';
  const schoolArticle=t=>docs.get('watch-schools')?.related[t.bib-1]?.[0];
  return {anchor,resolve,view,read,docs,list,memory,stats,title,schoolArticle,highlights};
};
