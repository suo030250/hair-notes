// Seven sections, painted at the native pixel resolution. No timer or gesture penalties.
const dyeColors=[1,3,4]
const choices=[[],['及肩','短髮'],['蜂蜜棕','莓果粉','深海藍'],['直髮','捲髮'],['自然','蓬鬆'],['潤髮乳','護髮膜']]
const stages=[
 [['第一遍・去油','在髮絲上來回搓洗，讓泡泡帶走油脂。'],['第一遍・沖水','橫向滑過頭髮，把第一遍泡泡沖掉。'],['第二遍・清潔','再搓洗一次，讓泡泡覆蓋整頭。'],['第二遍・沖淨','滑過所有泡泡，把頭髮沖乾淨。']],
 [['修剪','沿白色虛線拖動剪刀，逐束剪短。'],['梳理','拖動梳子，把髮尾梳齊。']],
 [['刷染','上下拖動染刷，刷滿髮根到髮尾。'],['顯色','滑過頭髮，沖掉表面的顏料。']],
 [['塑形','從髮尾往上拖動髮捲，或沿髮束拉直。'],['整理','滑過髮束，鬆開工具。']],
 [['吹乾','拖動吹風機，吹乾水滴。'],['定型','把圓梳從髮尾往上帶，完成造型。']],
 [['塗抹','拖動手指，將產品均勻抹在髮絲上。'],['沖淨','滑過髮絲把產品沖淨，恢復光澤。']]
]
function mini(){
 const g=G,k=g.k
 let pick=k===0?0:null,stage=0,held=false,prev=null,cursor=null,ready=false
 const fill=Array(7).fill(0),last=Array(7).fill(null)
 const complete=()=>fill.every(n=>n===1)
 const cut=()=>pick?74:93
 const length=()=>k===1?109:g.male?83:107
 const end=j=>k===1&&pick!==null&&(stage||fill[j])?cut():length()
 line.textContent=g.name+'　／　'+services[k]+'服務中'
 popup(services[k]+'　•　'+g.name)
 el(dlg,'small','客人希望'+g.want)
 const hint=info(''),canvas=el(dlg,'canvas')
 canvas.id='work';canvas.width=180;canvas.height=128
 const meter=el(dlg,'progress');meter.max=7;meter.value=0;meter.ariaLabel='已完成髮束'
 const controls=row(),status=info('')
 status.setAttribute('role','status')
 function draw(){
 const old=c;c=canvas.getContext('2d')
 studio(g,k,stage,pick,fill,end,cut,last)
 if(cursor)tool(k,stage,cursor.x,cursor.y,pick)
 c=old
 }
 function setup(){
 controls.replaceChildren();fill.fill(0);last.fill(null);ready=false
 meter.value=0;meter.hidden=pick===null
 dlg.querySelector('h2').textContent=services[k]+'　'+(pick===null?'選擇效果':stages[k][stage][0])
 hint.textContent=pick===null?['','選好長度，再沿虛線修剪。','挑一款髮色，再動手刷染。','選擇直髮或捲髮。','選好蓬度，再用吹風機整理。','選擇想用的護髮產品。'][k]:stages[k][stage][1]
 if(k===3&&stage===0&&pick!==null)hint.textContent=pick?'從髮尾往上捲，讓每一束都捲起來。':'從上往下拖動直髮夾，拉直每束頭髮。'
 canvas.ariaLabel=hint.textContent
 status.textContent=pick===null?'':(k===0?'本店遊戲流程，實際洗髮次數依需要調整。':'可分次操作，補齊上方未亮的髮束。')
 if(pick===null)choices[k].forEach((v,i)=>{
 const b=btn(controls,v,()=>{pick=i;setup()})
 if(k===2)b.prepend(picture(14,14,1,()=>dot(7,7,6,hair[dyeColors[i]])))
 })
 if(!stage)btn(controls,'重選服務',()=>{mode='shop';g.k=g.request;g.card=cardFor(g.k);bar('請選擇今天的服務。');consult()})
 draw()
 }
 function progress(){
 meter.value=fill.reduce((a,b)=>a+b,0)
 if(complete()&&!ready){
 ready=true;sound(890,.16)
 status.textContent=stages[k][stage][0]+'完成！'
 controls.replaceChildren()
 const final=stage===stages[k].length-1
 const advance=()=>{
 if(!ready)return
 ready=false
 if(final){finishService(g,pick);return}
 stage++;setup()
 }
 const next=btn(controls,final?'完成服務':'下一步・'+stages[k][stage+1][0],advance,'primary')
 next.addEventListener('touchend',e=>{e.preventDefault();advance()},{passive:false})
 if(!held)next.scrollIntoView({block:'nearest'})
 }
 draw()
 }
 function stroke(x,y){
 const j=Math.floor((x-41)/14)
 if(j<0||j>6||y<16||y>length()+6||fill[j]===1)return
 const f=(y-24)/(length()-24)
 if(k===0&&stage%2===0){
 if(last[j]===null||Math.abs(y-last[j].y)>=6||Math.abs(x-last[j].x)>=5){
 fill[j]=Math.min(1,fill[j]+.25);last[j]={x,y}
 }
 }else if(k===1&&!stage){
 if(Math.abs(y-cut())<13){fill[j]=1;sound(1170,.045,'square')}
 }else if(!stage&&(k===2||k===5)){
 const bit=1<<Math.min(2,Math.max(0,Math.floor(f*3)))
 last[j]=(last[j]||0)|bit;fill[j]=[1,2,4].filter(b=>last[j]&b).length/3
 }else if((k===3&&!stage)||(k===4&&stage)){
 const pos=k===3&&!pick?f:1-f
 if(pos<.39)fill[j]=.4
 else if(fill[j]&&pos>.61)fill[j]=1
 }else fill[j]=1
 }
 function move(e){
 if(!held||ready||pick===null)return
 const a=canvas.getBoundingClientRect(),x=(e.clientX-a.left)*180/a.width,y=(e.clientY-a.top)*128/a.height
 cursor={x,y}
 const start=prev||cursor,steps=Math.max(1,Math.ceil(Math.hypot(x-start.x,y-start.y)/2))
 for(let u=1;u<=steps;u++)stroke(start.x+(x-start.x)*u/steps,start.y+(y-start.y)*u/steps)
 prev=cursor;progress()
 }
 canvas.onpointerdown=e=>{
 if(pick===null||held||ready)return
 canvas.setPointerCapture(e.pointerId);held=true;prev=null
 if(k===4&&!stage)sound(140,.25,'sawtooth')
 move(e)
 }
 canvas.onpointermove=move
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{held=false;cursor=prev=null;draw()}
 setup()
}
function finishService(g,pick){
 const k=g.k
 g.hearts=k===g.request&&(k===0||pick===g.target)?3:2
 g.result=k===0?'兩遍洗淨':choices[k][pick]
 if(k===2)g.n=dyeColors[pick]
 if(k===1||k===3||k===4)g.style=k===1?(pick?1:0):(pick?3:0)
 g.mood=g.hearts===3?'好':'氣'
 line.textContent=services[k]+'完成　'+g.result
 quiz()
}
function tool(k,stage,x,y,pick){
 if(k===1&&!stage){c.drawImage(icon(0),x-10,y-8);return}
 if(k===4&&!stage){box(x+4,y-7,23,14,pink);box(x+17,y+4,7,14,pink);box(x-1,y-4,10,8,deep);for(let j of [-4,0,4])r(x-13,y+j,10,1,'white');return}
 if(!stage&&k===2){box(x-2,y-20,5,18,deep);box(x-7,y-7,15,10,hair[dyeColors[pick]]);return}
 if((k===0&&stage%2)||stage&&[2,5].includes(k)){box(x-9,y-12,19,6,deep);for(let j=-6;j<=6;j+=4)r(x+j,y-5,2,11,'#98eaff');return}
 box(x-10,y-4,21,5,light);for(let j=-8;j<=8;j+=3)r(x+j,y,1,6,cream)
}
function studio(g,k,stage,pick,fill,end,cut,last){
 const colors=[['#3e2530','#613732','#854939','#b96e4e','#f1ad74'],['#64372c','#a35632','#d68646','#f6b968','#ffe6a5'],['#201f35','#373049','#53435c','#82617c','#c39ca2'],['#632d47','#963856','#c85675','#e98898','#ffbcc0'],['#1d304b','#254f68','#377b91','#67b6be','#baf5df']]
 const base=colors[g.n]||colors[0],tint=colors[dyeColors[pick]]
 r(0,0,180,128,'#ebba8c')
 for(let i=0;i<180;i+=8)r(i,0,3,122,'#f7d6ab')
 box(8,0,164,103,wood);box(12,2,156,97,cream);box(15,4,150,91,'#9dcec8')
 for(let i=0;i<30;i++){r(16+i,37-i,1,6,'#d4e8d9');r(134+i,60-i,1,10,'#c1ded0')}
 for(let x of [10,169])for(let y=9;y<95;y+=15){dot(x,y,4,wood);dot(x,y,3,light);dot(x,y,2,'#fffbe1')}
 desk(0,96,180);plant(17,95);bottle(29,82,2);bottle(148,82,0);bottle(157,80,1)
 box(30,91,120,45,'#884941');box(32,94,116,40,'#bf6d5d')
 for(let y=75;y<128;y++){const w=Math.min(54,16+(y-75)*1.3);r(90-w,y,w*2,1,deep);r(92-w,y,w*2-4,1,y%13===0?'#86afa4':'#71988c')}
 box(75,59,30,30,'#d8906c');box(68,86,44,7,cream)
 // Overlapping tapered locks, with a curved band of reflected light.
 for(let i=0;i<98;i++){
 const x=41+i,j=Math.floor(i/14),p=fill[j],v=(i-48.5)/49
 const top=13+Math.round(30*(1-Math.sqrt(1-v*v)))
 const bottom=end(j)+Math.round(4*(1-v*v)-2*Math.cos(i*.45))
 const lifted=k===4&&pick===1&&stage&&p===1
 const curled=k===3&&pick===1&&stage&&p===1
 const wet=(k===0&&stage<3)||(k===4&&!stage&&!p)
 const gloss=(k===5&&stage&&p)||(k===0&&stage===3&&p)
 for(let y=top-(lifted?7:0);y<bottom;y++){
 const ratio=Math.max(0,(y-top)/(bottom-top))
 const wave=curled?5*Math.sin(y*.24):k===3&&pick===0&&stage&&p===1?0:Math.sin(y*.076)*1.6
 const dx=v*(wave+ratio*(lifted?7:2))
 const lock=i+Math.round(3*v*Math.cos(y*.067)+Math.sin(y*.09+j))
 const streak=lock%11
 const band=y-37+Math.round(v*v*12)+Math.floor(Math.sin(i*.4)*2)
 let shade=streak<2?1:streak===3||streak===6?3:2
 if(y<top+3||y>=bottom-3||i===0||i===97)shade=0
 else if(band>=0&&band<(gloss?13:8)&&streak>1)shade=streak<6?4:3
 else if(ratio>.8||wet)shade=Math.max(1,shade-1)
 if(gloss&&y>60&&y<66&&streak>1)shade=4
 
 const segment=Math.min(2,Math.max(0,Math.floor((y-24)/((g.male?83:107)-24)*3)))
 const painted=stage||p===1||(k===2&&(last[j]&(1<<segment)))
 const palette=k===2&&painted?tint:base
 r(x+dx,y,2,1,palette[shade])
 }
 }
 for(let j=0;j<7;j++){
 const x=48+14*j,p=fill[j]
 if(pick!==null){r(x-6,3,12,4,edge);r(x-5,4,10*p,2,'#c5fa9c')}
 if(k===0){
 const bubbles=stage%2?1-p:p
 if(!stage&&!p)for(let n=0;n<2;n++)dot(x-3+5*n,41+j%3*8+n*12,2,'#d9a449')
 for(let n=0;n<8*bubbles;n++){
 const xx=x+Math.round(5*Math.sin(j+n*4)),yy=32+(j*13+n*17)%47
 dot(xx,yy,6,'#97d9e1');dot(xx,yy-1,5,stage<2?'#f2faff':'#fffbf3');r(xx-3,yy-4,3,2,'white')}
 }
 if(k===1&&!stage&&pick!==null&&!p)r(x-5,cut(),10,2,cream)
 
 if(k===3&&(stage?1-p:p)){
 const y=50+j%2*8
 if(pick){box(x-7,y,14,22,pink);r(x-3,y+3,3,16,cream);r(x+3,y+3,1,16,wood)}
 else box(x-4,y,8,32,green)
 }
 if(k===4&&!stage&&!p){let y=40+(j*17)%35;dot(x,y,3,blue);r(x-1,y-5,2,5,blue);r(x-2,y-1,2,2,'white')}
 if(k===5&&(stage?1-p:p)){const amount=stage?1-p:p;for(let n=0;n<5;n++)r(x-5+2*n,42+n%3*4,2,34*amount,pick?'#ffd9cd':'#ffefc7')}
 if((k===1||k===2||k===4||k===5||k===0&&stage===3)&&stage&&p===1){const y=35+j*11%38;r(x-4,y,9,1,cream);r(x,y-4,1,9,cream);dot(x,y,1,'white')}
 }
}
