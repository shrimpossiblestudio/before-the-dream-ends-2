(()=>{'use strict';
const $=id=>document.getElementById(id),KEY='dreambefore2_prologue_v09';
const CHAPTER_TAGS=Object.fromEntries(Array.from({length:10},(_,i)=>{const n=String(i+1).padStart(2,'0');return ['S01-'+n,'S01-'+n+'｜第一章・一碗有點奇怪的炒飯']}));
const avatars={女:[['f1','及肩短髮・鄰家女孩','上衣＋短裙'],['f2','知性黑長髮女孩','洋裝'],['f3','棕色長捲髮・活潑女孩','短版上衣＋長褲']],男:[['m1','日系黑髮瀏海男','左眼下方淚痣'],['m2','金髮陽光運動男孩','黃白運動休閒外套・長方形項鍊'],['m3','綁髮耳環男孩','成熟休閒風']]};
const initial=()=>({scene:'S00-01',index:0,player:{name:'旅人',gender:'女',appearance:'f1'},history:[],finished:false});let state=initial(),pending=null,cloudTimer=0;
function escape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const META=KEY+'_collection333', REPLAY=KEY+'_replay333';
let replay=false,creditsActive=false;
const copy=v=>JSON.parse(JSON.stringify(v));
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function valid(v){return v&&typeof v.scene==='string'&&(v.scene==='S00-02'||Array.isArray(STORY[v.scene]))&&Number.isInteger(v.index)&&v.index>=0&&v.index<=(STORY[v.scene]?.length||0)&&v.player&&/^[fm][123]$/.test(v.player.appearance)&&typeof v.player.name==='string'&&Array.isArray(v.history)}
function load(){const v=read(KEY);return valid(v)?v:null}
const chapterOf=v=>Number(v.scene.slice(1,3));
const titles=['序章','一碗有點奇怪的炒飯','一頂淡紫色的帽子','留在照片裡的時光','午後的送貨列車','消失的木杖','點燈的夜晚','風鈴響過之後'];
const catalog=[
 ['小鎮居民','lili','栗栗','S01-01','assets/characters/lili.webp'],['小鎮居民','grandma','白鈴婆婆','S01-04','assets/characters/grandma.webp'],['小鎮居民','mianyin','綿音','S02-03','assets/characters/mianyin.webp'],['小鎮居民','momo','墨墨','S03-03','assets/characters/momo.webp'],['小鎮居民','deer','迪爾','S04-03','assets/characters/deer.webp'],
 ['小鎮風景','station','風鈴車站','S00-03','assets/station/station_no_cloud.jpg'],['小鎮風景','street','花鈴商店街','S01-01','assets/scenes/street_day.webp'],['小鎮風景','diner','小食堂','S01-04','assets/scenes/diner_in.webp'],['小鎮風景','room','二樓客房','S01-09','assets/scenes/bedroom.webp'],['小鎮風景','sewing','線線裁縫屋','S02-03','assets/scenes/sewing.webp'],['小鎮風景','plaza','回憶牆廣場','S03-02','assets/scenes/plaza_memory.webp'],['小鎮風景','photo','留影館','S03-03','assets/scenes/photo.webp'],
 ['小鎮風景','cargo','風鈴車站卸貨區','S04-04','assets/scenes/station_cargo.webp'],['小鎮風景','waiting','風鈴車站候車室','S04-05','assets/scenes/station_waiting.webp'],['小鎮風景','train','列車車廂','S04-06','assets/scenes/train_day.webp'],['小鎮風景','lanternStop','千燈坡臨時站','S04-06','assets/scenes/lantern_stop.webp'],['小鎮風景','bambooChair','小食堂後院','S05-04','assets/scenes/diner_yard.webp'],['小鎮風景','backdoor','小食堂後門','S05-06','assets/scenes/diner_backdoor.webp'],['小鎮風景','festivalEntrance','千燈坡入口','S06-02','assets/scenes/festival_entrance.webp'],['小鎮風景','festivalRest','千燈坡休息區','S06-03','assets/scenes/festival_rest.webp'],['小鎮風景','festivalFrame','千燈坡燈架','S06-04','assets/scenes/festival_frame.webp'],['小鎮風景','festivalView','千燈坡觀燈平台','S06-05','assets/scenes/festival_view.webp'],['小鎮風景','festivalWall','千燈坡留言牆','S06-06','assets/scenes/festival_wall.webp'],...['風鈴鈕扣','飯糰鈕扣','葉片鈕扣'].map((t,i)=>['旅途紀念','hat'+i,'親手做的帽子・'+t,'','']),['旅途紀念','oldphoto','小食堂舊照','S03-06','assets/items/old_photo.webp'],['旅途紀念','woodStaff','婆婆的舊木杖','S05-07','assets/items/wood_staff.webp'],
 ...['留影館門口的合照','廣場前的合照','熱鬧的商店街','千燈會節慶合照'].map((t,i)=>['回憶相簿','shot'+i,t,'','']),...titles.slice(1,7).map((t,i)=>['故事回顧','clear'+(i+1),t,'','assets/recaps/chapter'+(i+1)+'.webp'])];
function fresh(){return {cleared:[],items:{}}}
let meta=read(META)||fresh();if(!Array.isArray(meta.cleared)||!meta.items)meta=fresh();
function collect(id,data=true){if(!meta.items[id])meta.items[id]=data}
const hatLabels=["風鈴鈕扣","飯糰鈕扣","葉片鈕扣"],hatFiles=["wind","rice","leaf"].map(x=>"assets/items/hat_"+x+".webp");
function hatChoice(v){if(Number.isInteger(v.hatChoice)&&v.hatChoice>=0&&v.hatChoice<3)return v.hatChoice;const h=[...v.history].reverse().find(h=>h.scene==="S02-04"&&hatLabels.includes(h.text));return h?hatLabels.indexOf(h.text):-1}
function visit(v){const i=hatChoice(v);if(v.scene>="S02-05"&&i>=0)collect("hat"+i);for(const [,id,,scene] of catalog){if(scene&&v.scene>=scene&&(v.scene!==scene||v.index>=({lanternStop:5}[id]||0)))collect(id)} }
function mark(n){if(!meta.cleared.includes(n))meta.cleared.push(n);if(n>0&&n<7)collect('clear'+n)}
const legacyHat=meta.items.hat?.choice;if(Number.isInteger(legacyHat)&&legacyHat>=0&&legacyHat<3)collect("hat"+legacyHat);const previousReplay=read(REPLAY);if(valid(previousReplay)&&previousReplay.scene>="S02-05"){const i=hatChoice(previousReplay);if(i>=0)collect("hat"+i)}
const old=load();if(old){for(let n=0;n<chapterOf(old);n++)mark(n);if(old.finished)mark(chapterOf(old));visit(old);for(const h of old.history){if(h.scene==='S03-05'){const i=['「那我們站在留影館門口吧。」','「那我們到廣場拍？」','「去商店街入口拍，把整條街也拍進去。」'].indexOf(h.text);if(i>=0)collect('shot'+i,{appearance:old.player.appearance})}}}
function persist(){localStorage.setItem(META,JSON.stringify(meta))}
function save(silent=false){optional("收藏儲存",()=>{visit(state);persist()});try{localStorage.setItem(replay?REPLAY:KEY,JSON.stringify(state));if(!silent)toast(replay?'重玩進度已儲存':'進度已儲存')}catch{toast('無法儲存，請檢查瀏覽器設定')}}
function chapterMenu(){const main=load();const max=Math.min(7,Math.max(main?chapterOf(main):0,...meta.cleared.map(n=>n+1)));modal('<h2>章節選擇</h2><p>已完成章節可重玩，主線進度不受影響。</p>'+titles.map((t,n)=>`<button data-ch="${n}" ${!main||n>max?'disabled':''}>${n===7?'終章':n?'第 '+n+' 章':'序章'} · ${n>max?'尚未解鎖':escape(t)} ${meta.cleared.includes(n)?'✓ 已完成':n<=max?'已解鎖':'🔒'}</button>`).join('')+'<button id="chapterBack">返回主選單</button>');$('chapterBack').onclick=()=>{close();menu()};document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.ch);if(!main||n>max)return;replay=n<=chapterOf(main);state={...initial(),player:copy(main.player),festivalWish:main.festivalWish,scene:n===0?'S00-03':'S0'+n+'-01'};if(n===0)state.scene='S00-03';pending=null;save(true);render()})}
const photoBounds={"lili": [56, 144, 943, 1347], "mianyin": [152, 11, 846, 1524], "f1": [122, 25, 378, 875], "f2": [76, 26, 390, 875], "f3": [89, 25, 371, 875], "m1": [75, 25, 385, 875], "m2": [85, 25, 375, 875], "m3": [81, 25, 378, 875]};
Object.assign(photoBounds,{"grandma": [0, 12, 908, 1524], "momo": [0, 0, 1018, 1536], "deer": [33, 12, 1010, 1523]});
const photoScenes=['photo_exterior','plaza_memory','street_day','festival_frame'];
const photoTitles=['留影館門口的合照','廣場前的合照','熱鬧的商店街','千燈會節慶合照'];
function photoAppearance(id){const a=meta.items[id]?.appearance;return /^[fm][123]$/.test(a)?a:null}
function photoCanvas(i,a){const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=675;canvas.className='memory-photo';canvas.setAttribute('aria-label',photoTitles[i]);const ctx=canvas.getContext('2d');ctx.fillStyle='#f4ead8';ctx.fillRect(0,0,1200,675);ctx.fillStyle='#72583f';ctx.font='24px sans-serif';ctx.textAlign='center';ctx.fillText('照片載入中…',600,338);const loadImage=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src});Promise.all([loadImage('assets/scenes/'+photoScenes[i]+'.webp'),...(i===3?[a,'lili','grandma','deer','momo','mianyin']:['lili',a,'mianyin']).map(n=>loadImage('assets/characters/'+n+'.webp'))]).then(([bg,...people])=>{ctx.fillStyle='#fff8e9';ctx.fillRect(0,0,1200,675);ctx.save();ctx.beginPath();ctx.rect(18,18,1164,602);ctx.clip();const scale=Math.max(1164/bg.width,602/bg.height);ctx.save();ctx.filter="blur(2.5px) saturate(0.87)";ctx.drawImage(bg,600-bg.width*scale/2,i===0?620-bg.height*scale:319-bg.height*scale/2,bg.width*scale,bg.height*scale);ctx.restore();const heights=i===3?[405,220,340,420,245,90]:i===0?[245,400,100]:[275,430,108],centers=i===3?[325,365,535,750,905,625]:i===0?[315,665,790]:i===1?[395,600,730]:[395,600,745],feet=i===3?[585,595,590,580,590,320]:i===0?[594,614,322]:i===1?[590,590,305]:[590,590,290];people.forEach((im,j)=>{const [l,u,rr,bb]=photoBounds[(i===3?[a,'lili','grandma','deer','momo','mianyin']:['lili',a,'mianyin'])[j]],r=rr-1,b=bb-1;const h=heights[j],w=(r-l+1)*h/(b-u+1),foot=feet[j];ctx.save();ctx.fillStyle='rgba(65,48,35,.19)';ctx.beginPath();if(j!==(i===3?5:2)){ctx.ellipse(centers[j],foot-3,w*.36,7,0,0,Math.PI*2);ctx.fill();}ctx.restore();ctx.save();if(j===(i===3?5:2)){const x=centers[j]-w/2,y=foot-h;const mask=document.createElement('canvas');mask.width=Math.ceil(w)+8;mask.height=Math.ceil(h)+8;const m=mask.getContext('2d');m.drawImage(im,l,u,r-l+1,b-u+1,4,4,w,h);m.globalCompositeOperation='source-in';m.fillStyle='#66536f';m.fillRect(0,0,mask.width,mask.height);ctx.shadowColor='rgba(255,248,222,.45)';ctx.shadowBlur=3;for(let k=0;k<12;k++){const t=k*Math.PI/6;ctx.drawImage(mask,x-4+2*Math.cos(t),y-4+2*Math.sin(t));}ctx.shadowBlur=0;ctx.shadowColor='transparent';}ctx.drawImage(im,l,u,r-l+1,b-u+1,centers[j]-w/2,foot-h,w,h);ctx.restore()});ctx.restore();ctx.fillStyle='#72583f';ctx.font='22px serif';ctx.textAlign='center';ctx.fillText('織夢町 · '+photoTitles[i],600,653)}).catch(err=>{console.error('合照合成失敗',err);ctx.fillStyle='#f4ead8';ctx.fillRect(0,0,1200,675);ctx.fillStyle='#72583f';ctx.fillText('照片合成失敗，請重新開啟照片。',600,338)});return canvas}
function viewPhoto(i,a,back,reverse=false){modal('<h2>'+photoTitles[i]+'</h2><div id="photoLarge"></div><button id="photoBack">'+(back?'返回回憶相簿':'返回劇情')+'</button>');if(reverse&&i===3){const im=document.createElement('img');im.src='assets/items/festival_photo_back.webp';im.alt='下次來也要一起吃飯喔！──栗栗';im.style.cssText='display:block;width:100%;max-height:55vh;object-fit:contain';$('photoLarge').append(im)}else $('photoLarge').append(photoCanvas(i,a));$('photoBack').onclick=()=>back?gallery('回憶相簿'):close()}
function viewOldPhoto(){modal('<h2>小食堂舊照</h2><div id="photoLarge"><img src="assets/items/old_photo.webp" alt="小食堂舊照" style="display:block;width:100%;max-height:65vh;object-fit:contain"></div><button id="photoBack">返回劇情</button>');$('photoBack').onclick=close}
function viewHat(i,back=false){modal(`<h2>親手做的帽子・${hatLabels[i]}</h2><img src="${hatFiles[i]}" alt="${hatLabels[i]}" style="display:block;width:100%;max-height:48vh;object-fit:contain"><button id="hatBack">返回${back?"織夢手札":"劇情"}</button>`);$("hatBack").onclick=()=>back?gallery("旅途紀念"):close()}
function gallery(group){const groups=[...new Set(catalog.map(x=>x[0]))];modal('<h2>✦ 織夢手札 ✦</h2><p>記錄旅途中遇見的美好</p>'+groups.map(g=>`<button data-group="${g}">${g} · ${catalog.filter(x=>x[0]===g&&meta.items[x[1]]).length} / ${catalog.filter(x=>x[0]===g).length}</button>`).join('')+(group?'<div class="collection-grid">'+catalog.filter(x=>x[0]===group).map(([,id,t,,img])=>`<article data-item="${id}">${meta.items[id]? (img?`<img src="${img}" alt="${t}">`:'<div class="collection-placeholder">'+(id.startsWith('shot')?'照片載入中…':'✦')+'</div>')+'<strong>'+t+'</strong>':'<div class="collection-placeholder">🔒</div><strong>？？？</strong>'}</article>`).join('')+'</div>':'')+'<button id="galleryBack">返回主選單</button>');document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>gallery(b.dataset.group));$('galleryBack').onclick=()=>{close();menu()};if(group==='旅途紀念'){hatFiles.forEach((src,i)=>{const el=document.querySelector('[data-item="hat'+i+'"]');if(el&&meta.items['hat'+i]){const b=document.createElement('button');b.className='photo-thumb';b.innerHTML=`<img src="${src}" alt="${hatLabels[i]}">`;b.onclick=()=>viewHat(i,true);el.querySelector('.collection-placeholder').replaceWith(b)}})}if(group==='旅途紀念')for(const id of ['oldphoto','woodStaff']){const entry=catalog.find(x=>x[1]===id),el=document.querySelector('[data-item="'+id+'"]');if(!el||!meta.items[id])continue;const im=el.querySelector('img');if(!im)continue;const b=document.createElement('button');b.className='photo-thumb';im.replaceWith(b);b.append(im);b.onclick=()=>{modal(`<h2>${entry[2]}</h2><img src="${entry[4]}" alt="${entry[2]}" style="display:block;width:100%;max-height:65vh;object-fit:contain"><button id="itemBack">返回旅途紀念</button>`);$('itemBack').onclick=()=>gallery('旅途紀念')}}if(group==='小鎮風景')document.querySelectorAll('[data-item]').forEach(el=>{const entry=catalog.find(x=>x[1]===el.dataset.item);if(!entry||!meta.items[entry[1]])return;const descriptions={station:'旅人抵達織夢町的第一站。',street:'小鎮居民日常往來的商店街。',diner:'白鈴婆婆經營的小食堂。',room:'旅人在小食堂二樓休息的客房。',sewing:'綿音製作帽子的裁縫屋。',plaza:'收藏小鎮照片與回憶的廣場。',photo:'墨墨整理照片的留影館。',cargo:'車站整理與搬運貨物的地方。',waiting:'等待列車的休息空間。',train:'穿越風鈴林、前往千燈坡的列車。',lanternStop:'前往千燈坡的臨時停靠站。',bambooChair:'婆婆的竹搖椅與花草所在的後院。',backdoor:'小食堂後方的小門。',festivalEntrance:'通往千燈會的坡道入口。',festivalRest:'大家分享飯糰與點心的地方。',festivalFrame:'大家拍下節慶合照的木燈架。',festivalView:'欣賞千盞燈逐一亮起的平台。',festivalWall:'繫上心願紙片的留言牆。'};const b=document.createElement('button');b.className='photo-thumb';const im=el.querySelector('img,.collection-placeholder');im.replaceWith(b);b.append(im);b.onclick=()=>{modal(`<h2>${entry[2]}</h2>${entry[4]?`<img src="${entry[4]}" style="display:block;width:100%;max-height:65vh;object-fit:contain">`:'<p>正式插畫尚未定案</p>'}<p>${descriptions[entry[1]]||''}</p><button id="placeBack">返回小鎮風景</button>`);$('placeBack').onclick=()=>gallery('小鎮風景')}});if(group==='故事回顧')document.querySelectorAll('[data-item]').forEach(el=>{const entry=catalog.find(x=>x[1]===el.dataset.item);if(!entry||!meta.items[entry[1]]||!entry[4])return;const im=el.querySelector('img');if(!im)return;const b=document.createElement('button');b.className='photo-thumb';b.setAttribute('aria-label','放大查看'+entry[2]);im.replaceWith(b);b.append(im);b.onclick=()=>{modal(`<h2>${entry[2]}</h2><img src="${entry[4]}" alt="${entry[2]}" style="display:block;width:100%;max-height:65vh;object-fit:contain"><button id="recapBack">返回故事回顧</button>`);$('recapBack').onclick=()=>gallery('故事回顧')}});if(group==='回憶相簿')document.querySelectorAll('[data-item]').forEach(el=>{const id=el.dataset.item,a=photoAppearance(id);if(!a)return;const i=Number(id.slice(4));const b=document.createElement('button');b.className='photo-thumb';b.setAttribute('aria-label','放大查看'+photoTitles[i]);b.append(photoCanvas(i,a));b.onclick=()=>viewPhoto(i,a,true);el.querySelector('.collection-placeholder').replaceWith(b)})}
function toast(t){$('toast').textContent=t;$('toast').classList.remove('hidden');setTimeout(()=>$('toast').classList.add('hidden'),1800)}
function optional(label,fn){try{return fn()}catch(err){console.error('[v3.79.1]',label,state.scene,state.index,err)}}
function safeMusic(n){optional('BGM',()=>window.BGM.select(n))}
function resetDialogue(){ $('dialogue').scrollTop=0; $('dialogueBody').scrollTop=0; }
function show(id){if(id==='creator'||id==='titleScreen'||(id==='dialogue'&&state.scene.startsWith('S00-')))safeMusic(1);$('chapterArt').classList.toggle('hidden',!(id==='dialogue'&&/^S0[1234567]-/.test(state.scene)));$('npcLayer').classList.toggle('hidden',!(id==='dialogue'&&/^S0[1234567]-/.test(state.scene)));for(let x of ['mainMenu','dialogue','titleScreen','creator'])$(x).classList.add('hidden');if(id)$(id).classList.remove('hidden')}
function modal(html){if(creditsActive)return;$('modalContent').innerHTML=html;$('modal').classList.remove('hidden')}
function close(){if(creditsActive)return; $('modal').classList.add('hidden') }
function musicSettings(){if(creditsActive)return;modal(BGM.controls());BGM.bind(close)}
function menu(){if(creditsActive)return;safeMusic(1);close();pending=null;focusScene='';show('mainMenu');$('stage').classList.toggle('station',state.scene==='S00-03');$('stage').classList.toggle('room',state.scene==='S00-01');$('continueBtn').disabled=!load();$('chapterBtn').disabled=!load();$('replayBtn').hidden=!valid(read(REPLAY))||!!read(REPLAY)?.finished}
function begin(){if(load()&&!confirm("開始新遊戲將清除目前主線、章節與收藏紀錄，確定嗎？"))return;replay=false;meta=fresh();try{localStorage.removeItem(REPLAY)}catch{}pending=null;state=initial();save(true);render()}
function render(){close();resetDialogue();$('stage').classList.toggle('station',state.scene==='S00-03');$('stage').classList.toggle('room',state.scene==='S00-01');$('sceneTag').textContent=({'S00-01':'S00-01｜午後的房間','S00-02':'S00-02｜建立角色','S00-03':'S00-03｜風鈴車站'})[state.scene]||(state.scene.startsWith('S07-')?'終章・風鈴響過之後':state.scene.startsWith('S02-')?'第二章・一頂淡紫色的帽子':state.scene.startsWith('S06-')?'第六章・點燈的夜晚':state.scene.startsWith('S05-')?'第五章・消失的木杖':state.scene.startsWith('S04-')?'第四章・午後的送貨列車':state.scene.startsWith('S03-')?'第三章・留在照片裡的時光':CHAPTER_TAGS[state.scene]);
 if(state.scene==='S00-02'){creator();return}
 if(state.scene==='S07-07'&&!state.finished){credits();return} let arr=STORY[state.scene];if(!arr||state.index>=arr.length){complete();return}
 let e=arr[state.index];if(e?.wishTexts&&!['A','B','C'].includes(state.festivalWish)){state.index++;save(true);render();return}if(e&&e.type!=='choice'&&e.type!=='titleScreen'&&!String(e.text||'').trim()){state.index++;save(true);render();return}if(state.choiceReply){show('dialogue');optional("場景",chapterVisual);safeSpeaker(state.choiceReply.speaker||'');$('progress').textContent=`${state.index+1} / ${arr.length}`;$('line').textContent=format(state.choiceReply.text);$('choices').replaceChildren();$('nextBtn').classList.remove('hidden');return}if(e.type==='titleScreen'){show('titleScreen');return}
 show('dialogue');optional("場景",chapterVisual);safeSpeaker(e.speaker||'');$('progress').textContent=`${state.index+1} / ${arr.length}`;$('line').textContent=e.type==='choice'?'':format(e.wishTexts?(e.wishTexts[['A','B','C'].indexOf(state.festivalWish)]||''):e.text);$('choices').replaceChildren();$('nextBtn').classList.toggle('hidden',e.type==='choice');
 if(e.type==='choice'&&(!Array.isArray(e.choices)||!e.choices.length)){state.index++;save(true);render();return;}
 if(e.type==='choice')e.choices.forEach((c,i)=>{let b=document.createElement('button');b.textContent=format(c.label);b.onclick=()=>choose(c,i);$('choices').append(b)});
 if(state.scene==='S07-05'&&e.text?.includes('奇怪塗鴉')){const b=document.createElement('button');b.textContent='翻看背面';b.className='photo-view';b.onclick=()=>viewPhoto(3,state.player.appearance,false,true);$('choices').append(b)}
 if(state.scene==='S03-04'&&state.index===4){const b=document.createElement('button');b.textContent='查看小食堂舊照';b.className='photo-view';b.onclick=viewOldPhoto;$('choices').append(b)}
 if(((state.scene==='S03-05'&&state.index===9)||(state.scene==='S03-06'&&state.index===12)||(state.scene==='S03-08'&&state.index===0))&&Number.isInteger(state.photoChoice)&&state.photoChoice>=0&&state.photoChoice<3){const b=document.createElement('button');b.textContent='查看紀念合照';b.className='photo-view';b.onclick=()=>viewPhoto(state.photoChoice,state.player.appearance,false);$('choices').append(b)}
 if(state.scene==='S06-04'&&state.index>=7&&!meta.items.shot3){collect('shot3',{appearance:state.player.appearance});optional('收藏儲存',persist);} if(state.scene==='S06-04'&&state.index===7){const b=document.createElement('button');b.textContent='查看節慶合照';b.className='photo-view';b.onclick=()=>viewPhoto(3,state.player.appearance,false);$('choices').append(b)}
 if((state.scene==='S02-05'&&state.index===0)||(state.scene==='S02-06'&&state.index===5)){const i=hatChoice(state);if(i>=0){const b=document.createElement('button');b.textContent='查看完成的帽子';b.className='photo-view';b.onclick=()=>viewHat(i);$('choices').append(b)}}
 if(state.scene==='S00-03'&&Date.now()>cloudTimer){$('cloudActor').className='cloud-actor '+((e.text||'').includes('啃著')?'chew':'idle')}
}
function next(){if(!$('modal').classList.contains('hidden')||$('dialogue').classList.contains('hidden'))return;if(pending==='reply'||state.choiceReply){if(state.choiceReply?.followups?.length){const [step,...rest]=state.choiceReply.followups;state.choiceReply={text:step.text,speaker:step.speaker||'',followups:rest};pending='reply';save(true);render();return}if(state.choiceReply?.followup){state.choiceReply={text:state.choiceReply.followup.text,speaker:state.choiceReply.followup.speaker};pending='reply';save(true);render();return}pending=null;state.choiceReply=null;state.index++;save(true);render();return}let e=STORY[state.scene][state.index];if(!e||e.type==='choice')return;state.history.push({scene:state.scene,text:e.wishTexts?(e.wishTexts[['A','B','C'].indexOf(state.festivalWish)]||''):e.text});state.index++;save(true);render()}
function choose(c,i){resetDialogue();if(state.scene==='S06-06')state.festivalWish=['A','B','C'][i];if(state.scene==="S02-04"&&state.index===10)state.hatChoice=i;if(state.scene==='S03-05'){state.photoChoice=i;collect('shot'+i,{appearance:state.player.appearance})};if(/^S0[1234567]-/.test(state.scene)){state.history.push({scene:state.scene,text:format(c.label)});if(c.reply){state.choiceReply={text:c.reply,speaker:c.speaker||'',followup:c.followup||null,followups:c.followups||[]};save(true);safeSpeaker(c.speaker||'');$('line').textContent=format(c.reply);$('choices').replaceChildren();$('nextBtn').classList.remove('hidden');pending='reply';safeSpeaker(c.speaker||'');}else{state.index++;state.choiceReply=null;save(true);render()}return;}state.history.push({scene:state.scene,text:c.label});state.choiceReply={text:c.reply,speaker:''};save(true);$('line').textContent=c.reply;$('choices').replaceChildren();$('nextBtn').classList.remove('hidden');pending='reply';if(i===2){$('cloudActor').className='cloud-actor sneeze';let leaf=$('flyingLeaf');leaf.classList.remove('fly');void leaf.offsetWidth;leaf.classList.add('fly');cloudTimer=Date.now()+7400;setTimeout(()=>{$('cloudActor').className='cloud-actor idle'},7400)}}
function help(){modal('<h2>遊戲說明</h2><p>歡迎來到織夢町！</p><p>這是一座妖怪與旅人共同生活的小鎮。</p><p>在這裡，你可以：</p><p>認識各式各樣的居民、幫忙完成委託、製作料理，以及參加小鎮的節慶。</p><p>希望你能在這裡度過愉快的時光。</p><button id="backToTitle" class="primary">返回遊戲畫面</button>');$('backToTitle').onclick=close}
let gender='女',selected='f1';function creator(){show('creator');$('stage').classList.remove('station');gender=state.player.gender||'女';selected=avatars[gender].some(a=>a[0]===state.player.appearance)?state.player.appearance:avatars[gender][0][0];$('playerName').value=state.player.name||'旅人';drawAvatars()}
function drawAvatars(){ $('femaleTab').classList.toggle('selected',gender==='女');$('maleTab').classList.toggle('selected',gender==='男');$('avatarOptions').replaceChildren();avatars[gender].forEach((a,i)=>{let b=document.createElement('button');b.type='button';b.className='avatar-option'+(selected===a[0]?' selected':'');b.innerHTML=`<img src="assets/characters/${a[0]}.webp" alt=""><span>第 ${i+1} 款</span>`;b.onclick=()=>{selected=a[0];drawAvatars()};$('avatarOptions').append(b)});let a=avatars[gender].find(a=>a[0]===selected);$('avatarLarge').src=`assets/characters/${selected}_portrait.webp${selected==='f1'?'?rev=reference-framing-2':''}`}
$('femaleTab').onclick=()=>{gender='女';selected='f1';drawAvatars()};$('maleTab').onclick=()=>{gender='男';selected='m1';drawAvatars()};
$('confirmAvatar').onclick=()=>{state.player={name:$('playerName').value.trim()||'旅人',gender,appearance:selected};state.scene='S00-03';state.index=0;state.history.push({scene:'S00-02',text:`建立角色：${state.player.name}（${gender}／${selected}）`});save(true);modal('<h2>正在建立新的故事……</h2><p>歡迎來到織夢町。</p><button class="primary" id="arrive">前往風鈴車站</button>');$('arrive').onclick=()=>{close();render()}};
$('titleStart').onclick=()=>{state.scene='S00-02';state.index=0;save(true);render()};$('titleHelp').onclick=help;
function format(t){return String(t||'').replaceAll('［角色名稱］',state.player.name)}
// v3.16: one on-screen speaker on desktop and mobile; narration has no portrait.
const actorNames={'栗栗':'lili','白鈴婆婆':'grandma','婆婆':'grandma','綿音':'mianyin','墨墨':'momo','迪爾':'deer','主角':'player'};
let focusScene='';
function actorKey(name){return actorNames[name]||null}
function actorPresent(key){
 if(state.scene==='S01-08' && key==='lili' && state.index>=10)return false;
 // Debut portraits only on their exact reveal lines (including when resuming a save).
 if(key==='lili' && state.scene==='S01-01' && state.index<7)return false;
 if(key==='grandma' && state.scene==='S01-04' && state.index<15)return false;
 if(state.scene==='S01-09' && key!=='player')return false;
 return true;
}
function safeSpeaker(name){optional("立繪",()=>setSpeaker(name))}
function setSpeaker(name){
 const e=STORY[state.scene]?.[state.index];
 // A choice belongs to the player even when its prompt is narration.
 const choice=e?.type==='choice'&&!state.choiceReply;
 const raw=choice?'player':actorKey(name);
 const active=raw&&actorPresent(raw)&&!e?.hidePortrait?raw:null;
 const label=choice?(state.player?.name||'旅人'):(name==='主角'?(state.player?.name||'旅人'):name);
 $('speaker').textContent=(!choice && raw==='grandma' ? '白鈴婆婆' : label)||'';
 $('speaker').classList.toggle('hidden',!label);
 if(!/^S0[1234567]-/.test(state.scene))return;
 drawFocus(active);
}
function drawFocus(active){
 const layer=$('npcLayer'),dialogue=$('dialogue');
 const signature=(active||'none')+'|'+(state.player?.appearance||'f1');
 if(layer.dataset.cast!==signature){
   layer.dataset.cast=signature;layer.replaceChildren();
   if(active){
     const img=document.createElement('img');
     img.className='focus-actor '+active+' '+(active==='player'?'slot-right':'slot-left');
     img.src=active==='player'?'assets/characters/'+(state.player?.appearance||'f1')+'_portrait.webp':'assets/characters/'+active+'_half.webp';
     img.alt=active==='player'?(state.player?.name||'旅人'):active;
     img.onerror=()=>{if(active==='player'){img.onerror=null;img.src='assets/characters/'+(state.player?.appearance||'f1')+'.webp'}else img.remove()};
     layer.append(img);
   }
 }
 layer.classList.toggle('solo',!!active);
 layer.classList.toggle('solo-right',active==='player');
 dialogue.classList.toggle('cast-solo-left',!!active&&active!=='player');
 dialogue.classList.toggle('cast-solo-right',active==='player');
 dialogue.classList.toggle('cast-narration',!active);
 dialogue.classList.remove('cast-pair');
}
function chapterVisual(){
 if(!/^S0[1234567]-/.test(state.scene))return;
 const n=Number(state.scene.slice(-2));
 const bg=$('chapterBackdrop');
 const sceneBackgrounds={
  1:'street_day',2:'street_day',3:'street_day',4:'diner_in',
  5:'kitchen',6:'kitchen',7:'kitchen',8:'diner_out_sunset',9:'bedroom_night'
 };
 const second=state.scene.startsWith('S02-');
 const third=state.scene.startsWith('S03-');
 const scene3={1:'diner_in',2:'plaza_memory',3:'photo',4:'photo',5:'photo_exterior',6:'photo_sunset',7:'diner_in_night',8:'bedroom_night'};
 const scene2={1:'diner_in',2:'street_day',3:'sewing',4:'sewing',5:'sewing',6:'diner_in_sunset',7:'diner_out_night',8:'bedroom_night'};
 const fourth=state.scene.startsWith('S04-');
 const scene4={1:'diner_in',2:'street_day',3:state.index>=27?'station_cargo':'station',4:'station_cargo',5:'station_waiting',6:state.index>=5?'lantern_stop':'train_day',7:state.index<2?'train_sunset':'station_night',8:'diner_in_night',9:'bedroom_night'};
 const fifth=state.scene.startsWith('S05-');
 const scene5={1:state.index===0?'bedroom':'diner_in',2:'diner_in',3:state.index<2?'diner_out':'diner_in',4:'diner_yard',5:state.index<5?'diner_yard':state.index===STORY[state.scene].length-1?'street_day':'sewing',6:state.index>=16?'diner_in':'diner_backdoor',7:state.index===STORY[state.scene].length-1?'diner_in_night':'diner_in_sunset',8:'bedroom_night'};
 const scene6={1:state.index===STORY[state.scene].length-1?'train_day':'diner_in',2:'festival_entrance',3:'festival_rest',4:'festival_frame',5:'festival_view',6:'festival_wall'};
 const scene7={1:'diner_in',2:'diner_in',3:'diner_yard',4:'diner_yard_sunset',5:'dream_room',6:state.index<4?'real_room':state.index<9?'real_living':'real_kitchen'};
 const sceneKey=state.scene.startsWith('S07-')?scene7[n]:state.scene.startsWith('S06-')?scene6[n]:fifth?scene5[n]:fourth?(n===2&&state.index===STORY[state.scene].length-1?'station':n===7&&state.index===STORY[state.scene].length-1?'street_night':scene4[n]):third?(n===5&&state.index>=9&&Number.isInteger(state.photoChoice)?['photo_exterior','plaza_memory','street_day'][state.photoChoice]:n===6&&state.index===STORY['S03-06'].length-1?'street_sunset':n===2&&state.index===STORY['S03-02'].length-1?'photo_exterior':scene3[n]||'street_day'):second?(n===1&&state.index===0?'bedroom':scene2[n]||'street_day'):(n===3&&state.index>=16?'diner_out':sceneBackgrounds[n]||'street_day');
 const chapter=Number(state.scene.slice(1,3));
 const music=({0:1,1:2,2:2,3:3,4:2,5:3,6:4,7:4})[chapter]??1;
 safeMusic(music);
 bg.className='scene-'+sceneKey;
 const cloud=$('chapterCloud');
 const cloudVisible=fourth&&['station','station_night'].includes(sceneKey)&&(n===2||n===3||n===4||n===5||n===7);
 cloud.className='cloud-actor '+(cloudVisible?(n===3&&state.index===0?'chew':n===3&&state.index>=5?'sleep':'idle'):'hidden');

 bg.style.backgroundImage=sceneKey==='station'?'url("assets/station/station_no_cloud.jpg")':`url("assets/scenes/${sceneKey}.webp")`;
 bg.style.backgroundPosition='center center';
 // Dedicated time-of-day illustrations.
 bg.style.filter='none';bg.style.backgroundColor='';
 if(focusScene!==state.scene){focusScene=state.scene;$('npcLayer').dataset.cast='';$('npcLayer').replaceChildren()}
 // No Mianyin portrait during Lili's introduction outside the sewing shop.
}

