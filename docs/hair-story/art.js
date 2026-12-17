// Original pixel sprites, painted at a fixed resolution.
const room=document.querySelector('#room'),ctx=room.getContext('2d')
let c=ctx,t=0
const edge='#603f39',wood='#be7851',light='#ffda91',cream='#fff2ce',pink='#ec9286',green='#85ae78',deep='#41665a',blue='#9ad7dc'
const hair=['#70413b','#cf8651','#433748','#bc6981','#588f91','#946db0']
function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function box(x,y,w,h,col,b=edge){r(x+1,y,w-2,h,b);r(x,y+1,w,h-2,b);r(x+1,y+1,w-2,h-2,col);r(x+2,y+1,w-4,1,'#ffffff66');r(x+2,y+h-3,w-4,2,'#55233525')}
function dot(x,y,d,col){for(let i=-d;i<=d;i++){let w=Math.round(Math.sqrt(d*d-i*i));r(x-w,y+i,2*w+1,1,col)}}
function sprite(x,y,rows,palette,z=1){rows.split('/').forEach((line,j)=>[...line].forEach((a,i)=>{if(a!=='.')r(x+i*z,y+j*z,z,z,palette[a])}))}
function person(x,y,n=0,style=0,mood='',walk=false,outfit=0,stylist=false){
 const f=hair[n%6],skin='#ffcea4',shirt=[green,pink,blue,light,'#b894ce'][outfit%5],leg=walk?Math.round(Math.sin(t*13)*2):0
 r(x-10,y-2,20,3,'#603f3944')
 for(let i of [-1,1])box(x+i*4-3,y-6+i*leg,6,6,edge)
 y-=Math.abs(leg)+(mood==='好'?Math.round(Math.abs(Math.sin(t*6))*4):0)
 box(x-8,y-17,16,13,shirt)
 if(stylist){
 box(x-6,y-16,12,12,'#283345');r(x-4,y-11,8,5,wood);r(x-3,y-13,1,5,cream);r(x+2,y-14,2,6,blue)
 }else{r(x-4,y-14,8,2,cream);r(x-2,y-12,4,1,cream);r(x-7,y-8,14,2,'#ffffff55')}
 for(let i of [-1,1]){let a=mood==='忙'?Math.round(3*Math.sin(t*12)*i):0;box(x+i*9-2,y-15+a,5,8,shirt);r(x+i*9-1,y-10+a,3,4,skin)}
 if(!walk)y+=Math.round(Math.sin(t*3+n)*.6)
 if(style===2)for(let j of [-1,1]){dot(x+9*j,y-35,6,edge);dot(x+9*j,y-35,5,f)}
 sprite(x-12,y-37,'...#######../..#hhhhhhh#./.#hllhhhlhh#/#hlhhhhhhhh#/#hhhhhhshhh#/#hhshhssshh#/#hssssssssh#/#hssssssssh#/.#ssssssss#./..#ssssss#../...######...',{'#':edge,h:f,l:['#a46450','#eab16e','#766282','#ee9ab2','#7db4b4','#c498dd'][n%6],s:skin},2)
 for(let i of [-1,1]){
 if(style!==1&&style<4)for(let k=0;k<(style===3?4:3);k++){let a=style===3?k%2*2:0;dot(x+(10+a)*i,y-22+k*4,3,edge);dot(x+(10+a)*i,y-22+k*4,2,f)}
 r(x+i*5-1,y-23,2,mood==='好'||t%4<.15?1:3,edge)
 r(x+i*7-1,y-20,3,1,pink)
 if(mood==='氣')r(x+i*4-1,y-25,3,1,edge)
 }
 r(x-1,y-19,3,1,edge)
 if(mood==='好')r(x-1,y-18,3,1,pink)
 if(style>=4){
 for(let j=0;j<4;j++){let u=x-10+j*5,v=y-35-(j+style)%3;dot(u,v,4,edge);dot(u,v,3,f);r(u-1,v-2,2,1,wood)}
 if(style===5){for(let u of [-5,5])box(x+u-4,y-25,8,6,'#98bcc5');r(x-1,y-24,3,1,edge)}
 }
 if(stylist){
 box(x-13,y-39,26,6,'#293747');box(x-10,y-43,19,6,'#39495c');r(x-6,y-38,12,2,light)
 r(x+6,y-36,2,4,cream);r(x+4,y-35,6,2,cream)
 }
 if(style===0){r(x+5,y-30,6,2,light);r(x+7,y-32,2,6,light)}
}
function plant(x,y){
 for(let j=0;j<6;j++){let a=x+[-7,6,-3,4,0,-5][j],b=y-14-j*3;r(x-1,b,2,y-b,deep);dot(a,b,5,deep);dot(a,b-1,4,j%2?green:'#66955b');r(a-2,b-3,3,2,'#c4d88a')}
 box(x-7,y-12,14,12,'#cd7252');box(x-9,y-14,18,5,'#ffa574')
}
function bottle(x,y,i){box(x,y,6,10,[pink,blue,cream,green][i%4]);r(x+1,y-3,4,3,edge);r(x+1,y+4,4,3,cream)}
function chair(x,y,col){box(x-13,y-5,26,6,'#90807b');box(x-4,y-14,8,11,cream);box(x-15,y-35,30,23,col);box(x-15,y-19,30,9,col);for(let i of [-18,13])box(x+i,y-24,6,12,wood)}
function desk(x,y,w){box(x,y,w,23,wood);for(let i=3;i<w-10;i+=13)box(x+i,y+5,12,14,'#de9960');box(x-2,y-3,w+4,8,light)}
function scene(owns){
 r(0,0,384,216,'#f3d3a2')
 for(let j=0;j<15;j++)for(let i=-1;i<9;i++){
 let x=i*48+j%2*24,y=70+j*11
 r(x,y,47,10,['#efb97c','#f2bf86','#f8c990'][(i+j*5+9)%3]);r(x+2,y,43,1,'#ffe4ad');r(x+10,y+6,16,1,'#d993604f');r(x+36,y+3,6,1,'#d2955d66')}
 for(let i=0;i<384;i+=8)r(i,0,4,66,owns(6)?'#e9ada0':'#ffe8ba')
 box(0,61,384,10,wood)
 for(let x of [15,155,278]){
 box(x,8,89,50,wood);r(x+3,11,83,43,'#a6dded')
 for(let i=0;i<5;i++){let u=x+4+i*16,h=24+i%3*4;r(u,h,16,53-h,cream);r(u,h,16,4,i%2?pink:green);r(u+4,h+7,6,8,blue);dot(u+5,47,6,green)}
 for(let i=0;i<3;i++)r(x+18+25*i,10,3,46,light)
 r(x+2,32,85,3,light);box(x-3,54,95,5,light)
 for(let i=0;i<11;i++)box(x+i*8,4,9,10,i%2?cream:pink)}
 for(let x of [128,260]){r(x,0,2,18,edge);dot(x,21,5,light);box(x-8,15,17,7,green)}
 box(15,124,76,57,owns(8)?pink:green);box(19,128,68,49,cream);box(23,132,60,41,owns(8)?pink:green)
 box(19,111,66,37,green);for(let i=0;i<3;i++){box(22+20*i,114,20,20,'#a5c68b');box(22+20*i,134,20,11,'#bad696')}
 for(let x of [21,76])box(x-5,126,11,21,green)
 desk(10,69,65);for(let i=0;i<7;i++)bottle(14+8*i,56,i)
 for(let x of [120,194,268]){
 box(x-23,17,46,55,wood);box(x-19,20,38,49,blue)
 for(let i=0;i<19;i++){r(x-17+i,49-i,4,2,'#d7f7ee');r(x-17+i,55-i,2,1,cream)}
 desk(x-29,69,58);bottle(x-25,55,1);bottle(x-16,58,0);box(x+8,60,13,7,cream)
 chair(x,122,owns(2)?'#b998cd':pink)}
 chair(345,113,owns(3)?blue:green);box(323,65,44,22,cream);box(327,68,36,13,blue);box(341,60,7,12,'#887977')
 desk(308,173,64);for(let i=0;i<6;i++)bottle(311+i*9,159,i);box(318,165,23,8,'#af8ac6')
 desk(91,172,68);box(106,155,22,15,deep);box(109,157,16,9,blue);box(102,169,31,6,cream);plant(148,169)
 box(241,159,28,28,deep);for(let i=0;i<3;i++){box(243,162+i*8,24,7,green);bottle(244+8*i,149,i)}
 for(let x of [245,264])dot(x,188,3,edge)
 for(let x of [6,86,303,375])plant(x,99)
 plant(26,211);plant(375,211)
 if(owns(7)){plant(74,196);plant(286,179)}
 if(owns(9)){chair(294,207,pink);box(38,181,36,20,green)}
 box(165,195,61,25,pink);box(169,198,53,20,'#cb7560')
 for(let i=0;i<7;i++)r(174+i*7,204,4,2,cream)
 for(let i=0;i<9;i++){let x=(17+i*67)%377,y=18+Math.round(4*Math.sin(i+t));if(Math.sin(i+t*2)>.4){r(x,y,5,1,cream);r(x+2,y-2,1,5,cream)}}
}
function picture(w,h,z,paint){
 let a=document.createElement('canvas');a.width=w;a.height=h;a.style.width=w*z+'px'
 let old=c;c=a.getContext('2d');paint();c=old;return a
}
function portrait(n,s,m='',stylist=false,outfit=n){return picture(36,46,2,()=>person(18,44,n,s,m,false,outfit,stylist))}
function icon(i){return picture(24,24,1.3,()=>{
 if(i%6===0){for(let j=0;j<2;j++){dot(6+j*11,18,4,edge);dot(6+j*11,18,2,pink);for(let k=0;k<13;k++)r(5+(j?12-k:k),2+k,3,2,deep)}}
 if(i%6===1){box(3,7,18,15,wood);box(7,12,6,10,cream);for(let k=0;k<5;k++)box(2+k*4,3,5,8,k%2?pink:cream)}
 if(i%6===2){box(1,4,12,17,green);box(11,4,12,17,green);for(let k=0;k<3;k++){r(4,8+k*3,5,1,cream);r(14,8+k*3,5,1,cream)}}
 if(i%6===3){box(9,11,6,8,wood);box(5,17,14,5,wood);box(2,5,20,6,light);box(5,2,14,13,'#f3ac3c');r(8,5,2,6,cream)}
 if(i%6===4){bottle(3,10,0);bottle(10,6,1);bottle(16,11,3)}
 if(i%6===5){dot(12,12,10,deep);dot(12,12,7,green);dot(12,12,4,cream)}
})}
