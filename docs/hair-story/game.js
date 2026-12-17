const $=s=>document.querySelector(s),dlg=$('dialog'),nav=$('nav'),line=$('#line'),hud=$('#hud')
const services=['洗頭','剪髮','染髮','燙髮','造型','護髮'] 
const requests=[['洗頭，先去油再洗淨','做兩遍洗髮，洗去運動後的油汗'],['剪到及肩','剪成短髮'],['染成蜂蜜棕','染成莓果粉','染成深海藍'],['燙成直髮','燙成捲髮'],['做自然造型','做蓬鬆造型'],['用潤髮乳護髮','做護髮膜護理']]
const randomIndex=n=>Math.floor(Math.random()*n)
function shuffle(list){
 for(let i=list.length-1;i>0;i--){const j=randomIndex(i+1);[list[i],list[j]]=[list[j],list[i]]}
 return list
}
function appointment(){
 if(S.order)return S.order
 if(!S.queue?.length){
 S.queue=shuffle([0,1,2,3,4,5])
 if(S.queue[0]===S.previous)[S.queue[0],S.queue[1]]=[S.queue[1],S.queue[0]]
 }
 if(!S.visitors?.length)S.visitors=shuffle([0,2,4]).flatMap((v,i)=>shuffle([v,v+1]))
 const k=S.queue.shift()
 S.order={k,id:S.visitors.shift(),pick:randomIndex(requests[k].length),age:19+randomIndex(32)}
 return S.order
}
const storeItems=['銀刃剪刀','微風吹風機','紫絨座椅','水藍洗頭台','雙丸子造型','薰衣草髮色','櫻花壁紙','綠植組','粉色制服','擴建側廳']
const key='hair-story.1',local=location.origin==='http://127.0.0.1:8771'
let S,G,mode='title',pos=[153,139],dest=pos,guest=[195,221],route=[],generation=0,toastTimer,audio,beat=0,volume=.12
const owned=i=>S?.items.includes(i),level=()=>1+Math.floor(S.xp/100)
function el(p,tag,text=''){let a=document.createElement(tag);a.textContent=text;p.append(a);return a}
function btn(p,text,fn,cls=''){let a=el(p,'button',text);a.className=cls;a.onclick=()=>{sound();fn()};return a}
function row(p=dlg,cls='row'){let a=el(p,'div');a.className=cls;return a}
function info(text,p=dlg){return el(p,'p',text)}
function field(label,value){let a=el(el(dlg,'label',label),'input');a.value=value;a.maxLength=12;return a}
function popup(title,back=false){dlg.replaceChildren();el(dlg,'h2',title);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;if(back)btn(dlg,'返回店裡',closePanel)}
function closePanel(){dlg.close();dlg.replaceChildren()}
dlg.oncancel=e=>{e.preventDefault();if(mode==='shop'||mode==='title')closePanel()}
function tell(msg){let a=$('#toast');a.textContent=msg;a.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>a.hidden=true,2200)}
function sound(f=560,d=.07,type='triangle'){
 if(!volume)return
 audio??=new AudioContext()
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.type=type;osc.frequency.value=f;gain.gain.setValueAtTime(volume*.38,audio.currentTime)
 gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+d)
 osc.connect(gain).connect(audio.destination);osc.start();osc.stop(audio.currentTime+d)
}
setInterval(()=>{if(audio&&S&&S.music&&!document.hidden)sound([330,392,494,392,294,370,440,370,262,330,392,494,294,440,370,330][beat++%16],.4,'sine')},420)
function save(){S.volume=volume;try{localStorage.setItem(key,JSON.stringify(S))}catch{tell('瀏覽器無法儲存，請先開啟儲存權限')}}
function load(){try{const s=JSON.parse(localStorage.getItem(key));return s?.items&&s.day?s:null}catch{return null}}
function title(){
 stopAI();generation++;mode='title';S=G=null;route=[];closePanel();$('#logo').hidden=false
 hud.textContent='日光小鎮　／　我的像素沙龍';line.textContent='從第一位客人開始，經營自己的美髮店。'
 nav.replaceChildren()
 btn(nav,'新遊戲',()=>{if(!load()||confirm('新遊戲會取代舊存檔，確定嗎？'))create()},'primary')
 if(load())btn(nav,'繼續遊戲',()=>start(load()))
 btn(nav,'玩法說明',help)
}
function create(){
 popup('歡迎來到日光小鎮')
 const a=field('你的名字','小葵'),b=field('美髮店名稱','晴日髮廊')
 info('選擇設計師');let pick=0,q=row()
 for(let i=0;i<4;i++){
 let h=btn(q,'',()=>{pick=i;[...q.children].forEach((x,j)=>x.className=i===j?'selected':'')},i?'':'selected')
 h.append(portrait(i,i,"",true));h.ariaLabel='角色'+(i+1)}
 info(local?'本機使用 Gemma 3 4B，可在設定關閉。':'預設離線遊玩。設定中可選用瀏覽器 AI。')
 btn(dlg,'開始營業',()=>start({name:a.value.trim()||'小葵',shop:b.value.trim()||'晴日髮廊',pick,day:1,total:0,num:0,money:200,income:0,xp:0,rep:0,sum:0,right:0,items:[],cards:[],perfect:0,ai:local,music:true,volume:.12}),'primary')
 btn(dlg,'返回',title)
}
function help(){
 popup('新手手冊')
 info('點地板移動，點等候區的客人或「接待」開始。詢問需求，選好工具後，用手指或滑鼠在頭髮上操作。看上方進度補齊沒做完的位置。洗頭要搓洗、沖水各兩次。')
 info('每日三位客人，最後一位有特別要求。答對題目收集圖鑑，集滿三顆心可發現隱藏成就。店內設備可以點選。')
 info('每位客人結帳後存檔，中途離開從本次接待前繼續。金額、耐心與愛心均為遊戲設定。')
 btn(dlg,'知道了',closePanel)
}
function start(s){
 S=s;volume=S.volume;$('#logo').hidden=true;closePanel();pos=[151,136];dest=pos
 if(S.num>=3)summary();else enter()
}
function bar(msg){
 hud.replaceChildren()
 for(const text of [S.shop+'　日 '+S.day,'Lv.'+level()+'　經驗 '+S.xp%100+'/100','金幣 '+S.money,'人氣 '+S.rep,aiLabel()])el(hud,'span',text)
 line.textContent=msg
 nav.replaceChildren()
 ;[['接待',consult],['商店',shop],['圖鑑',book],['任務',stats],['手冊',help],['設定',settings]].forEach(([name,fn],i)=>{
 const a=btn(nav,name,fn,i?'':'primary');a.prepend(icon(i))})
}
function enter(){
 if(busy)stopAI();mode='shop';closePanel();generation++
 const {k,id,pick,age}=appointment(),special=S.num===2
 save()
 G={k,request:k,target:pick,special,male:!!(id%2),name:['小夏','阿森','梨花','浩宇','安安','小光'][id],age,job:['舞者','攝影師','花藝師','插畫家','咖啡師','編輯'][id],nature:['活潑','慢熟','開朗','細心','直率','溫柔'][id],quality:id%3?'細軟直髮':'粗硬捲髮',scalp:id%3?'容易出油':'偏乾',history:id>2?'曾染髮':'沒有染燙',budget:special?230:150,want:requests[k][pick],need:special?'明天要拍照，請留意我想要的效果':'想在家輕鬆整理',patience:100,sat:0,n:[0,2,1,0,2,1][id],style:[0,4,2,5,3,1][id],card:cardFor(k),errors:0}
 guest=[195,222];route=[[195,151],[54,151],[54,142]]
 bar('第 '+(S.num+1)+' / 3 位　'+(special?'特別來賓！':'')+'客人來了，點「接待」聽聽需求。')
 if(S.ai)prepare(G)
}
function frame(ms){
 t=ms/1000;c=ctx;scene(owned)
 function move(a,b){let d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<1.6)return false
 for(let i=0;i<2;i++)a[i]+=(b[i]-a[i])/d*1.55
 return true}
 if(!S){person(55,142,2,3,'好');person(120,118,2,4);person(175,153,0,0,'忙',false,0,true);person(322,158,1,1,'',false,2)}
 else{
 if(route.length&&!move(guest,route[0]))route.shift()
 if(G){
 person(...guest,G.n,G.style,G.mood||'',!!route.length,G.male?2:1)
 if(mode==='shop'&&!route.length){let y=guest[1]-57+Math.round(Math.sin(t*4)*2);box(guest[0]-6,y,13,15,light);r(guest[0]-1,y+3,3,5,edge);r(guest[0]-1,y+10,3,2,edge)}}
 let walking=move(pos,dest)
 person(...pos,owned(5)?5:S.pick,owned(4)?2:S.pick,mode==='work'?'忙':'',walking,owned(8)?1:S.pick,true)
 }
 requestAnimationFrame(frame)
}
room.onclick=e=>{
 if(!S||mode!=='shop')return
 const a=room.getBoundingClientRect(),x=(e.clientX-a.left)*384/a.width,y=(e.clientY-a.top)*216/a.height
 dest=[x,Math.max(94,y)]
 if(Math.hypot(x-guest[0],y-guest[1]+18)<28||x<88&&y>106&&y<151)consult()
 else if(x<80&&y<95)book()
 else if(x>90&&x<160&&y>155)stats()
 else if(y<119||x>300&&y>155||x>235&&x<274&&y>145)shop()
}
function consult(){
 if(mode!=='shop')return
 const g=G
 popup((g.special?'特別來賓　':'')+g.name+(g.male?' 先生':' 女士')+'　'+g.age+' 歲')
 let a=row();a.append(portrait(g.n,g.style,'',false,g.male?2:1))
 info(g.nature+'的'+g.job+'　預算 '+g.budget+' 金幣',a)
 info([g.quality,g.scalp,g.history,'耐心 '+g.patience].join(' ／ '))
 if(!g.asked){
 btn(dlg,'請問今天要做什麼項目呢？',()=>{g.asked=true;consult()},'primary')
 btn(dlg,'回到店裡',closePanel)
 return
 }
 info('設計師：「請問今天要做什麼項目呢？」')
 info((g.ai?(local?'AI 客人　':'AI 情境　'):'離線劇情　')+'「'+(g.story||'今天來換個心情。')+'我想'+g.want+'。」')
 info(g.need)
 info('請選擇服務')
 const list=row(dlg,'grid')
 services.forEach((s,i)=>btn(list,s,()=>{
 if(i!==g.k){g.question='';g.card=cardFor(i)}
 g.k=i
 mode='work';closePanel();g.mood='';let x=[345,120,336,268,194,120][i],y=i===2?163:118
 route=[[54,147],[x,147],[x,y]];dest=[x-24,y+11]
 nav.replaceChildren();line.textContent='正在前往'+s+'區…'
 let id=setInterval(()=>{if(!route.length){clearInterval(id);mini()}},50)
 }))
 btn(dlg,'回到店裡',closePanel)
}
function shop(){
 popup('小鎮商店　'+S.money+' 金幣',true);info('剪刀與吹風機讓剪髮與造型各多收 15 金幣，擴建增加座位與每單 20 金幣。其他購入後立即換裝。')
 const list=row(dlg,'grid')
 storeItems.forEach((s,i)=>{
 let price=i===9?900:80+i*25
 const a=btn(list,s+(owned(i)?' ✓':' '+price),()=>{
 S.money-=price;S.items.push(i);save();bar('店裡多了'+s+'！');shop()})
 a.disabled=owned(i)||price>S.money})
}
function stats(){
 popup(S.name+' 的設計師日誌',true)
 info(['美髮助理','初級設計師','專業設計師','明星設計師','沙龍店長','美髮大師'][[5,10,15,20,30].filter(v=>v<=level()).length]+'　Lv.'+level())
 info('服務 '+S.total+' 位　滿意度 '+Math.round(S.sum/(S.total||1))+'%　知識值 '+S.right*10)
 info('今日收入 '+S.income+'　每日任務 '+S.num+'/3 位，完成獎勵 60 金幣。')
 info('成就　'+(S.total?'初次接待':'尚未開店')+' ／ '+(S.perfect?'零失誤之星':'隱藏成就 ？')+' ／ '+(S.cards.length===10?'知識達人':'收集全圖鑑'))
}
function settings(){
 popup('遊戲設定',true)
 let v=field('音量','');v.type='range';v.min=0;v.max=100;v.value=volume*100;v.oninput=()=>{volume=v.value/100;save()}
 btn(dlg,S.music?'關閉音樂':'開啟音樂',()=>{S.music=!S.music;save();settings()})
 info(local?'本機 Ollama / Gemma 3 4B':'選用 Qwen2.5 0.5B，首次下載數百 MB，建議使用電腦及 Wi-Fi。運算較慢時仍可玩離線內容。')
 btn(dlg,S.ai?'停用 AI':'啟用 AI',()=>{S.ai=!S.ai;save();if(!S.ai)stopAI();enter()})
 btn(dlg,'AI 操作紀錄',logs)
 btn(dlg,'回標題',title)
 btn(dlg,'刪除存檔',()=>{if(confirm('確定永久刪除存檔？')){localStorage.removeItem(key);title()}})
}
function finish(){
 const g=G
 g.sat=g.hearts===3?100:70
 const bonus=(g.k===1&&owned(0)||g.k===4&&owned(1))?15:0
 const cash=bonus+Math.round(g.budget*g.sat/100)+(owned(9)?20:0)+(S.num===2?60:0)
 const before=level()
 S.previous=g.request;S.order=null;S.money+=cash;S.income+=cash;S.num++;S.total++;S.xp+=Math.round(g.sat*.65);S.rep+=Math.floor(g.sat/15);S.sum+=g.sat
 if(g.sat===100)S.perfect++
 if(g.correct){S.right++;if(!S.cards.includes(g.card))S.cards.push(g.card)}
 save();mode='result'
 popup(g.sat>=75?'今天的造型完成了':'這次還可以更好')
 dlg.append(portrait(g.n,g.style,g.mood,false,g.male?2:1))
 info(g.result+'　'+g.hearts+' / 3 顆心　收入 +'+cash+(S.num===3?'（含每日任務）':''))
 info((g.correct?'獲得圖鑑卡　'+cards[g.card][1]:'下回再挑戰知識卡')+(level()>before?'　升級！Lv.'+level():''))
 sound(988,.3);if(level()>before){dlg.querySelector('h2').animate([{transform:'scale(.85)'},{transform:'scale(1.05)'},{transform:'scale(1)'}],600);setTimeout(()=>sound(1318,.5),180)}
 const p=info('離線評語　'+(g.sat>=75?'正合我意，下次見！':'下次請再確認我的需求。'))
 ask('服務評價','你是客人，做了'+services[g.k]+'，滿意度'+g.sat+'/100，成品為'+g.result+'。用一句口語評價服務。').then(a=>{if(a)p.textContent='AI 評語　'+a})
 btn(dlg,'到櫃台結帳',()=>{
 closePanel();route=[[guest[0],145],[129,145],[129,195],[195,195],[195,245]];dest=[102,193];line.textContent='客人正在結帳，謝謝光臨！'
 let id=setInterval(()=>{if(!route.length){clearInterval(id);S.num===3?summary():enter()}},60)
 },'primary')
 btn(dlg,'查看 AI 紀錄',()=>logs(true))
}
function summary(){
 mode='summary';G=null;popup('第 '+S.day+' 天　打烊了')
 info('接待 3 位客人　收入 '+S.income+' 金幣（含任務獎勵 60）')
 info('累計人氣 '+S.rep+'　圖鑑 '+S.cards.length+'/10')
 const a=info('離線提醒　明天開店前可以回顧圖鑑。')
 ask('每日建議','今日收入'+S.income+'金幣，累計答對'+S.right+'/'+S.total+'。只從回顧圖鑑、練習操作、選購剪刀中選一個，給店長一句建議。').then(v=>{if(v&&/圖鑑|練習|剪刀/.test(v))a.textContent='AI 店長筆記　'+v})
 btn(dlg,'開始下一天',()=>{S.day++;S.income=0;S.num=0;enter()},'primary')
}
title();requestAnimationFrame(frame)