function complete(){
 pending=null;
 const chapter=state.scene.startsWith('S07-')?7:state.scene.startsWith('S06-')?6:state.scene.startsWith('S05-')?5:state.scene.startsWith('S04-')?4:state.scene.startsWith('S03-')?3:state.scene.startsWith('S02-')?2:1;
 const n=state.scene==='S00-03'?0:Number(state.scene.slice(-2));
 const finalScene=chapter===7?7:chapter===6?6:chapter===1||chapter===4?9:8;
 if(state.scene==='S00-03'){mark(0);if(replay){state.finished=true;save(true);menu();chapterMenu();return}}
 if(n<finalScene){state.scene='S0'+chapter+'-'+String(n+1).padStart(2,'0');state.index=0;state.choiceReply=null;state.finished=false;save(true);render();return}
 mark(chapter);state.finished=true;save(true);show(null);
 if(chapter===1){
  modal('<h2>CHAPTER 01 CLEAR</h2><h3>一碗有點奇怪的炒飯</h3><p>今天認識了栗栗與白鈴婆婆。</p><p>在織夢町的第一天，比想像中還要熱鬧。</p><p>明天會發生什麼事呢？</p><button id="startNext" class="primary">開始第二章</button><button id="backMenu">返回主選單</button>');
 }else if(chapter===2){
  modal('<h2>CHAPTER 02 CLEAR</h2><h3>一頂淡紫色的帽子</h3><p>今天認識了綿音，幫白鈴婆婆完成了一頂淡紫色的帽子。</p><p>大家一起幫忙製作，最後讓婆婆戴上了合身的帽子。</p><p>明天，也許可以再去看看其他地方。</p><button id="startNext" class="primary">開始第三章</button><button id="backMenu">返回主選單</button>');
 }else if(chapter===3){
  modal('<h2>CHAPTER 03 CLEAR</h2><h3>留在照片裡的時光</h3><p>今天認識了留影館的墨墨，並幫忙整理了散亂的舊照片。</p><p>栗栗負責把照片送去回憶牆。</p><p>婆婆終於找回了珍藏的回憶，大家也一起拍下新的合照，留下今天的美好時光。</p><button id="startNext" class="primary">開始第四章</button><button id="backMenu">返回主選單</button>');
 }else if(chapter===4){
 modal('<h2>CHAPTER 04 CLEAR</h2><h3>午後的送貨列車</h3><p>今天再次見到了車站的白雲，也認識了山羊妖列車長迪爾。</p><p>和栗栗一起整理月台貨箱，意外搭上了前往千燈坡的送貨列車。</p><p>沿途的風景與夕陽下的返程，成了今天難忘的回憶。</p><button id="startNext" class="primary">開始第五章</button><button id="backMenu">返回主選單</button>');
 }else if(chapter===5){
 modal('<h2>CHAPTER 05 CLEAR</h2><h3>消失的木杖</h3><p>陪白鈴婆婆整理小食堂、聽她說起往事，也找回了那支舊木杖。</p><p>捨不得丟下，是因為它已經陪伴了很久。</p><button id="startNext" class="primary">開始第六章</button><button id="backMenu">返回主選單</button>');
 }
 else if(chapter===6){modal('<h2>CHAPTER 06 CLEAR</h2><h3>點燈的夜晚</h3><p>千燈坡終於亮了起來。</p><p>這一夜成了最珍貴的回憶。</p><button id="startNext" class="primary">開始終章</button><button id="backMenu">返回主選單</button>');}
 else{modal('<h2>THE END</h2><p>夢醒之前Ⅱ：織夢町的來客</p><button id="backMenu" class="primary">返回主選單</button>');}
 const cb=document.createElement('button');cb.textContent='章節選擇';cb.onclick=chapterMenu;$('modalContent').append(cb);if(replay&&chapter<7){$('startNext').textContent='結束重玩';$('startNext').onclick=menu;}else if(chapter<7)$('startNext').onclick=()=>{close();state.scene='S0'+(chapter+1)+'-01';state.index=0;state.finished=false;state.choiceReply=null;save(true);render()};
 $('backMenu').onclick=()=>{close();menu()};
}

