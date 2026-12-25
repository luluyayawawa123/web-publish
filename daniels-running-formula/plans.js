'use strict';
// 每个区间对应原表中的一周，保留跨页、合并单元格和原书注记。
// [原图编号, 边界像素…]。跑量比例按书中倒计时顺序录入，0 表示最高周跑量的 100%。
function splitRows(...sets){
 return sets.flatMap(([n,...y])=>y.slice(1).map((end,j)=>[[n,y[j],end]]));
}
function weeks(rows,ratios=''){
 return rows.map((images,j)=>({images,ratio:ratios[j]==='0'?1:+ratios[j]/10||null}));
}
const q2=[
 weeks(splitRows([136,82,153,222,256,289,358,391,424,476,509,546,598,631,682,754],[137,82,121,159,197,350]),'88999909009900999'),
 weeks(splitRows([137,406,445,501,557,596,653,691,729,787],[138,78,112,149,183,234,285,336,370,421,455,570]),'88999909009900999'),
 weeks(splitRows([138,622,675,726,796],[139,77,129,180,249,302,353,405,438,489,559,611,662,695,728,762],[140,76,192]),'88999809900909988'),
 weeks(splitRows([140,244,278,330,381,414,484,517,569,620,653,690,724,757],[141,83,122,178,235,273,312,446]),'88999809809909887'),
 weeks(splitRows([141,501,559,615,672,710,786],[142,79,113,165,217,251,284,354,387,439,489,541,574,607,738]),'88998900800908987'),
 weeks(splitRows([143,86,138,190,241,292,362,396,447,499,535,591,642,675,727,778],[144,80,132,165,198,314]),'88998009809008987'),
 weeks(splitRows([144,366,418,474,526,558,628,662,713,767],[145,88,121,172,224,257,309,360,411,444,481,617]),'88998009800908977')
];
const cycle4=[
 weeks(splitRows([146,81,99,158,182,216,233,269,293,328,345],[147,77,136,156,210,226,279,296,349,366,419,435,470,491,549,570,609,630,743]),'9989080908980987090809987'),
 weeks(splitRows([148,78,95,148,165,200,217,269,286,321,338,391,419,472,499,552,587],[148,641,713,734,788],[149,77,105,158,175,228,245,298,315,441]),'8989080908980987090809987'),
 weeks(splitRows([149,493,514,566,589,625,645,698,717,771],[150,80,97,132,149,202,219,272,289,324,340,393,410,444,463,516,535,574,591,718]),'8989080908980987090809987'),
 weeks(splitRows([151,80,97,151,167,220,237,290,306,342,358,411,439,474,502,555,571,606,623,676,693,728,744,798],[152,79,97,131,148,274]),'9989080908980987090809987'),
 weeks(splitRows([152,325,343,396,412,465,482,535,552,605,622,675,691,726,743],[153,80,134,151,185,202,255,272,325,344,398,415,470,489,616]),'8989080908980987090809987'),
 weeks(splitRows([153,670,690,743,763],[154,86,140,157,210,227,262,278,331,348,387,408,461,483,518,554,607,626,679,699,753,772],[155,78,132,149,276]),'8989080998980987690899987'),
 weeks(splitRows([155,332,353,407,426,485,503,558,577,613,631,686,705,742],[156,80,97,151,168,221,238,290,308,361,379,436,453,506,523,650]),'8989080908980987690899987')
];
const weeklyMileage=['最多 64 公里','66～89 公里','90～113 公里','114～137 公里','138～161 公里','163～194 公里','超过 194 公里'];
const novice=weeks([
 ...Array(3).fill([[133,25,178]]),...Array(2).fill([[133,178,331]]),
 ...Array(2).fill([[134,29,219]]),...Array(2).fill([[134,219,408]]),
 ...splitRows([134,440,476,511,582,599,633,650,667,683]),[[134,683,777],[135,28,145]]
]);
const half=weeks([...splitRows([124,26,181,315,468],[125,22,174,325,476],[126,30,164,296,429]),[[126,429,544],[127,27,60]],...splitRows([127,60,193,325],[128,34,184,317,467,601,752],[129,28,161])]);
const miles=weeks([...splitRows([158,48,176,285,413,541,669,797,944]),[[158,944,1000],[159,27,101]],...splitRows([159,101,210,338,468,577,704]),[[159,704,796],[160,27,82]],...splitRows([160,82,210,339,467,596])],'8989080998980987');
const km=weeks(splitRows([161,49,162,261,375,474],[162,45,144,276,407,538,669,772],[163,46,151,253,357,460,564,668,771],[164,43,148]),'8989080998980987');
const beginner12=weeks(splitRows([167,51,103,173,225,277,327,360,430,500,555,589,642,758]),'09809708777');
const duration18=weeks(splitRows([165,48,83,118,135,170,186,221,238,271,287,320,337,370,387,403,436,453,487],[166,28,177]));
const weekdays=['周日','周一','周二','周三','周四','周五','周六'];
const five=weeks(splitRows([157,53,170,286,401,515,631]));
const kmText=[
 ['25～30 公里 L，最多 2.5 小时','10 分钟 E ＋ 15～18 公里 M'],
 ['10 分钟 E ＋ 2 × 5 公里 T（间休 3 分钟）＋ 60 分钟 E'],
 ['公路赛，或 10 分钟 E ＋ 4 × 3 公里 T（间休 2 分钟）＋ 30 分钟 E','25～30 公里 L，最多 2.5 小时'],
 ['30 分钟 E ＋ 5 组（1 公里 T ＋ 400 米慢跑）＋ 30 分钟 E','10 分钟 E ＋ 4 × 3 公里 T（间休 2 分钟）＋ 40 分钟 E'],
 ['30 公里 L，最多 2.5 小时','10 分钟 E ＋ 15 公里 M ＋ 30 分钟 E'],
 ['20 分钟 E ＋ 4 × 3 公里 T（间休 2 分钟）＋ 60 分钟 E'],
 ['30 分钟 E ＋ 18 公里 M ＋ 30 分钟 E'],
 ['60 分钟 E ＋ 4 公里 T ＋ 30 分钟 E ＋ 3 公里 T ＋ 10 分钟 E','30～35 公里 L，最多 2.5 小时'],
 ['30 分钟 E ＋ 20 公里 M ＋ 20 分钟 E'],
 ['30 分钟 E ＋ 4 × 3 公里 T（间休 2 分钟）＋ 30 分钟 E','10 分钟 E ＋ 4 公里 T ＋ 10 分钟 E ＋ 4 公里 T ＋ 40 分钟 E'],
 ['30～35 公里 L，最多 2.5 小时'],
 ['10 分钟 E ＋ 20 公里 M','10 分钟 E ＋ 5 × 2 公里 T（间休 2 分钟）＋ 60 分钟 E'],
 ['10 分钟 E ＋ 4 × 3 公里 T（间休 2 分钟）＋ 10 分钟 E'],
 ['30～35 公里 L，最多 2.5 小时','20 分钟 E ＋ 10 公里 M ＋ 10 分钟 E ＋ 4 公里 T ＋ 10 分钟 E'],
 ['10 分钟 E ＋ 5 公里 T ＋ 10 分钟 E ＋ 4 公里 T ＋ 10 分钟 E ＋ 3 公里 T'],
 ['10 分钟 E ＋ 20 公里 M ＋ 50 分钟 E','10 分钟 E ＋ 4 × 2 公里 T（间休 2 分钟）＋ 60 分钟 E'],
 ['30 分钟 E ＋ 3 × 3 公里 T（间休 2 分钟）＋ 20 分钟 E'],
 ['90 分钟 L','60 分钟 E','20 分钟 E ＋ 3 × 2 公里 T（间休 2 分钟）＋ 10 分钟 E','40 分钟 E','30 分钟 E','30 分钟 E 或休息','30 分钟 E']
];
const planCategories={marathon:'马拉松',half:'半程马拉松',road:'5～10 公里',track:'中距离',xc:'越野跑',fitness:'体能训练'};
const otherPlans={road:[105,110],track:[89,91,93,97,99,101],xc:[117,118,119,120,121],fitness:[71,73,74,75]};
const marathon=[
 ['2Q 计划',136,18,'每周两次质量课，按最高周跑量分成七档。开始前应已有至少 6 周跑步经历。'],
 ['新手计划',133,18,'初跑或重新开始跑步。前期每周 3～5 次，按照原书说明选取 A～E 课程。'],
 ['4 周周期',146,26,'每四周安排一周轻松跑，其余周以两次质量训练为主。'],
 ['5 周周期',157,5,'以长跑、马拉松配速跑和门槛跑为主，按五周循环查看。'],
 ['18 周·公里',161,18,'按公里安排训练。课程顺序和轻松日详见下方逐日原表。'],
 ['18 周·时间',165,18,'按分钟分配训练时间，点击原文查阅训练组合和恢复方式。'],
 ['18 周·英里',158,18,'按英里安排训练，按表中顺序安排质量课及轻松日。'],
 ['最后 12 周',167,12,'用于已有训练基础的最后 12 周。两次质量课间至少留两个轻松日。']
];
function planRoute(n){
 const idx=marathon.findIndex(m=>m[1]===n);
 if(idx!==-1)return 'plans/marathon/'+idx;
 if([124,126,128].includes(n))return 'plans/half/0/'+({124:1,126:7,128:13}[n]);
 for(const [key,ids] of Object.entries(otherPlans))if(ids.includes(n))return 'plans/'+key+'/'+ids.indexOf(n);
 return n===132?'plans/marathon':'';
}

