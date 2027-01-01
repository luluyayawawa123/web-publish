// 检索和人物资料的组装逻辑同时用于浏览器与发布前检查。
(()=>{
  // 日文姓名以原文展示，检索兼容常用简体字和异体字。
  const transforms = "國国 學学 體体 東东 稲稻 駒驹 澤泽 沢泽 島岛 順顺 創创 価价 専专 関关 聯联 連连 農农 業业 長长 広广 廣广 塚冢 鈴铃 黒黑 竜龙 龍龙 輝辉 颯飒 陽阳 橋桥 風风 髙高 﨑崎 櫻樱 桜樱 岡冈 飯饭 飛飞 瀧泷 滝泷 浜滨 濱滨 邊边 辺边 葉叶 樹树 貴贵 門门 鳥鸟 優优 愛爱 実实 眞真 傑杰 馬马 駿骏 遼辽 凜凛 遠远 齋斋 斎斋 齊齐 斉齐 倉仓 篠筱 賢贤 羅罗 聖圣 鶴鹤 見见 駅驿 伝传 區区 気气 復复 蘆芦 針针 奧奥 塩盐 勝胜 榮荣 栄荣 須须 結结 華华 將将 綺绮 響响 達达 來来 穂穗 萬万 彥彦 戸户 徳德 實实 壱一 寛宽 恵惠 陸陆 圓圆 塚冢 𣘺桥 𠮷吉 榅椙 榲椙 縣县 憲宪 濵滨 峯峰 樺桦 劍剑 劔剑 壯壮 數数 謙谦 淺浅 淵渊 瀬濑 齡龄 澁涩 彌弥 濃浓 號号 瀨濑 塡填 晝昼 斷断 貫贯 僑侨 應应 藥药 義义 橫横 齒齿 錦锦 鐵铁 紘纮 楓枫 渉涉 啓启 後后 樂乐 顕显 聰聪 綱纲 譲让 栁柳 鷹鹰 槇槙 亜亚 紗纱 頼赖 寧宁 純纯 暁晓 嶋岛 湯汤 韋韦 織织 氣气 舊旧 讓让 戰战 豊丰 豐丰 輔辅 瀕濒 櫨栌 鎌镰 渋涩 續续 神神 豫预 參参 跡迹 緒绪 獎奖 彈弹 宮宫 強强 載载 會会 際际 擇择 鐡铁 圍围 營营 麥麦 禮礼 寶宝 運运 綠绿 獅狮 勲勋 奨奖 楽乐 桒桑 蔵藏 誠诚 増增 聡聪 呂吕 歩步 夢梦 陰阴 粋粹 試试 職职 斂敛 靜静 検检 雲云 議议 園园 帰归 興兴 爾尔 與与 絆绊 競竞 齢龄 紀纪 機机 講讲 衛卫 盤盘 貢贡 聞闻 亀龟 舎舍 獨独 慶庆 監监 週周 間间 麗丽 騎骑 凱凯 偉伟 隊队 屆届 戶户 薩萨 覽览 応应 讀读 賽赛 關关 蘇苏 緊紧 憶忆 瀋沈 調调 誌志 專专 澀涩 亞亚 無无 轟轰 剣剑 計计 銅铜 績绩 沖冲 藝艺 療疗 測测 資资 銀银 裏里 處处 雜杂 聲声 舘馆 館馆 線线 劉刘 動动 統统 書书 當当 続续 軽轻 嶺岭 記记 歷历 圖图 類类 蓮莲 簡简 問问 觀观 鑑鉴 養养 邉边 補补 報报 滬沪 髮发 發发 導导 進进 積积 釋释 務务 録录 訓训 語语 經经 廻回 蘭兰 飄飘 賀贺 陣阵 點点 貝贝 変变 話话 漢汉 尋寻 維维 願愿 員员 寫写 郷乡 帯带 訳译 減减 總总 湧涌 難难 時时 電电 場场 單单 紅红 規规 視视 頭头 祐佑 窪洼 則则 親亲 師师 磯矶 幹干 採采 溝沟 潤润 貞贞 篤笃 掛挂 嵐岚 軌轨 細细 輪轮 勢势 範范 鴨鸭 諫谏 鐘钟 潔洁 納纳 薦荐 諸诸 儀仪 張张 鎗枪 鍋锅 喬乔 徹彻 綾绫 開开 鄭郑 剋克 節节 飼饲 趙赵 鯉鲤 欽钦 鎮镇 錫锡 徑径 準准 陳陈 鴻鸿 鵜鹈 蝦虾 暢畅 剛刚 檜桧 種种 鷺鹭 堅坚 為为 倫伦 護护 築筑 詮诠 閑闲 懸悬 孫孙 協协 軍军 階阶 詔诏 韓韩 饗飨 釘钉 鍵键 幾几 輿舆 諏诹 訪访 湊凑 鳴鸣 禿秃 蒔莳 禎祯 婦妇 並并 別别 習习 億亿 紺绀 櫛栉 諭谕 蔦茑 魚鱼 詩诗 緯纬 涼凉 蔭荫 許许 鷲鹫 脩修 籐藤 籠笼 條条 綿绵 諒谅 鎧铠 棟栋 設设 畝亩 頌颂 潰溃 倖幸 暉晖 鮫鲛 紋纹 餅饼 稜棱 鴇鸨 詰诘 蓋盖 蒼苍 備备 揮挥 絢绚 憂忧 網网 漣涟 練练 傳传 馳驰 勁劲 徠徕 紳绅 綸纶 選选 藪薮 領领 請请 潟泻 稟禀 詠咏 儘尽 綴缀 駕驾 縄绳 釈释 叡睿 勳勋 冨富 窰窑 豈岂 曽曾 祕秘 両两 乗乘 乾干 児儿 円圆 勅敕 団团 塁垒 対对 尭尧 巌岩 巻卷 弾弹 従从 拡扩 挙举 撹搅 昇升 権权 歓欢 歳岁 毎每 済济 渓溪 満满 穏稳 穣穰 糸丝 経经 継继 総总 荘庄 薫薰 覇霸 覚觉 鉄铁 鉢钵 鉱矿 鋭锐 駆驱 髪发 鰐鳄 鶏鸡".split(" ");
  const lookup=new Map(transforms.map(s=>Array.from(s)));
  window.hakoneNorm = str=>Array.from(String(str??"").normalize('NFKC').toLowerCase().replace(/[\s・·.]/g,''),c=>lookup.get(c)||c).join('').replace(/伊[豫预]田/g,'伊予田').replace(/ヴィンセント/g,'ビンセント');
  window.teamTerms=t=>[t?.name,t?.jp,t?.short,t?.id,...(window.HAKONE_TEAM_TERMS[t?.id]||[])].filter(Boolean);
  const norm=window.hakoneNorm;
  window.pastTerms=window.HAKONE_PAST_TERMS.map(([team,original,label,aliases])=>{
    const names=Array.isArray(aliases)?aliases:window.HAKONE_ALIASES[aliases];
    return {team,key:norm(original),label:norm(label),terms:[...new Set([original,label,...names].map(norm))]};
  });
  window.pastTermFor=(name,team)=>window.pastTerms.find(r=>r.team===team&&r.key===norm(name));
  window.createPlayerStories=teams=>new Map(teams.map(t=>{
    const info=window.HAKONE_INSIDE[t.id];
    const snippets=t.runners.map((r,i)=>{
      const original=info.snippets.find(s=>s.name===r.name);
      const other=window.HAKONE_VOICES?.[t.id+'-'+(i+1)];
      if(original)return {...original,kind:'问答',url:info.url};
      return other&&{name:r.name,story:other.text,kind:other.kind||'问答',url:other.url||info.url,source:other.name};
    }).filter(Boolean);
    return [t,{...info,snippets}];
  }));
})();