function credits(){
 safeMusic(4);show(null);
 const pics=Array.from({length:6},(_,i)=>`assets/recaps/chapter${i+1}.webp`);
 const lines=["ORIGINAL CONCEPT & CREATIVE DIRECTION\n原案・創作統籌\n巡珀斯泊工作室（Shrimpossible Studio）", "STORY & SCENARIO\n故事・劇本\n巡珀斯泊工作室 × ChatGPT 協作", "CHARACTER DESIGN & ART\n角色設計・美術\nChatGPT 生成／巡珀斯泊工作室監修", "PROGRAMMING\n程式開發\nChatGPT 生成／巡珀斯泊工作室測試與調整", "MUSIC & SOUND EFFECTS\n音樂・音效\nGemini（Google）", "AI PRODUCTION TOOLS\nAI 製作工具\nChatGPT（OpenAI）\nGemini（Google）", "SPECIAL THANKS\n獻給那些曾經陪伴我們的人。", "THE END"];
 const durations=[7000,7000,7000,7000,7000,10000,4500,4500];
 modal('<div id="endingCredits" tabindex="0"><div id="creditPictures"></div><div id="creditText"></div></div>');
 const panel=$('endingCredits'), pictures=$('creditPictures'), caption=$('creditText');
 const images=pics.map(src=>{const img=new Image();img.alt='';img.src=src;pictures.append(img);return img});
 creditsActive=true;$('closeModal').classList.add('hidden');
 let i=0;
 function step(){
  if(i>=lines.length){creditsActive=false;$('closeModal').classList.remove('hidden');state.index=1;complete();return;}
  images.forEach((img,j)=>img.classList.toggle('visible',j===i));
  caption.classList.toggle('final-credit',i>=6);
  caption.textContent=lines[i];
  if(i===7)safeMusic(0);
  const delay=durations[i++];setTimeout(step,delay);
 }
 panel.focus();step();
}

