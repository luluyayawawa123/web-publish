// 只有能回到原材料的勘误才列入。这里补充说明，不据报道改写正式姓名或名次。
(()=>{
  const notes=window.HAKONE_RECORD_NOTES;
  window.HAKONE_EXTRA_REFERENCES={
    zama34:{name:'月陆第 34 回回顾',url:'https://www.rikujyokyogi.co.jp/archives/123082'},
    zama33:{name:'座间英夫的大会档案',url:'https://www.hakone-ekiden.jp/record/person.php?rid=2043'},
    photo35:{name:'日刊体育第 35 回图说',url:'https://www.nikkansports.com/sports/athletics/news/201811060000600.html'},
    photo36:{name:'日刊体育第 36 回图说',url:'https://www.nikkansports.com/sports/athletics/news/201811070000442.html'},
    takeuchi:{name:'武内修一郎的大会档案',url:'https://www.hakone-ekiden.jp/record/person.php?rid=2204'},
    itoA:{name:'东乡高中出身的伊藤',url:'https://www.hakone-ekiden.jp/record/record06.php?rid=3673'},
    itoB:{name:'鸟取东高中出身的伊藤',url:'https://www.hakone-ekiden.jp/record/record06.php?rid=6330'}
  };
  const zama=notes[34].find(n=>n.i===14&&n.l[0]===9);
  Object.assign(zama,{text:'横滨市立大学九区未列姓名。《月刊陆上竞技》回顾写作座间英夫，大会个人档案只列他上届八区的成绩。',via:['zama34','zama33']});
  const kuri=notes[35].find(n=>n.i===0&&n.l[0]===1&&n.via.includes('winner1'));
  kuri.text='大会一区表记为栗原正親，月陆和《日刊体育》六乡桥图说均写栗原正視。图说称三年级，大会未列学年。';
  kuri.via.push('photo35');
  notes[36].push({i:1,l:[2],via:['photo36','takeuchi'],text:'日本大学的武内修一郎在大会二区表列四年级，日刊体育照片说明写三年级。大会个人页另有他次年跑十区的记录。表内保留大会所列学年。'});
  for(const [ed,leg,i] of [[58,6,4],[60,7,0],[61,7,0]])(notes[ed]??=[]).push({
    i,l:[leg],via:['itoA','itoB'],text:'同校同名。第 58、60 回早大的伊藤雅弘来自东乡高中，第 61 回的伊藤雅弘来自鸟取东高中。'
  });
})();
