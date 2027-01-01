/* 列表封面只展示本文中的照片或一个有出处的事实。正文展开相应数据。 */
window.createStoryArt=({esc,external,icon})=>{
  const art=window.HAKONE_STORY_ART,field=window.HAKONE_FIELD_PHOTOS;
  const data=n=>art[n.id]||n.art;
  const articlePhoto=n=>window.HAKONE_RETRO_PHOTOS[n.id]?.news?window.HAKONE_RETRO_PHOTOS[n.id]:getPhoto(data(n)||{});
  const getPhoto=o=>o.retro?window.HAKONE_RETRO_PHOTOS[o.retro]:o.field?field[o.field]:o.photo==='flags'?window.HAKONE_FLAGS:window.HAKONE_GALLERY[o.photo];
  const caption=p=>p.caption||`第 ${p.edition} 回五区 · ${p.name}（${p.team}），${p.location}`;
  const url=p=>'./assets/gallery/'+p.file;
  const source=p=>`${external({name:(p.work||'摄影')+' · '+p.author,url:p.source})}　${external({name:p.label||'CC BY 4.0',url:p.license})}`;
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const line=(path,color='currentColor',w=2)=>`<path d="${path}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot=(x,y,r,color='currentColor')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const rect=(x,y,w,h,fill='currentColor',r=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
  // 数值图只使用当条新闻的已核对记录；无序列的题材绘制实物或场景符号。
  function motif(d,id){
    const g=d.graphic,accent='#ffb577',blue='#88c3c6',white='#f8f3e4',ink='#13354c';
    const shape=(path,color=white)=>'<path fill="'+color+'" d="'+path+'"/>';
    const ring=(x,y,r,c,w=2)=>'<circle fill="none" cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'"/>';
    const shirt=(x,y,color,sash)=>'<g transform="translate('+x+' '+y+')">'+shape('M0 0l8-3q6 13 13 0l8 3q-3 14 5 17l-1 32h-38l-1-32q9-3 6-17Z',color)+line('M1 1L32 44',sash,5)+'</g>';
    const chart=(values,x,y,dx,dy)=>line(values.map((v,i)=>(i?'L':'M')+(x+dx*i)+' '+(y+dy*v)).join(' '),blue,2.5)+values.map((v,i)=>dot(x+dx*i,y+dy*v,3,i+1===values.length?accent:white)).join('');
    let s='';
    if(id==='four-picks'){
      s=line('M46 24H158M46 71H158','#507286',1)+[6,3,1,1].map((v,i)=>{
        const y=13+v*9;
        return line(`M${60+29*i} 78V${y}`,blue,4)+dot(60+29*i,y,6,v===1?accent:white);
      }).join('');
    }else if(id==='relay-depth'){
      // 交棒区段，只将第四棒着色。
      s=line('M65 60L84 39H143L161 18',blue,3)+line('M129 39H143L161 18',accent,4)+
        dot(65,60,4,white)+dot(84,39,4,white)+dot(106,39,4,white)+dot(129,39,4,white)+
        ring(143,39,9,accent,2)+dot(143,39,5,accent)+dot(161,18,4,white);
    }else if(id==='kawauchi-six'){
      s=shape('M48 83L98 20L119 45L130 33L168 83Z','#315569')+
        shape('M84 38L98 20L109 33L102 31L96 37L92 32Z',white)+
        line('M118 39Q158 49 125 57T151 78',accent,4)+
        dot(118,39,5,white)+dot(151,78,5,blue);
    }else if(id==='two-minute'){
      // 两套预测都从候补名单出发，分岔表示尚未确认的区间选择。
      s=line('M64 44H96Q107 44 110 34L113 25Q116 16 126 16H153',white,4)+
        line('M96 44Q107 44 111 52L115 60Q119 69 128 69H153',accent,4)+
        dot(64,44,7,blue)+shape('M145 5L161 16L145 27Z')+shape('M145 58L161 69L145 80Z',accent);
    }else if(id==='after-the-leg'){
      s=line('M56 40L94 13L106 24L121 10L162 42',blue,2)+
        shape('M72 59Q72 52 84 51L96 37Q98 35 104 35H133Q136 35 144 51L156 53Q160 55 160 65H72Z')+
        shape('M92 51L101 40H113V51ZM118 40H131L137 51H118Z',ink)+dot(93,66,8,ink)+dot(143,66,8,ink)+ring(93,66,5,accent,3)+ring(143,66,5,accent,3);
    }else if(id==='chuo-five'){
      s=repeat(5,i=>dot(67+i*21,26,7,i<3?white:accent)+line('M'+(60+i*21)+' 46q7-14 14 0',i<3?white:accent,5))+
        line('M57 52v7h60v-7',blue,1.5)+line('M123 52v7h36v-7',accent,1.5);
    }else if(id==='name-hazemoto'){
      s=rect(94,9,64,68,white,6)+rect(103,17,46,2,accent)+rect(103,68,46,2,accent)+
        '<text x="126" y="57" text-anchor="middle" font-weight="700" font-size="36" fill="'+ink+'">櫨</text>';
    }else if(id==='three-on-bench'){
      s=line('M57 54h104M61 60h96M65 60v16M155 60v16',white,3)+
        repeat(3,i=>dot(78+i*32,17,7,accent)+shape('M13 0H-4L-7 23H-1L1 33H14L11 23H16Z',blue).replace('<path','<path transform="translate('+(74+i*32)+' 27)"'));
    }else if(id==='same-second'){
      s=repeat(3,i=>line('M61 '+(22+i*17)+'H141',blue,2)+dot(141,22+i*17,6,i===1?accent:white))+
        line('M150 9V74',accent,2)+line('M156 9V74',white,2);
    }else if(id==='kanagawa-pair'){
      // 上田相对平川的领先秒数，横向按实际测点的距离分布。
      const pairs=[[10,0],[15,-4],[20,3],[21.0975,17]].map(([x,y])=>[61+(x-10)*8.4,53-y*2.25]);
      s=line('M52 53H164',white,1)+line(pairs.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' '),blue,3)+pairs.map(([x,y],i)=>dot(x,y,i===3?5:3,i===3?accent:white)).join('');
    }else if(id==='josai-captain'){
      s=line('M62 72C70 11 118 14 153 15M70 74C78 22 115 22 154 23M79 75C87 31 116 30 155 31',blue,1.5)+
        line('M127 11l2 25',white,3)+rect(132,45,19,25,white,4)+line('M137 52v11M146 52v11',ink,3)+dot(105,26,5,accent);
    }else if(id==='josai-six'){
      const x=[56,77,98,119,139,154],y=[61,59,57,48,15,48];
      s=shape('M56 61L77 59L98 57L119 48L139 15L154 48V77H56Z','#205270')+line('M56 61L77 59L98 57L119 48L139 15',white,2.5)+line('M139 15L154 48',accent,3)+x.map((v,i)=>dot(v,y[i],3.5,i===5?accent:white)).join('');
    }else if(id==='track-baseball'){
      s=repeat(3,i=>ring(119,45,28+i*6,'#f3b8a1',1))+dot(119,45,24,white)+line('M101 30Q122 46 101 60M137 30Q116 46 137 60','#ae3433',1.6)+
        repeat(5,i=>{const y=34+i*5,dx=7+Math.pow(y-45,2)/30;return line('M'+(116-dx)+' '+y+'l6 2M'+(116+dx)+' '+(y+2)+'l6 -2','#ae3433',1.2)});
    }else if(id==='nodai-isaka'){
      s=rect(91,18,59,57,white,5)+rect(91,18,59,13,'#e26043',4)+line('M103 12v11M138 12v11',accent,4)+
        repeat(12,i=>rect(99+i%4*13,39+Math.floor(i/4)*11,5,5,i===1?'#ad3429':'#648a95'))+ring(114.5,41.5,6.6,'#b53b2c',1.8);
    }else if(id==='nodai-kurimoto'){
      s=shape('M88 70Q82 30 114 17L113 8L132 22L115 40L114 30Q97 36 99 65Z',blue)+
        shape('M145 19Q158 63 120 72L120 82L101 65L120 50L120 60Q144 54 135 24Z',accent)+dot(118,45,5,white);
    }else if(id==='nodai-trio'){
      s=repeat(3,i=>{const x=150-[0,1,3][i]*11,y=21+21*i;return line('M67 '+y+'H'+x,blue,2)+dot(x,y,5,[white,accent,white][i])})+line('M157 13V71',white,1);
    }else if(id==='nodai-mother'){
      s=shape('M76 35L116 8L156 35V75H76Z',blue)+rect(88,20,56,41,white,3)+repeat(3,i=>line('M96 '+(28+i*7)+'h'+(i===2?22:39),'#3a7370',1.8))+
        shape('M76 35L116 57L156 35V75H76Z',accent)+line('M77 74L108 53M155 74L124 53',white,1.4)+dot(116,58,5,'#af403b');
    }else if(id==='kanagawa-oiwa'){
      s=shape('M39 67L91 12L124 53L133 43L168 79Z','#1e506b')+shape('M73 31L91 12L108 34L95 28L86 34L82 28Z',white)+
        line('M91 38Q117 43 108 53T134 65L152 72',accent,3)+line('M140 61L152 72L136 74',accent,2.8);
    }else if(id==='kanagawa-rookies'){
      s=line('M135 11V80',white,2)+repeat(12,i=>rect(135+(i%2===0?0:6),11+i*5.6,6,5.6,white,0))+
        repeat(2,i=>{const y=30+i*31;return line('M75 '+y+'H125',i?blue:accent,2)+dot(127,y,6,i?blue:accent)+line('M91 '+(y-6)+'h15M84 '+(y+6)+'h12',white,1)});
    }else if(id==='kanto-ogawa'){
      s=rect(90,15,56,66,white,5)+rect(105,10,26,13,blue,4)+repeat(3,i=>line('M98 '+(33+i*15)+'l3 3 5 -6',ink)+line('M112 '+(33+i*15)+'h24','#4b6b7e'));
    }else if(id==='daito-fish'){
      s=shape('M64 46Q95 9 138 42L159 23V69L138 50Q95 84 64 46Z',blue)+shape('M67 48Q98 62 138 48Q98 82 67 48Z')+dot(83,40,3,ink)+line('M94 30Q103 44 94 60',ink,1.5)+shape('M108 42l16-9 -3 12Z',accent);
    }else if(id==='aoyama-manager'){
      s=dot(93,26,10,white)+dot(133,26,10,accent)+shape('M75 68Q73 42 91 42Q110 42 110 68Z')+shape('M116 68Q116 42 134 42Q152 42 152 68Z',accent)+line('M90 52L80 66M128 53L146 66',blue,5);
    }else if(id==='hometown-survey'){
      s=shape('M88 73V32L117 17L147 32V73Z')+rect(83,70,69,5,blue)+dot(117,32,7,ink)+line('M117 28v4l3 2',white,1.3)+repeat(3,i=>rect(96+i*17,47,9,20,[ink,'#875067','#377564'][i]));
    }else if(id==='senshu-tenth'){
      s=repeat(10,i=>{const x=73+i%5*18,y=22+Math.floor(i/5)*30,c=i===9?accent:white;return dot(x,y,5,c)+line('M'+x+' '+(y+9)+'v11',c,7)})+ring(145,58,15,accent,1.4);
    }else if(id==='yamanashi-jersey'){
      s='<g transform="translate(93 11) scale(1.4)">'+shirt(0,0,'#a0d9df','#195488')+rect(1,8,10,6,accent,2)+rect(5,25,19,12,white,1)+'</g>';
    }else if(id==='teikyo-poster'){
      s=rect(97,7,47,76,white,2)+rect(101,11,39,68,'#81452e')+repeat(5,i=>rect(131,15+i*8,4,5,accent))+repeat(4,i=>rect(123,35+i*7,3,4,white))+dot(112,24,6,white)+line('M101 65L116 59L126 70L140 57',blue,2);
    }else if(id==='waseda-dinner'){
      s=ring(114,49,37,white,2)+dot(114,49,30,accent)+line('M95 36l33 8 -34 2 34 7 -29 4 25 6','#974534',4)+line('M151 11L129 62M158 11L132 63',white,2.3);
    }else if(id==='nihon-behind'){
      s=rect(78,17,80,56,white,5)+rect(78,17,80,15,blue,3)+line('M96 11v12M142 11v12',accent,5)+repeat(15,i=>rect(89+i%5*13,38+Math.floor(i/5)*10,7,6,i===12?'#cb432b':ink));
    }else if(id==='sano-hayato'){
      s=rect(80,25,74,48,white,6)+rect(92,17,24,12,blue,3)+dot(118,48,18,ink)+dot(118,48,12,blue)+dot(124,43,4,white)+dot(143,33,3,accent);
    }else if(id==='kokugakuin-vow'){
      s=chart([842,568,153],68,9,40,.075)+line('M65 80h94',white,1.2);
    }else if(id==='toyo-two'){
      s=ring(99,40,24,white,3)+ring(139,55,21,accent,3)+line('M99 24v16l14 1M139 43v12l-10 5',white)+line('M94 10h10M135 28h8',white,3);
    }else if(id==='chuo-gakuin-depth'){
      s=repeat(7,i=>{const x=75+(i%4)*23+(i>3?12:0),y=i<4?24:52;return dot(x,y,5,white)+shape('M'+(x-6)+' '+(y+6)+'h12l2 14h-16Z',i===0?accent:blue)});
    }else if(id==='tokai-matsuyama'){
      s='<g transform="rotate(-8 112 47)">'+shirt(77,12,white,'#2279ae')+shirt(120,25,white,'#2279ae')+line('M83 37h16M126 50h16','#286C8D',2.5)+'</g>';
    }else if(id==='tokai-coach'){
      s=rect(100,8,27,45,white,14)+line('M92 36q0 24 22 24t22-24M114 61v17M98 78h32',accent,4)+repeat(3,i=>line('M104 '+(22+6*i)+'h8M119 '+(22+6*i)+'h6',ink))+line('M143 21q11 9 0 18M151 14q19 16 0 32',blue,2.4);
    }else if(id==='hosei-yellow'){
      s=shape('M105 13L91 17 69 57 81 64 95 44 93 78H141L139 44 153 64 165 57 143 17 129 13Z','#ffd665')+shape('M105 11L117 26 130 11Z',ink)+line('M117 26V77M97 51L109 47M125 47L137 51',ink,1.6)+line('M127 34h9',white,4);
    }else if(id==='chuo-webex'){
      s=rect(77,15,81,54,white,4)+rect(81,19,73,46,'#295870',1)+shape('M72 71H163L168 78H67Z')+dot(104,34,8,blue)+shape('M90 57Q89 44 104 44T118 57Z',blue)+repeat(3,i=>line('M'+(126+8*i)+' '+(38-6*i)+'v'+(8+11*i),accent,3));
    }else if(id==='nittai-pack'){
      s=repeat(8,i=>{const x=78+(i%4)*23,y=i<4?20:55;return dot(x,y,5,i<4?white:accent)+line('M'+(x-7)+' '+(y+15)+'l7-7 6 5 6-5',i<4?white:accent,3)+line('M'+x+' '+(y+9)+'l-3 12',blue,5)});
    }else if(id==='juntendo-finish'){
      s=line('M65 19H158',white,1.2)+chart([230,133,8,46,-34],68,19,22,.25);
    }else if(id==='soka-freshmen'){
      s='<g transform="translate(71 8) scale(.59)">'+repeat(3,i=>shirt(49*i,17+i*20,white,'#24567b'))+'</g>';
    }else if(g==='metro'){
      s=rect(87,9,61,61,white,12)+rect(93,21,49,26,ink,5)+line('M118 22v24',white,2)+dot(102,56,5,ink)+dot(135,56,5,ink)+line('M101 72l-12 14M133 72l12 14M95 79h44',accent,3)+line('M111 15h13',ink,3);
    }else if(g==='radio'){
      s=line('M88 32L142 7',blue,3)+rect(77,27,82,49,white,5)+rect(84,35,68,10,ink)+line('M103 35v10',accent,2)+repeat(4,i=>line('M86 '+(51+5*i)+'h34',ink))+dot(140,58,9,ink)+dot(140,58,5,accent);
    }else if(id==='juntendo-second'){
      s=rect(79,14,82,57,white,7)+rect(84,20,72,45,ink,4)+line('M94 38l9-9v24M95 53h16M127 30h17v23h-17Z',accent,3)+dot(119,51,2.2,white)+line('M90 77H150',blue,3);
    }else if(id==='nodai-maeda'){
      s=shape('M81 26L117 9L152 27V68H81Z',white)+rect(87,30,58,30,ink,3)+line('M94 40h44M94 50h27M98 68V82M136 68V82',blue,3)+dot(134,50,4,accent);
    }else if(id==='yachiyo-shoin'){
      s=repeat(12,i=>line('M'+(75+i%6*15)+' '+(28+Math.floor(i/6)*33)+'l8-14',i%6?white:accent,5))+line('M70 38h91M70 72h91',blue,1.2);
    }else if(id==='march-track'){
      s=shape('M77 11H161L117 82Z',white)+shape('M88 17H149L117 67Z',ink)+line('M117 26v28M105 43l12 12 12-12',accent,4);
    }else if(g==='stair'){
      s=line('M68 77h88',white,1.3)+[0,12,15,18,20].map((v,i)=>line('M'+(74+i*18)+' 76v-'+(v*2.7),blue,5)+dot(74+i*18,76-v*2.7,4,i?white:accent)).join('');
    }else if(g==='track'||g==='interval'||g==='lap'){
      s=`<g transform="rotate(${g==='interval'?18:g==='lap'?-32:-15} 112 53)" stroke="${g==='lap'?accent:white}" opacity=".78" fill="none">${repeat(6,i=>`<rect x="${60+i*5}" y="${13+i*5}" width="${136-i*10}" height="${78-i*10}" rx="${39-i*5}"/>`)}</g>`;
    }else if(['clock','tick','stopwatch'].includes(g)){
      s=`<circle cx="118" cy="54" r="36" stroke="${white}" stroke-width="2" fill="none"/>${repeat(40,i=>`<path transform="rotate(${i*9} 118 54)" d="M118 22v${i%5?3:7}" stroke="${white}" stroke-width="${i%5?.8:2}"/>`)}
      ${rect(112,10,12,4)}${line('M118 54 L'+(g==='tick'?'123 32':g==='clock'?'100 66':'135 37'),accent,3)}${dot(118,54,3,accent)}`;
    }else if(g==='wind'){
      s=ring(120,44,32,white)+line('M120 9v8M120 70v8M85 44h8M147 44h8',white,2)+shape('M97 67L113 38L143 21L126 51Z',accent)+shape('M97 67L113 38L126 51Z',blue)+dot(120,44,4,ink);
    }else if(g==='sunrise'){
      s=dot(114,43,24,accent)+repeat(4,i=>line('M'+(63+i*11)+' '+(42+i*8)+'h'+(100-i*14),white,3));
    }else if(g==='down'||g==='up'||g==='bridge'){
      const pts=window.HAKONE_ELEVATION[(g==='down'?6:g==='up'?5:2)-1].points;
      const lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1]));
      const path=pts.map(([x,y],i)=>(i?'L':'M')+(36+130*x/pts.at(-1)[0]).toFixed(2)+' '+(73-(y-lo)*54/(hi-lo)).toFixed(2)).join('');
      s=shape(path+'V94H36Z','#1f4959')+line(path,white,2.5);
    }else if(g==='ball'){
      s=dot(123,46,35,white)+line('M93 28Q122 35 108 78M138 15Q115 44 153 60','#a04430',2);
    }else if(g==='interview'){
      s=`<path fill="${white}" d="M83 16h65v40h-19l-12 13V56H83Z"/>`+repeat(3,i=>line(`M92 ${27+i*9}h${41-i*4}`,'#28495d',3));
    }else if(g==='squad'){
      s=repeat(10,i=>dot(85+i%2*16,18+Math.floor(i/2)*14,4.5,white))+line('M117 16v59',blue,1.6)+repeat(6,i=>dot(132+i%2*16,31+Math.floor(i/2)*14,4.5,accent));
    }else if(g==='roster'){
      s=repeat(11,i=>dot(80+i%6*14,24+Math.floor(i/6)*14,5,white))+line('M75 52h84',white,1.4)+repeat(5,i=>dot(80+i*14,66,5,accent));
    }else if(g==='sum'){
      s=repeat(10,i=>rect(74+i%5*17,18+Math.floor(i/5)*24,12,17,i<5?white:blue,2))+line('M74 68h80',accent,3);
    }else if(g==='cheer'){
      s=shape('M86 18L112 10L136 19L159 11V67L136 76L112 66L86 74Z')+line('M112 12v53M136 20v53',blue,1.5)+line('M92 54L111 43L135 49L154 33',ink,2)+shape('M132 46Q105 17 132 13Q159 17 132 46Z','#d7492e')+dot(132,25,5,white);
    }else if(g==='shoe'){
      s=`<path d="M79 52L86 27Q105 45 115 25L139 48L159 52Q166 64 141 66L77 64Z" fill="${white}"/>`+line('M79 69Q160 77 163 59',accent,4)+line('M107 37L123 29M113 43L129 35M120 48L134 40','#28506a',2);
    }else if(g==='titles'){
      s=repeat(12,i=>`<g transform="translate(${84+i%4*17},${22+Math.floor(i/4)*21})"><path d="M-5 0H5L4 6L0 9L-4 6Z" fill="${[4,6,8].includes(i)?blue:accent}"/>${line('M0 9v4m-4 0h8',white,1)}</g>`);
    }else if(g==='pair'){
      s=shirt(80,19,white,'#1b7378')+shirt(124,29,blue,'#31758e');
    }else if(g==='twins'){
      s=shirt(80,18,'#26574e',white)+shirt(122,18,'#9ed8c1','#345145')+line('M75 79h83',white,2);
    }else if(g==='reverse'){
      s=line('M64 27H139L125 15M139 27L125 39',white,5)+line('M154 64H84L98 51M84 64L98 77',accent,5);
    }else if(g==='handoff'){
      s=shape('M56 29h36l15 7h17q4 6-5 8H94l-9 6H56Z',accent)+shape('M170 69h-40l-13-6H99q-3-6 5-8h23l8-7h35Z')+line('M118 17Q97 31 112 65Q133 84 130 51Q127 24 118 17',blue,4);
    }else if(g==='sprint'){
      s=repeat(4,i=>line('M'+(43+i*26)+' 94L'+(91+i*18)+' 9',blue,1.6))+line('M63 49H162',white,4)+line('M60 55H162',white,1.6)+dot(109,41,5,accent)+dot(134,46,5,white);
    }else if(g==='relay'){
      s=repeat(8,i=>{let a=Math.PI*i/4;return dot(116+31*Math.sin(a),47-31*Math.cos(a),6,i<3?accent:white)})+line('M106 47l7 8 16-17',white,3);
    }else if(g==='book'){
      s=`<g transform="rotate(15,110,45)">${rect(91,8,48,66,white)}${rect(88,5,48,66,blue)}${dot(112,31,11,'#e34a2c')}${line('M95 56L107 44L114 51L122 39L131 53',white,3)}</g>`;
    }else if(g==='water'){
      s=`<path fill="${blue}" d="M102 20h25v9l6 9v36H96V38l6-9Z"/>${rect(103,12,23,6,white)}${line('M100 49q7 6 14 0t16 0',white,3)}`;
    }else if(g==='sash'){
      s=`<path fill="none" stroke="${white}" stroke-width="9" d="M53 7L118 75L149 21Q126 46 99 41"/><path d="M53 7L118 75L149 21" stroke="${accent}" stroke-width="6" stroke-dasharray="8 5" fill="none"/>`;
    }else if(g==='distance'){
      s=line('M61 64H158M61 55v18M158 55v18',white,2)+repeat(11,i=>line('M'+(62+i*9.5)+' 60v'+(i%5===0?-30:-11),i%5===0?accent:white,2));
    }else if(g==='podium'){
      s=chart([15,13,1],75,17,36,3.4);
    }else if(g==='surge'){
      s=chart([7,1,2,1,1,1],62,12,18,8);
    }else if(g==='finish'){
      s=line('M91 10V85',white,3)+repeat(24,i=>rect(94+i%6*10,13+Math.floor(i/6)*10,10,10,(i+Math.floor(i/6))%2?white:ink,0));
    }else if(g==='timeline'){
      s=shape('M81 34h20l36-19v60l-36-19H81Z')+line('M93 56L101 78',accent,8)+line('M144 36l10-8M145 46h13M144 56l10 8',blue,2.5);
    }else if(g==='totsuka-watch'){
      const pts=window.HAKONE_ELEVATION[1].points,top=Math.max(...pts.map(p=>p[1]));
      const course=pts.map(([x,y],i)=>(i?'L':'M')+(56+106*x/23.1).toFixed(2)+' '+(76-y/top*41).toFixed(2)).join('');
      s=shape(course+'V94H56Z','#1f4959')+line(course,white,2.4)+line('M162 35V12',accent,2)+shape('M161 12H139L145 19L139 26H161Z',accent);
    }else if(g==='ridge-time'){
      s=line('M65 71L108 18L150 71H65Z',blue,3)+dot(128,51,21,white)+ring(128,51,17,ink,2)+line('M128 40V51L137 55',ink,3)+rect(123,24,10,5,accent,2);
    }else if(g==='reserve-bib'){
      s=line('M83 31Q115 4 146 31',blue,5)+rect(77,27,74,49,white,6)+rect(85,34,58,5,accent,2)+line('M90 49H119 M90 57H109 M90 65H115',ink,3)+dot(135,57,6,ink)+dot(135,57,3,accent);
    }else if(g==='first-sash'){
      s=shape('M77 25L95 17Q110 37 125 17L144 25L153 46L137 51L134 43V79H87V43L82 51L66 46Z',blue)+line('M89 24L133 69',white,9)+line('M90 24L133 68',accent,3)+line('M97 65H108 M102 60V70',ink,2);
    }else if(g==='closing-gap'){
      s=line('M70 78V13M70 78H160',blue,1.5)+[153,58,214].map((v,i)=>rect(80+26*i,78-v*.28,16,v*.28,i===2?accent:white,2)).join('');
    }else if(g==='two-sides'){
      s=line('M77 76 111 29Q119 15 127 28L155 74',white,4)+line('M86 46 104 21M96 21H104V30',accent,4)+line('M137 22 153 45M153 35V45H144',blue,4)+dot(119,24,6,accent);
    }else if(g==='math'){
      s=rect(93,9,53,75,white,4)+rect(101,17,37,15,ink,2)+repeat(9,i=>rect(101+(i%3)*13,39+Math.floor(i/3)*13,9,9,i===8?'#ca5543':'#477079',2));
    }else{
      s=ring(116,45,33,blue)+line('M91 46h50M116 20v50',white,3);
    }
    return `<svg viewBox="0 0 170 94" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">${s}</svg>`;
  }
  function cover(n){
    const d=data(n);
    if(!d)return '';
    const p=articlePhoto(n);
    if(p)return `<img src="${url(p)}" alt="" loading="lazy"><small class="pic-label">${p.edition?esc(p.edition+'回·'+p.name):'资料实拍'}</small>`;
    const value=d.coverValue||d.value;
    return `<span class="news-art art-${d.graphic}" data-story="${n.id}">${motif(d,n.id)}<span><b class="${value.length>7?'dense':''}">${esc(value)}</b><em>${esc(d.coverLabel||d.label)}</em></span></span>`;
  }
  function figure(p){
    return `<figure class="actual"><img src="${url(p)}" alt="${esc(caption(p))}"><figcaption>${esc(caption(p))}　${source(p)} · 按比例展示${(p.evidence||[]).map(u=>'　'+external(u)).join('')}</figcaption></figure>`;
  }
  function forecastTable(){
    const cols=window.HAKONE_FORECASTS;
    const ids=['aoyama','waseda','kokugakuin','chuo','soka','juntendo','komazawa','teikyo','nihon','daito','toyo'];
    return `<figure class="news-table forecast-table">
      <h2>四位作者的前十预测</h2>
      <p>点作者姓名，按这一列排序。点校名查看队伍。</p>
      <table><caption>综合名次预测 · 2027 年 1 月 1 日</caption>
        <thead><tr><th scope="col">学校</th>${cols.map(c=>`<th scope="col"><button type="button" data-action="forecast-sort">${esc(c.writer)}<span aria-hidden="true">↕</span></button></th>`).join('')}</tr></thead>
        <tbody>${ids.map(id=>`<tr><th scope="row"><a href="#team/${id}">${esc(window.HAKONE_TEAMS.find(t=>t.id===id).short)}</a></th>${cols.map(c=>{
          const v=c.order.indexOf(id)+1;
          return `<td data-place="${v}">${v||'—'}</td>`;
        }).join('')}</tr>`).join('')}</tbody></table>
        <figcaption>每列是一位作者的个人判断。横线表示该校未列入这位作者的前十。表中共有 11 所学校。</figcaption>
      </figure>`;
  }
  function panel(n){
    if(n.id==='four-picks')return forecastTable();
    const d=data(n);
    if(!d?.rows)return '';
    const percent=d.graphic==='shoe';
    const dominant=d.graphic==='stair';
    return `<figure class="news-table">
      <div class="measure-key"><b>${esc(d.value)}</b><span>${esc(d.label)}</span></div>
      <dl${percent||dominant?' class="bars"':''}>${d.rows.map(([key,val])=>`<div><dt>${esc(key)}</dt>
       <dd>${percent||dominant?`<i aria-hidden="true"><span style="width:${percent?+val/75*100:(Number(val.slice(-2))-33)*5}%;"></span></i>`:''}<span>${esc(val)}</span></dd></div>`).join('')}</dl>
      <figcaption>${esc(d.note)}${dominant?'条长表示比队内最快选手多用的秒数。':percent?'条长按各品牌人数绘制。':''}</figcaption>
    </figure>`;
  }
  function body(n){
    const d=data(n);
    const p=articlePhoto(n);
    const paragraphs=n.body.map((s,i)=>`<p>${esc(s)}</p>${i===0?panel(n):''}`).join('');
    const lead=d?.pair?`<div class="alumni-duo">${figure(window.HAKONE_RETRO_PHOTOS[d.pair])}${figure(p)}</div>`:p?figure(p):'';
    return `${lead}<div class="prose">${paragraphs}</div>`;
  }
  return {body,cover,figure,source,coverPhoto:articlePhoto};
};