function history(){modal('<h2>對話紀錄</h2><div style="max-height:50vh;overflow:auto">'+(state.history.length?state.history.map(h=>`<p><small>${escape(h.scene)}</small><br>${escape(h.text)}</p>`).join(''):'<p>目前沒有對話紀錄。</p>')+'</div>')}
$('musicBtn').onclick=musicSettings;$('musicMenuBtn').onclick=musicSettings;$('chapterBtn').onclick=chapterMenu;$('galleryBtn').onclick=()=>gallery();$('replayBtn').onclick=()=>{const v=read(REPLAY);if(valid(v)){replay=true;state=v;pending=null;render()}};$('newBtn').onclick=begin;$('continueBtn').onclick=()=>{let v=load();if(v){replay=false;pending=null;state=v;if(state.finished&&state.scene==='S00-03'){state.finished=false;complete()}else if(state.finished)complete();else render()}};$('nextBtn').onclick=next;$('saveBtn').onclick=()=>{if(!$('mainMenu').classList.contains('hidden'))return;save()};$('menuBtn').onclick=menu;$('logBtn').onclick=history;$('closeModal').onclick=()=>{if(state.finished&&$('dialogue').classList.contains('hidden')&&$('mainMenu').classList.contains('hidden'))menu();else close()};$('modal').onclick=e=>{if(e.target===$('modal'))close()};document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();return}if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target.tagName))return;if((e.key==='Enter'||e.key===' ')&&!$('dialogue').classList.contains('hidden')){e.preventDefault();next()}});menu();
})();

/* v1.4: keep overlay actors registered to the original station painting
   regardless of portrait / landscape viewport and browser chrome resizing. */
(function alignStationActors(){
 const art=document.querySelector('.station-art');
 if(!art)return;
 const imageWidth=1672,imageHeight=941;
 function update(){
   const box=$('stage').getBoundingClientRect();
   if(!box.width||!box.height)return;
   const scale=Math.max(box.width/imageWidth,box.height/imageHeight);
   const w=imageWidth*scale,h=imageHeight*scale;
   art.style.setProperty('--station-w',w+'px');
   art.style.setProperty('--station-h',h+'px');
   art.style.setProperty('--station-x',(box.width-w)/2+'px');
   art.style.setProperty('--station-y',(box.height-h)/2+'px');
   for(const key of ['w','h','x','y']) $('chapterArt').style.setProperty('--station-'+key,art.style.getPropertyValue('--station-'+key));
 }
 const ro=new ResizeObserver(update);ro.observe($('stage'));
 window.addEventListener('orientationchange',()=>requestAnimationFrame(update));
 window.addEventListener('resize',update);
 update();
})();
