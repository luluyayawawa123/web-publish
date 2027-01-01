/* 每张实拍的去向、故事和版权说明分开登记。 */
window.createPhotographs=({more,intro,icon,esc,external})=>{
  const retro=window.HAKONE_RETRO_PHOTOS,field=window.HAKONE_FIELD_PHOTOS;
  const tabs=[['','第 102 回 · 五区'],['99','第 99 回 · 首尾两棒'],['field','沿线纪实']];
  const switcher=slug=>`<div class="photo-lanes" aria-label="实拍影集">${tabs.map(([id,label])=>`<a href="#gallery${id?'/'+id:''}" ${id===slug?'aria-current="page"':''}>${label}</a>`).join('')}</div>`;
  const photos99=[
    ['nitta-break','新田飒 · 育英大学','联合队一区　1:02:59（参考）','前排的黄色背心上能读到“育英”，号码布写着“関東学生連合”。新田代表多所学校组成的队伍跑首棒，第三个到达鹤见。','读新田的突围经过','read/nitta-break'],
    ['99-1','溜池一太 · 中央大学','一区第 4　1:03:02','他和创价大学的横山魁哉跑出相同的整秒时间。大会将两人分列第四、第五。','查一区成绩','archive/99/1'],
    ['tomita-bridge','两条接力带，一场追逐','富田峻平 · 一区第 1　1:02:44','先看蓝带上的“明治大”，再看右前方黄背心上的“育英大”。第 99 回一区，育英大学的新田飒代表联合队出场。两人从同一个集团起跑，直到距鹤见约一公里时，富田才追过新田。','读富田的追赶策略','read/tomita-bridge'],
    ['oyagi-handover','青柿响 · 驹泽大学','十区第 2　1:09:18','紫色接力带最先回到大手町。驹泽十棒合计 10:47:11，领先中央大学 1 分 42 秒夺冠。','读大八木的最后一届','read/oyagi-handover'],
    ['99-10','中仓启敦 · 青山学院大学','十区第 7　1:09:59','辨认青山学院，除了绿色的接力带，还可以看 1-10 号布。队伍最终用时 10:54:25，综合第三。','查青山学院十棒','archive/99/s3'],
    ['nishizawa-finish','西泽侑真 · 顺天堂大学','十区第 1　1:08:42','这一棒比冠军队的青柿响快 36 秒。顺天堂以 3 秒优势压过早稻田，拿到综合第五。','读最后的三秒','read/nishizawa-finish'],
    ['99-support','创价大学的场边应援','综合第 8　10:55:55','印着 SOKA 字样的队服与身后的乐队也入了镜。这一届创价的末棒是大一的石丸惇那。','查创价大学十棒','archive/99/s8']
  ];
  const places=[
    ['honours','大手町 · 路边的冠军簿','2022.08','一块块铭牌记下了不同年代的冠军。要查当届的其余队伍和十区选手，可以从年份进入完整成绩表。','按年份查成绩','archive'],
    ['tsurumi','鹤见 · 两次交接','2021.12','同一处中继所，去程接力带交给二区的王牌，回程则交给负责跑回大手町的末棒。','看二区路线','course/2'],
    ['lake-88','芦之湖 · 往路终点','2012.01.02','镜头左边是跟拍比赛的摩托车，右边能看到写着“農大”的号布。第 88 回五区，东京农业大学一路跑向芦之湖时经历了什么？','读东京农业的最后一段','read/88-tsuno'],
    ['escort','警视厅 · 两轮护航','2026.01.03','护航车辆也是转播画面中的线索。道路上跑在前面的队伍，未必在扣除出发差之后仍然领先。','读懂复路成绩','archive/102'],
    ['photo-truck','藤泽 · 移动的摄影席','2026.01.03','车厢侧面写着第 102 回比赛全名。留意车厢中间，白色的长焦镜头正越过护栏。','看复路八区','course/8'],
    ['crossing','中央通 · 读懂绕行提示','2026.01.03','牌子大意是“下一路口左转后的中央通正在举行驿传，无法穿行，请配合绕路”。比赛当天还要留意当届交通通告。','看观赛指南','guide'],
    ['crowd','路边 · 留出跑道','2026.01.03','围栏和工作人员把观众与赛道隔开。沿线的可通行区域会变化，到现场后请听从工作人员指引。','看沿途观赛资料','library/5'],
    ['photographers','终点前 · 谁在记录比赛','2026.01.03','背心上的“カメラ”指摄影，数字是工作编号。摄影人员身后的大楼内可以看到“读卖新闻”字样。','看十区最后一段','course/10']
  ];
  const story=(photos,[key,title,legend,detail,cta,route],detailView=false)=>{
    const p=photos[key];
    const [w,h]=p.size;
    return `<article class="photo-story" ${detailView?'data-frame-detail':'data-gallery-key'}="${key}"><figure>
      <img src="./assets/gallery/${p.file}" width="${w}" height="${h}" alt="${esc(p.caption)}" loading="lazy">
      <figcaption>${esc(p.caption)}　${external({name:(p.work||'摄影')+' · '+p.author,url:p.source})}　${external({name:p.label,url:p.license})}</figcaption>
      </figure><div><span class="label">${legend}</span><h2>${title}</h2><p>${detail}</p>${more(cta,route)}${key==='tomita-bridge'?more('从新田的视角再读一区','read/nitta-break'):''}</div></article>`;
  };
  function page(slug,focus){
    const is99=slug==='99';
    const opening=photos99.filter(([id])=>retro[id].frame===retro['nitta-break'].frame);
    const selected=opening.find(([id])=>id===focus)||opening[0];
    const items=is99?photos99.filter(row=>!opening.includes(row)):places;
    return `<div class="wrap photo-page">${is99?
      intro('从开场到终点','HAKONE IN PHOTOS','第 99 回 · 2023 年 1 月 2 日至 3 日。六位跑者，一支啦啦队。按区间名次和队伍总成绩读图。',more('读这一届的故事','library/6/99')):
      intro('沿路看箱根','ALONG THE COURSE','从大手町到芦之湖，再回到东京。八张不同时期的实拍，记录选手身边的人与物。',more('查赛道','course'))}
      ${switcher(slug)}
      ${is99?`<section class="one-frame" data-gallery-key="${selected[0]}"><h2>同一张起跑照里的三个人</h2>
        <nav aria-label="起跑照中的选手">${opening.map((row,i)=>`<a href="#gallery/99/${row[0]}" ${row===selected?'aria-current="page"':''}>${['新田飒 · 全景','溜池一太','富田峻平'][i]}</a>`).join('')}</nav>
        ${story(retro,selected,true)}</section>`:''}
      ${items.map(row=>story(is99?retro:field,row)).join('')}
      <div class="bottom-nav">${more('第 102 回五区影集','gallery')}${is99?more('更多沿线实拍','gallery/field'):more('看第 99 回首尾两棒','gallery/99')}</div>
      </div>`;
  }
  const feature=()=>`<section class="photo-feature">
    <a href="#gallery/99"><img loading="lazy" src="./assets/gallery/${retro['99-support'].file}" alt="第 99 回创价大学的场边应援">
    <div><span class="label">2023　/　首尾两棒</span><h2>跑道旁的另一支校队</h2><p>沿着接力带，从一区开场看到十区冲线。</p><strong>读第 99 回影集 ${icon('arrow',15)}</strong></div></a>
    <div class="footnote">${external({name:'摄影 · Dick Thomas Johnson',url:retro['99-support'].source})}　${external({name:retro['99-support'].label,url:retro['99-support'].license})}</div></section>`;
  function landmark(leg){
    const p=window.HAKONE_LANDMARKS.find(l=>l.leg===leg);
    if(!p)return '';
    const [w,h]=p.size;
    return `<section class="photo-story landmark${w<h?' portrait':''}">
      <figure>
        <img src="./assets/gallery/${p.file}" width="${w}" height="${h}" alt="${esc(p.caption)}" loading="lazy">
        <figcaption>${esc(p.caption)}<br>${esc(p.date)} 摄　${external({name:p.author,url:p.source})}　${external({name:p.label,url:p.license})}</figcaption>
      </figure>
      <div><span class="label">沿途实拍　/　${esc(p.place)}</span>
        <h2>${esc(p.title)}</h2><p>${esc(p.detail)}</p>
        ${more('读本届'+leg+'区赛前展望','read/watch-'+leg)}
      </div>
    </section>`;
  }
  return {page,switcher,feature,landmark};
};
