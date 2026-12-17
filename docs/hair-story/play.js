// Each service is three deliberate clicks. The last click reveals the result.
const plans=[
 [['先把頭髮沖濕。','沖水'],['按一下洗髮精，搓出綿密泡泡。','洗髮精'],['把泡泡沖乾淨。','沖淨']],
 [['選擇剪完的長度。','及肩','短髮'],['沿著虛線剪下髮尾。','剪刀修剪'],['梳順剛剪好的髮尾。','梳順髮尾']],
 [['選擇今天的髮色。','蜂蜜棕','莓果粉','深海藍'],['點頭髮把顏色刷上去。','塗染頭髮'],['沖掉多餘的顏色，看看新髮色。','沖洗顯色']],
 [['選擇想要的髮型。','直髮','捲髮'],['依照選擇幫頭髮塑形。','塑形'],['鬆開工具，整理新髮型。','整理髮型']],
 [['拿起吹風機，吹乾頭髮。','吹風機'],['選一種喜歡的蓬度。','自然','蓬鬆'],['整理瀏海，完成今天的造型。','整理定型']],
 [['選擇今天的護髮產品。','潤髮乳','護髮膜'],['把產品抹在髮絲上。','塗抹護髮'],['沖淨後梳順，看看髮絲的光澤。','沖淨梳順']]
]
const dyeColors=[1,3,4]
function mini(){
 line.textContent=G.name+'　／　'+services[G.k]+'服務中'
 const g=G,k=g.k,plan=plans[k]
 let step=0,pick=0
 function render(){
  popup(services[k]+'　'+(step+1)+' / 3')
  el(dlg,'small',g.name+'　想'+g.want)
  const [hint,...choices]=plan[step]
  info(hint)
  const work=look(g,step,pick)
  work.id='work';work.setAttribute('aria-label',hint)
  dlg.append(work)
  const actions=row()
  choices.forEach((text,i)=>{
   if(k===3&&step===1)text=pick?'上捲':'夾直塑形'
   const a=btn(actions,text,()=>{
    if(choices.length>1)pick=i
    if(k===1&&step===1)sound(1280,.09,'square')
    if(k===4&&!step)sound(145,.36,'sawtooth')
    if(++step===3)compare(g,pick)
    else render()
   },choices.length===1?'primary':'')
   if(k===2&&!step)a.prepend(picture(12,12,1.25,()=>dot(6,6,5,hair[dyeColors[i]])))
   if(choices.length===1){
    work.onclick=()=>a.click()
    work.style.cursor='pointer'
   }else work.style.cursor='default'
  })
  if(!step)btn(dlg,'重選服務',()=>{mode='shop';g.k=g.request;g.card=cardFor(g.k);bar('請選擇今天的服務。');consult()})
 }
 render()
}
function compare(g,pick){
 mode='compare';line.textContent=g.name+'　／　服務完成'
 const k=g.k
 const result=['清爽洗淨',plans[1][0][pick+1],plans[2][0][pick+1],plans[3][0][pick+1],plans[4][1][pick+1],plans[5][0][pick+1]][k]
 const matched=k===g.request&&(k===1||k===2||k===3||k===4?pick===1:true)
 g.hearts=matched?3:2
 g.result=result
 popup(services[k]+'完成　'+result)
 const pair=row()
 for(const i of [0,3]){
  const pane=el(pair,'div')
  pane.className='mirror'
  el(pane,'strong',i?'服務後':'服務前')
  pane.append(look(g,i,pick))
 }
 const feedback=row()
 feedback.append(picture(42,12,2,()=>{
  for(let i=0;i<3;i++)sprite(i*14,1,'.xxx..xxx./xxxxxxxxxx/xxxxxxxxxx/xxxxxxxxxx/.xxxxxxxx./..xxxxxx../...xxxx.../....xx....',{x:i<g.hearts?'#cf545d':'#c5b6a6'})
 }))
 el(feedback,'span',g.hearts+' / 3 顆心')
 info(matched?'「這就是我想要的，謝謝你！」':'「我本來想'+g.want+'，下次再幫我留意一下吧。」')
 if(k===2)g.n=dyeColors[pick]
 g.style=[g.style,pick?1:0,g.style,pick?3:0,pick?3:0,g.style][k]
 g.mood=matched?'好':'氣'
 sound(matched?900:390,.25)
 btn(dlg,'聽聽客人的問題',()=>quiz(),'primary')
}
// Salon mirror portrait. Both sides of the comparison use the same drawing code.
function look(g,step,pick){
 const k=g.k,after=step===3,shine=after||k===4&&step===2
 const curl=k===3?after&&pick===1:k===4&&step>=2&&pick===1
 const big=curl&&k===4,wet=(k===0&&step>0&&!after)||(k===4&&!step)
 const cut=k===1&&step>=2
 const end=cut?(pick?65:81):k===4?79:94
 const shade=k===2&&step>=2?dyeColors[pick]:g.n
 const base=hair[shade],glint=['#af6950','#f5b474','#75607c','#f19ca9','#91ced1','#cfabe9'][shade]
 const outline='#412e36',skin='#ffcaa1',cap=big?34:29
 return picture(124,110,3,()=>{
 r(0,0,124,110,'#efbd90')
 for(let j=0;j<124;j+=10)r(j,0,5,110,'#ffdcaa')
 box(7,2,110,107,wood);box(10,5,104,101,cream);box(13,8,98,96,'#aed5cd')
 for(let j=0;j<25;j++){r(15+j,42-j,2,6,'#d7eee0');r(84+j,45-j,2,12,'#cbe9de')}
 for(const x of [8,115])for(let y=14;y<104;y+=17){dot(x,y,3,wood);dot(x,y,2,cream)}
 box(29,79,66,32,deep)
 for(let j=0;j<22;j++){r(33-j,84+j,58+j*2,1,edge);r(35-j,84+j,54+j*2,1,j%6?'#83b296':'#90bfa2')}
 box(51,67,22,17,skin);box(46,80,32,5,cream)
 dot(62,43,cap+1,outline);dot(62,43,cap,base)
 for(let j=-1;j<=1;j+=2){
  dot(62+j*23,54,6,outline);dot(62+j*23,54,5,skin)
  for(let y=42;y<end;y++){
   const d=curl?Math.round(Math.sin((y-42)/4)*4):k===3&&!after?Math.round(3*Math.sin(y/9)):Math.round((y-42)*.065)
   const x=62+j*(24+d),w=wet?6:big?12:9
   r(x-w,y,2*w+1,1,outline);if(y<end-2)r(x-w+2,y,2*w-3,1,base)
   if(y<end-5&&y%18<11)r(x+2*j,y,shine?3:2,1,glint)
  }
 }
 dot(62,51,23,outline);dot(62,51,22,skin)
 for(let i of [-1,1]){
 const x=62+10*i
 r(x-3,48,6,2,edge);r(x-2,53,5,6,outline);r(x-1,53,2,2,cream)
 r(58+i*15,60,7,3,'#ee907d')
 }
 r(59,65,6,1,edge);if(after&&g.hearts===2){r(59,65,6,1,skin);r(59,64,6,1,edge);r(58,65,1,1,edge);r(65,65,1,1,edge)}else if(after){r(60,66,4,2,pink);r(58,64,1,2,edge);r(65,64,1,2,edge)}
 for(let x=-23;x<=23;x++){
 const y=36+Math.round(Math.abs(x-6)*.43)+Math.floor((x+23)%8/3)
 r(62+x,25,1,y-24,outline);r(62+x,24,1,y-25,base)
 r(62+x,26+Math.floor(x*x/76),1,2+((x+24)%6?2:0),glint)
 }
 function star(x,y){r(x-4,y,9,1,cream);r(x,y-4,1,9,cream);r(x-1,y-1,3,3,'#fff')}
 if(wet)for(let x of [25,39,52,74,89,99]){const y=27+x%4*11;dot(x,y,3,'#58accc');r(x-1,y-4,2,5,blue);r(x-1,y,2,2,'white')}
 if(k===0&&step===2)for(let i=0;i<24;i++){let x=30+i*19%64,y=17+i*13%18;dot(x,y,6,blue);dot(x,y-1,5,'#edffff');dot(x-2,y-3,2,'white')}
 if(k===1&&step===1){
 const y=pick?65:81;for(let x=20;x<106;x+=8)r(x,y,5,2,'white')
 c.drawImage(icon(0),85,y-9)
 }
 if(k===2&&step===1){box(77,73,33,22,cream);box(80,76,27,16,hair[dyeColors[pick]]);r(84,79,9,2,'#ffffff99')}
 if(k===2&&step===2)for(let j=0;j<6;j++)r(42+7*j,23+j%3*2,4,13,glint)
 if(k===3&&step===1)for(let x of [30,84]){if(pick){for(let y of [52,70]){box(x-4,y,17,15,pink);r(x,y+2,3,10,cream)}}else box(x,47,10,46,deep)}
 if(k===3&&step===2)for(let x of [36,88])for(let j=0;j<38;j++)r(x+(pick?Math.round(4*Math.sin(j/4)):0),48+j,3,1,cream)
 if(k===4&&step===1){box(83,18,26,16,pink);box(97,29,9,17,pink);box(75,21,11,9,deep);for(let y of [19,25,31])r(48,y,23,2,'#fff')}
 if(k===5&&step===1){box(78,70,30,24,pick?pink:green);box(76,66,34,7,cream);star(93,83)}
 if(k===5&&step===2)for(let i=0;i<7;i++){r(31+i,62+i%3*4,3,18,cream);r(85+i,60+i%3*4,3,18,cream)}
 if(k===0&&step===0){
 for(let i=0;i<4;i++){
  r(24+i*3,65+i*6,12,2,base);r(88-i*2,64+i*6,12,2,base)
 }
 for(let x of [37,75,83]){dot(x,28+x%8,2,'#e2be94');r(x,28+x%8,2,1,cream)}
}
if(k===0&&after){
 for(let x of [19,31,84,100]){dot(x,22+x%23,4,'#f0fbfb');dot(x,22+x%23,3,blue);r(x-2,20+x%23,2,2,'white')}
}
if(k===4&&after){box(71,35,15,4,pink);star(76,36)}
if(k===5&&after){
 for(let j=0;j<2;j++)for(let x=0;x<10;x++)r(32+x+50*j,59+Math.floor(x/3),1,4,cream)
}
if(shine){for(let [x,y] of [[26,32],[95,51],[80,22],[36,56]])star(x,y)
 if(k===5){for(let x=38;x<87;x++)r(x,32+Math.round((x-62)**2/95),1,3,'#fff0c2');star(63,32);star(90,82)}}
 })
}
