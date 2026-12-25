'use strict';
// 沿用旧键，保留旧版本已保存的成绩、阅读进度和训练记录。
const dataKey='runnerloc.drf.v1';
const isMap=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
let storage=true,needsSync=false;
function readLocal(){
 try{
  const value=JSON.parse(localStorage.getItem(dataKey)||'{}');
  return isMap(value)?value:{};
 }catch{storage=false;return {}}
}
let store=readLocal(),baseline=JSON.stringify(store);
function persist(){
 const json=JSON.stringify(store);
 if(json===baseline)return;
 try{
  // 只写本页实际改过的字段，避免旧标签页退出时覆盖别的工具或日期。
  const before=JSON.parse(baseline),latest=readLocal();
  for(const [key,value] of Object.entries(store)){
   if(JSON.stringify(before[key])===JSON.stringify(value))continue;
   if(['pos','done','log','drafts'].includes(key)&&isMap(value)){
    const old=before[key]||{},merged={...latest[key]};
    for(const id of Object.keys({...old,...value})){
     if(!Object.hasOwn(value,id))delete merged[id];
     else if(JSON.stringify(value[id])!==JSON.stringify(old[id]))merged[id]=value[id];
    }
    latest[key]=merged;
   }else latest[key]=value;
  }
  localStorage.setItem(dataKey,JSON.stringify(latest));
  baseline=json;
  storage=true;
 }catch{
  if(storage)toast('此浏览器无法保存，关闭页面后本次更改可能丢失');
  storage=false;
 }
}
window.addEventListener('storage',e=>{if(e.key===dataKey||e.key===null)needsSync=true});
function syncLocal(){
 if(!needsSync||!storage)return;
 save();
 if(!storage)return;
 const latest=readLocal();
 if(storage){
  store=latest;baseline=JSON.stringify(store);needsSync=false;
  loadPreferences();
 }
}

const recentLimit=10;
function recent(k){
 const list=store['recent-'+k];
 return Array.isArray(list)?list.filter(item=>isMap(item)&&isMap(item.values)&&Number.isFinite(item.at)).slice(0,recentLimit):[];
}
let edit=null;
document.addEventListener('change',()=>{edit=null});
function remember(k,values,title,summary,field){
 // 一次输入或滑动只占一个历史位置。每次有效输入都立即落盘。
 if(!field||edit?.field!==field)edit={field,prior:recent(k)};
 const key=JSON.stringify(values);
 const entries=edit.prior.filter(row=>JSON.stringify(row.values)!==key);
 store['recent-'+k]=[{values,title,summary,at:Date.now()},...entries.slice(0,recentLimit-1)];
 save();
 updateMemoryNote(k);
}
function memoryBar(){
 return '<div class="tool-memory"><small id="localNote" role="status"></small><button type="button" class="more" id="recentCalc">'+icon('clock',16)+'<span></span></button></div>';
}
function validScores(list){return Array.isArray(list)&&list.length===8&&list.every(n=>Number.isInteger(n)&&n>=1&&n<=5)}
function logDays(){
 return Object.keys({...log,...drafts}).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&(validScores(log[d])||validScores(drafts[d]))).sort().reverse();
}
function updateMemoryNote(k){
 const el=$('#localNote');
 if(!el)return;
 const journal=k==='stress',count=journal?logDays().length:recent(k).length;
 const draft=journal&&validScores(drafts[$('[name=day]')?.value]);
 const note=!storage?'当前只能临时保存':draft?'草稿已存到此浏览器':journal?'评分仅保存在此浏览器':count?'已保存到此浏览器':'自动保存到此浏览器';
 if(el.textContent!==note)el.textContent=note;
 const button=$('#recentCalc');
 button.disabled=!count;
 $('span',button).textContent=(journal?'全部日期':'最近计算')+(count?' · '+count:'');
 button.onclick=()=>showRecent(k);
}
function showRecent(k){
 if(k==='stress'){
  const days=logDays();
  modal('压力记录 · 全部日期',days.map(day=>{
   const draft=validScores(drafts[day]),scores=draft?drafts[day]:log[day];
   return '<button class="hit" data-date="'+day+'">'+day+'　'+scores.reduce((a,b)=>a+b,0)+' 分'+(draft?' · 草稿':'')+'</button>';
  }).join(''));
  for(const b of $$('[data-date]',dialog))b.onclick=()=>{
   dialog.close();const day=$('[name=day]');day.value=b.dataset.date;day.dispatchEvent(new Event('input',{bubbles:true}));
  };
  return;
 }
 const rows=recent(k);
 modal(toolsList[k]+' · 最近计算','<small>只在此浏览器保留最近 '+recentLimit+' 组。点击记录可恢复输入和结果。</small>'+rows.map((row,i)=>
  '<button class="hit" data-recall="'+i+'"><small>'+esc(new Date(row.at).toLocaleString('zh-CN',{hour12:false}))+'　'+esc(row.title)+'</small><strong>'+esc(row.summary)+'</strong></button>'
 ).join('')+'<button class="more clear-records" id="resetTool">清空本工具记录并恢复默认</button>');
 for(const b of $$('[data-recall]',dialog))b.onclick=()=>{
  const row=rows[+b.dataset.recall];
  if(k==='pace'){race=row.values.race;record=row.values.record;unit=row.values.unit}
  remember(k,row.values,row.title,row.summary);navigate();toast('已恢复该次计算');
 };
 $('#resetTool').onclick=()=>{
  modal('清空'+toolsList[k]+'记录？','<p>将删除此工具在当前浏览器中的所有计算记录，其他工具和训练日志不受影响。</p><div class="buttons"><button class="secondary" data-act="close">取消</button><button class="primary" id="confirmReset">清空并重置</button></div>');
  $('#confirmReset').onclick=()=>{
   store['recent-'+k]=[];
   if(k==='pace'){race=1;record='00:50:00';unit='book'}
   save();navigate();toast(storage?'已恢复默认设置':'只在当前页面重置');
  };
 };
}