let planState;
function cropWeek([n,start,end],id) {
 const [w,h]=IMAGES[n];
 return `<button class="week-image" aria-label="放大原表" data-fig="${id}" data-page="${figById(id).p.indexOf(n)}" style="aspect-ratio:${w}/${end-start}"><img src="./book/${n}.jpg" alt="本周课表原图" style="top:-${100*start/(end-start)}%"></button>`
}
function plansPage(group,index,week){
 if(!group)group=store.planGroup;
 if(!Object.hasOwn(planCategories,group))group='marathon';
 if(index==null||index==='')index=store['planIndex-'+group];
 const full=group==='marathon',isHalf=group==='half';
 const options=full?marathon:isHalf?[['半马专项',124,18,'对应第 7～24 周。前 6 周的基础训练安排请先阅读第 13 章。']]:otherPlans[group].map(n=>[figById(n).t.split(' ').slice(2).join(' '),n]);
 const idx=Number.isInteger(+index)&&options[+index]?+index:0;
 const [title,id,count,desc]=options[idx],chapter=figById(id).i;
 const band=[136,146].includes(id)?Math.max(0,Math.min(6,Number(store.band)||0)):0;
 const schedule=isHalf?half:[q2[band],novice,cycle4[band],five,km,duration18,miles,beginner12][idx];
 const key=group+'-'+id+'-'+band;
 const at=Number.isInteger(+week)&&week>0&&week<=count?+week-1:Number.isInteger(store[key])&&store[key]>=0&&store[key]<count?store[key]:0;
 planState={group,idx,id,key,band,schedule,at,count,chapter,title};
 store.planGroup=group;store['planIndex-'+group]=idx;
 if(count)store[key]=at;
 save();
 return `<div class="wrap page">${heading('TRAINING PLANS','训练计划')}<div class="tabs">${Object.entries(planCategories).map(([k,v])=>`<a href="#plans/${k}" class="${k===group?'active':''}">${v}</a>`).join('')}</div>
 <div class="plan-grid"><div class="plan-nav" data-plan="${group}">${options.map(([name,n,len],i)=>{
  const [event,volume]=name.split(' · 每周 ');
  return `<a href="#plans/${group}/${i}" class="${i===idx?'active':''}"><span>${event}${volume?`<span class="plan-volume">每周 ${volume}</span>`:''}</span>${len?`<small>${len} 周</small>`:icon('right',16)}</a>`;
 }).join('')}</div>
 <div class="plan-content"><section class="panel detail"><div class="line"><h2>${title}</h2><a class="more" href="${link(chapter,full?'sigil_toc_id_'+[52,51,53,54,55,55,55,56][idx]:'')}">${label(chapter)} 原文 ${icon('arrow',16)}</a></div>
 ${count?`<p>${desc}</p><div class="fields">${[136,146].includes(id)?`<label>原表周跑量档位<select id="band">${opt(weeklyMileage,band)}</select></label>`:''}
 ${[136,146,158,161,167].includes(id)?`<label>最高周跑量 P（公里）<input id="peak" type="number" min="1" max="500" value="${peak}"></label>`:''}
 <label>${id===157?'周期结束后一天':'比赛日期'}（可选）<input type="date" id="raceDay" value="${esc(raceDay)}"></label></div>
 <div id="schedule"></div><details class="pace-notes"><summary>${icon('timer',18)} 查看本次训练配速</summary>${trainingPaces()}</details>`:plate(figById(id))}
 </section><section class="panel detail codes"><div class="line"><h3>课表缩写</h3><a class="more" href="#tools/pace">查我的配速 ${icon('arrow',16)}</a></div>
 <p>E 轻松跑　L 长跑　M 马拉松配速跑　T 乳酸门槛跑　I 间歇跑　R 重复跑　H 强度跑　ST 跨步跑　Q 质量训练　jg 慢跑　w/ 组间恢复</p></section></div></div></div>`
}
function trainingPaces(){
 const v=estimate(race,clockSeconds(record));
 if(v===null)return '<a href="#tools/pace">输入近期成绩查看配速 →</a>';
 return `<p>${races[race]} ${esc(record)} · VDOT ${Math.round(v)} 档　<a class="more" href="#tools/pace">更换成绩 →</a></p><div class="paces">${paceValues(rows[Math.round(v)-20]).map((t,i)=>`<a href="${link(9,sections(9)[i].a)}" style="--zone:${colors[i]}"><span><b>${'EMTIR'[i]}</b>${['轻松跑','马拉松跑','门槛跑','间歇跑','重复跑'][i]}</span><strong>${t}</strong><small>/ ${['公里','公里','公里','400 米','200 米'][i]}</small></a>`).join('')}</div>`
}
function dateOffset(day,delta){
 const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+delta);return d.toISOString().slice(0,10)
}
function renderWeek(){
 const {id,group,idx,key,band,schedule,at,count,chapter}=planState;
 if(!count)return;
 const entry=schedule[at],remain=count-at,weekNo=group==='half'?at+7:at+1;
 const complete=i=>done[key+'-'+raceDay+'-'+i];
 const ratio=entry.ratio,interval=(id===167&&at===0)?[.8,1]:([158,161].includes(id)&&at===16)?[.6,.7]:null;
 const f=group==='half'?124+2*Math.floor(at/6):id;
 const limit=[[1,64],[66,89],[90,113],[114,137],[138,161],[163,194],[195,500]][band];
 const mismatch=[136,146].includes(id)&&(peak<limit[0]||peak>limit[1]);
 const target=interval?interval.map(n=>fmt(n*peak)).join('～'):ratio?fmt(peak*ratio):null;
 const manual=target?`<div class="target">目标跑量 <b>${target} 公里</b>　${interval?interval.map(n=>n*100+'%').join('～'):Math.round(ratio*100)+'%'} P</div>`:'';
 const tasks=id===161?kmText[at]:id===157?[at%2?'M 跑':'L 跑',at%2?'E ＋ 6 ST':'E ＋ 8 ST','E','T 训练',['R 训练','R 训练','I 训练','R 训练','I 和 R 训练'][at],'E',at===0||at===2?'E ＋ 6 ST':'E ＋ 8 ST']:[];
 const showChart=schedule.some(s=>s.ratio);
 $('#schedule').innerHTML=`${mismatch?'<p class="warning">最高周跑量与当前档位不符，请核对档位或跑量。下方仍显示所选档位原表。</p>':''}
 <div class="line week-label"><h3>${showChart?'每周跑量比例':'选择训练周'}</h3><small>已完成 ${schedule.filter((s,i)=>complete(i)).length} / ${count} 周</small></div>
 <div class="weeks ${showChart?'bars':''}">${schedule.map((w,i)=>`<button class="${at===i?'active':''} ${complete(i)?'done':''}" data-week="${i}" title="第 ${group==='half'?i+7:i+1} 周${w.ratio?' · '+w.ratio*100+'% P':''}">${showChart?`<i style="height:${w.ratio?Math.round(w.ratio*66):6}px"></i>`:''}${group==='half'?i+7:i+1}</button>`).join('')}</div>
 <div id="weekview"><div class="line"><div><h2>第 ${weekNo} 周 <span>${id===157?'':'赛前 '+remain+' 周'}</span></h2>${raceDay?`<small>${dateOffset(raceDay,-remain*7)} 至 ${dateOffset(raceDay,-remain*7+6)}</small>`:''}</div>
 <div class="actions">${btn('lastWeek','back','上一周',at?'':'disabled')}${btn('nextWeek','arrow','下一周',at===count-1?'disabled':'')}</div></div>
 ${mismatch?'':manual}
 ${tasks.length?`<div class="weekly-text">${tasks.map((s,j)=>`<p><b>${tasks.length===7?(id===157?weekdays[j]:'赛前 '+(7-j)+' 天'):'重点课 '+(j+1)}</b>${s}</p>`).join('')}</div>`:''}
 <div class="line table-label"><small>${figById(f).t} · 原表节选</small><button class="more" data-fig="${f}" data-page="${figById(f).p.indexOf(entry.images[0][0])}">完整原表 ${icon('zoom',16)}</button></div>
 <div class="week-crops">${entry.images.map(im=>cropWeek(im,f)).join('')}</div>
 <div class="line table-label"><label class="done-label"><input id="done" type="checkbox" ${complete(at)?'checked':''}> 本周已完成</label>
 <a class="more" href="${link(chapter,'fig'+f)}">原表上下文 ${icon('arrow',16)}</a></div></div>`;
 $('#done').onchange=e=>{done[key+'-'+raceDay+'-'+at]=e.target.checked;save();renderWeek()};
 $$('[data-week]').forEach(el=>el.onclick=()=>setWeek(+el.dataset.week));
 for(const [sel,n] of [['lastWeek',-1],['nextWeek',1]])$('[data-act="'+sel+'"]').onclick=()=>setWeek(at+n);
 const selected=$('.weeks.bars .active');
 if(selected)selected.parentNode.scrollLeft=selected.offsetLeft-(selected.parentNode.clientWidth-selected.offsetWidth)/2;
}
function setWeek(i){
 const p=planState;if(i<0||i>=p.count)return;
 p.at=i;store[p.key]=i;save();
 history.replaceState(null,'','#plans/'+p.group+'/'+p.idx+'/'+(i+1));
 renderWeek()
}
function bindPlans(){
 if(!planState.count)return;
 if($('#band'))$('#band').onchange=e=>{
   const b=+e.target.value;store.band=b;peak=[64,80,100,120,144,176,200][b];save();navigate()
 };
 if($('#peak'))$('#peak').onchange=e=>{
   if(!e.target.checkValidity()||+e.target.value<1){e.target.value=peak;toast('请输入 1～500 公里');return}
   peak=+e.target.value;save();renderWeek()
 };
 $('#raceDay').onchange=e=>{raceDay=e.target.value;save();renderWeek()};
 renderWeek()
}

