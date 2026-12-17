// Seven hair sections, measured in the canvas coordinate system.
function mini(){
 const k=G.k
 popup(services[k]+'練習室')
 const hints=['從左往右在每一束上來回搓出泡泡，再滑過七束沖淨。','沿虛線慢慢橫剪，越靠近線得分越高。','先挑莓果粉，再從上到下刷滿每一束。','選大捲，依數字從左到右由髮尾往上捲。','在下方綠帶左右移動吹風機，太近或停留太久會扣分。','依髮質選擇潤髮位置，再滑過每束目標區。']
 info(hints[k]+'　'+(k===5?G.quality:'')+'　60 分過關。')
 const options=[[],[],['蜂蜜棕','莓果粉','深海藍'],['小捲','大捲'],[],['髮尾為主','整段髮絲']][k]
 let choice=-1,errors=0,phase=0,last=-1,started=0,active=false,done=false,x=80,y=126,prevY=0
 let data=Array(7).fill(0),marks=Array.from({length:7},()=>new Set()),cuts=Array(7).fill(0),total=0
 if(options.length){const q=row();options.forEach((s,i)=>btn(q,s,()=>{choice=i;[...q.children].forEach((a,j)=>a.className=i===j?'selected':'')}))}
 const a=el(dlg,'canvas');a.width=210;a.height=147;a.id='work';a.ariaLabel=hints[k]
 const progress=el(dlg,'progress');progress.max=7;progress.value=0
 const hint=info('準備好了，請在畫面上操作。')
 function draw(){
 const old=c;c=a.getContext('2d');r(0,0,210,147,'#f7cfaa')
 for(let i=0;i<210;i+=13)r(i,0,5,147,'#ffe0b9')
 dot(105,65,59,edge);dot(105,65,56,hair[G.n]);box(56,82,98,60,green)
 for(let j=0;j<7;j++){
 const X=35+20*j,Y=32+Math.abs(3-j)*3,H=(k===1&&data[j]?cuts[j]:109)-Y
 let col=k===2&&data[j]?[hair[1],hair[3],hair[4]][choice]:hair[G.n]
 box(X,Y,20,H,k===2?hair[G.n]:col);r(X+3,Y+4,3,H-11,'#ffffff35');r(X+12,Y+7,2,H-10,'#0002')
 if(k===0&&data[j]&&!phase)for(let u=0;u<7*data[j];u++){dot(X+4+u%3*5,Y+5+u*8,6,blue);dot(X+3+u%3*5,Y+4+u*8,4,cream)}
 if(k===1&&!data[j]){r(X,87,8,2,cream);r(X+10,87,8,2,cream)}
 if(k===2)for(const m of marks[j]){r(X+1,41+m*16,18,16,col);r(X+4,41+m*16,2,16,'#ffffff38')}
 if(k===3){if(data[j]){box(X,50,20,choice?25:14,pink);r(X+5,52,3,10,cream)}else{c.fillStyle=cream;c.font='bold 11px sans-serif';c.fillText(j+1,X+7,98)}}
 if(k===5){for(let m=G.quality.includes('細')?3:0;m<4;m++)r(X+3,43+m*16,14,12,marks[j].has(m)?cream:'#fffa') }
 r(X+1,16,18,5,edge);r(X+2,17,16*data[j],3,green)
 }
 if(k===4){box(32,116,146,17,green);for(let i=0;i<7;i++)r(42+i*20,124,6,2,cream)}
 if(active){
 if(k===1)c.drawImage(icon(0),x-10,y-10)
 else if(k===4){box(x-7,y-6,14,14,pink);box(x+3,y+4,6,12,wood);for(let i=-1;i<2;i++)r(x+i*5,y-19,2,10,cream)}
 else {box(x-4,y,8,20,wood);box(x-8,y-6,16,10,k===2?pink:cream)}
 }
 c=old
 }
 function point(e){
 if(!active||done)return
 let b=a.getBoundingClientRect();x=(e.clientX-b.left)*210/b.width;y=(e.clientY-b.top)*147/b.height
 let j=Math.floor((x-35)/20)
 draw()
 if(j<0||j>6||y<30||y>143)return
 if(options.length&&choice<0){hint.textContent='請先選擇上方工具或產品。';return}
 if(k===4&&j!==last){started=performance.now();last=j}
 if(data[j]===1)return
 if(k!==4&&y>110)return
 if(k===0){if(!phase&&data[j]===0&&j>0&&data[j-1]<1){errors+=Math.min(9,50-errors);hint.textContent="順著髮束慢慢搓，跳過太多會扣分。"}if(phase)data[j]=1;else if(Math.abs(y-prevY)>3||last!==j)data[j]=Math.min(1,data[j]+.25)}
 if(k===1){if(y<58)return;cuts[j]=Math.round(y);errors+=Math.abs(y-88)*.53;data[j]=1}
 if(k===2||k===5){
 const m=Math.floor((y-41)/16),min=k===5&&G.quality.includes('細')?3:0
 if(m>=min&&m<4)marks[j].add(m)
 data[j]=marks[j].size/(4-min)
 }
 if(k===3){
 if(j!==data.indexOf(0)){hint.textContent='請按數字順序捲髮。';return}
 if(y>83)marks[j].add(1)
 if(marks[j].size&&y<60)data[j]=1
 }
 if(k===4){
 if(y<116||y>133){if(!marks[j].has(1)){errors+=9;marks[j].add(1)}hint.textContent='請保持在綠帶內。';return}
 data[j]=1
 }
 if((k===2||k===3||k===5)&&data[j]===1&&choice!==(k===5&&G.quality.includes('細')?0:1))errors+=10
 if(data[j]===1)sound(k===1?1250:k===4?130:580,k===4?.18:.05,k===1?'square':'triangle')
 last=j;prevY=y
 total=data.reduce((n,v)=>n+v,0)
 progress.value=k===0?(phase*7+total)/2:total
 hint.textContent=(k===0?(phase?'沖水':'搓泡'):'完成')+'　'+data.filter(v=>v===1).length+' / 7'
 if(total===7&&k===0&&!phase){phase=1;data.fill(0);hint.textContent='泡泡搓好了！滑過髮束沖水。'}
 else if(total===7){
 done=true;active=false
 const score=Math.min(100,Math.max(0,Math.round(100-errors+((k===1&&owned(0)||k===4&&owned(1))?8:0))))
 hint.textContent=score+' 分　'+(score>=60?'操作完成！':'再試一次，留意客人需求和操作提示。')
 btn(dlg,score>=60?'聽聽客人的問題':'重新挑戰',()=>score>=60?quiz(score):mini(),'primary')
 }
 draw()
 }
 a.onpointerdown=e=>{active=true;a.setPointerCapture(e.pointerId);point(e)}
 a.onpointermove=point
 a.onpointerup=a.onpointercancel=()=>{active=false;draw()}
 const timer=setInterval(()=>{if(!a.isConnected||done)return clearInterval(timer)
 if(active&&k===4&&performance.now()-started>850){errors+=8;started=performance.now();hint.textContent='停留太久，快移動！'}},100)
 draw()
 btn(dlg,'重練這一關',mini)
}
