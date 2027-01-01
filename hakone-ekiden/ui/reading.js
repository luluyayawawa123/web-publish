// 每个历史条目单独保存阅读位置。先重建筛选和折叠区，最后还原页面与表格滚动量。
window.createReadingState=({meetUI,watchTables,$,$$})=>{
  const ids=['meet-q','meet-mode','meet-range','ageo-q','ageo-scope','ageo-mode','doc-q','school-q','cheer-q','past-runner','trend-1','trend-2','distance','year-q','champ-school'];
  const passage=['passage-a','passage-b','passage-stop','passage-sort'];
  ids.push(...passage,'leader-school');
  const scrollable='main .table-wrap, main .tabs, main .season-tabs, main .archive-legs';
  const fire=(el,name)=>el.dispatchEvent(new Event(name,{bubbles:true}));
  function capture(){
    const controls={};
    for(const id of ids){
      const el=document.getElementById(id);
      if(el)controls[id]=el.value;
    }
    const pos=$$(scrollable).map(el=>[el.scrollLeft,el.scrollTop]);
    return {y:window.scrollY,controls,pos,open:$$('main details').map(el=>el.open),
      crossing:$('[data-crossing][aria-pressed=true]')?.dataset.crossing,
      meetCount:$$('#meet-results>.table-wrap tbody tr').length,
      runnerCount:$$('#past-records tbody tr').length};
  }
  function restore(s){
    if(!s?.controls){
      if(s?.y!=null)window.scrollTo(0,s.y);
      return;
    }
    const changed=new Set();
    for(const id of ids){
      const el=document.getElementById(id);
      if(!el||typeof s.controls[id]!=='string'||el.value===s.controls[id])continue;
      el.value=s.controls[id];changed.add(id);
    }
    if(['meet-q','meet-mode','meet-range'].some(id=>changed.has(id))||s.meetCount>50)meetUI.update(Math.max(50,s.meetCount||0));
    if(['ageo-q','ageo-mode','ageo-scope'].some(id=>changed.has(id)))fire($('#ageo-q'),'input');
    for(const id of ['doc-q','school-q','cheer-q','past-runner','distance'])if(changed.has(id))fire($('#'+id),'input');
    if(changed.has('trend-1')||changed.has('trend-2'))fire($('#trend-1'),'change');
    if(passage.some(id=>changed.has(id)))fire($('#passage-a'),'change');
    if(changed.has('leader-school'))fire($('#leader-school'),'change');
    if(changed.has('champ-school')||changed.has('year-q')){
      const q=s.controls['year-q'];
      fire($('#champ-school'),'change');
      $('#year-q').value=q;fire($('#year-q'),'input');
    }
    if(s.crossing==='road')$('[data-crossing="road"]')?.click();
    const more=$('[data-past-more]');
    if(more&&s.runnerCount>40){
      more.dataset.pastMore=String(s.runnerCount);more.click();
    }
    if(s.open)$$('main details').forEach((el,i)=>{if(typeof s.open[i]==='boolean')el.open=s.open[i]});
    watchTables();
    $$(scrollable).forEach((el,i)=>{
      const pos=s.pos?.[i];
      if(pos){el.scrollLeft=pos[0];el.scrollTop=pos[1]}
    });
    if(s.y!=null)window.scrollTo({top:s.y,behavior:'instant'});
  }
  return {capture,restore};
};
