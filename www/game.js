/* Belgian Roads. Inclut three.js (licence MIT, https://threejs.org). */
(()=>{var fx=Object.defineProperty;var Kl=(n,e)=>{for(var t in e)fx(n,t,{get:e[t],enumerable:!0})};var Bf={};Kl(Bf,{PPOS:()=>Gt,S:()=>c,TUT:()=>Kr,clamp:()=>Ot,doContinue:()=>Of,emit:()=>me,frame:()=>zf,greaseOpen:()=>mc,initState:()=>Nf,kmh:()=>lc,move:()=>bi,objMet:()=>vo,objectives:()=>Qr,on:()=>St,pick:()=>Tt,progress:()=>bo,rand:()=>ue,setMode:()=>xi,shift:()=>ji,skipFinale:()=>Mo,startBonus:()=>kf,startEndless:()=>Uf,startLevel:()=>Df,startTitle:()=>ea,stepWorld:()=>xc,unlocked:()=>cc,update:()=>Jm,useCornets:()=>pc,useGrease:()=>gc,useRoadstar:()=>yo,vel:()=>Ai});var st=[-5.25,-1.75,1.75,5.2],vf=[-12.2,-15.7,-19.2],oo=[.75,1,1.3],Um=[.7,1,1.7],km=[-3.5,0,3.45],ps={aube:{g:["#26346c","#8a5c99","#f08c7c","#ffd59c"],sun:{x:.74,y:.86,r:19,c:"#fff3d6",h:"#ffc48c"},key:"#ffc9a0",keyI:2.5,amb:"#8f86c8",gnd:"#8a6a62",ambI:1.55,haze:"#f3bfa0",cloud:["#ffdccd","#e3a0a4"],sil:["#b393ad","#7a648f"],lights:.45},jour:{g:["#2374cf","#5aa9ee","#a9daf6","#dff1f8"],sun:{x:.24,y:.32,r:15,c:"#fffbe8",h:"#fffadc"},key:"#fff1d2",keyI:3.1,amb:"#b8dcff",gnd:"#8fa56a",ambI:1.5,haze:"#cfe8f2",cloud:["#ffffff","#d3e5f2"],sil:["#a3c6d6","#7aa7bb"],lights:0},dore:{g:["#35579b","#d98f76","#ffc169","#ffe3a4"],sun:{x:.3,y:.78,r:23,c:"#fff6cf",h:"#ffd682"},key:"#ffcf8a",keyI:3.1,amb:"#b09acb",gnd:"#a07a4a",ambI:1.35,haze:"#ffd08c",cloud:["#ffe3b5","#f2a878"],sil:["#cf9565","#96615a"],lights:.2},pluie:{g:["#27304f","#4b5273","#7b7a90","#a9a0a8"],sun:null,key:"#b9c4e2",keyI:1.25,amb:"#8d9ac4",gnd:"#4b5060",ambI:1.75,haze:"#8f909f",cloud:["#5f6480","#3f4664"],sil:["#646884","#454a69"],lights:.8,rain:1,wet:1},nuit:{g:["#050919","#0e1838","#1b2c5a","#31457a"],sun:{x:.24,y:.3,r:13,c:"#f4f1dc",h:"#becdff",moon:1},key:"#9db4ff",keyI:.95,amb:"#4c60a8",gnd:"#232c4a",ambI:1.35,haze:"#2a3c69",cloud:["#22305c","#172148"],sil:["#17244d","#0d1736"],lights:1,stars:1,wet:.35},lever:{g:["#15385f","#3d7996","#f3a25c","#ffe1a6"],sun:{x:.62,y:.9,r:26,c:"#fff0c0",h:"#ffbe6e"},key:"#ffc387",keyI:2.6,amb:"#86a6c6",gnd:"#7d7a5a",ambI:1.5,haze:"#f0bd8c",cloud:["#ffca9a","#cb8b8b"],sil:["#6a8799","#415f77"],lights:.4}},Yr={bxl:{sky:"aube",hill:.35,grass:"#7fae66",fields:["#7fae66","#8ab56c","#6fa05e"],deco:{tree:5,house:6,tower:4,bush:3,poplar:1,frit:.6}},mons:{sky:"jour",hill:.7,grass:"#78bb52",fields:["#86c458","#e3d252","#6bb050","#c1a068","#9bd066"],deco:{tree:5,poplar:5,cow:3,house:2,turbine:1.4,bush:3,frit:.7}},val:{sky:"dore",hill:.6,grass:"#a9b554",fields:["#ecc956","#ddb547","#bdbd59","#cf9048"],deco:{poplar:4,hay:5,tree:3,house:1.5,pylon:1,bush:2,frit:.6}},liege:{sky:"pluie",hill:1.1,grass:"#6b9a56",fields:["#6b9a56","#5c8a4f","#78a25c"],deco:{tree:6,fir:3,pylon:1.5,house:2.5,bush:3,frit:.5}},ard:{sky:"nuit",hill:1.7,grass:"#55915a",fields:["#477f4e","#528c56"],deco:{fir:12,tree:2,bush:2,house:.7,frit:.2}},anv:{sky:"lever",hill:.2,grass:"#8cc165",fields:["#8cc165","#a5d06c","#7ab45a","#d0cb62"],deco:{poplar:5,cow:4,windmill:1.2,turbine:1.4,tree:2,house:1.5,bush:2,frit:.6}},bfr:{sky:"jour",sk:"val",hill:.8,grass:"#9ac658",fields:["#ecc956","#9ac658","#ddb547","#b9ca59"],deco:{poplar:4,hay:5,tree:3,house:1,bush:2}},bde:{sky:"jour",sk:"mons",hill:1,grass:"#68b04e",fields:["#68b04e","#86c658","#589c45"],deco:{fir:5,tree:4,turbine:2,bush:2,house:.6}},blux:{sky:"dore",sk:"liege",hill:1.3,grass:"#84aa53",fields:["#84aa53","#abb855","#6c9c55"],deco:{fir:6,tree:4,house:1,bush:2}},bnl:{sky:"jour",sk:"anv",hill:.05,grass:"#8cc165",fields:["#ea4b46","#f6da46","#8cc165","#f488b4","#a5d06c"],deco:{windmill:2,poplar:4,cow:4,turbine:1,bush:2,house:1},red:1}},Fn=[{id:"bxl",route:"R0",ring:!0,km:14,len:2200,jam:4,works:6,folk:["manneken"],theme:"bxl",obj:[{k:"cub",n:60},{k:"crash",n:1}],sched:[]},{id:"mons",route:"E19",km:55,len:3e3,jam:8,works:12,folk:["gilles","giants"],theme:"mons",obj:[{k:"amb",n:2},{k:"holes",n:0}],sched:[[.24,"amb"],[.5,"amb"],[.74,"amb"]]},{id:"val",route:"E19",km:35,len:3600,country:"fr",jam:9,works:12,folk:["dragon","gilles"],theme:"val",bonus:"fr",obj:[{k:"near",n:3},{k:"flash",n:0}],sched:[[.3,"cam"],[.62,"cam"]]},{id:"liege",route:"E40",km:45,len:4200,country:"de",jam:11,works:14,folk:["tchantches","moussis"],theme:"liege",bonus:"de",obj:[{k:"cub",n:130},{k:"crash",n:1}],sched:[]},{id:"ard",route:"E411",km:130,len:4800,country:"lux",jam:7,works:16,folk:["stilts","moussis"],theme:"ard",bonus:"lux",obj:[{k:"fast",n:1200},{k:"holes",n:0}],sched:[]},{id:"anv",route:"E19",km:50,len:5400,country:"nl",jam:12,works:12,folk:["brabo","giants"],theme:"anv",bonus:"nl",boss:!0,obj:[{k:"near",n:4},{k:"crash",n:2}],sched:[]}],Fm=[[{k:"cub",n:90},{k:"crash",n:0}],[{k:"near",n:4},{k:"crash",n:0}],[{k:"cub",n:120},{k:"holes",n:0}],[{k:"fast",n:1500},{k:"crash",n:0}],[{k:"cub",n:170},{k:"crash",n:1}],[{k:"near",n:6},{k:"crash",n:1}]],Om=["nuit","dore","pluie","nuit","lever","nuit"],ms={fr:{item:"croissant",theme:"bfr",len:1450,speed:31,route:"A2"},de:{item:"bretzel",theme:"bde",len:2800,speed:68,route:"A44"},lux:{item:"jerrycan",theme:"blux",len:1350,speed:31,route:"A6"},nl:{item:"stroopwafel",theme:"bnl",len:1150,speed:27,route:"A16"}},zm={cam:1,pepe:1,tracteur:1,praline:1,speeder:2,speculoos:2,pistolet:2,caravan:3,choux:3,mayo:3,boar:4,ice:4,fog:4,convoi:5},jr=["#d9423f","#f2f2ee","#2f74c4","#2c3038","#9aa3b0","#eeb43a","#3f9a5d","#7d3f86","#dd6a34","#1f8f95"],Zr=["#4fb0f0","#e8413a","#ffd02e","#3fae5f","#f07ab2","#f4f1e8","#2b3040","#8d5bd6"],Ql=5,ec={fort:.5,t:4.5,doux:.8},Jr={wait:9,len:5},yr={warn:2.1,back:14},pi={at:.84,ravito:8.5,hp:10,tir:1,stop:2.3,fin:7.4},mi=[{id:"titine",price:0,paint:0,perk:null},{id:"camion",price:300,paint:1,perk:"cornet"},{id:"break",price:700,paint:3,perk:"life"},{id:"cuistax",price:1200,paint:2,perk:"magnet"},{id:"tracteur",price:1900,paint:3,perk:"holes"},{id:"roadstar",price:2800,paint:1,perk:"rocket"}],_f=["manneken","gilles","giants","dragon","tchantches","moussis","stilts","brabo"],yf=20;var xn=.1,nc=210,gs=nc+1,tc=3,lo=4,dx=30,co=3,Bm=999,Yi=new Uint8Array(gs*4),Ls=new Int16Array((gs+tc+lo+1)*4),Ns=new Float32Array(gs*96),Gm=[],Mf=n=>n.hit&&!n.ko&&!n.bonus&&n.type!=="speeder",px=(n,e,t)=>Math.abs(st[n]-e)<(2+t)/2-.4;function Hm(n,e,t){let i=t-(n.spd||0),s=n.s-e-2.7-co,r=n.s+n.l-e-.5+co;return i<.5?s<0&&r>0?[0,nc]:null:r<0?null:[Math.max(0,Math.floor(s/i/xn)),Math.ceil(r/i/xn)]}function ho(n,e,t,i,s){let r=Math.min(nc,Math.ceil(e/xn)+1),a=n.filter(l=>l!==t&&!l.ko&&!l.bonus&&l.type!=="speeder"&&(l.hit||l.solid)).sort((l,u)=>u.s-l.s),o=[-1,-1,-1,-1];a.length*gs>Ns.length&&(Ns=new Float32Array(a.length*gs*2)),Gm=a.map((l,u)=>{let f=l.solid&&!l.free&&!l.jam&&l.v0>0,p=l===i,d=p?s:l.v0||l.spd||0,h=f?o[l.lane]:-1,x=u*gs,_=l.s,g=p?l.free?s:Math.min(l.spd,s):l.spd||0;if(f)for(let m=0;m<=r;m++){Ns[x+m]=_;{let v=h>=0?Ns[h*gs+m]:0,E=h>=0&&m<r?(Ns[h*gs+m+1]-v)/xn:0;g=h>=0&&v-_-l.l<13&&E<d?Math.max(E,g-26*xn):Math.min(d,g+8*xn)}_+=g*xn}else for(let m=0;m<=r;m++)Ns[x+m]=_+g*xn*m;return l.solid&&l.lane>=0&&(o[l.lane]=u),l})}var uo=[];function ic(n,e,t,i={}){let s=Math.min(nc,Math.ceil((i.duree||20)/xn));if(Yi.fill(0),Ls.fill(Bm),Gm.forEach((f,p)=>{if(!f.hit)return;let d=p*gs,h=f.solid&&f.lane>=0&&!f.free;for(let x=Math.max(0,Math.floor((Ns[d]-n-10-2.7-co)/t/xn));x<=s;x++){let _=Ns[d+x],g=n+10+t*x*xn;if(_>g+2.7+co)continue;if(_+f.l<g+.5-co)break;let m=f.type==="caravan"?st[f.lane]+Math.sin((e+x*xn)*1.4+f.ph)*1.9:f.type==="boar"?f.x+f.dir*7*Math.max(0,x*xn-Math.max(0,(f.s-n-95)/t)):h?st[f.lane]:f.x;for(let v=0;v<4;v++)px(v,m,f.w)&&(Yi[x*4+v]=1)}}),i.ferme)for(let f=Math.round(i.ferme[1]/xn),p=Math.min(s,i.ferme[2]/xn);f<=p;f++)Yi[f*4+i.ferme[0]]=1;let r=0,a=0;uo.length=0;let o=f=>{for(;f<s&&Yi[f*4]&&Yi[f*4+1]&&Yi[f*4+2]&&Yi[f*4+3];)f++;for(let p=0;p<4;p++)Yi[f*4+p]||(Ls[f*4+p]=0);return r=f},l=(f,p,d)=>{for(let h=p;h<=d&&h<=s;h++)if(Yi[h*4+f])return!1;return!0},u=0;for(i.bande!==void 0?Ls[i.bande]=0:u=o(0);u<s;u++){u>r&&(a++,uo.push(r*xn),u=o(u));for(let f=0;f<4;f++){let p=Ls[u*4+f];if(p!==Bm){if(!Yi[(u+1)*4+f]&&!(f===3&&p>=dx)){let d=(u+1)*4+f,h=f===3?p+1:0;h<Ls[d]&&(Ls[d]=h),r=Math.max(r,u+1)}for(let d=f-1;d<=f+1;d+=2){if(d<0||d>3||!l(f,u,u+1)||!l(d,u+1,u+tc+lo))continue;let h=(u+tc+lo)*4+d,x=d===3?lo:0;x<Ls[h]&&(Ls[h]=x),r=Math.max(r,u+tc+lo)}}}}return a}var Af={};function St(n,e){(Af[n]=Af[n]||[]).push(e)}function me(n,...e){let t=Af[n];if(t)for(let i of t)i(...e)}var rt=(n,e)=>me("sfx",n,e),dt=(n,e,t)=>me("msg",n,e,t),Ds=(n,e)=>me("pop",n,e),ue=(n,e)=>n+Math.random()*(e-n),Tt=n=>n[Math.floor(Math.random()*n.length)],Ot=(n,e,t)=>n<e?e:n>t?t:n,gi=n=>{n=n.slice();for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n};function Vm(n){let e=0;for(let i of n)e+=i[1];let t=Math.random()*e;for(let i of n)if((t-=i[1])<0)return i[0];return n[0][0]}var c={mode:"boot",player:{lane:2,x:st[2],vx:0,inv:0,lift:0,hop:0}},Gt=()=>c.pos+10,Wm=()=>({cub:0,crash:0,holes:0,amb:0,near:0,flash:0,fast:0,mult:1,cpCrash:0,passed:0,grease:0,said:{}}),Ai=()=>c.speed*oo[c.gear]*(c.fly>0?1.12:1)*(1-.55*c.drag),lc=()=>c.bonus&&c.bonus.kind==="de"?Math.round([220,260,300][c.gear]*(1-.55*c.drag)):Math.round(120*oo[c.gear]*(1-.55*c.drag)),cc=n=>c.tour>0||c.endless||c.level>=zm[n],bo=()=>c.bonus?c.dist/c.bonus.len:c.endless?c.dist%c.leg/c.leg:c.dist/c.lv.len,Qr=(n,e)=>e?Fm[n]:Fn[n].obj;function vo(n,e=c.st){return n.k==="crash"||n.k==="holes"||n.k==="flash"?e[n.k]<=n.n:e[n.k]>=n.n}function Nf(){Object.assign(c,{mode:"title",level:0,tour:0,d:0,lv:Fn[0],endless:!1,leg:1500,score:0,lives:3,maxLives:3,dist:0,speed:24,base:24,pos:0,nextSpawn:0,objs:[],deco:[],bridges:[],opp:[],amb:null,bau:0,shake:0,flash:0,stop:0,drag:0,continued:!1,t:0,sirenT:0,gear:1,cornets:0,roadstars:0,fly:0,decoNext:0,oppNext:0,bridgeNext:200,vibT:2,camBeep:0,mult:1,multP:0,laneEnd:[0,0,0,0],smoothFrom:1e9,bonus:null,star:0,slow:0,slowOn:!1,ts:1,mayo:0,grease:0,lock:0,fog:0,fogT:0,fogNext:0,radioNext:0,newsT:0,sprint:!1,st:Wm(),marks:[],sched:[],nearC:null,buf:null,tut:null,boss:null,bossDone:!1,bossDist:0,veille:0,ravito:null,shots:[],tir:0,recul:0,fin:null,theme:"bxl",sky:"aube",tunnel:0,legN:0,perk:null}),c.player={lane:2,x:st[2],vx:0,inv:0,lift:0,hop:0}}function _o(n,e){c.theme=n,c.sky=e||Yr[n].sky,me("theme",n,c.sky)}function uc(){for(c.deco=[],c.opp=[],c.decoNext=c.pos-16;c.decoNext<c.pos+330+20;)Xm();for(let n=c.pos+10;n<c.pos+330;n+=ue(25,70))qm(n);c.oppNext=c.pos}function hc(){c.dist=0,c.objs=[],c.bridges=[],c.amb=null,c.bau=0,c.gear=1,c.fly=0,c.mult=1,c.multP=0,c.star=0,c.slow=0,c.slowOn=!1,c.ts=1,c.mayo=0,c.grease=0,c.lock=0,c.fog=0,c.fogT=0,c.sprint=!1,c.st=Wm(),c.drag=0,c.stop=0,c.boss=null,c.bossDone=!1,c.ravito=null,c.shots=[],c.recul=0,c.fin=null,c.laneEnd=[0,0,0,0],c.smoothFrom=1e9,c.marks=[],c.sched=[],c.nearC=null,c.buf=null,c.tut=null,c.tunnel=0,Object.assign(c.player,{lane:2,x:st[2],vx:0,inv:0,lift:0,hop:0}),me("reset")}function fc(n){for(;n<520;)n+=Ym(n);c.nextSpawn=c.pos+(n-520)}function Df(n){c.level=n.level,c.tour=n.tour||0,c.endless=!1,c.perk=n.perk||null;let e=c.lv=Fn[c.level],t=c.d=c.level+c.tour*5;c.bonus=null,c.score=0,c.continued=!1,c.maxLives=c.lives=c.perk==="life"?4:3,c.cornets=c.perk==="cornet"?1:0,c.roadstars=c.perk==="rocket"?1:0,c.base=c.speed=t===0?24:Math.min(40,26.5+t*2.3),hc(),_o(e.theme,c.tour?Om[c.level]:null),uc(),c.marks=[{at:165,kind:"gantry",city:"to",km:e.km},{at:e.len/3,kind:"gantry",city:"mid0",km:Math.round(e.km*2/3),cp:1},{at:e.len*2/3,kind:"gantry",city:"mid1",km:Math.max(1,Math.round(e.km/3)),cp:2},{at:e.len,kind:"gantry",city:"to",final:!0,country:e.country}],e.id==="bxl"&&c.marks.push({at:e.len*.47,kind:"tunnel",len:170}),c.marks.sort((i,s)=>i.at-s.at),c.sched=e.sched.map(i=>({at:i[0]*e.len,kind:i[1]})),c.bridgeNext=c.pos+260,c.radioNext=13,c.fogNext=ue(10,25),c.newsT=c.tour===0&&c.level>0?3.4:0,n.tutorial?(c.tut={step:0,t:0},c.nextSpawn=1e9):fc(t===0?150:110),xi("play"),me("start","level")}function Uf(n){c.level=0,c.tour=0,c.endless=!0,c.perk=n.perk||null,c.d=1,c.legN=0,c.lv={id:"ring",route:"R0",ring:!0,len:1e9,km:0,jam:8,works:10,folk:Fn[0].folk,theme:"bxl"},c.bonus=null,c.score=0,c.continued=!1,c.maxLives=c.lives=c.perk==="life"?4:3,c.cornets=c.perk==="cornet"?1:0,c.roadstars=c.perk==="rocket"?1:0,c.base=c.speed=28.5,hc(),_o("bxl"),uc(),c.marks=[{at:c.leg-130,kind:"tunnel",len:180,leg:!0}],c.bridgeNext=c.pos+200,c.radioNext=10,c.fogNext=ue(10,25),c.newsT=0,fc(110),xi("play"),me("start","endless")}var mx=["bxl","mons","val","liege","ard","anv"];function gx(){c.legN++,c.d=Math.min(11,1+c.legN),c.base=Math.min(40,26.5+c.d*2);let n=c.legN%6,e=Fn[n];c.lv={...c.lv,folk:e.folk,theme:e.theme,jam:e.jam,works:e.works,id:e.id},_o(mx[n],c.legN>=6?Tt(Object.keys(ps)):null),c.deco=c.deco.filter(t=>t.s<Gt()-5),c.decoNext=Gt()+20,c.marks.push({at:c.leg*(c.legN+1)-130,kind:"tunnel",len:180,leg:!0})}function kf(n){let e=ms[n];if(c.bonus={kind:n,n:0,len:e.len},c.base=c.speed=e.speed,hc(),_o(e.theme),c.smoothFrom=-1e9,uc(),c.marks=[{at:90,kind:"vms",bonus:n}],n==="fr")for(let t=330;t<e.len-120;t+=380)c.marks.push({at:t,kind:"toll",open:Math.floor(Math.random()*4)});c.marks.push({at:e.len,kind:"gantry",final:!0,bonusEnd:!0}),c.bridgeNext=c.pos+200,c.radioNext=1e9,c.newsT=0,fc(110),xi("play"),me("start","bonus")}function ea(n="mons",e){c.bonus=null,c.lv=Fn[1],c.level=1,c.endless=!1,hc(),_o(n,e),uc(),c.nextSpawn=c.pos,c.bridgeNext=c.pos+90,xi("title")}function xi(n){c.mode=n,me("mode",n)}function Xm(){let n=Yr[c.theme],e=c.decoNext;if(c.decoNext+=ue(3.4,7.4),xx(e,6))return;let t=Math.random()<.4,i=!t&&Math.random()<.012?"aire":Vm(Object.entries(n.deco)),s=t?-25-ue(2,40):10.6+ue(0,42);if(i==="aire"?s=14+ue(0,4):(i==="house"||i==="tower"||i==="frit")&&(s=t?-32-ue(0,26):17+ue(0,26)),(i==="turbine"||i==="pylon"||i==="windmill")&&(s+=t?-16:16),i==="frit"&&t)return;let r={kind:i,x:s,s:e,sc:ue(.8,1.25),seed:Math.random()*100,v:Math.random()};if(i==="tower"&&(r.h=ue(15,32)),c.deco.push(r),i==="poplar"&&Math.random()<.6)for(let a=1;a<5;a++)c.deco.push({kind:i,x:s,s:e+a*5.5,sc:r.sc*ue(.92,1.06),seed:r.seed+a,v:r.v})}function qm(n){c.opp.push({lane:Math.floor(Math.random()*3),s:n,spd:-c.speed*ue(.75,1),color:Tt(jr),van:Math.random()<.2})}function xx(n,e=0){return c.bridges.some(t=>t.kind==="tunnel"&&n>t.s-e&&n<t.s+t.len+e)}function $m(){let n=c.pos+330+20;if(c.bridges.some(t=>Math.abs(t.s+(t.len||0)/2-n)<45+(t.len||0)/2))return;if(!c.bonus&&Math.random()<.27){c.bridges.push({kind:"vms",s:n,n:Math.random()});return}let e=!c.bonus&&Math.random()<.72?Tt(c.lv.folk):null;c.bridges.push({kind:"bridge",s:n,folk:e,fx:ue(-3,3)-(e==="dragon"?3.2:1.6)*330/(c.speed*1.05),tag:Math.random()<.3})}var Rf=(n,e)=>ic(c.pos,c.t,c.speed*oo[n],e),Cf=20,go=n=>(ho(c.objs,n?n.duree:Cf),Rf(c.gear,n));function Ym(n){if(c.bonus)return _x(n);ho(c.objs,Cf);let e=[0,1,2].map(t=>Rf(t));for(let t=0;;t++){let i=c.objs.length,s=[...c.laneEnd],r=vx(n),a=c.objs.slice(i);if(!a.some(Mf)||(ho(c.objs,Cf),e.every((o,l)=>Rf(l)<=o)))return r;if(c.objs.length=i,t<5){c.laneEnd=s;continue}return c.objs.push(...a.filter(o=>o.bonus)),c.laneEnd=s,r}}var Sf=n=>!go({duree:5,bande:c.player.lane,ferme:n===c.player.lane?[n,1.8,4.2]:[n,0,4.2]});function bx(){let n=c.speed*oo[c.gear],e=Gt(),t=c.player.lane,i=[],s=(...r)=>{ho(c.objs,11,...r);let a=ic(c.pos,c.t,n,{duree:11});i=[...uo];let o=ic(c.pos,c.t,n,{duree:11,bande:t});return i.push(...uo),a*2+o};for(let r=0;r<3;r++){let a=s(),o=i.filter(f=>f>1.2);if(!a||!o.length)return;let l=null,u=(f,p,d)=>{let h=p===null?s(f):s(null,f,p),x=-h*20-d;h<a&&(!l||x>l.note)&&(l={o:f,q:p,note:x})};for(let f of c.objs){if(!Mf(f))continue;let p=Hm(f,e,n),d=f.s-c.pos;if(!(!p||d<40||!o.some(h=>p[1]*xn>=h-1&&p[0]*xn<=h+1.5)))if(f.spd>0&&!f.jam&&!f.drop){if(f.type!=="convoi")for(let h of[1.15,1.35,.85,1.6])u(f,Math.min(f.spd*h,n*.8),Math.abs(h-1)*4);d>330&&u(f,null,0)}else d>330||f.type==="boar"&&!f.moving?u(f,null,0):d>70&&(f.type==="chou"||f.type==="hole"||f.type==="ice")&&u(f,null,6)}if(!l)return;l.q===null?l.o.dead=!0:(l.o.v0=l.q,(l.o.free||l.q<l.o.spd)&&(l.o.spd=l.q)),c.objs=c.objs.filter(f=>!f.dead&&!(f.parent&&f.parent.dead))}}function vx(n){if(c.bossDone||c.lv.boss&&c.dist+n>c.lv.len*pi.at)return 12;let e=c.d,t=c.speed,i=c.lv,s=Gt(),r=s+n,a=c.endless?.3+.5*bo():(c.dist+n)/i.len,o=a<.2?1.35:a>.86?.78:1-(a-.2)*.28,l=(ue(27,38)-Math.min(4,e*.6)+(e===0?9:0))*o;if(c.dist+n>i.len-45)return l;let u=b=>s+n*(1-b/t),f=b=>r>c.laneEnd[b]+20,p=(b,S=5)=>{c.laneEnd[b]=r+S},d=gi([0,1,2].filter(f)),h=Math.max(0,[0,1,2].filter(f).length-1),x=cc,_=i.id==="ard"||c.tour>0,g=Vm([["traffic",28],["hole",16],["works",i.works],["acc",6],["truck",9],["panne",5],["jam",e>0?i.jam:3],["frite",(c.perk==="cornet"?17:12)+Math.min(8,e*1.6)],["gaufre",5],["roadstar",3.5],["cam",x("cam")?5:0],["amb",c.amb||Ef()||c.mode!=="play"||!Sf(c.player.lane===3?2:c.player.lane)?0:e>0?6:3],["pepe",x("pepe")?5:0],["tracteur",x("tracteur")?4:0],["speeder",x("speeder")&&c.mode==="play"&&!c.amb&&!Ef()?13:0],["caravan",x("caravan")?5:0],["choux",x("choux")?4:0],["convoi",x("convoi")?4:0],["boar",x("boar")&&_?5:0],["ice",x("ice")&&_?6:0],["praline",x("praline")?3:0],["speculoos",x("speculoos")?3:0],["pistolet",x("pistolet")?c.lives<c.maxLives?2.4:.8:0],["mayo",x("mayo")&&!c.mayo?3:0]]);c.sched.length&&c.dist+n*.2>=c.sched[0].at&&!(c.sched[0].kind==="amb"&&(c.amb||Ef()||c.mode!=="play"||!Sf(c.player.lane===3?2:c.player.lane)))&&(g=c.sched.shift().kind);let m=b=>(c.objs.push(b),b),v=(b,S,w,C,y,R)=>{m({type:b,lane:S,x:st[S],s:u(w),w:C,l:y,spd:w,v0:w,hit:!0,solid:!0,seed:Math.random(),...R}),p(S,y+2)},E=(b,S)=>m({type:b,lane:S,x:st[S],s:r,w:1.9,l:1.9,spd:0,bonus:!0,seed:Math.random()});switch(g){case"pepe":{let b=d.find(S=>S<2);b!==void 0&&h>0&&v("pepe",b,t*.24,2,3.4);break}case"tracteur":f(3)&&v("tracteur",3,t*.16,2.3,4.2);break;case"speeder":{let b=c.player.lane,S=[...gi([b-1,b+1]),...gi([0,1,2,3])].find(w=>w>=0&&w<=3&&w!==b&&jm(w,45)&&Sf(w));if(S===void 0)break;m({type:"speeder",lane:S,x:st[S],s:s-yr.back,w:2,l:3.6,spd:0,hit:!1,solid:!0,free:!0,warn:yr.warn,wait:1.5,color:Tt(["#16181d","#262a33","#4a0f12"])}),rt("horn2"),c.grease<=0&&xs("hog","warn");break}case"caravan":{let b=d[0];b!==void 0&&h>0&&(v("caravan",b,t*.38,2.2,9,{free:!0,ph:Math.random()*6,color:Tt(["#9aa3b0","#f2f2ee","#2f74c4"])}),l+=4);break}case"choux":{let b=d.find(S=>S>0);b!==void 0&&h>0&&(v("truck",b,t*.42,2.5,11,{choux:7,drop:0,color:"#3f9a5d"}),l+=8);break}case"convoi":{if(!f(0)||!f(1)||!f(2))break;let b=t*.3,S=u(b),w=m({type:"convoi",lane:1,x:0,s:S,w:5.4,l:14,spd:b,v0:b,hit:!0,solid:!0,free:!0});m({type:"ghost",lane:2,x:st[2],s:S,w:0,l:14,spd:b,hit:!1,solid:!0,free:!0,parent:w}),p(1,18),p(2,18),l+=14;break}case"boar":m({type:"boar",lane:-1,x:11,s:r,w:1.7,l:1.4,spd:0,hit:!0,free:!0,dir:-1});break;case"ice":gi([0,1,2,3].filter(f)).slice(0,Math.random()<.5?2:1).forEach(b=>{m({type:"ice",lane:b,x:st[b],s:r,w:3,l:7,spd:0,hit:!0}),p(b,7)});break;case"frite":case"gaufre":case"roadstar":case"praline":case"speculoos":case"pistolet":case"mayo":{let b=Tt([0,1,2,3]);f(b)&&(E(g,b),p(b,1)),l*=.72;break}case"traffic":{let b=Math.min(h,Math.random()<.3+e*.05?2:1);d.slice(0,b).forEach(S=>{let w=t*ue(.42,.62);ac(S,u(w)+ue(0,3),w),p(S)});break}case"hole":{let b=Math.random()<.35+e*.04?2:1,S=0;for(let w of gi([0,1,2,3].filter(f)).slice(0,b)){if(w<3){if(S>=h)continue;S++}m({type:"hole",lane:w,x:st[w]+ue(-.5,.5),s:r,w:2.3,l:2.2,spd:0,hit:!0,seed:Math.random()*10}),p(w,3)}break}case"works":{let b=d[0],S=ue(30,46);b!==void 0&&h>0&&(m({type:"works",lane:b,x:st[b],s:r,w:3.3,l:S,spd:0,hit:!0,solid:!0,seed:Math.random()}),p(b,S),l+=S*.35);break}case"acc":{let b=d[0];b!==void 0&&h>0&&(m({type:"acc",lane:b,x:st[b],s:r,w:3.4,l:8.5,spd:0,hit:!0,solid:!0,c1:Tt(jr),c2:Tt(jr)}),p(b,9));break}case"truck":{let b=d.find(S=>S>0);b!==void 0&&h>0&&(v("truck",b,t*ue(.38,.5),2.5,11,{color:Tt(["#d9423f","#2f74c4","#eeb43a","#3f9a5d"])}),l+=5);break}case"panne":f(3)&&(m({type:"panne",lane:3,x:st[3],s:r,w:2,l:3.4,spd:0,hit:!0,color:Tt(jr)}),p(3));break;case"jam":{if(!f(0)||!f(1)||!f(2))break;let b=3+Math.min(3,Math.floor(e/2)),S=t*.14;for(let w=0;w<b;w++)[0,1,2].forEach(C=>ac(C,u(S)+w*6.2+ue(0,1),S,!0));[0,1,2].forEach(w=>p(w,b*6.2)),x("cam")&&Math.random()<.55&&m({type:"police",lane:-1,x:9.6,s:r+b*3.5,w:2,l:3.4,spd:0}),m({type:"jamsign",lane:-1,x:8.8,s:r-45,w:1,l:.2,spd:0}),c.laneEnd[3]<r&&If(3,r,6),l+=b*6.2+14;break}case"cam":c.objs.some(b=>b.type==="cam")||m({type:"cam",lane:-1,x:8.6,s:r,w:1,l:.5,spd:0}),l*=.8;break;case"amb":{let b=c.player.lane===3?2:c.player.lane;c.amb={lane:b,x:st[b],s:0,w:2.2,l:6,warn:2,passed:!1},l*=.8;break}}if(g!=="jam"&&Math.random()<.5){let b=gi([0,1,2,2,1,0,3].filter(S=>c.laneEnd[S]<r));b.length&&If(b[0],r+2,Math.min(7,Math.floor((l-4)/4.2)),b)}return l}var Ef=()=>c.objs.some(n=>n.type==="speeder"&&!n.ko&&!n.dead);function jm(n,e,t){let i=Gt();return!c.objs.some(s=>s!==t&&s.solid&&s.lane===n&&s.s<i+e&&s.s+s.l>i-16)}function If(n,e,t,i){let s=i&&Math.random()<.3?Ot(n+Tt([-1,1]),0,2):n;c.laneEnd[s]>=e&&(s=n);for(let r=0;r<t;r++){let a=r<t/2?n:s;c.objs.push({type:"cub",lane:a,x:st[a],s:e+r*4.2,w:2,l:1.4,spd:0,bonus:!0,seed:r})}}function _x(n){let e=c.bonus,t=ms[e.kind],i=c.speed,s=Gt(),r=s+n,a=c.dist+n,o=ue(30,44);if(a>e.len-40)return o;if(c.marks.concat(c.bridges).some(f=>f.kind==="toll"&&(f.at!==void 0?Math.abs(a-f.at):Math.abs(r-f.s))<44))return 20;let l=f=>s+n*(1-f/i),u=(f,p,d)=>c.objs.push({type:"item",item:t.item,lane:f,x:st[f],s:p,w:2,l:1.8,spd:0,bonus:!0,seed:d});if(Math.random()<.55){let f=Math.random()<.45,p=Math.floor(Math.random()*4);for(let d=0;d<6;d++)f&&d%2===0&&d&&(p=Ot(p+Tt([-1,1]),0,3)),u(p,r+d*6,d);o+=30}else e.kind==="nl"?gi([0,1,2,3]).slice(0,Math.random()<.4?2:1).forEach(f=>{let p=ue(4,7);c.objs.push({type:"velo",lane:f,x:st[f]+ue(-.6,.6),s:l(p),w:1,l:1.8,spd:p,hit:!0,free:!0,seed:Math.random()*9,color:Tt(["#ff7a1a","#2f74c4","#e8413a","#3f9a5d"])})}):(gi([0,1,2]).slice(0,Math.random()<.35?2:1).forEach(f=>{if(e.kind==="de"&&f>0&&Math.random()<.5){let p=i*.3;c.objs.push({type:"truck",lane:f,x:st[f],s:l(p),w:2.5,l:11,spd:p,v0:p,hit:!0,solid:!0,color:Tt(["#d9423f","#2f74c4","#eeb43a"])})}else{let p=i*ue(.35,.5);ac(f,l(p),p)}}),u(Math.floor(Math.random()*4),r+18,0));return o}function ac(n,e,t,i){c.objs.push({type:"car",lane:n,x:st[n],s:e,w:2,l:3.4,spd:t,v0:t,color:Tt(jr),v:Math.floor(Math.random()*4),hit:!0,solid:!0,jam:i})}function wf(n){let e=c.player,t=Gt();return Math.abs(e.x-n.x)<(2+n.w)/2-.4&&n.s<t+3.2-.5&&n.s+n.l>t+.5}function rc(n){c.bonus||(c.multP+=n,c.multP>=6&&c.mult<5&&(c.multP-=6,c.mult++,c.st.mult=Math.max(c.st.mult,c.mult),rt("mult",c.mult),me("mult",c.mult),c.mult===5&&xs("mult5","good")),c.multP=Math.min(c.multP,6))}var Ti=(n,e)=>{let t=Math.round(n*c.mult);c.score+=t,Ds("+"+t,e)},sc=n=>{c.score=Math.max(0,c.score-n)};function xs(n,e){c.st.said[n]||(c.st.said[n]=1,dt("say."+n,e))}function dc(n,e){let t=n.x>c.player.x+.3?1:n.x<c.player.x-.3?-1:Tt([-1,1]);n.ko={vx:t*ue(5,10),vy:e?3:ue(5,9),y:0,r:0,vr:t*ue(3,8),t:0},n.hit=!1,n.solid=!1}var Ff={car:1,pepe:1,panne:1,chou:1,bcone:1,baril:1,velo:0,speeder:1};function Pf(n,e){let t=c.player;if(!(t.inv>0||c.fly>0||c.star>0)){if(c.nearC=null,me("impact",n),e&&Ff[n]&&dc(e),c.bonus){let i=Math.min(3,c.bonus.n);c.bonus.n-=i,t.inv=1.2,c.shake=.4,c.drag=.6,dt("crash."+n,"bad"),i&&Ds("\u2212"+i,"bad"),rt("crash",.6),me("vib",[120,50,120]);return}if(c.mult=1,c.multP=0,me("mult",1),(c.slowOn||c.mayo)&&(c.slow=0,c.slowOn=!1,c.mayo=0,me("lost")),c.cornets>0){c.cornets--,t.inv=1.4,c.shake=.3,me("skills"),dt("shield","gold"),rt("shield"),me("burst",t.x,1,12,"fries",26),me("vib",80);return}c.st.crash++,c.st.cpCrash++,c.lives--,t.inv=2,c.shake=.55,c.stop=.09,c.drag=1,dt("crash."+n,"bad"),rt(n==="hole"?"thump":"crash",1),me("burst",t.x,1,10+3.4,"spark",26),me("vib",[220,70,260]),c.lives<=0&&yx()}}function yx(){c.mode="dying",me("dying")}function Of(){c.continued=!0,c.lives=1,c.player.inv=3,c.drag=0,c.shake=0,c.objs=c.objs.filter(n=>n.s-c.pos>110||!n.hit),c.amb=null,c.boss&&(c.boss.off=Math.max(c.boss.off,po)),xi("play")}function bi(n){if(c.mode!=="play")return;if(c.lock>0){c.buf=n;return}let e=c.player,t=Ot(e.lane+n,0,3),i=e.lane;if(t===i)return;e.lane=t,rt("lane",t===3);let s=Gt()+3.2,r=Ai(),a=c.objs.find(o=>o.hit&&!o.bonus&&o.type!=="ice"&&Math.abs(o.x-st[i])<1.8&&o.s>s-.5&&o.s-s<(r-(o.spd||0))*.36+1);a&&!c.fly&&c.star<=0&&(c.nearC={o:a,t:.5}),c.tut&&xo(n>0?"right":"left")}function ji(n){if(c.mode!=="play")return;let e=Ot(c.gear+n,0,2);e!==c.gear&&(c.gear=e,rt("gear",e)),c.tut&&n>0&&xo("up"),c.tut&&n<0&&xo("down")}function pc(){if(c.mode!=="play"||c.cornets<3)return!1;c.cornets-=3;let n=0;for(let e of c.objs){let t=e.s-c.pos;t+e.l>2&&t<150&&e.hit&&(me("burst",e.x,1.2,t+e.l/2,"fries",14),dc(e),e.ko.vy+=4,Ff[e.type]||(e.gone=!0),n++)}return c.objs=c.objs.filter(e=>!e.gone),c.amb&&c.amb.warn<=0&&(c.amb=null),c.shake=.35,c.flash=.2,Ti(n*40,"gold"),c.boss&&c.boss.st!=="dead"&&(Lf(2),c.mode!=="play")||(me("burst",c.player.x,2,14,"fries",60),me("skills"),dt("storm","gold"),rt("storm"),me("vib",[60,40,60,40,120])),!0}function yo(){return c.mode!=="play"||c.roadstars<1||c.fly>0?!1:(c.roadstars--,c.flyMax=c.fly=c.perk==="rocket"?5.4:3.8,dt("fly","gold"),rt("rocket"),me("skills"),me("vib",150),!0)}var mc=()=>!c.bonus&&!c.tut&&cc("speeder");function gc(){if(c.mode!=="play"||!mc()||c.grease>0||c.fly>0)return!1;let n=c.player,e=Gt();c.grease=Jr.wait;for(let t=Math.max(0,n.lane-1);t<=Math.min(3,n.lane+1);t++)c.objs.push({type:"grease",lane:t,x:st[t],s:e-Jr.len-.4,w:3,l:Jr.len,spd:0,seed:Math.random()});return rt("grease"),me("burst",n.x,.7,10-.6,"fat",34),me("vib",45),c.amb&&c.amb.s<e&&dt("grease.amb","warn"),!0}function Mx(n){let e=c.player;n.skid={t:0,r:0,dir:n.lane<e.lane?-1:n.lane>e.lane?1:Tt([-1,1])},n.hit=!1,n.solid=!1,n.warn=0,c.st.grease++,Ti(250,"gold"),rc(2),dt("grease.hit","gold"),rt("skid"),me("grease"),me("vib",[40,40,110])}function Sx(n,e,t){let i=n.skid;i.t+=e,i.r+=i.dir*(5+i.t*9)*e,n.s+=(t+17)*e,i.t>.3&&(n.x+=i.dir*(i.t-.3)*13*e);let s=c.objs.find(a=>a!==n&&a.hit&&a.solid&&Math.abs(a.x-n.x)<(2+a.w)/2&&a.s<n.s+n.l&&a.s+a.l>n.s&&n.s>Gt());if(!s&&i.t<1.15&&Math.abs(n.x)<7.2){Math.random()<e*40&&me("burst",n.x,.3,n.s-c.pos,"dust",1);return}s&&Ff[s.type]&&dc(s),n.ko={vx:i.dir*8,vy:9.5,y:0,r:i.r,vr:i.dir*9,t:0};let r=n.s-c.pos;rt("crash",.6),me("burst",n.x,1,r,"spark",22),me("burst",n.x,1,r,"smoke",6),me("burst",n.x,1.2,r,"fat",12)}var Kr=["right","left","up","down","cub"];function xo(n){if(Kr[c.tut.step]===n){if(c.tut.step++,c.tut.t=0,rt("good"),Kr[c.tut.step]==="cub"){let e=Gt();[0,1,2].forEach(t=>If(t,e+45+t*24,5)),c.tut.need=c.st.cub+5}c.tut.step>=Kr.length?(c.tut=null,me("tut","done"),Ex()):me("tut",Kr[c.tut.step])}}function Ex(){c.objs=c.objs.filter(n=>n.s<c.pos+100),fc(130)}function xc(n,e){for(c.t+=n,c.pos+=e*n;c.pos+330+20>=c.decoNext;)Xm();c.pos>=c.oppNext&&(qm(c.pos+330+10),c.oppNext=c.pos+ue(8,30));for(let s of c.opp)s.s+=s.spd*n;let t=c.pos-16;c.opp=c.opp.filter(s=>s.s>t),c.deco=c.deco.filter(s=>s.s>t-6),c.bridges=c.bridges.filter(s=>s.s+(s.len||0)>t-8);for(let s of c.bridges)s.folk&&(s.fx+=(s.folk==="dragon"?3.2:1.6)*n);let i=c.objs.filter(s=>s.solid);for(let s of c.objs){if(s.ko){let r=s.ko;r.t+=n,r.vy-=22*n,r.y+=r.vy*n,r.y<0&&(r.y=0,r.vy*=-.35,r.vx*=.6,r.vr*=.5),s.x+=r.vx*n,r.r+=r.vr*n,s.s+=e*.55*Math.max(0,1-r.t)*n,r.t>2.2&&(s.dead=!0);continue}if(!s.free&&(s.spd>0||s.v0)){if(!s.jam){let r=null;for(let o of i){if(o===s||o.lane!==s.lane||o.s<=s.s)continue;o.s-(s.s+s.l)<13&&o.spd<s.v0&&(!r||o.s<r.s)&&(r=o)}let a=c.amb&&c.amb.warn<=0&&c.amb.lane===s.lane&&s.s>c.amb.s&&s.s-c.amb.s<50;if(r||a){let o=!1;if(s.type==="car"&&(a||s.s-c.pos>70))for(let l of gi([s.lane-1,s.lane+1])){if(l<0||l>2||i.some(p=>p!==s&&p.lane===l&&p.s<s.s+s.l+15&&p.s+p.l>s.s-11))continue;let u=s.lane,f=c.bonus||c.mode!=="play"?99:go();if(s.lane=l,f<99&&go()>f){s.lane=u;continue}s.blink=l>u?1:-1,o=!0;break}!o&&r&&(s.spd=Math.max(r.spd,s.spd-26*n),s.brake=!0)}else s.spd=Math.min(s.v0,s.spd+8*n),s.brake=!1;s.x+=(st[s.lane]-s.x)*Math.min(1,n*2.6)}s.s+=s.spd*n}}}var po=18;function wx(){let n=Gt(),e=n+60,t=Ai()*pi.ravito,i=gi(["pistolet","pistolet","pistolet","frite","frite","frite","frite","roadstar","roadstar","gaufre","gaufre"]);c.bossDist=c.dist,c.ravito={s0:n,end:e+t+4},c.objs=c.objs.filter(s=>s.s<n+90||s.bonus),i.forEach((s,r)=>{let a=r%2?Tt([0,1]):Tt([1,2]);c.objs.push({type:s,lane:a,x:st[a],s:e+(r+.5)*t/i.length,w:1.9,l:1.9,spd:0,bonus:!0,seed:Math.random()})});for(let s=0;s<t/6;s++){let r=Math.round(1+1.2*Math.sin(s*.42));c.objs.push({type:"cub",lane:r,x:st[r],s:e+s*6,w:2,l:1.4,spd:0,bonus:!0,seed:s})}c.deco=c.deco.filter(s=>!(s.x>9&&s.x<26&&s.s>e));for(let s of[.12,.45,.8])c.deco.push({kind:"frit",x:15,s:e+t*s,sc:1,seed:0,v:0});c.deco.sort((s,r)=>s.s-r.s),dt("ravito","gold"),rt("checkpoint"),me("ravito"),me("vib",[40,40,40])}function Tx(){c.boss={off:330,x:0,tx:0,hp:pi.hp,max:pi.hp,st:"arrive",t:0,atk:1.6,chargeNext:2.5,moveT:2.4,hitT:0,beep:0,splats:[]},c.objs=c.objs.filter(n=>n.s-c.pos<70),c.amb=null,c.tir=1.6,c.shots=[],dt("canon","gold"),me("boss","start"),me("vib",[200,100,200,100,400])}var Ax=(n,e)=>Math.abs(st[n]-e)<3;function Rx(){let n=c.boss,e=Gt(),t=[0,1,2,3].filter(i=>Ax(i,n.tx));gi(t).slice(0,Math.random()<.3+(1-n.hp/n.max)*.35?2:1).forEach(i=>{let s=Tt(["bcone","bcone","hole","baril"]),r=e+n.off-1.5,a=Ai()*.66;c.objs.push({type:s,lane:i,x:st[i]+ue(-.4,.4),s:r,w:s==="hole"?2.3:1.5,l:s==="hole"?2.2:1,spd:a,drop:!0,free:!0,hit:!0,seed:Math.random()*10})}),rt("drop")}function Lf(n,e){let t=c.boss;!t||t.st==="dead"||(t.hp=Math.max(0,t.hp-n),t.hitT=.3,c.shake=Math.max(c.shake,.14),c.score+=150*c.mult,t.splats.push({x:Ot((e===void 0?t.x:e)-t.x+ue(-.5,.5),-2.2,2.2),y:ue(1.9,4.5),r:ue(.75,1.2),a:ue(0,6)}),me("burst",t.x,3,t.off+10,"spark",14),me("burst",t.x,3,t.off+10,"caramel",14),rt("bosshit"),me("vib",50),Ds(t.max-t.hp+"/"+t.max,"gold"),t.hp<=0?Ix():n>1?dt("boss.storm","gold"):t.hp===5&&dt("boss.half","gold"))}function Cx(n,e){let t=c.boss,i=c.player,s=Gt(),r=1-t.hp/t.max,a=c.tour*.25;switch(t.t+=n,t.hitT=Math.max(0,t.hitT-n),t.st){case"arrive":t.off+=(po-t.off)*Math.min(1,n*2),t.off<po+3&&(t.st="fight");break;case"fight":t.moveT-=n,t.moveT<=0&&(t.moveT=ue(1.5,2.5)-r*.5-a,t.tx=Tt(km.filter(o=>o!==t.tx))),t.atk-=n,t.atk<=0&&(t.atk=ue(1.1,1.7)-r*.35-a,Rx()),t.hp<=t.max*.6&&(t.chargeNext-=n,t.chargeNext<=0&&(t.st="warn",t.warn=1.3,t.tx=t.x,dt("boss.back","bad")));break;case"warn":t.warn-=n,t.beep-=n,t.beep<=0&&(t.beep=.22,rt("beep")),t.warn<=0&&(t.st="charge",t.rammed=!1);break;case"charge":t.off-=40*n,t.off<=1.5&&(t.st="back");break;case"back":t.off+=26*n,t.off>=po&&(t.off=po,t.st="fight",t.chargeNext=ue(6,8)-a*4);break}t.x+=(t.tx-t.x)*Math.min(1,n*1.6),c.tir-=n,c.tir<=0&&t.off<60&&(c.tir=pi.tir,c.recul=1,c.shots.push({x:i.x,y:2.1+i.lift*5.4,d:3,t:0}),rt("canon"));for(let o of c.shots)if(o.t+=n,o.d+=36*n,o.d>=t.off-.5&&!o.fini)if(Math.abs(o.x-t.x)<3.5){if(o.fini=!0,Lf(1,o.x),c.mode!=="play")return}else o.d>t.off+40&&(o.fini=!0);c.shots=c.shots.filter(o=>!o.fini),t.off<3&&!t.rammed&&Math.abs(i.x-t.x)<3.9&&c.fly<=0&&(t.rammed=!0,c.star>0?(Lf(2),c.mode==="play"&&dt("boss.star","gold")):Pf("boss"))}function fo(n){let e=c.boss,t=e.off+10,i=e.x+ue(-2,2)*Math.min(1,n+.3);c.shake=Math.max(c.shake,.5*n),rt("boom",n),me("burst",i,ue(2,4.5),t+ue(0,3),"fire",30*n),me("burst",i,3.5,t+1,"smoke",14*n),me("burst",i,3,t,"spark",30*n),me("burst",i,3,t,"caramel",24*n),me("boum",i,3.2,t,n)}var mo=[[0,()=>{fo(1.4),me("burst",c.boss.x,5,c.boss.off+10,"confetti",110),me("vib",[100,50,100,50,500])}],[.3,()=>rt("derape")],[.45,()=>fo(.8)],[1,()=>fo(.9)],[1.55,()=>fo(.6)],[2.45,()=>{rt("porte"),me("vib",30)}],[3.35,()=>rt("porte",1)],[4.3,()=>{rt("canette"),me("mousse"),me("vib",40)}],[4.75,()=>dt("fin.sante","gold")],[5.35,()=>rt("glou")],[6.5,()=>fo(.7)],[pi.fin,()=>{c.dist=c.lv.len,xi("leveldone")}]];function Ix(){let n=c.player,e=5e3*(1+c.tour),t=Ai();c.score+=e,c.boss.st="dead",c.flash=.45,c.shake=.8,c.objs=c.objs.filter(i=>i.ko),c.shots=[],c.star=0,c.fly=0,c.slow=0,c.slowOn=!1,c.mayo=0,c.ts=1,c.drag=0,c.bau=0,c.lock=0,c.buf=null,c.nearC=null,c.fog=0,c.fogT=0,n.inv=0,n.hop=0,c.bridges=c.bridges.filter(i=>i.s<Gt()-4),c.marks=[],Zm({at:c.dist+t*pi.stop/2+11,kind:"gantry",city:"to",final:!0,country:c.lv.country}),c.fin={t:0,v0:t,v:t,yaw:0,ev:0,stop:.16},xi("finale"),me("boss","dead"),dt("boss.dead","gold",{n:e})}var Px=n=>n*n*(3-2*n);function Lx(n){let e=c.fin,t=c.boss,i=c.player;if(c.flash=Math.max(0,c.flash-n),c.shake=Math.max(0,c.shake-n),e.stop>0){e.stop-=n;return}e.t+=n;let s=e.t,r=Ot((s-.15)/(pi.stop-.1),0,1);for(e.v=e.v0*Math.max(0,1-s/pi.stop),xc(n,e.v),e.yaw=r<.2?-.34*Math.sin(r/.2*Math.PI):2.62*Px((r-.2)/.8),i.x+=(.7-i.x)*Math.min(1,n*1.9),i.vx=0,i.lift=Math.max(0,i.lift-n*2),t.x+=(-2.3-t.x)*Math.min(1,n*1.4),t.off+=(17-t.off)*Math.min(1,n*1.4),e.v>4&&r>.15&&Math.random()<n*50&&me("burst",i.x+ue(-1.4,1.4),.3,10+ue(-1,3),"dust",2);e.ev<mo.length&&s>=mo[e.ev][0];)mo[e.ev++][1]()}function Mo(){let n=c.fin;c.mode==="finale"&&n.t>3.6&&n.ev<mo.length&&(n.ev=mo.length-1,n.t=pi.fin)}function Nx(n){let e=c.st.cpCrash===0;c.st.cpCrash=0,e&&Ti(250,"good"),dt(e?"cp.clean":"cp.pass",e?"good":"info",{city:n.city}),rt("checkpoint"),me("checkpoint"),n.cp===2&&(c.st.holes===0?xs("noholes","good"):c.st.crash===0&&xs("clean","good"))}function Zm(n){let e=Gt()+(n.at-c.dist),t={...n,s:e};n.kind==="tunnel"?(c.bridges=c.bridges.filter(i=>i.s+10<e-20||i.s>e+n.len+25),c.deco=c.deco.filter(i=>i.s<e-6||i.s>e+n.len+6)):c.bridges=c.bridges.filter(i=>i.kind==="tunnel"||Math.abs(i.s-e)>30),n.final&&(n.country||n.bonusEnd)&&(c.smoothFrom=Math.min(c.smoothFrom,e-40)),c.bridges.push(t)}function Jm(n){let e=c.player,t=c.lv,i=c.bonus,s=i?i.len:t.len,r=bo();if(c.stop>0){c.stop-=n;return}i||(c.speed=c.base*(1+.1*r+(!c.endless&&r>.86?.06:0))),!i&&t.boss&&!c.bossDone&&r>=pi.at&&(c.bossDone=!0,wx()),c.ravito&&Gt()>c.ravito.end&&(c.ravito=null,Tx());let a=!!(c.ravito||c.boss);c.drag=Math.max(0,c.drag-n*.85);let o=Ai();xc(n,o);let l=Gt(),u=e.x;if(c.lock>0&&(c.lock=Math.max(0,c.lock-n),c.lock===0&&c.buf)){let h=c.buf;c.buf=null,bi(h)}if(e.x+=(st[e.lane]-e.x)*Math.min(1,n*(c.lock>0?6:13)),e.vx+=((e.x-u)/Math.max(n,.001)-e.vx)*Math.min(1,n*18),e.inv=Math.max(0,e.inv-n),e.hop=Math.max(0,e.hop-n*2.4),c.fly>0&&(c.fly-=n,c.fly<=0&&(c.fly=0,e.inv=Math.max(e.inv,.9),rt("land"),me("burst",e.x,.2,10+1.5,"dust",16))),e.lift+=((c.fly>.25?1:0)-e.lift)*Math.min(1,n*6),c.shake=Math.max(0,c.shake-n),c.flash=Math.max(0,c.flash-n),c.recul=Math.max(0,c.recul-n*5),c.tut||(c.dist+=o*n),a&&(c.dist=Math.min(c.dist,c.bossDist)),c.tut||(c.score+=o*n*(1+c.d*.2)*Um[c.gear]*(i?.5:c.mult)),c.gear===2&&!i&&(c.st.fast+=o*n),c.nearC&&(c.nearC.t-=n,c.nearC.t<=0&&(c.nearC=null,c.st.near++,Ti(60,"near"),rc(2),rt("near"),me("near"),c.st.near===5&&xs("near5","good"))),c.boss&&Cx(n,o),c.mode!=="play")return;for(;c.marks.length&&c.marks[0].at-c.dist<=345;)Zm(c.marks.shift());c.pos>=c.nextSpawn&&(c.nextSpawn=c.pos+Ym(520)),!i&&!a&&!c.tut&&(c.veille-=n)<=0&&(c.veille=.25,bx()),c.pos>=c.bridgeNext&&c.dist<s-330-60&&!a&&($m(),c.bridgeNext=c.pos+ue(170,300)),c.tunnel=0;for(let h of c.bridges)if(h.folk&&!h.announced&&h.s-c.pos<80&&(h.announced=!0,dt("folk."+h.folk,"folk"),me("folk",h.folk)),h.cp&&!h.done&&h.s<=l&&(h.done=!0,Nx(h)),h.kind==="tunnel"&&(l>h.s-6&&l<h.s+h.len&&(c.tunnel=1),h.leg&&!h.done&&l>h.s+45&&(h.done=!0,gx(),me("leg",c.legN)),!h.warned&&h.s-l<90&&(h.warned=!0,dt("tunnel","info"))),h.kind==="toll"&&!h.done&&(!h.hint&&h.s-l<170&&(h.hint=!0,dt("toll.hint","good")),h.s<=l+1.5))if(h.done=!0,e.lane===h.open)c.score+=500,Ds("+500","good"),dt("toll.ok","good"),rt("good"),me("vib",30);else{let x=Math.min(3,i.n);i.n-=x,sc(150),c.shake=.45,c.drag=.5,dt("toll.no","bad"),x&&Ds("\u2212"+x,"bad"),rt("crash",.6),me("burst",e.x,1,10+3.4,"spark",16),me("vib",[160,60,160])}c.newsT>0&&(c.newsT-=n,c.newsT<=0&&me("radio","news",c.level)),c.radioNext-=n,!i&&!a&&!c.tut&&c.radioNext<=0&&(me("radio","traffic",t.id),c.radioNext=ue(24,36)),!i&&!c.endless&&!c.sprint&&r>.86&&!a&&(c.sprint=!0,dt(t.country?"sprint.border":"sprint.city","gold",{city:"to"}),rt("sprint"),me("sprint"));let f=!i&&cc("fog")&&(t.id==="ard"||c.tour>0&&ps[c.sky].lights>.5);c.fogNext-=n,c.fogT-=n,f&&c.fogNext<=0&&(c.fogT=ue(6,10),c.fogNext=ue(18,32),dt("fog","info")),c.fog+=((c.fogT>0?1:0)-c.fog)*Math.min(1,n*1.1);let p=c.ravito?14:c.mayo>0?9:c.perk==="magnet"?5.2:0;for(let h of c.objs){if(h.ko)continue;h.drop&&(h.s+=h.spd*n);let x=h.s-c.pos;switch(h.type){case"speeder":if(h.skid){Sx(h,n,o);break}if(h.warn>0){if(h.warn-=n,h.s=l-yr.back,h.warn<=0)if(jm(h.lane,30,h))h.hit=!0,h.right=h.lane>e.lane,rt("whoosh");else if((h.wait-=.3)>0)h.warn=.3;else{h.dead=!0;break}}else{if(h.spd=o+13,h.s+=h.spd*n,!h.cut&&h.s>l+4.5){h.cut=!0;let _=e.lane;_!==h.lane&&_<3&&!c.objs.some(g=>g!==h&&g.solid&&g.lane===_&&g.s>l&&g.s<l+32)&&(h.lane=_,h.cutT=.9),dt(h.right?"speeder.right":"speeder.left","warn"),me("word",2)}h.cutT=Math.max(0,(h.cutT||0)-n),h.x+=(st[h.lane]-h.x)*Math.min(1,n*(h.cut?5:3))}h.s<l&&c.objs.some(_=>_.type==="grease"&&_.lane===h.lane&&h.s+h.l>_.s&&h.s<_.s+_.l)&&Mx(h);break;case"caravan":h.s+=h.spd*n,h.x=st[h.lane]+Math.sin(c.t*1.4+h.ph)*1.9;break;case"convoi":h.s+=h.spd*n;break;case"ghost":h.s=h.parent.s;break;case"velo":h.s+=h.spd*n,h.x+=Math.sin(c.t*3+h.seed)*.25*n;break;case"boar":x<95&&(h.moving||(h.moving=!0,dt("boar","warn"),rt("boar")),h.x+=h.dir*7*n);break;case"truck":if(h.choux>0&&x>16&&x<150&&(h.drop2=(h.drop2||0)-n,h.drop2<=0)){h.drop2=.55,h.choux--;let _=go();gi([-1,0,1]).map(m=>Ot(h.lane+m,0,3)).find(m=>(c.objs.push({type:"chou",lane:m,x:st[m]+ue(-.8,.8),s:h.s-1.5,w:1.1,l:1,spd:0,hit:!0,seed:Math.random()*6}),go()<=_||!c.objs.pop()))!==void 0&&!h.announced&&(h.announced=!0,dt("choux","warn"))}break;case"police":!h.checked&&h.s<=l+2&&(h.checked=!0,e.lane===3&&!c.fly&&(c.flash=.3,sc(300),c.st.flash++,Ds("\u2212300","bad"),dt("flash.bau","warn"),rt("shutter"),me("vib",120)));break;case"cam":if(!h.checked){let _=h.s-l;_<230&&(c.camBeep-=n,h.warned||(h.warned=!0,c.camBeep=0),c.camBeep<=0&&(c.camBeep=Math.max(.18,_/110),rt("radar"))),_<=2&&(h.checked=!0,c.gear===2&&!c.fly?(c.flash=.4,sc(400),c.st.flash++,Ds("\u2212400","bad"),dt("flash.cam","warn",{n:lc()}),rt("shutter"),me("vib",150)):(Ti(50,"good"),dt("flash.ok","good")))}break}if(c.st.flash>=2&&xs("flash2","warn"),p&&h.bonus&&!h.taken&&x>0&&x<45&&(c.ravito||c.mayo>0||h.type==="cub"||h.type==="item")&&Math.abs(h.x-e.x)<p&&(h.x+=(e.x-h.x)*Math.min(1,n*(c.ravito?5.5:3.5))),h.hit&&wf(h)){if(c.fly>0)continue;if(h.type==="ice"){h.hit=!1,c.star<=0&&(e.lane=Ot(e.lane+(e.lane===0?1:e.lane===3?-1:Tt([-1,1])),0,3),c.lock=.7,dt("ice","ice"),rt("skid"),me("vib",60));continue}if(c.star>0){me("burst",h.x,1,x,"spark",14),me("strike",h.x,x+1),dc(h),Ti(50,"gold"),rt("smash");continue}if(h.type==="hole"&&c.perk==="holes"){h.hit=!1,e.hop=1,rt("thump",.5),Ti(20,"good");continue}if(e.inv>0){h.type!=="works"&&h.type!=="convoi"&&(h.hit=h.type==="hole"?!1:h.hit);continue}if(h.hit=!1,h.type==="hole"&&(e.hop=1,c.st.holes++,me("hen",h.x,x+1),c.st.holes===3&&xs("holes3","warn")),Pf(h.type,h),c.mode!=="play")return}h.solid&&h.spd>0&&!h.passed&&h.s+h.l<l&&h.type!=="ghost"&&h.type!=="speeder"&&(h.passed=!0,h.hit&&(c.st.passed++,rc(1))),h.bonus&&!h.taken&&wf(h)&&(h.taken=!0,Dx(h))}c.objs=c.objs.filter(h=>h.s+h.l>c.pos-16&&!h.taken&&!h.dead&&h.s<c.pos+330+260);let d=c.amb;if(d)if(d.warn>0)d.warn-=n,c.sirenT-=n,d.s=c.pos-14,c.sirenT<=0&&(c.sirenT=.9,rt("siren"));else{if(d.s+=(o+Math.max(9,.32*o))*n,wf(d)&&!d.blocked&&!c.fly&&c.star<=0&&e.inv<=0&&(d.blocked=!0,Pf("amb"),c.mode!=="play"))return;!d.passed&&!d.blocked&&d.s>l+3.2&&(d.passed=!0,c.st.amb++,Ti(150,"good"),rc(2),dt("amb.ok","good"),rt("good"),c.st.amb===3&&xs("amb3","good"),c.st.amb===5&&xs("amb5","good")),d.s-c.pos>220&&(c.amb=null)}e.lane===3&&!c.fly&&!c.tut&&!i&&!c.ravito?(c.bau+=n,c.bau>3.4&&(c.bau=0,sc(150),Ds("\u2212150","bad"),dt("bau","warn"),rt("bad"),me("vib",100))):c.bau=0,!i&&t.country&&!c.endless&&c.dist>t.len*.72&&(c.vibT-=n,c.vibT<=0&&(c.vibT=ue(1.2,2.8),me("vib",35))),c.dist>=s&&xi(i?"bonusdone":"leveldone")}function Dx(n){let e=[n.x,1.4,n.s-c.pos];switch(n.type){case"cub":c.st.cub++,c.score+=10*c.mult,rt("coin"),me("cub"),c.tut&&Kr[c.tut.step]==="cub"&&c.st.cub>=c.tut.need&&xo("cub");return;case"item":{let t=c.bonus;t.n++,c.score+=40,rt("coin"),t.n%10===0&&dt("bonus.count","gold",{n:t.n,item:ms[t.kind].item});return}case"frite":c.cornets++,dt(c.cornets===3?"got.frite3":"got.frite","gold",{n:c.cornets});break;case"gaufre":Ti(300,"gold"),dt("got.gaufre","gold");break;case"roadstar":c.roadstars++,dt("got.roadstar","gold");break;case"praline":c.star=Ql,dt("got.praline","odin"),me("odin"),rt("thunder");break;case"speculoos":c.slow=ec.t,c.slowOn=!0,dt("got.speculoos","gold");break;case"pistolet":c.lives<c.maxLives+1?(c.lives++,dt("got.pistolet","good"),me("lives")):Ti(400,"good");break;case"mayo":c.mayo&&Ti(300,"gold"),c.mayo=1,dt("got.mayo","gold");break}me("burst",...e,"gold",18),rt("power",n.type),me("skills"),me("vib",25)}function zf(n){if(c.mode==="play"){let e=c.star>0;c.star=Math.max(0,c.star-n),c.slow=Math.max(0,c.slow-n),c.grease=Math.max(0,c.grease-n),e&&c.star<=0&&(c.player.inv=Math.max(c.player.inv,.8)),c.tut&&(c.tut.t+=n,c.tut.step===4&&c.tut.t>9&&xo("cub")),c.ts+=((c.slow>0?ec.fort:c.slowOn?ec.doux:1)-c.ts)*Math.min(1,n*7),Jm(n*c.ts)}else if(c.mode==="finale")Lx(n);else if(c.mode==="dying"){c.t+=n,c.shake=Math.max(0,c.shake-n),c.flash=Math.max(0,c.flash-n),c.drag=1;let e=Ai()*Math.max(0,c.dieV=(c.dieV===void 0?1:c.dieV)-n*1.1);c.pos+=e*n}else if(c.mode==="title"){if(xc(n,20),c.player.lane=2,c.player.x=st[2],c.player.vx=0,c.player.inv=0,c.pos>=c.nextSpawn){let e=Math.random()<.5?0:1,t=20*ue(.45,.62);c.objs.some(i=>i.lane===e&&i.s>c.pos+150)||ac(e,c.pos+240,t),c.nextSpawn=c.pos+ue(14,40)}c.pos>=c.bridgeNext&&($m(),c.bridgeNext=c.pos+ue(260,420)),c.objs=c.objs.filter(e=>e.s+e.l>c.pos-16&&!e.dead)}else c.t+=n*.3;c.mode!=="dying"&&(c.dieV=void 0)}var jh={};Kl(jh,{burst:()=>Kt,clearSigns:()=>Gp,dbg:()=>DS,draw:()=>Hp,grass:()=>Xp,guy:()=>Ip,init:()=>zp,resize:()=>Ja,screenPos:()=>Vp,setQuality:()=>Yh,setSignText:()=>Dp,skyColors:()=>Wp,theme:()=>Bp,thumb:()=>NS,view:()=>Ke});var L0=0,Sd=1,N0=2;var Pr=1,D0=2,La=3,js=0,Kn=1,hi=2,ss=0,Na=1,Zs=2,Ed=3,wd=4,Pu=5;var Lr=100,U0=101,k0=102,F0=103,O0=104,z0=200,Lu=201,B0=202,G0=203,Td=204,al=205,H0=206,V0=207,W0=208,X0=209,q0=210,$0=211,Y0=212,j0=213,Z0=214,Wc=0,Xc=1,qc=2,xa=3,$c=4,Yc=5,jc=6,Zc=7,Nu=0,J0=1,K0=2,Di=0,Ad=1,Rd=2,Cd=3,ol=4,Id=5,Pd=6,Ld=7;var Nd=300,Js=301,Nr=302,Du=303,Uu=304,ll=306,Gs=1e3,Ji=1001,Jc=1002,An=1003,Q0=1004;var cl=1005;var bn=1006,ku=1007;var rs=1008;var si=1009,Dd=1010,Ud=1011,Da=1012,Fu=1013,Ui=1014,_i=1015,ki=1016,Ou=1017,zu=1018,Ua=1020,kd=35902,Fd=35899,Od=1021,zd=1022,yi=1023,Qi=1026,Ks=1027,Bu=1028,Gu=1029,Qs=1030,Hu=1031;var Vu=1033,ul=33776,hl=33777,fl=33778,dl=33779,Wu=35840,Xu=35841,qu=35842,$u=35843,Yu=36196,ju=37492,Zu=37496,Ju=37488,Ku=37489,pl=37490,Qu=37491,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,ah=37814,oh=37815,lh=37816,ch=37817,uh=37818,hh=37819,fh=37820,dh=37821,ph=36492,mh=36494,gh=36495,xh=36283,bh=36284,ml=36285,vh=36286;var Uo=2300,Kc=2301,Hc=2302,fd=2303,dd=2400,pd=2401,md=2402;var eg=3200;var _h=0,tg=1,As="",nn="srgb",ko="srgb-linear",Fo="linear",Ft="srgb";var Vc=7680;var ng=519,ig=512,sg=513,rg=514,yh=515,ag=516,og=517,Mh=518,lg=519,cg=35044,Sh=35048;var Bd="300 es",Li=2e3,ba=2001;function Ux(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ug(){let n=Oo("canvas");return n.style.display="block",n}var Km={},va=null;function Gd(...n){let e="THREE."+n.shift();va?va("log",e,...n):console.log(e,...n)}function hg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=hg(n);let e="THREE."+n.shift();if(va)va("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=hg(n);let e="THREE."+n.shift();if(va)va("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ar(...n){let e=n.join(" ");e in Km||(Km[e]=!0,je(...n))}function fg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var dg={[Wc]:Xc,[qc]:jc,[$c]:Zc,[xa]:Yc,[Xc]:Wc,[jc]:qc,[Zc]:$c,[Yc]:xa},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qm=1234567,Po=Math.PI/180,_a=180/Math.PI;function Dr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Hd(n,e){return(n%e+e)%e}function Fx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ox(n,e,t){return n!==e?(t-n)/(e-n):0}function Lo(n,e,t){return(1-t)*n+t*e}function zx(n,e,t,i){return Lo(n,e,1-Math.exp(-t*i))}function Bx(n,e=1){return e-Math.abs(Hd(n,e*2)-e)}function Gx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Vx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wx(n,e){return n+Math.random()*(e-n)}function Xx(n){return n*(.5-Math.random())}function qx(n){n!==void 0&&(Qm=n);let e=Qm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $x(n){return n*Po}function Yx(n){return n*_a}function jx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Zx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),u=r((e+i)/2),f=a((e+i)/2),p=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*p,l*d,o*u);break;case"YZY":n.set(l*d,o*f,l*p,o*u);break;case"ZXZ":n.set(l*p,l*d,o*f,o*u);break;case"XZX":n.set(o*f,l*x,l*h,o*u);break;case"YXY":n.set(l*h,o*f,l*x,o*u);break;case"ZYZ":n.set(l*x,l*h,o*f,o*u);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Eh={DEG2RAD:Po,RAD2DEG:_a,generateUUID:Dr,clamp:vt,euclideanModulo:Hd,mapLinear:Fx,inverseLerp:Ox,lerp:Lo,damp:zx,pingpong:Bx,smoothstep:Gx,smootherstep:Hx,randInt:Vx,randFloat:Wx,randFloatSpread:Xx,seededRandom:qx,degToRad:$x,radToDeg:Yx,isPowerOfTwo:jx,ceilPowerOfTwo:Zx,floorPowerOfTwo:Jx,setQuaternionFromProperEuler:Kx,normalize:$n,denormalize:ma},Yd=class Yd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yd.prototype.isVector2=!0;var he=Yd,Bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],u=i[s+1],f=i[s+2],p=i[s+3],d=r[a+0],h=r[a+1],x=r[a+2],_=r[a+3];if(p!==_||l!==d||u!==h||f!==x){let g=l*d+u*h+f*x+p*_;g<0&&(d=-d,h=-h,x=-x,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,l=l*m+d*o,u=u*m+h*o,f=f*m+x*o,p=p*m+_*o}else{l=l*m+d*o,u=u*m+h*o,f=f*m+x*o,p=p*m+_*o;let v=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=v,u*=v,f*=v,p*=v}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],f=i[s+3],p=r[a],d=r[a+1],h=r[a+2],x=r[a+3];return e[t]=o*x+f*p+l*h-u*d,e[t+1]=l*x+f*d+u*p-o*h,e[t+2]=u*x+f*h+o*d-l*p,e[t+3]=f*x-o*p-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),f=o(s/2),p=o(r/2),d=l(i/2),h=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*f*p+u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p-d*h*x;break;case"YXZ":this._x=d*f*p+u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p+d*h*x;break;case"ZXY":this._x=d*f*p-u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p-d*h*x;break;case"ZYX":this._x=d*f*p-u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p+d*h*x;break;case"YZX":this._x=d*f*p+u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p-d*h*x;break;case"XZY":this._x=d*f*p-u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p+d*h*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],f=t[6],p=t[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-u)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-u)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+u)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,f=t._w;return this._x=i*f+a*o+s*u-r*l,this._y=s*f+a*l+r*o-i*u,this._z=r*f+a*u+i*l-s*o,this._w=a*f-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,t=Math.sin(t*u)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jd=class jd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(e0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(e0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*i),f=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*u+a*p-o*f,this.y=i+l*f+o*u-r*p,this.z=s+l*p+r*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gf.copy(this).projectOnVector(e),this.sub(Gf)}reflect(e){return this.sub(Gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jd.prototype.isVector3=!0;var N=jd,Gf=new N,e0=new Bn,Zd=class Zd{constructor(e,t,i,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u)}set(e,t,i,s,r,a,o,l,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],f=i[4],p=i[7],d=i[2],h=i[5],x=i[8],_=s[0],g=s[3],m=s[6],v=s[1],E=s[4],b=s[7],S=s[2],w=s[5],C=s[8];return r[0]=a*_+o*v+l*S,r[3]=a*g+o*E+l*w,r[6]=a*m+o*b+l*C,r[1]=u*_+f*v+p*S,r[4]=u*g+f*E+p*w,r[7]=u*m+f*b+p*C,r[2]=d*_+h*v+x*S,r[5]=d*g+h*E+x*w,r[8]=d*m+h*b+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-i*r*f+i*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=f*a-o*u,d=o*l-f*r,h=u*r-a*l,x=t*p+i*d+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(s*u-f*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(i*l-u*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hf.makeScale(e,t)),this}rotate(e){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hf.makeRotation(-e)),this}translate(e,t){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zd.prototype.isMatrix3=!0;var at=Zd,Hf=new at,t0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){let n={enabled:!0,workingColorSpace:ko,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ko]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:t0,fromXYZ:n0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:t0,fromXYZ:n0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var Et=Qx();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ta,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ta===void 0&&(ta=Oo("canvas")),ta.width=e.width,ta.height=e.height;let s=ta.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ta}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eb=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vf(s[a].image)):r.push(Vf(s[a]))}else r=Vf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Vf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var tb=0,Wf=new N,jn=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=bn,a=rs,o=yi,l=si,u=n.DEFAULT_ANISOTROPY,f=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Dr(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Wf).x}get height(){return this.source.getSize(Wf).y}get depth(){return this.source.getSize(Wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Nd;jn.DEFAULT_ANISOTROPY=1;var Jd=class Jd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],f=l[4],p=l[8],d=l[1],h=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+_)<.1&&Math.abs(x+g)<.1&&Math.abs(u+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(u+1)/2,b=(h+1)/2,S=(m+1)/2,w=(f+d)/4,C=(p+_)/4,y=(x+g)/4;return E>b&&E>S?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=C/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=y/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-x)*(g-x)+(p-_)*(p-_)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(p-_)/v,this.z=(d-f)/v,this.w=Math.acos((u+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jd.prototype.isVector4=!0;var Qt=Jd,eu=class extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new jn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends eu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zo=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tu=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Iu=class Iu{constructor(e,t,i,s,r,a,o,l,u,f,p,d,h,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,u,f,p,d,h,x,_,g)}set(e,t,i,s,r,a,o,l,u,f,p,d,h,x,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=f,m[10]=p,m[14]=d,m[3]=h,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Iu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/na.setFromMatrixColumn(e,0).length(),r=1/na.setFromMatrixColumn(e,1).length(),a=1/na.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*f,h=a*p,x=o*f,_=o*p;t[0]=l*f,t[4]=-l*p,t[8]=u,t[1]=h+x*u,t[5]=d-_*u,t[9]=-o*l,t[2]=_-d*u,t[6]=x+h*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,h=l*p,x=u*f,_=u*p;t[0]=d+_*o,t[4]=x*o-h,t[8]=a*u,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=h*o-x,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,h=l*p,x=u*f,_=u*p;t[0]=d-_*o,t[4]=-a*p,t[8]=x+h*o,t[1]=h+x*o,t[5]=a*f,t[9]=_-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,h=a*p,x=o*f,_=o*p;t[0]=l*f,t[4]=x*u-h,t[8]=d*u+_,t[1]=l*p,t[5]=_*u+d,t[9]=h*u-x,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*u,x=o*l,_=o*u;t[0]=l*f,t[4]=_-d*p,t[8]=x*p+h,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=h*p+x,t[10]=d-_*p}else if(e.order==="XZY"){let d=a*l,h=a*u,x=o*l,_=o*u;t[0]=l*f,t[4]=-p,t[8]=u*f,t[1]=d*p+_,t[5]=a*f,t[9]=h*p-x,t[2]=x*p-h,t[6]=o*f,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nb,e,ib)}lookAt(e,t,i){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Us.crossVectors(i,ai),Us.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Us.crossVectors(i,ai)),Us.normalize(),bc.crossVectors(ai,Us),s[0]=Us.x,s[4]=bc.x,s[8]=ai.x,s[1]=Us.y,s[5]=bc.y,s[9]=ai.y,s[2]=Us.z,s[6]=bc.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],f=i[1],p=i[5],d=i[9],h=i[13],x=i[2],_=i[6],g=i[10],m=i[14],v=i[3],E=i[7],b=i[11],S=i[15],w=s[0],C=s[4],y=s[8],R=s[12],P=s[1],L=s[5],O=s[9],B=s[13],D=s[2],U=s[6],q=s[10],V=s[14],Q=s[3],Y=s[7],ee=s[11],te=s[15];return r[0]=a*w+o*P+l*D+u*Q,r[4]=a*C+o*L+l*U+u*Y,r[8]=a*y+o*O+l*q+u*ee,r[12]=a*R+o*B+l*V+u*te,r[1]=f*w+p*P+d*D+h*Q,r[5]=f*C+p*L+d*U+h*Y,r[9]=f*y+p*O+d*q+h*ee,r[13]=f*R+p*B+d*V+h*te,r[2]=x*w+_*P+g*D+m*Q,r[6]=x*C+_*L+g*U+m*Y,r[10]=x*y+_*O+g*q+m*ee,r[14]=x*R+_*B+g*V+m*te,r[3]=v*w+E*P+b*D+S*Q,r[7]=v*C+E*L+b*U+S*Y,r[11]=v*y+E*O+b*q+S*ee,r[15]=v*R+E*B+b*V+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],p=e[6],d=e[10],h=e[14],x=e[3],_=e[7],g=e[11],m=e[15],v=l*h-u*d,E=o*h-u*p,b=o*d-l*p,S=a*h-u*f,w=a*d-l*f,C=a*p-o*f;return t*(_*v-g*E+m*b)-i*(x*v-g*S+m*w)+s*(x*E-_*S+m*C)-r*(x*b-_*w+g*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],u=e[6],f=e[10];return t*(a*f-o*u)-i*(r*f-o*l)+s*(r*u-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=e[9],d=e[10],h=e[11],x=e[12],_=e[13],g=e[14],m=e[15],v=t*o-i*a,E=t*l-s*a,b=t*u-r*a,S=i*l-s*o,w=i*u-r*o,C=s*u-r*l,y=f*_-p*x,R=f*g-d*x,P=f*m-h*x,L=p*g-d*_,O=p*m-h*_,B=d*m-h*g,D=v*B-E*O+b*L+S*P-w*R+C*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return e[0]=(o*B-l*O+u*L)*U,e[1]=(s*O-i*B-r*L)*U,e[2]=(_*C-g*w+m*S)*U,e[3]=(d*w-p*C-h*S)*U,e[4]=(l*P-a*B-u*R)*U,e[5]=(t*B-s*P+r*R)*U,e[6]=(g*b-x*C-m*E)*U,e[7]=(f*C-d*b+h*E)*U,e[8]=(a*O-o*P+u*y)*U,e[9]=(i*P-t*O-r*y)*U,e[10]=(x*w-_*b+m*v)*U,e[11]=(p*b-f*w-h*v)*U,e[12]=(o*R-a*L-l*y)*U,e[13]=(t*L-i*R+s*y)*U,e[14]=(_*E-x*S-g*v)*U,e[15]=(f*S-p*E+d*v)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,u=r*a,f=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,f*o+i,f*l-s*a,0,u*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,f=a+a,p=o+o,d=r*u,h=r*f,x=r*p,_=a*f,g=a*p,m=o*p,v=l*u,E=l*f,b=l*p,S=i.x,w=i.y,C=i.z;return s[0]=(1-(_+m))*S,s[1]=(h+b)*S,s[2]=(x-E)*S,s[3]=0,s[4]=(h-b)*w,s[5]=(1-(d+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(x+E)*C,s[9]=(g-v)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=na.set(s[0],s[1],s[2]).length(),o=na.set(s[4],s[5],s[6]).length(),l=na.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let u=1/a,f=1/o,p=1/l;return Ri.elements[0]*=u,Ri.elements[1]*=u,Ri.elements[2]*=u,Ri.elements[4]*=f,Ri.elements[5]*=f,Ri.elements[6]*=f,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,t.setFromRotationMatrix(Ri),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Li,l=!1){let u=this.elements,f=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Li)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ba)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Li,l=!1){let u=this.elements,f=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Li)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===ba)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Iu.prototype.isMatrix4=!0;var At=Iu,na=new N,Ri=new At,nb=new N(0,0,0),ib=new N(1,1,1),Us=new N,bc=new N,ai=new N,i0=new At,s0=new Bn,li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return i0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(i0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return s0.setFromEuler(this),this.setFromQuaternion(s0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sb=0,r0=new N,ia=new Bn,bs=new At,vc=new N,So=new N,rb=new N,ab=new Bn,a0=new N(1,0,0),o0=new N(0,1,0),l0=new N(0,0,1),c0={type:"added"},ob={type:"removed"},sa={type:"childadded",child:null},Xf={type:"childremoved",child:null},Pn=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new li,i=new Bn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new at}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(a0,e)}rotateY(e){return this.rotateOnAxis(o0,e)}rotateZ(e){return this.rotateOnAxis(l0,e)}translateOnAxis(e,t){return r0.copy(e).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(a0,e)}translateY(e){return this.translateOnAxis(o0,e)}translateZ(e){return this.translateOnAxis(l0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vc.copy(e):vc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(So,vc,this.up):bs.lookAt(vc,So,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),ia.setFromRotationMatrix(bs),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(c0),sa.child=e,this.dispatchEvent(sa),sa.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ob),Xf.child=e,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(c0),sa.child=e,this.dispatchEvent(sa),sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,rb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,ab,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pn.DEFAULT_UP=new N(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tr=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lb={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(u,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,x=.005;u.inputState.pinching&&d>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},_c={h:0,s:0,l:0};function qf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=Hd(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=qf(a,r,e+1/3),this.g=qf(a,r,e),this.b=qf(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=pg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Et.workingToColorSpace(zn.copy(this),e),Math.round(vt(zn.r*255,0,255))*65536+Math.round(vt(zn.g*255,0,255))*256+Math.round(vt(zn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,f=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=nn){Et.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+t,ks.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ks),e.getHSL(_c);let i=Lo(ks.h,_c.h,t),s=Lo(ks.s,_c.s,t),r=Lo(ks.l,_c.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Je;Je.NAMES=pg;var Go=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sa=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new N,vs=new N,$f=new N,_s=new N,ra=new N,aa=new N,u0=new N,Yf=new N,jf=new N,Zf=new N,Jf=new Qt,Kf=new Qt,Qf=new Qt,Bs=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ci.subVectors(s,t),vs.subVectors(i,t),$f.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(vs),l=Ci.dot($f),u=vs.dot(vs),f=vs.dot($f),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(u*l-o*f)*d,x=(a*f-o*l)*d;return r.set(1-h-x,x,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(a,_s.y),l.addScaledVector(o,_s.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Jf.setScalar(0),Kf.setScalar(0),Qf.setScalar(0),Jf.fromBufferAttribute(e,t),Kf.fromBufferAttribute(e,i),Qf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jf,r.x),a.addScaledVector(Kf,r.y),a.addScaledVector(Qf,r.z),a}static isFrontFacing(e,t,i,s){return Ci.subVectors(i,t),vs.subVectors(e,t),Ci.cross(vs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Ci.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ra.subVectors(s,i),aa.subVectors(r,i),Yf.subVectors(e,i);let l=ra.dot(Yf),u=aa.dot(Yf);if(l<=0&&u<=0)return t.copy(i);jf.subVectors(e,s);let f=ra.dot(jf),p=aa.dot(jf);if(f>=0&&p<=f)return t.copy(s);let d=l*p-f*u;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(ra,a);Zf.subVectors(e,r);let h=ra.dot(Zf),x=aa.dot(Zf);if(x>=0&&h<=x)return t.copy(r);let _=h*u-l*x;if(_<=0&&u>=0&&x<=0)return o=u/(u-x),t.copy(i).addScaledVector(aa,o);let g=f*x-h*p;if(g<=0&&p-f>=0&&h-x>=0)return u0.subVectors(r,s),o=(p-f)/(p-f+(h-x)),t.copy(s).addScaledVector(u0,o);let m=1/(g+_+d);return a=_*m,o=d*m,t.copy(i).addScaledVector(ra,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ts=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yc.copy(i.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Mc.subVectors(this.max,Eo),oa.subVectors(e.a,Eo),la.subVectors(e.b,Eo),ca.subVectors(e.c,Eo),Fs.subVectors(la,oa),Os.subVectors(ca,la),Mr.subVectors(oa,ca);let t=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-Mr.z,Mr.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,Mr.z,0,-Mr.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-Mr.y,Mr.x,0];return!ed(t,oa,la,ca,Mc)||(t=[1,0,0,0,1,0,0,0,1],!ed(t,oa,la,ca,Mc))?!1:(Sc.crossVectors(Fs,Os),t=[Sc.x,Sc.y,Sc.z],ed(t,oa,la,ca,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ys=[new N,new N,new N,new N,new N,new N,new N,new N],Ii=new N,yc=new ts,oa=new N,la=new N,ca=new N,Fs=new N,Os=new N,Mr=new N,Eo=new N,Mc=new N,Sc=new N,Sr=new N;function ed(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Sr.fromArray(n,r);let o=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=e.dot(Sr),u=t.dot(Sr),f=i.dot(Sr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var hn=new N,Ec=new he,cb=0,Yn=class extends es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cg,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix3(e),this.setXY(t,Ec.x,Ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ma(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ma(t,this.array)),t}setX(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ma(t,this.array)),t}setY(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ma(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ma(t,this.array)),t}setW(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array),s=$n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array),s=$n(s,this.array),r=$n(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ho=class extends Yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vo=class extends Yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tt=class extends Yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ub=new ts,wo=new N,td=new N,Es=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ub.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(td)),this.expandByPoint(wo.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hb=0,vi=new At,nd=new Pn,ua=new N,oi=new ts,To=new ts,Tn=new N,Wt=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ux(e)?Vo:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,i){return vi.makeTranslation(e,t,i),this.applyMatrix4(vi),this}scale(e,t,i){return vi.makeScale(e,t,i),this.applyMatrix4(vi),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];To.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(oi.min,To.min),oi.expandByPoint(Tn),Tn.addVectors(oi.max,To.max),oi.expandByPoint(Tn)):(oi.expandByPoint(To.min),oi.expandByPoint(To.max))}oi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Tn.fromBufferAttribute(o,u),l&&(ua.fromBufferAttribute(e,u),Tn.add(ua)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new N,l[y]=new N;let u=new N,f=new N,p=new N,d=new he,h=new he,x=new he,_=new N,g=new N;function m(y,R,P){u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,P),d.fromBufferAttribute(r,y),h.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),f.sub(u),p.sub(u),h.sub(d),x.sub(d);let L=1/(h.x*x.y-x.x*h.y);isFinite(L)&&(_.copy(f).multiplyScalar(x.y).addScaledVector(p,-h.y).multiplyScalar(L),g.copy(p).multiplyScalar(h.x).addScaledVector(f,-x.x).multiplyScalar(L),o[y].add(_),o[R].add(_),o[P].add(_),l[y].add(g),l[R].add(g),l[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,R=v.length;y<R;++y){let P=v[y],L=P.start,O=P.count;for(let B=L,D=L+O;B<D;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new N,b=new N,S=new N,w=new N;function C(y){S.fromBufferAttribute(s,y),w.copy(S);let R=o[y];E.copy(R),E.sub(S.multiplyScalar(S.dot(R))).normalize(),b.crossVectors(w,R);let L=b.dot(l[y])<0?-1:1;a.setXYZW(y,E.x,E.y,E.z,L)}for(let y=0,R=v.length;y<R;++y){let P=v[y],L=P.start,O=P.count;for(let B=L,D=L+O;B<D;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,u=new N,f=new N,p=new N;if(e)for(let d=0,h=e.count;d<h;d+=3){let x=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,g),o.add(f),l.add(f),u.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,p=o.normalized,d=new u.constructor(l.length*f),h=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*f;for(let m=0;m<f;m++)d[x++]=u[h++]}return new Yn(d,f,p)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let f=0,p=u.length;f<p;f++){let d=u[f],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let p=0,d=u.length;p<d;p++){let h=u[p];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],p=r[u];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var id=new N,fb=new N,db=new at,Pi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=id.subVectors(i,t).cross(fb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||db.getNormalMatrix(e),s=this.coplanarPoint(id).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pb=0,ws=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Na,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=al,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ms=new N,sd=new N,wc=new N,Tc=new N,Wo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){sd.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),Tc.copy(this.origin).sub(sd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wc),o=Tc.dot(this.direction),l=-Tc.dot(wc),u=Tc.lengthSq(),f=Math.abs(1-a*a),p,d,h,x;if(f>0)if(p=a*l-o,d=a*o-l,x=r*f,p>=0)if(d>=-x)if(d<=x){let _=1/f;p*=_,d*=_,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+u}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+u;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+u;else d<=-x?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+u):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(sd).addScaledVector(wc,d),h}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,x=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=i.x-a.x,v=i.y-a.y,E=i.z-a.z,b=Math.abs(l),S=Math.abs(u),w=Math.abs(f),C,y,R,P,L,O,B,D,U,q,V,Q;if(b>=S&&b>=w?(R=l,O=p,U=x,Q=m,l>=0?(C=u,y=f,P=d,L=h,B=_,D=g,q=v,V=E):(C=f,y=u,P=h,L=d,B=g,D=_,q=E,V=v)):S>=w?(R=u,O=d,U=_,Q=v,u>=0?(C=f,y=l,P=h,L=p,B=g,D=x,q=E,V=m):(C=l,y=f,P=p,L=h,B=x,D=g,q=m,V=E)):(R=f,O=h,U=g,Q=E,f>=0?(C=l,y=u,P=p,L=d,B=x,D=_,q=m,V=v):(C=u,y=l,P=d,L=p,B=_,D=x,q=v,V=m)),R===0)return null;let Y=C/R,ee=y/R,te=1/R,ke=P-Y*O,Pe=L-ee*O,_t=B-Y*U,bt=D-ee*U,ct=q-Y*Q,Z=V-ee*Q,se=ct*bt-Z*_t,ve=ke*Z-Pe*ct,Ce=_t*Pe-bt*ke;if(s){if(se<0||ve<0||Ce<0)return null}else if((se<0||ve<0||Ce<0)&&(se>0||ve>0||Ce>0))return null;let ge=se+ve+Ce;if(ge===0)return null;let Ve=te*(se*O+ve*U+Ce*Q);return(ge>0?Ve<0:Ve>0)?null:this.at(Ve/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},h0=new At,Er=new Wo,Ac=new Es,f0=new N,Rc=new N,Cc=new N,Ic=new N,rd=new N,Pc=new N,d0=new N,Lc=new N,ln=class extends Pn{constructor(e=new Wt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Pc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let f=o[l],p=r[l];f!==0&&(rd.fromBufferAttribute(p,e),a?Pc.addScaledVector(rd,f):Pc.addScaledVector(rd.sub(t),f))}t.add(Pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(r),Er.copy(e.ray).recast(e.near),!(Ac.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Ac,f0)===null||Er.origin.distanceToSquared(f0)>(e.far-e.near)**2))&&(h0.copy(r).invert(),Er.copy(e.ray).applyMatrix4(h0),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=a[g.materialIndex],v=Math.max(g.start,h.start),E=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let b=v,S=E;b<S;b+=3){let w=o.getX(b),C=o.getX(b+1),y=o.getX(b+2);s=Nc(this,m,e,i,u,f,p,w,C,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let g=x,m=_;g<m;g+=3){let v=o.getX(g),E=o.getX(g+1),b=o.getX(g+2);s=Nc(this,a,e,i,u,f,p,v,E,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=a[g.materialIndex],v=Math.max(g.start,h.start),E=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let b=v,S=E;b<S;b+=3){let w=b,C=b+1,y=b+2;s=Nc(this,m,e,i,u,f,p,w,C,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let g=x,m=_;g<m;g+=3){let v=g,E=g+1,b=g+2;s=Nc(this,a,e,i,u,f,p,v,E,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function mb(n,e,t,i,s,r,a,o){let l;if(e.side===Kn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===js,o),l===null)return null;Lc.copy(o),Lc.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Lc);return u<t.near||u>t.far?null:{distance:u,point:Lc.clone(),object:n}}function Nc(n,e,t,i,s,r,a,o,l,u){n.getVertexPosition(o,Rc),n.getVertexPosition(l,Cc),n.getVertexPosition(u,Ic);let f=mb(n,e,t,i,Rc,Cc,Ic,d0);if(f){let p=new N;Bs.getBarycoord(d0,Rc,Cc,Ic,p),s&&(f.uv=Bs.getInterpolatedAttribute(s,o,l,u,p,new he)),r&&(f.uv1=Bs.getInterpolatedAttribute(r,o,l,u,p,new he)),a&&(f.normal=Bs.getInterpolatedAttribute(a,o,l,u,p,new N),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new N,materialIndex:0};Bs.getNormal(Rc,Cc,Ic,d.normal),f.face=d,f.barycoord=p}return f}var Rr=class extends jn{constructor(e=null,t=1,i=1,s,r,a,o,l,u=An,f=An,p,d){super(null,a,o,l,u,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends Yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ha=new At,p0=new At,Dc=[],m0=new ts,gb=new At,Ao=new ln,Ro=new Es,Ea=class extends ln{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ha),m0.copy(e.boundingBox).applyMatrix4(ha),this.boundingBox.union(m0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ha),Ro.copy(e.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),p0.multiplyMatrices(i,ha),Ao.matrixWorld=p0,Ao.raycast(e,Dc);for(let a=0,o=Dc.length;a<o;a++){let l=Dc[a];l.instanceId=r,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Bu,_i));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wr=new Es,xb=new he(.5,.5),Uc=new N,wa=class{constructor(e=new Pi,t=new Pi,i=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],u=r[3],f=r[4],p=r[5],d=r[6],h=r[7],x=r[8],_=r[9],g=r[10],m=r[11],v=r[12],E=r[13],b=r[14],S=r[15];if(s[0].setComponents(u-a,h-f,m-x,S-v).normalize(),s[1].setComponents(u+a,h+f,m+x,S+v).normalize(),s[2].setComponents(u+o,h+p,m+_,S+E).normalize(),s[3].setComponents(u-o,h-p,m-_,S-E).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(u-l,h-d,m-g,S-b).normalize();else if(s[4].setComponents(u-l,h-d,m-g,S-b).normalize(),t===Li)s[5].setComponents(u+l,h+d,m+g,S+b).normalize();else if(t===ba)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=xb.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Uc.x=s.normal.x>0?e.max.x:e.min.x,Uc.y=s.normal.y>0?e.max.y:e.min.y,Uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nu=class extends ws{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},iu=new N,su=new N,g0=new At,Co=new Wo,kc=new Es,ad=new N,x0=new N,ru=class extends Pn{constructor(e=new Wt,t=new nu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)iu.fromBufferAttribute(t,s-1),su.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=iu.distanceTo(su);e.setAttribute("lineDistance",new tt(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(s),kc.radius+=r,e.ray.intersectsSphere(kc)===!1)return;g0.copy(s).invert(),Co.copy(e.ray).applyMatrix4(g0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let h=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let _=h,g=x-1;_<g;_+=u){let m=f.getX(_),v=f.getX(_+1),E=Fc(this,e,Co,l,m,v,_);E&&t.push(E)}if(this.isLineLoop){let _=f.getX(x-1),g=f.getX(h),m=Fc(this,e,Co,l,_,g,x-1);m&&t.push(m)}}else{let h=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let _=h,g=x-1;_<g;_+=u){let m=Fc(this,e,Co,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Fc(this,e,Co,l,x-1,h,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(iu.fromBufferAttribute(o,s),su.fromBufferAttribute(o,r),t.distanceSqToSegment(iu,su,ad,x0)>i)return;ad.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(ad);if(!(u<e.near||u>e.far))return{distance:u,point:x0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var b0=new N,v0=new N,Xo=class extends ru{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)b0.fromBufferAttribute(t,s),v0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+b0.distanceTo(v0);e.setAttribute("lineDistance",new tt(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qo=class extends jn{constructor(e=[],t=Js,i,s,r,a,o,l,u,f){super(e,t,i,s,r,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends jn{constructor(e,t,i,s,r,a,o,l,u){super(e,t,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vs=class extends jn{constructor(e,t,i=Ui,s,r,a,o=An,l=An,u,f=Qi,p=1){if(f!==Qi&&f!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends Vs{constructor(e,t=Ui,i=Js,s,r,a=An,o=An,l,u=Qi){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jn=class n extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],f=[],p=[],d=0,h=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2));function x(_,g,m,v,E,b,S,w,C,y,R){let P=b/C,L=S/y,O=b/2,B=S/2,D=w/2,U=C+1,q=y+1,V=0,Q=0,Y=new N;for(let ee=0;ee<q;ee++){let te=ee*L-B;for(let ke=0;ke<U;ke++){let Pe=ke*P-O;Y[_]=Pe*v,Y[g]=te*E,Y[m]=D,u.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[m]=w>0?1:-1,f.push(Y.x,Y.y,Y.z),p.push(ke/C),p.push(1-ee/y),V+=1}}for(let ee=0;ee<y;ee++)for(let te=0;te<C;te++){let ke=d+te+U*ee,Pe=d+te+U*(ee+1),_t=d+(te+1)+U*(ee+1),bt=d+(te+1)+U*ee;l.push(ke,Pe,bt),l.push(Pe,_t,bt),Q+=6}o.addGroup(h,Q,R),h+=Q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ta=class n extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new N,f=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let h=i+p/t*s;u.x=e*Math.cos(h),u.y=e*Math.sin(h),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[d]/e+1)/2,f.y=(a[d+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mt=class n extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],d=[],h=[],x=0,_=[],g=i/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(h,2));function v(){let b=new N,S=new N,w=0,C=(t-e)/i;for(let y=0;y<=r;y++){let R=[],P=y/r,L=P*(t-e)+e;for(let O=0;O<=s;O++){let B=O/s,D=B*l+o,U=Math.sin(D),q=Math.cos(D);S.x=L*U,S.y=-P*i+g,S.z=L*q,p.push(S.x,S.y,S.z),b.set(U,C,q).normalize(),d.push(b.x,b.y,b.z),h.push(B,1-P),R.push(x++)}_.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let P=_[R][y],L=_[R+1][y],O=_[R+1][y+1],B=_[R][y+1];(e>0||R!==0)&&(f.push(P,L,B),w+=3),(t>0||R!==r-1)&&(f.push(L,O,B),w+=3)}u.addGroup(m,w,0),m+=w}function E(b){let S=x,w=new he,C=new N,y=0,R=b===!0?e:t,P=b===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,g*P,0),d.push(0,P,0),h.push(.5,.5),x++;let L=x;for(let O=0;O<=s;O++){let D=O/s*l+o,U=Math.cos(D),q=Math.sin(D);C.x=R*q,C.y=g*P,C.z=R*U,p.push(C.x,C.y,C.z),d.push(0,P,0),w.x=U*.5+.5,w.y=q*.5*P+.5,h.push(w.x,w.y),x++}for(let O=0;O<s;O++){let B=S+O,D=L+O;b===!0?f.push(D,D+1,B):f.push(D+1,D,B),y+=3}u.addGroup(m,y,b===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sn=class n extends mt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ou=class n extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),u(i),f(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new N,b=new N,S=new N;for(let w=0;w<t.length;w+=3)h(t[w+0],E),h(t[w+1],b),h(t[w+2],S),l(E,b,S,v)}function l(v,E,b,S){let w=S+1,C=[];for(let y=0;y<=w;y++){C[y]=[];let R=v.clone().lerp(b,y/w),P=E.clone().lerp(b,y/w),L=w-y;for(let O=0;O<=L;O++)O===0&&y===w?C[y][O]=R:C[y][O]=R.clone().lerp(P,O/L)}for(let y=0;y<w;y++)for(let R=0;R<2*(w-y)-1;R++){let P=Math.floor(R/2);R%2===0?(d(C[y][P+1]),d(C[y+1][P]),d(C[y][P])):(d(C[y][P+1]),d(C[y+1][P+1]),d(C[y+1][P]))}}function u(v){let E=new N;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(v),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function f(){let v=new N;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let b=g(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(b,1-S)}x(),p()}function p(){for(let v=0;v<a.length;v+=6){let E=a[v+0],b=a[v+2],S=a[v+4],w=Math.max(E,b,S),C=Math.min(E,b,S);w>.9&&C<.1&&(E<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,E){let b=v*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function x(){let v=new N,E=new N,b=new N,S=new N,w=new he,C=new he,y=new he;for(let R=0,P=0;R<r.length;R+=9,P+=6){v.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),w.set(a[P+0],a[P+1]),C.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),S.copy(v).add(E).add(b).divideScalar(3);let L=g(S);_(w,P+0,v,L),_(C,P+2,E,L),_(y,P+4,b,L)}}function _(v,E,b,S){S<0&&v.x===1&&(a[E]=v.x-1),b.x===0&&b.z===0&&(a[E]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=i[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new At;for(let h=0;h<=e;h++){let x=h/e;s[h]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=u&&(u=f,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),d<=u&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(vt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,x))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(vt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],h*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Aa=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=u-this.aY;l=d*f-h*p+this.aX,u=d*p+h*f+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lu=class extends Aa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vd(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,f,p){let d=(a-r)/u-(o-r)/(u+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+p)+(l-o)/p;d*=f,h*=f,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var _0=new N,y0=new N,od=new Vd,ld=new Vd,cd=new Vd,cu=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,f;this.closed||o>0?u=s[(o-1)%r]:(y0.subVectors(s[0],s[1]).add(s[0]),u=y0);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(_0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=_0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(p),h),_=Math.pow(p.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),od.initNonuniformCatmullRom(u.x,p.x,d.x,f.x,x,_,g),ld.initNonuniformCatmullRom(u.y,p.y,d.y,f.y,x,_,g),cd.initNonuniformCatmullRom(u.z,p.z,d.z,f.z,x,_,g)}else this.curveType==="catmullrom"&&(od.initCatmullRom(u.x,p.x,d.x,f.x,this.tension),ld.initCatmullRom(u.y,p.y,d.y,f.y,this.tension),cd.initCatmullRom(u.z,p.z,d.z,f.z,this.tension));return i.set(od.calc(l),ld.calc(l),cd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function M0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function bb(n,e){let t=1-n;return t*t*e}function vb(n,e){return 2*(1-n)*n*e}function _b(n,e){return n*n*e}function No(n,e,t,i){return bb(n,e)+vb(n,t)+_b(n,i)}function yb(n,e){let t=1-n;return t*t*t*e}function Mb(n,e){let t=1-n;return 3*t*t*n*e}function Sb(n,e){return 3*(1-n)*n*n*e}function Eb(n,e){return n*n*n*e}function Do(n,e,t,i,s){return yb(n,e)+Mb(n,t)+Sb(n,i)+Eb(n,s)}var Yo=class extends ci{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uu=class extends ci{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y),Do(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends ci{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends ci{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends ci{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(No(e,s.x,r.x,a.x),No(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends ci{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(No(e,s.x,r.x,a.x),No(e,s.y,r.y,a.y),No(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(M0(o,l.x,u.x,f.x,p.x),M0(o,l.y,u.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},gd=Object.freeze({__proto__:null,ArcCurve:lu,CatmullRomCurve3:cu,CubicBezierCurve:Yo,CubicBezierCurve3:uu,EllipseCurve:Aa,LineCurve:jo,LineCurve3:hu,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:fu,SplineCurve:Jo}),du=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let f=l[u];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new gd[s.type]().fromJSON(s))}return this}},Ko=class extends du{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new jo(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Zo(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Yo(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Jo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let u=new Aa(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ln=class extends Ko{constructor(e){super(e),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ko().fromJSON(s))}return this}};function wb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=mg(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u;if(i&&(r=Ib(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,p=l;for(let d=t;d<s;d+=t){let h=n[d],x=n[d+1];h<o&&(o=h),x<l&&(l=x),h>f&&(f=h),x>p&&(p=x)}u=Math.max(f-o,p-l),u=u!==0?32767/u:0}return Qo(r,a,t,o,l,u,0),a}function mg(n,e,t,i,s){let r;if(s===Gb(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=S0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=S0(a/i|0,n[a],n[a+1],r);return r&&Ra(r,r.next)&&(tl(r),r=r.next),r}function Cr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ra(t,t.next)||tn(t.prev,t,t.next)===0)){if(tl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Qo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ub(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,u=n.next;if(r?Ab(n,i,s,r):Tb(n)){e.push(l.i,n.i,u.i),tl(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=Rb(Cr(n),e),Qo(n,e,t,i,s,r,2)):a===2&&Cb(n,e,t,i,s,r):Qo(Cr(n),e,t,i,s,r,1);break}}}function Tb(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,u=i.y,f=Math.min(s,r,a),p=Math.min(o,l,u),d=Math.max(s,r,a),h=Math.max(o,l,u),x=i.next;for(;x!==e;){if(x.x>=f&&x.x<=d&&x.y>=p&&x.y<=h&&Io(s,o,r,l,a,u,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ab(n,e,t,i){let s=n.prev,r=n,a=n.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,f=s.y,p=r.y,d=a.y,h=Math.min(o,l,u),x=Math.min(f,p,d),_=Math.max(o,l,u),g=Math.max(f,p,d),m=xd(h,x,e,t,i),v=xd(_,g,e,t,i),E=n.prevZ,b=n.nextZ;for(;E&&E.z>=m&&b&&b.z<=v;){if(E.x>=h&&E.x<=_&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Io(o,f,l,p,u,d,E.x,E.y)&&tn(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=h&&b.x<=_&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&Io(o,f,l,p,u,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=m;){if(E.x>=h&&E.x<=_&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Io(o,f,l,p,u,d,E.x,E.y)&&tn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=v;){if(b.x>=h&&b.x<=_&&b.y>=x&&b.y<=g&&b!==s&&b!==a&&Io(o,f,l,p,u,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Rb(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ra(i,s)&&xg(i,t,t.next,s)&&el(i,s)&&el(s,i)&&(e.push(i.i,t.i,s.i),tl(t),tl(t.next),t=n=s),t=t.next}while(t!==n);return Cr(t)}function Cb(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ob(a,o)){let l=bg(a,o);a=Cr(a,a.next),l=Cr(l,l.next),Qo(a,e,t,i,s,r,0),Qo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ib(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,u=mg(n,o,l,i,!1);u===u.next&&(u.steiner=!0),s.push(Fb(u))}s.sort(Pb);for(let r=0;r<s.length;r++)t=Lb(s[r],t);return t}function Pb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Lb(n,e){let t=Nb(n,e);if(!t)return e;let i=bg(t,n);return Cr(i,i.next),Cr(t,t.next)}function Nb(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ra(n,t))return t;do{if(Ra(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,u=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&gg(s<u?i:r,s,l,u,s<u?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);el(t,n)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&Db(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function Db(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function Ub(n,e,t,i){let s=n;do s.z===0&&(s.z=xd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,kb(s)}function kb(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function xd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function gg(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Io(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&gg(n,e,t,i,s,r,a,o)}function Ob(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zb(n,e)&&(el(n,e)&&el(e,n)&&Bb(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||Ra(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ra(n,e){return n.x===e.x&&n.y===e.y}function xg(n,e,t,i){let s=zc(tn(n,e,t)),r=zc(tn(n,e,i)),a=zc(tn(t,i,n)),o=zc(tn(t,i,e));return!!(s!==r&&a!==o||s===0&&Oc(n,t,e)||r===0&&Oc(n,i,e)||a===0&&Oc(t,n,i)||o===0&&Oc(t,e,i))}function Oc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zc(n){return n>0?1:n<0?-1:0}function zb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&xg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function el(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function Bb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function bg(n,e){let t=bd(n.i,n.x,n.y),i=bd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function S0(n,e,t,i){let s=bd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function tl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gb(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var vd=class{static triangulate(e,t,i=2){return wb(e,t,i)}},Ki=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];E0(e),w0(i,e);let a=e.length;t.forEach(E0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,w0(i,t[l]);let o=vd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function E0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function w0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ns=class n extends Wt{constructor(e=new Ln([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Hb,E,b=!1,S,w,C,y;if(m){E=m.getSpacedPoints(f),b=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(f,ne),w=new N,C=new N,y=new N}d||(g=0,h=0,x=0,_=0);let R=o.extractPoints(u),P=R.shape,L=R.holes;if(!Ki.isClockWise(P)){P=P.reverse();for(let ne=0,oe=L.length;ne<oe;ne++){let ce=L[ne];Ki.isClockWise(ce)&&(L[ne]=ce.reverse())}}function B(ne){let ce=10000000000000001e-36,fe=ne[0];for(let be=1;be<=ne.length;be++){let Qe=be%ne.length,Ye=ne[Qe],it=Ye.x-fe.x,ot=Ye.y-fe.y,k=it*it+ot*ot,Dt=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(fe.x),Math.abs(fe.y)),yt=ce*Dt*Dt;if(k<=yt){ne.splice(Qe,1),be--;continue}fe=Ye}}B(P),L.forEach(B);let D=L.length,U=P;for(let ne=0;ne<D;ne++){let oe=L[ne];P=P.concat(oe)}function q(ne,oe,ce){return oe||nt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,ce)}let V=P.length;function Q(ne,oe,ce){let fe,be,Qe,Ye=ne.x-oe.x,it=ne.y-oe.y,ot=ce.x-ne.x,k=ce.y-ne.y,Dt=Ye*Ye+it*it,yt=Ye*k-it*ot;if(Math.abs(yt)>Number.EPSILON){let I=Math.sqrt(Dt),M=Math.sqrt(ot*ot+k*k),G=oe.x-it/I,$=oe.y+Ye/I,J=ce.x-k/M,pe=ce.y+ot/M,xe=((J-G)*k-(pe-$)*ot)/(Ye*k-it*ot);fe=G+Ye*xe-ne.x,be=$+it*xe-ne.y;let K=fe*fe+be*be;if(K<=2)return new he(fe,be);Qe=Math.sqrt(K/2)}else{let I=!1;Ye>Number.EPSILON?ot>Number.EPSILON&&(I=!0):Ye<-Number.EPSILON?ot<-Number.EPSILON&&(I=!0):Math.sign(it)===Math.sign(k)&&(I=!0),I?(fe=-it,be=Ye,Qe=Math.sqrt(Dt)):(fe=Ye,be=it,Qe=Math.sqrt(Dt/2))}return new he(fe/Qe,be/Qe)}let Y=[];for(let ne=0,oe=U.length,ce=oe-1,fe=ne+1;ne<oe;ne++,ce++,fe++)ce===oe&&(ce=0),fe===oe&&(fe=0),Y[ne]=Q(U[ne],U[ce],U[fe]);let ee=[],te,ke=Y.concat();for(let ne=0,oe=D;ne<oe;ne++){let ce=L[ne];te=[];for(let fe=0,be=ce.length,Qe=be-1,Ye=fe+1;fe<be;fe++,Qe++,Ye++)Qe===be&&(Qe=0),Ye===be&&(Ye=0),te[fe]=Q(ce[fe],ce[Qe],ce[Ye]);ee.push(te),ke=ke.concat(te)}let Pe;if(g===0)Pe=Ki.triangulateShape(U,L);else{let ne=[],oe=[];for(let ce=0;ce<g;ce++){let fe=ce/g,be=h*Math.cos(fe*Math.PI/2),Qe=x*Math.sin(fe*Math.PI/2)+_;for(let Ye=0,it=U.length;Ye<it;Ye++){let ot=q(U[Ye],Y[Ye],Qe);ve(ot.x,ot.y,-be),fe===0&&ne.push(ot)}for(let Ye=0,it=D;Ye<it;Ye++){let ot=L[Ye];te=ee[Ye];let k=[];for(let Dt=0,yt=ot.length;Dt<yt;Dt++){let I=q(ot[Dt],te[Dt],Qe);ve(I.x,I.y,-be),fe===0&&k.push(I)}fe===0&&oe.push(k)}}Pe=Ki.triangulateShape(ne,oe)}let _t=Pe.length,bt=x+_;for(let ne=0;ne<V;ne++){let oe=d?q(P[ne],ke[ne],bt):P[ne];b?(C.copy(S.normals[0]).multiplyScalar(oe.x),w.copy(S.binormals[0]).multiplyScalar(oe.y),y.copy(E[0]).add(C).add(w),ve(y.x,y.y,y.z)):ve(oe.x,oe.y,0)}for(let ne=1;ne<=f;ne++)for(let oe=0;oe<V;oe++){let ce=d?q(P[oe],ke[oe],bt):P[oe];b?(C.copy(S.normals[ne]).multiplyScalar(ce.x),w.copy(S.binormals[ne]).multiplyScalar(ce.y),y.copy(E[ne]).add(C).add(w),ve(y.x,y.y,y.z)):ve(ce.x,ce.y,p/f*ne)}for(let ne=g-1;ne>=0;ne--){let oe=ne/g,ce=h*Math.cos(oe*Math.PI/2),fe=x*Math.sin(oe*Math.PI/2)+_;for(let be=0,Qe=U.length;be<Qe;be++){let Ye=q(U[be],Y[be],fe);ve(Ye.x,Ye.y,p+ce)}for(let be=0,Qe=L.length;be<Qe;be++){let Ye=L[be];te=ee[be];for(let it=0,ot=Ye.length;it<ot;it++){let k=q(Ye[it],te[it],fe);b?ve(k.x,k.y+E[f-1].y,E[f-1].x+ce):ve(k.x,k.y,p+ce)}}}ct(),Z();function ct(){let ne=s.length/3;if(d){let oe=0,ce=V*oe;for(let fe=0;fe<_t;fe++){let be=Pe[fe];Ce(be[2]+ce,be[1]+ce,be[0]+ce)}oe=f+g*2,ce=V*oe;for(let fe=0;fe<_t;fe++){let be=Pe[fe];Ce(be[0]+ce,be[1]+ce,be[2]+ce)}}else{for(let oe=0;oe<_t;oe++){let ce=Pe[oe];Ce(ce[2],ce[1],ce[0])}for(let oe=0;oe<_t;oe++){let ce=Pe[oe];Ce(ce[0]+V*f,ce[1]+V*f,ce[2]+V*f)}}i.addGroup(ne,s.length/3-ne,0)}function Z(){let ne=s.length/3,oe=0;se(U,oe),oe+=U.length;for(let ce=0,fe=L.length;ce<fe;ce++){let be=L[ce];se(be,oe),oe+=be.length}i.addGroup(ne,s.length/3-ne,1)}function se(ne,oe){let ce=ne.length;for(;--ce>=0;){let fe=ce,be=ce-1;be<0&&(be=ne.length-1);for(let Qe=0,Ye=f+g*2;Qe<Ye;Qe++){let it=V*Qe,ot=V*(Qe+1),k=oe+fe+it,Dt=oe+be+it,yt=oe+be+ot,I=oe+fe+ot;ge(k,Dt,yt,I)}}}function ve(ne,oe,ce){l.push(ne),l.push(oe),l.push(ce)}function Ce(ne,oe,ce){Ve(ne),Ve(oe),Ve(ce);let fe=s.length/3,be=v.generateTopUV(i,s,fe-3,fe-2,fe-1);ft(be[0]),ft(be[1]),ft(be[2])}function ge(ne,oe,ce,fe){Ve(ne),Ve(oe),Ve(fe),Ve(oe),Ve(ce),Ve(fe);let be=s.length/3,Qe=v.generateSideWallUV(i,s,be-6,be-3,be-2,be-1);ft(Qe[0]),ft(Qe[1]),ft(Qe[3]),ft(Qe[1]),ft(Qe[2]),ft(Qe[3])}function Ve(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function ft(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Vb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gd[s.type]().fromJSON(s)),new n(i,e.options)}},Hb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],u=e[s*3],f=e[s*3+1];return[new he(r,a),new he(o,l),new he(u,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],d=e[s*3],h=e[s*3+1],x=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-u)?[new he(a,1-l),new he(u,1-p),new he(d,1-x),new he(_,1-m)]:[new he(o,1-l),new he(f,1-p),new he(h,1-x),new he(g,1-m)]}};function Vb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nl=class n extends ou{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ca=class n extends Wt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],f=1/t,p=new N,d=new he,h=new N,x=new N,_=new N,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-g,h.z=m*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-g,h.z=m*0,x.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(x)}for(let v=0;v<=t;v++){let E=i+v*f*s,b=Math.sin(E),S=Math.cos(E);for(let w=0;w<=e.length-1;w++){p.x=e[w].x*b,p.y=e[w].y,p.z=e[w].x*S,a.push(p.x,p.y,p.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);let C=l[3*w+0]*b,y=l[3*w+1],R=l[3*w+0]*S;u.push(C,y,R)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let b=E+v*e.length,S=b,w=b+e.length,C=b+e.length+1,y=b+1;r.push(S,w,y),r.push(C,y,w)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ii=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,f=l+1,p=e/o,d=t/l,h=[],x=[],_=[],g=[];for(let m=0;m<f;m++){let v=m*d-a;for(let E=0;E<u;E++){let b=E*p-r;x.push(b,-v,0),_.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let E=v+u*m,b=v+u*(m+1),S=v+1+u*(m+1),w=v+1+u*m;h.push(E,b,w),h.push(b,S,w)}this.setIndex(h),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var is=class n extends Wt{constructor(e=new Ln([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let f=0;f<e.length;f++)u(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function u(f){let p=s.length/3,d=f.extractPoints(t),h=d.shape,x=d.holes;Ki.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=x.length;g<m;g++){let v=x[g];Ki.isClockWise(v)===!0&&(x[g]=v.reverse())}let _=Ki.triangulateShape(h,x);for(let g=0,m=x.length;g<m;g++){let v=x[g];h=h.concat(v)}for(let g=0,m=h.length;g<m;g++){let v=h[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],E=v[0]+p,b=v[1]+p,S=v[2]+p;i.push(E,b,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wb(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Wb(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ts=class n extends Wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,f=[],p=new N,d=new N,h=[],x=[],_=[],g=[];for(let m=0;m<=i;m++){let v=[],E=m/i,b=a+E*o,S=e*Math.cos(b),w=Math.sqrt(e*e-S*S),C=0;m===0&&a===0?C=.5/t:m===i&&l===Math.PI&&(C=-.5/t);for(let y=0;y<=t;y++){let R=y/t,P=s+R*r;p.x=-w*Math.cos(P),p.y=S,p.z=w*Math.sin(P),x.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),g.push(R+C,1-E),v.push(u++)}f.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let E=f[m][v+1],b=f[m][v],S=f[m+1][v],w=f[m+1][v+1];(m!==0||a>0)&&h.push(E,b,w),(m!==i-1||l<Math.PI)&&h.push(b,S,w)}this.setIndex(h),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class n extends Wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],u=[],f=[],p=[],d=new N,h=new N,x=new N;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let m=0;m<=s;m++){let v=m/s*r;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),u.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),x.subVectors(h,d).normalize(),f.push(x.x,x.y,x.z),p.push(m/s),p.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,b=(s+1)*_+g;l.push(m,v,b),l.push(v,E,b)}this.setIndex(l),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(T0(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(T0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vn(n){let e={};for(let t=0;t<n.length;t++){let i=Ur(n[t]);for(let s in i)e[s]=i[s]}return e}function T0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var vg={clone:Ur,merge:Vn},qb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qb,this.fragmentShader=$b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Xb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new he().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new At().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pu=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ws=class extends ws{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Nu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mu=class extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gu=class extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ud(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xu=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dd,endingEnd:dd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pd:r=e,o=2*t-i;break;case md:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pd:a=e,l=2*i-t;break;case md:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let u=(i-t)*.5,f=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(i-t)/(s-t),_=x*x,g=_*x,m=-d*g+2*d*_-d*x,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*x+1,E=(-1-h)*g+(1.5+h)*_+.5*x,b=h*g-h*_;for(let S=0;S!==o;++S)r[S]=m*a[f+S]+v*a[u+S]+E*a[l+S]+b*a[p+S];return r}},bu=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(i-t)/(s-t),p=1-f;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[l+d]*f;return r}},vu=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_u=class extends Xs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let x=(i-t)/(s-t),_=1-x;for(let g=0;g!==o;++g)r[g]=a[u+g]*_+a[l+g]*x;return r}let d=o*2,h=e-1;for(let x=0;x!==o;++x){let _=a[u+x],g=a[l+x],m=h*d+x*2,v=p[m],E=p[m+1],b=e*d+x*2,S=f[b],w=f[b+1],C=jb(i,t,v,S,s);r[x]=_g(C,_,E,w,g)}return r}};function _g(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Yb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=_g(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Yb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ui=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ud(e.settings)&&(i.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _u(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case Kc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break;case fd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ud(this.settings)&&(A0(this.settings.inTangents,e),A0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&kx(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){nt("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,h=p+i;for(let x=0;x!==i;++x){let _=t[p+x];if(_!==t[d+x]||_!==t[h+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ud(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function A0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Kc;var qs=class extends ui{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Uo;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};yu.prototype.ValueTypeName="color";var Mu=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};Mu.prototype.ValueTypeName="number";var Su=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let f=u+o;u!==f;u+=4)Bn.slerpFlat(r,0,a,u-o,a,u,l);return r}},il=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends ui{constructor(e,t,i){super(e,t,i)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Uo;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};Eu.prototype.ValueTypeName="vector";var wu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=u.length;p<d;p+=2){let h=u[p],x=u[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yg=new wu,Tu=class{constructor(e){this.manager=e!==void 0?e:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tu.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=class extends Pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends sl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hd=new At,R0=new N,C0=new N,Au=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;R0.setFromMatrixPosition(e.matrixWorld),t.position.copy(R0),C0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(C0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===ba||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bc=new N,Gc=new Bn,Zi=new N,rl=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bc,Gc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Gc,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Bc,Gc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Gc,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new N,I0=new he,P0=new he,In=class extends rl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,I0,P0),t.subVectors(P0,I0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Po*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ys=class extends rl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_d=class extends Au{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends sl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new _d}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var da=-90,pa=1,Ru=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(da,pa,e,t);s.layers=this.layers,this.add(s);let r=new In(da,pa,e,t);r.layers=this.layers,this.add(r);let a=new In(da,pa,e,t);a.layers=this.layers,this.add(a);let o=new In(da,pa,e,t);o.layers=this.layers,this.add(o);let l=new In(da,pa,e,t);l.layers=this.layers,this.add(l);let u=new In(da,pa,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Cu=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xd="\\[\\]\\.:\\/",Zb=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",Jb="[^"+Xd.replace("\\.","")+"]",Kb=/((?:WC+[\/:])*)/.source.replace("WC",qd),Qb=/(WCOD+)?/.source.replace("WCOD",Jb),ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),nv=new RegExp("^"+Kb+Qb+ev+tv+"$"),iv=["material","materials","bones","map"],yd=class{constructor(e,t,i){let s=i||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zb,"")}static parseTrackName(e){let t=nv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);iv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=yd;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lE=new Float32Array(1);var Kd=class Kd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Kd.prototype.isMatrix2=!0;var Md=Kd;function $d(n,e,t,i){let s=sv(i);switch(t){case Od:return n*e;case Bu:return n*e/s.components*s.byteLength;case Gu:return n*e/s.components*s.byteLength;case Qs:return n*e*2/s.components*s.byteLength;case Hu:return n*e*2/s.components*s.byteLength;case zd:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case Vu:return n*e*4/s.components*s.byteLength;case ul:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xu:case $u:return Math.max(n,16)*Math.max(e,8)/4;case Wu:case qu:return Math.max(n,8)*Math.max(e,8)/2;case Yu:case ju:case Ju:case Ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zu:case pl:case Qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ph:case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xh:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ml:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sv(n){switch(n){case si:case Dd:return{byteLength:1,components:1};case Da:case Ud:case ki:return{byteLength:2,components:1};case Ou:case zu:return{byteLength:2,components:4};case Ui:case Fu:case _i:return{byteLength:4,components:1};case kd:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Vg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hv(n){let e=new WeakMap;function t(o,l){let u=o.array,f=o.usage,p=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,f),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,u){let f=l.array,p=l.updateRanges;if(n.bindBuffer(u,o),p.length===0)n.bufferSubData(u,0,f);else{p.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<p.length;h++){let x=p[d],_=p[h];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,p[d]=_)}p.length=d+1;for(let h=0,x=p.length;h<x;h++){let _=p[h];n.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_v=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ev=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Fv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,s_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,u_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,h_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,__=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,M_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,k_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,J_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_y=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Py=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ny=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,By=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:fv,alphahash_pars_fragment:dv,alphamap_fragment:pv,alphamap_pars_fragment:mv,alphatest_fragment:gv,alphatest_pars_fragment:xv,aomap_fragment:bv,aomap_pars_fragment:vv,batching_pars_vertex:_v,batching_vertex:yv,begin_vertex:Mv,beginnormal_vertex:Sv,bsdfs:Ev,iridescence_fragment:wv,bumpmap_pars_fragment:Tv,clipping_planes_fragment:Av,clipping_planes_pars_fragment:Rv,clipping_planes_pars_vertex:Cv,clipping_planes_vertex:Iv,color_fragment:Pv,color_pars_fragment:Lv,color_pars_vertex:Nv,color_vertex:Dv,common:Uv,cube_uv_reflection_fragment:kv,defaultnormal_vertex:Fv,displacementmap_pars_vertex:Ov,displacementmap_vertex:zv,emissivemap_fragment:Bv,emissivemap_pars_fragment:Gv,colorspace_fragment:Hv,colorspace_pars_fragment:Vv,envmap_fragment:Wv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:qv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:s_,envmap_vertex:Yv,fog_vertex:jv,fog_pars_vertex:Zv,fog_fragment:Jv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:a_,lights_phong_fragment:o_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:u_,lights_fragment_begin:h_,lights_fragment_maps:f_,lights_fragment_end:d_,lightprobes_pars_fragment:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:b_,map_fragment:v_,map_pars_fragment:__,map_particle_fragment:y_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:E_,morphinstance_vertex:w_,morphcolor_vertex:T_,morphnormal_vertex:A_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:I_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:N_,normal_vertex:D_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:k_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:z_,opaque_fragment:B_,packing:G_,premultiplied_alpha_fragment:H_,project_vertex:V_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:j_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:K_,skinning_pars_vertex:Q_,skinning_vertex:ey,skinnormal_vertex:ty,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:ay,transmission_pars_fragment:oy,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:uy,worldpos_vertex:hy,background_vert:fy,background_frag:dy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:xy,depth_vert:by,depth_frag:vy,distance_vert:_y,distance_frag:yy,equirect_vert:My,equirect_frag:Sy,linedashed_vert:Ey,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ay,meshlambert_vert:Ry,meshlambert_frag:Cy,meshmatcap_vert:Iy,meshmatcap_frag:Py,meshnormal_vert:Ly,meshnormal_frag:Ny,meshphong_vert:Dy,meshphong_frag:Uy,meshphysical_vert:ky,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:zy,points_vert:By,points_frag:Gy,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Wy,sprite_frag:Xy},Te={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Mi={basic:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Vn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Vn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Vn([Te.points,Te.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Vn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Vn([Te.common,Te.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Vn([Te.sprite,Te.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Vn([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Vn([Te.lights,Te.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Mi.physical={uniforms:Vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var wh={r:0,b:0,g:0},qy=new At,Wg=new at;Wg.set(-1,0,0,0,1,0,0,0,1);function $y(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,l,u,f=null,p=0,d=null;function h(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let b=v.backgroundBlurriness>0;E=e.get(E,b)}return E}function x(v){let E=!1,b=h(v);b===null?g(a,o):b&&b.isColor&&(g(b,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,E){let b=h(E);b&&(b.isCubeTexture||b.mapping===ll)?(u===void 0&&(u=new ln(new Jn(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ur(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Wg),u.material.toneMapped=Et.getTransfer(b.colorSpace)!==Ft,(f!==b||p!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ln(new ii(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ur(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Et.getTransfer(b.colorSpace)!==Ft,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,E){v.getRGB(wh,Wd(n)),t.buffers.color.setClear(wh.r,wh.g,wh.b,E,r)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:x,addToRenderList:_,dispose:m}}function Yy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,O,B,D,U){let q=!1,V=p(L,D,B,O);r!==V&&(r=V,u(r.object)),q=h(L,D,B,U),q&&x(L,D,B,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(L,O,B,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function p(L,O,B,D){let U=D.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let V=L.isInstancedMesh===!0?L.id:0,Q=q[V];Q===void 0&&(Q={},q[V]=Q);let Y=Q[B.id];Y===void 0&&(Y={},Q[B.id]=Y);let ee=Y[U];return ee===void 0&&(ee=d(l()),Y[U]=ee),ee}function d(L){let O=[],B=[],D=[];for(let U=0;U<t;U++)O[U]=0,B[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:D,object:L,attributes:{},index:null}}function h(L,O,B,D){let U=r.attributes,q=O.attributes,V=0,Q=B.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let te=U[Y],ke=q[Y];if(ke===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ke=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ke=L.instanceColor)),te===void 0||te.attribute!==ke||ke&&te.data!==ke.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function x(L,O,B,D){let U={},q=O.attributes,V=0,Q=B.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let te=q[Y];te===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let ke={};ke.attribute=te,te&&te.data&&(ke.data=te.data),U[Y]=ke,V++}r.attributes=U,r.attributesNum=V,r.index=D}function _(){let L=r.newAttributes;for(let O=0,B=L.length;O<B;O++)L[O]=0}function g(L){m(L,0)}function m(L,O){let B=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;B[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),U[L]!==O&&(n.vertexAttribDivisor(L,O),U[L]=O)}function v(){let L=r.newAttributes,O=r.enabledAttributes;for(let B=0,D=O.length;B<D;B++)O[B]!==L[B]&&(n.disableVertexAttribArray(B),O[B]=0)}function E(L,O,B,D,U,q,V){V===!0?n.vertexAttribIPointer(L,O,B,U,q):n.vertexAttribPointer(L,O,B,D,U,q)}function b(L,O,B,D){_();let U=D.attributes,q=B.getAttributes(),V=O.defaultAttributeValues;for(let Q in q){let Y=q[Q];if(Y.location>=0){let ee=U[Q];if(ee===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let te=ee.normalized,ke=ee.itemSize,Pe=e.get(ee);if(Pe===void 0)continue;let _t=Pe.buffer,bt=Pe.type,ct=Pe.bytesPerElement,Z=bt===n.INT||bt===n.UNSIGNED_INT||ee.gpuType===Fu;if(ee.isInterleavedBufferAttribute){let se=ee.data,ve=se.stride,Ce=ee.offset;if(se.isInstancedInterleavedBuffer){for(let ge=0;ge<Y.locationSize;ge++)m(Y.location+ge,se.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ge=0;ge<Y.locationSize;ge++)g(Y.location+ge);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let ge=0;ge<Y.locationSize;ge++)E(Y.location+ge,ke/Y.locationSize,bt,te,ve*ct,(Ce+ke/Y.locationSize*ge)*ct,Z)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<Y.locationSize;se++)m(Y.location+se,ee.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<Y.locationSize;se++)g(Y.location+se);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let se=0;se<Y.locationSize;se++)E(Y.location+se,ke/Y.locationSize,bt,te,ke*ct,ke/Y.locationSize*se*ct,Z)}}else if(V!==void 0){let te=V[Q];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(Y.location,te);break;case 3:n.vertexAttrib3fv(Y.location,te);break;case 4:n.vertexAttrib4fv(Y.location,te);break;default:n.vertexAttrib1fv(Y.location,te)}}}}v()}function S(){R();for(let L in i){let O=i[L];for(let B in O){let D=O[B];for(let U in D){let q=D[U];for(let V in q)f(q[V].object),delete q[V];delete D[U]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let B in O){let D=O[B];for(let U in D){let q=D[U];for(let V in q)f(q[V].object),delete q[V];delete D[U]}}delete i[L.id]}function C(L){for(let O in i){let B=i[O];for(let D in B){let U=B[D];if(U[L.id]===void 0)continue;let q=U[L.id];for(let V in q)f(q[V].object),delete q[V];delete U[L.id]}}}function y(L){for(let O in i){let B=i[O],D=L.isInstancedMesh===!0?L.id:0,U=B[D];if(U!==void 0){for(let q in U){let V=U[q];for(let Q in V)f(V[Q].object),delete V[Q];delete U[q]}delete B[D],Object.keys(B).length===0&&delete i[O]}}}function R(){P(),a=!0,r!==s&&(r=s,u(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function jy(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let h=0;h<f;h++)d+=u[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==yi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let y=C===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==si&&C!==_i&&!y&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",f=l(u);f!==u&&(je("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:b,maxSamples:S,samples:w}}function Jy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Pi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,h){let x=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,m=n.get(p);if(!s||x===null||x.length===0||r&&!g)r?f(null):u();else{let v=r?0:i,E=v*4,b=m.clippingState||null;l.value=b,b=f(x,d,E,h);for(let S=0;S!==E;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,d,h,x){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=h+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,b=h;E!==_;++E,b+=4)a.copy(p[E]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Fa=4,Ky=6,Qy=20,e2=256,gl=new Ys,Mg=new Je,Qd=null,ep=0,tp=0,np=!1,t2=new N,kr=new N,Ah=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=t2}=r;Qd=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,ep,tp),this._renderer.xr.enabled=np,e.scissorTest=!1,ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:ki,format:yi,colorSpace:ko,depthBuffer:!1},s=Sg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sg(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=n2(r)),this._blurMaterial=s2(r,e,t),this._ggxMaterial=i2(r,e,t)}return s}_compileMaterial(e){let t=new ln(new Wt,e);this._renderer.compile(t,gl)}_sceneToCubeUV(e,t,i,s,r){let l=new In(90,1,t,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(Mg),p.toneMapping=Di,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ln(new Jn,new Zn({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,g=_.material,m=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,m=!0):(g.color.copy(Mg),m=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(l.up.set(0,u[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[E],r.y,r.z)):b===1?(l.up.set(0,0,u[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[E],r.z)):(l.up.set(0,u[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[E]));let S=this._cubeSize;ka(s,b*S,E>2?S:0,S,S),p.setRenderTarget(s),m&&p.render(_,l),p.render(e,l)}p.toneMapping=h,p.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Js||e.mapping===Nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ka(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,gl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,u=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(u*u-f*f),d=u*1.25,h=p*d,{_lodMax:x}=this,_=this._sizeLods[i],g=3*_*(i>x-Fa?i-x+Fa:0),m=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=x-t,ka(r,g,m,3*_,2*_),s.setRenderTarget(r),s.render(o,gl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-i,ka(e,g,m,3*_,2*_),s.setRenderTarget(e),s.render(o,gl)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let u=o.uniforms;u.envMap.value=e.texture,u.sigma.value=r,u.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],p=3*f*(s>this._lodMax-Fa?s-this._lodMax+Fa:0),d=4*(this._cubeSize-f);ka(t,p,d,3*f,2*f),a.setRenderTarget(t),a.render(l,gl)}};function n2(n){let e=[],t=[],i=n,s=n-Fa+1+Ky;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,u=1+o,f=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,d=6,h=3,x=new Float32Array(h*d*p),_=new Float32Array(h*d*p);for(let m=0;m<p;m++){let v=m%3*2/3-1,E=m>2?0:-1,b=[v,E,0,v+2/3,E,0,v+2/3,E+1,0,v,E,0,v+2/3,E+1,0,v,E+1,0];x.set(b,h*d*m);for(let S=0;S<d;S++){let w=f[S*2]*2-1,C=f[S*2+1]*2-1;m===0?kr.set(1,C,w):m===1?kr.set(-w,1,-C):m===2?kr.set(-w,C,1):m===3?kr.set(-1,C,-w):m===4?kr.set(-w,-1,C):kr.set(w,C,-1),kr.toArray(_,(m*d+S)*h)}}let g=new Wt;g.setAttribute("position",new Yn(x,h)),g.setAttribute("outputDirection",new Yn(_,h)),t.push(new ln(g,null)),i>Fa&&i--}return{lodMeshes:t,sizeLods:e}}function Sg(n,e,t){let i=new Gn(n,e,t);return i.texture.mapping=ll,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ka(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function i2(n,e,t){return new Hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:e2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ih(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function s2(n,e,t){return new Hn({name:"SphericalGaussianBlur",defines:{SAMPLES:Qy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ih(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Eg(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function wg(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Ih(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Rh=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Jn(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kn,blending:ss});r.uniforms.tEquirect.value=t;let a=new ln(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=bn),new Ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function r2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Du||h===Uu)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new Rh(x.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",u),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,x=h===Du||h===Uu,_=h===Js||h===Nr;if(x||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ah(n)),g=x?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return x&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ah(n)),g=x?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===Du?d.mapping=Js:h===Uu&&(d.mapping=Nr),d}function l(d){let h=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&h++;return h===x}function u(d){let h=d.target;h.removeEventListener("dispose",u);let x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let x=t.get(h);x!==void 0&&(t.delete(h),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function a2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ar("WebGLRenderer: "+i+" extension not supported."),s}}}function o2(n,e,t,i){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function u(p){let d=[],h=p.index,x=p.attributes.position,_=0;if(x===void 0)return;if(h!==null){let v=h.array;_=h.version;for(let E=0,b=v.length;E<b;E+=3){let S=v[E+0],w=v[E+1],C=v[E+2];d.push(S,w,w,C,C,S)}}else{let v=x.array;_=x.version;for(let E=0,b=v.length/3-1;E<b;E+=3){let S=E+0,w=E+1,C=E+2;d.push(S,w,w,C,C,S)}}let g=new(x.count>=65535?Vo:Ho)(d,1);g.version=_;let m=r.get(p);m&&e.remove(m),r.set(p,g)}function f(p){let d=r.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function l2(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function u(p,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,p*a,h),t.update(d,i,h))}function f(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,h);let _=0;for(let g=0;g<h;g++)_+=d[g];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function c2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u2(n,e,t){let i=new WeakMap,s=new Qt;function r(a,o,l){let u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==p){let R=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;h===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let b=o.attributes.position.count*E,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*S*4*p),C=new zo(w,b,S,p);C.type=_i,C.needsUpdate=!0;let y=E*4;for(let P=0;P<p;P++){let L=g[P],O=m[P],B=v[P],D=b*S*4*P;for(let U=0;U<L.count;U++){let q=U*y;h===!0&&(s.fromBufferAttribute(L,U),w[D+q+0]=s.x,w[D+q+1]=s.y,w[D+q+2]=s.z,w[D+q+3]=0),x===!0&&(s.fromBufferAttribute(O,U),w[D+q+4]=s.x,w[D+q+5]=s.y,w[D+q+6]=s.z,w[D+q+7]=0),_===!0&&(s.fromBufferAttribute(B,U),w[D+q+8]=s.x,w[D+q+9]=s.y,w[D+q+10]=s.z,w[D+q+11]=B.itemSize===4?s.w:1)}}d={count:p,texture:C,size:new he(b,S)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<u.length;_++)h+=u[_];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function h2(n,e,t,i,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,d=e.get(u,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==f&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let h=u.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function o(){r=new WeakMap}function l(u){let f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var f2={[Ad]:"LINEAR_TONE_MAPPING",[Rd]:"REINHARD_TONE_MAPPING",[Cd]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[Pd]:"AGX_TONE_MAPPING",[Ld]:"NEUTRAL_TONE_MAPPING",[Id]:"CUSTOM_TONE_MAPPING"};function d2(n,e,t,i,s,r){let a=new Gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=new Wt;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));let f=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new ln(u,f),d=new Ys(-1,1,1,-1,0,1),h=null,x=null,_=!1,g,m=null,v=[],E=!1;this.setSize=function(b,S){a.setSize(b,S),o!==null&&o.setSize(b,S),l!==null&&l.setSize(b,S);for(let w=0;w<v.length;w++){let C=v[w];C.setSize&&C.setSize(b,S)}},this.setEffects=function(b){v=b,E=v.length>0&&v[0].isRenderPass===!0;let S=a.width,w=a.height;v.length>0&&o===null&&(o=new Gn(S,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(S,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<v.length;C++){let y=v[C];y.setSize&&y.setSize(S,w)}},this.begin=function(b,S){if(_||b.toneMapping===Di&&v.length===0)return!1;if(m=S,S!==null){let w=S.width,C=S.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return E===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Di,!0},this.hasRenderPass=function(){return E},this.end=function(b,S){b.toneMapping=g,_=!0;let w=a,C=o;for(let y=0;y<v.length;y++){let R=v[y];R.enabled!==!1&&(R.render(b,C,w,S),R.needsSwap!==!1&&(w=C,C=C===o?l:o))}if(h!==b.outputColorSpace||x!==b.toneMapping){h=b.outputColorSpace,x=b.toneMapping,f.defines={},Et.getTransfer(h)===Ft&&(f.defines.SRGB_TRANSFER="");let y=f2[x];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,b.setRenderTarget(m),b.render(p,d),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Xg=new jn,rp=new Vs(1,1),qg=new zo,$g=new tu,Yg=new qo,Tg=[],Ag=[],Rg=new Float32Array(16),Cg=new Float32Array(9),Ig=new Float32Array(4);function za(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Tg[s];if(r===void 0&&(r=new Float32Array(s),Tg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ph(n,e){let t=Ag[e];t===void 0&&(t=new Int32Array(e),Ag[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function b2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Ig.set(i),n.uniformMatrix2fv(this.addr,!1,Ig),_n(t,i)}}function v2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Cg.set(i),n.uniformMatrix3fv(this.addr,!1,Cg),_n(t,i)}}function _2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;Rg.set(i),n.uniformMatrix4fv(this.addr,!1,Rg),_n(t,i)}}function y2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function S2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function E2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function w2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function A2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function R2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function C2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rp.compareFunction=t.isReversedDepthBuffer()?Mh:yh,r=rp):r=Xg,t.setTexture2D(e||r,s)}function I2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$g,s)}function P2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Yg,s)}function L2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qg,s)}function N2(n){switch(n){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return x2;case 35674:return b2;case 35675:return v2;case 35676:return _2;case 5124:case 35670:return y2;case 35667:case 35671:return M2;case 35668:case 35672:return S2;case 35669:case 35673:return E2;case 5125:return w2;case 36294:return T2;case 36295:return A2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return L2}}function D2(n,e){n.uniform1fv(this.addr,e)}function U2(n,e){let t=za(e,this.size,2);n.uniform2fv(this.addr,t)}function k2(n,e){let t=za(e,this.size,3);n.uniform3fv(this.addr,t)}function F2(n,e){let t=za(e,this.size,4);n.uniform4fv(this.addr,t)}function O2(n,e){let t=za(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z2(n,e){let t=za(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B2(n,e){let t=za(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function G2(n,e){n.uniform1iv(this.addr,e)}function H2(n,e){n.uniform2iv(this.addr,e)}function V2(n,e){n.uniform3iv(this.addr,e)}function W2(n,e){n.uniform4iv(this.addr,e)}function X2(n,e){n.uniform1uiv(this.addr,e)}function q2(n,e){n.uniform2uiv(this.addr,e)}function $2(n,e){n.uniform3uiv(this.addr,e)}function Y2(n,e){n.uniform4uiv(this.addr,e)}function j2(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=rp:a=Xg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z2(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$g,r[a])}function J2(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Yg,r[a])}function K2(n,e,t){let i=this.cache,s=e.length,r=Ph(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qg,r[a])}function Q2(n){switch(n){case 5126:return D2;case 35664:return U2;case 35665:return k2;case 35666:return F2;case 35674:return O2;case 35675:return z2;case 35676:return B2;case 5124:case 35670:return G2;case 35667:case 35671:return H2;case 35668:case 35672:return V2;case 35669:case 35673:return W2;case 5125:return X2;case 36294:return q2;case 36295:return $2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return K2}}var ap=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=N2(t.type)}},op=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q2(t.type)}},lp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ip=/(\w+)(\])?(\[|\.)?/g;function Pg(n,e){n.seq.push(e),n.map[e.id]=e}function eM(n,e,t){let i=n.name,s=i.length;for(ip.lastIndex=0;;){let r=ip.exec(i),a=ip.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Pg(t,u===void 0?new ap(o,n,e):new op(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new lp(o),Pg(t,p)),t=p}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);eM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Lg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var tM=37297,nM=0;function iM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ng=new at;function sM(n){Et._getMatrix(Ng,Et.workingColorSpace,n);let e=`mat3( ${Ng.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+iM(n.getShaderSource(e),o)}else return r}function rM(n,e){let t=sM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var aM={[Ad]:"Linear",[Rd]:"Reinhard",[Cd]:"Cineon",[ol]:"ACESFilmic",[Pd]:"AgX",[Ld]:"Neutral",[Id]:"Custom"};function oM(n,e){let t=aM[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Th=new N;function lM(){Et.getLuminanceCoefficients(Th);let n=Th.x.toFixed(4),e=Th.y.toFixed(4),t=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function uM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function bl(n){return n!==""}function Ug(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cp(n){return n.replace(fM,pM)}var dM=new Map;function pM(n,e){let t=Ze[e];if(t===void 0){let i=dM.get(e);if(i!==void 0)t=Ze[i],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return cp(t)}var mM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fg(n){return n.replace(mM,gM)}function gM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Og(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var xM={[Pr]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function bM(n){return xM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vM={[Js]:"ENVMAP_TYPE_CUBE",[Nr]:"ENVMAP_TYPE_CUBE",[ll]:"ENVMAP_TYPE_CUBE_UV"};function _M(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":vM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var yM={[Nr]:"ENVMAP_MODE_REFRACTION"};function MM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SM={[Nu]:"ENVMAP_BLENDING_MULTIPLY",[J0]:"ENVMAP_BLENDING_MIX",[K0]:"ENVMAP_BLENDING_ADD"};function EM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":SM[n.combine]||"ENVMAP_BLENDING_NONE"}function wM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function TM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bM(t),u=_M(t),f=MM(t),p=EM(t),d=wM(t),h=cM(t),x=uM(r),_=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(bl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(bl).join(`
`),m.length>0&&(m+=`
`)):(g=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),m=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Di?oM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,rM("linearToOutputTexel",t.outputColorSpace),lM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bl).join(`
`)),a=cp(a),a=Ug(a,t),a=kg(a,t),o=cp(o),o=Ug(o,t),o=kg(o,t),a=Fg(a),o=Fg(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=v+g+a,b=v+m+o,S=Lg(s,s.VERTEX_SHADER,E),w=Lg(s,s.FRAGMENT_SHADER,b);s.attachShader(_,S),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(w)||"",U=O.trim(),q=B.trim(),V=D.trim(),Q=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,S,w);else{let ee=Dg(s,S,"vertex"),te=Dg(s,w,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+ee+`
`+te)}else U!==""?je("WebGLProgram: Program Info Log:",U):(q===""||V==="")&&(Y=!1);Y&&(L.diagnostics={runnable:Q,programLog:U,vertexShader:{log:q,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(w),y=new Oa(s,_),R=hM(s,_)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,tM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var AM=0,up=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hp(e),t.set(e,i)),i}},hp=class{constructor(e){this.id=AM++,this.code=e,this.usedTimes=0}};function RM(n){return n===Qs||n===pl||n===ml}function CM(n,e,t,i,s,r){let a=new Bo,o=new up,l=new Set,u=[],f=new Map,p=i.logarithmicDepthBuffer,d=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,R,P,L,O,B){let D=L.fog,U=O.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Q=e.get(y.envMap||q,V),Y=Q&&Q.mapping===ll?Q.image.height:null,ee=h[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let te=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ke=te!==void 0?te.length:0,Pe=0;U.morphAttributes.position!==void 0&&(Pe=1),U.morphAttributes.normal!==void 0&&(Pe=2),U.morphAttributes.color!==void 0&&(Pe=3);let _t,bt,ct,Z;if(ee){let Ht=Mi[ee];_t=Ht.vertexShader,bt=Ht.fragmentShader}else{_t=y.vertexShader,bt=y.fragmentShader;let Ht=o.getVertexShaderStage(y),Ut=o.getFragmentShaderStage(y);o.update(y,Ht,Ut),ct=Ht.id,Z=Ut.id}let se=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ce=O.isInstancedMesh===!0,ge=O.isBatchedMesh===!0,Ve=!!y.map,ft=!!y.matcap,ne=!!Q,oe=!!y.aoMap,ce=!!y.lightMap,fe=!!y.bumpMap&&y.wireframe===!1,be=!!y.normalMap,Qe=!!y.displacementMap,Ye=!!y.emissiveMap,it=!!y.metalnessMap,ot=!!y.roughnessMap,k=y.anisotropy>0,Dt=y.clearcoat>0,yt=y.dispersion>0,I=y.retroreflectivity>0,M=y.iridescence>0,G=y.sheen>0,$=y.transmission>0,J=k&&!!y.anisotropyMap,pe=Dt&&!!y.clearcoatMap,xe=Dt&&!!y.clearcoatNormalMap,K=Dt&&!!y.clearcoatRoughnessMap,re=M&&!!y.iridescenceMap,_e=M&&!!y.iridescenceThicknessMap,Xe=G&&!!y.sheenColorMap,we=G&&!!y.sheenRoughnessMap,ye=!!y.specularMap,qe=!!y.specularColorMap,et=!!y.specularIntensityMap,ut=$&&!!y.transmissionMap,z=$&&!!y.thicknessMap,Me=!!y.gradientMap,ie=!!y.alphaMap,Se=y.alphaTest>0,Ie=!!y.alphaHash,ae=!!y.extensions,$e=Di;y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&($e=n.toneMapping);let Ge={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:_t,fragmentShader:bt,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ge,batchingColor:ge&&O._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&O.instanceColor!==null,instancingMorph:Ce&&O.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:ft,envMap:ne,envMapMode:ne&&Q.mapping,envMapCubeUVHeight:Y,aoMap:oe,lightMap:ce,bumpMap:fe,normalMap:be,displacementMap:Qe,emissiveMap:Ye,normalMapObjectSpace:be&&y.normalMapType===tg,normalMapTangentSpace:be&&y.normalMapType===_h,packedNormalMap:be&&y.normalMapType===_h&&RM(y.normalMap.format),metalnessMap:it,roughnessMap:ot,anisotropy:k,anisotropyMap:J,clearcoat:Dt,clearcoatMap:pe,clearcoatNormalMap:xe,clearcoatRoughnessMap:K,dispersion:yt,retroreflection:I,iridescence:M,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:G,sheenColorMap:Xe,sheenRoughnessMap:we,specularMap:ye,specularColorMap:qe,specularIntensityMap:et,transmission:$,transmissionMap:ut,thicknessMap:z,gradientMap:Me,opaque:y.transparent===!1&&y.blending===Na&&y.alphaToCoverage===!1,alphaMap:ie,alphaTest:Se,alphaHash:Ie,combine:y.combine,mapUv:Ve&&x(y.map.channel),aoMapUv:oe&&x(y.aoMap.channel),lightMapUv:ce&&x(y.lightMap.channel),bumpMapUv:fe&&x(y.bumpMap.channel),normalMapUv:be&&x(y.normalMap.channel),displacementMapUv:Qe&&x(y.displacementMap.channel),emissiveMapUv:Ye&&x(y.emissiveMap.channel),metalnessMapUv:it&&x(y.metalnessMap.channel),roughnessMapUv:ot&&x(y.roughnessMap.channel),anisotropyMapUv:J&&x(y.anisotropyMap.channel),clearcoatMapUv:pe&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(y.sheenRoughnessMap.channel),specularMapUv:ye&&x(y.specularMap.channel),specularColorMapUv:qe&&x(y.specularColorMap.channel),specularIntensityMapUv:et&&x(y.specularIntensityMap.channel),transmissionMapUv:ut&&x(y.transmissionMap.channel),thicknessMapUv:z&&x(y.thicknessMap.channel),alphaMapUv:ie&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||k),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(Ve||ie),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:Pe,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&Et.getTransfer(y.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ye&&y.emissiveMap.isVideoTexture===!0&&Et.getTransfer(y.emissiveMap.colorSpace)===Ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hi,flipSided:y.side===Kn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function g(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)R.push(P),R.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(R,y),v(R,y),R.push(n.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function m(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapCubeUVHeight),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.morphAttributeCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function v(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let R=h[y.type],P;if(R){let L=Mi[R];P=vg.clone(L.uniforms)}else P=y.uniforms;return P}function b(y,R){let P=f.get(R);return P!==void 0?++P.usedTimes:(P=new TM(n,R,y,s),u.push(P),f.set(R,P)),P}function S(y){if(--y.usedTimes===0){let R=u.indexOf(y);u[R]=u[u.length-1],u.pop(),f.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:E,acquireProgram:b,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:C}}function IM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function PM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,x,_,g,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:x,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=x,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,h,x,_,g,m,v){v.reversedDepth===!0&&(g=-g);let E=o(d,h,x,_,g,m);x.transmission>0?i.push(E):x.transparent===!0?s.push(E):t.push(E)}function u(d,h,x,_,g,m){let v=o(d,h,x,_,g,m);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,h){t.length>1&&t.sort(d||PM),i.length>1&&i.sort(h||zg),s.length>1&&s.sort(h||zg)}function p(){for(let d=e,h=n.length;d<h;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:u,finish:p,sort:f}}function LM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Bg,n.set(i,[a])):s>=r.length?(a=new Bg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function NM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Je};break;case"SpotLight":t={position:new N,direction:new N,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function DM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var UM=0;function kM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function FM(n){let e=new NM,t=DM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);let s=new N,r=new At,a=new At;function o(u){let f=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,x=0,_=0,g=0,m=0,v=0,E=0,b=0,S=0,w=0,C=0,y=0,R=0,P=0;u.sort(kM);for(let O=0,B=u.length;O<B;O++){let D=u[O],U=D.color,q=D.intensity,V=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Qs?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=U.r*q,p+=U.g*q,d+=U.b*q;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],q);P++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[x]=te,i.sunShadowMap[x]=Q;let ke=ee.getViewportCount();for(let Pe=0;Pe<ke;Pe++)i.sunShadowMatrix[_+Pe]=ee.getMatrix(Pe),i.sunShadowCascade[_+Pe]=ee._cascadeData[Pe];_+=ke,x++}i.sun[h]=Y,h++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=D.shadow.matrix,S++}i.directional[g]=Y,g++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(U).multiplyScalar(q),Y.distance=V,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[v]=Y;let ee=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,ee.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=ee.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=Q,C++}v++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(U).multiplyScalar(q),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=Y,E++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(q),Y.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[b]=Y,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let L=i.hash;(L.sunLength!==h||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==E||L.hemiLength!==b||L.numSunShadows!==x||L.numDirectionalShadows!==S||L.numPointShadows!==w||L.numSpotShadows!==C||L.numSpotMaps!==y||L.numLightProbes!==P)&&(i.sun.length=h,i.directional.length=g,i.spot.length=v,i.rectArea.length=E,i.point.length=m,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,L.sunLength=h,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=E,L.hemiLength=b,L.numSunShadows=x,L.numDirectionalShadows=S,L.numPointShadows=w,L.numSpotShadows=C,L.numSpotMaps=y,L.numLightProbes=P,i.version=UM++)}function l(u,f){let p=0,d=0,h=0,x=0,_=0,g=0,m=f.matrixWorldInverse;for(let v=0,E=u.length;v<E;v++){let b=u[v];if(b.isSunLight){let S=i.sun[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),p++}else if(b.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(b.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Gg(n){let e=new FM(n),t=[],i=[],s=[];function r(d){p.camera=d,t.length=0,i.length=0,s.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function f(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function OM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gg(n),e.set(s,[o])):r>=a.length?(o=new Gg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,GM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],HM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Hg=new At,xl=new N,sp=new N;function VM(n,e,t){let i=new wa,s=new he,r=new he,a=new Qt,o=new mu,l=new gu,u={},f=t.maxTextureSize,p={[js]:Kn,[Kn]:js,[hi]:hi},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:zM,fragmentShader:BM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new Wt;x.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ln(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(w,C,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===D0&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let R=n.getRenderTarget(),P=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ss),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=m!==this.type;B&&C.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=w.length;D<U;D++){let q=w[D],V=q.shadow;if(V===void 0){je("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===La){if(q.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Gn(s.x,s.y,{format:Qs,type:ki,minFilter:bn,magFilter:bn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Vs(s.x,s.y,_i),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Qi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=An,V.map.depthTexture.magFilter=An}else q.isPointLight?(V.map=new Rh(s.x),V.map.depthTexture=new au(s.x,Ui)):(V.map=new Gn(s.x,s.y),V.map.depthTexture=new Vs(s.x,s.y,Ui)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Qi,this.type===Pr?(V.map.depthTexture.compareFunction=Y?Mh:yh,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=An,V.map.depthTexture.magFilter=An);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,y);for(let te=0;te<ee;te++){let ke=V.getCamera(te);if(q.isPointLight){let Pe=V.camera,_t=V.matrix,bt=q.distance||Pe.far;bt!==Pe.far&&(Pe.far=bt,Pe.updateProjectionMatrix()),xl.setFromMatrixPosition(q.matrixWorld),Pe.position.copy(xl),sp.copy(Pe.position),sp.add(GM[te]),Pe.up.copy(HM[te]),Pe.lookAt(sp),Pe.updateMatrixWorld(),_t.makeTranslation(-xl.x,-xl.y,-xl.z),Hg.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Hg,Pe.coordinateSystem,Pe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,te),n.clear();else{te===0&&(n.setRenderTarget(V.map),n.clear());let Pe=V.getViewport(te);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),O.viewport(a)}i=V.getFrustum(te),b(C,y,ke,q,this.type)}V.isPointLightShadow!==!0&&this.type===La&&v(V,y),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(R,P,L)};function v(w,C){let y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(s.x,s.y,{format:Qs,type:ki}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,y,d,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,y,h,_,null)}function E(w,C,y,R){let P=null,L=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)P=L;else if(P=y.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=P.uuid,B=C.uuid,D=u[O];D===void 0&&(D={},u[O]=D);let U=D[B];U===void 0&&(U=P.clone(),D[B]=U,C.addEventListener("dispose",S)),P=U}if(P.visible=C.visible,P.wireframe=C.wireframe,R===La?P.side=C.shadowSide!==null?C.shadowSide:C.side:P.side=C.shadowSide!==null?C.shadowSide:p[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=y}return P}function b(w,C,y,R,P){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===La)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let B=e.update(w),D=w.material;if(Array.isArray(D)){let U=B.groups;for(let q=0,V=U.length;q<V;q++){let Q=U[q],Y=D[Q.materialIndex];if(Y&&Y.visible){let ee=E(w,Y,R,P);w.onBeforeShadow(n,w,C,y,B,ee,Q),n.renderBufferDirect(y,null,B,ee,w,Q),w.onAfterShadow(n,w,C,y,B,ee,Q)}}}else if(D.visible){let U=E(w,D,R,P);w.onBeforeShadow(n,w,C,y,B,U,null),n.renderBufferDirect(y,null,B,U,w,null),w.onAfterShadow(n,w,C,y,B,U,null)}}let O=w.children;for(let B=0,D=O.length;B<D;B++)b(O[B],C,y,R,P)}function S(w){w.target.removeEventListener("dispose",S);for(let y in u){let R=u[y],P=w.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function WM(n,e){function t(){let z=!1,Me=new Qt,ie=null,Se=new Qt(0,0,0,0);return{setMask:function(Ie){ie!==Ie&&!z&&(n.colorMask(Ie,Ie,Ie,Ie),ie=Ie)},setLocked:function(Ie){z=Ie},setClear:function(Ie,ae,$e,Ge,Ht){Ht===!0&&(Ie*=Ge,ae*=Ge,$e*=Ge),Me.set(Ie,ae,$e,Ge),Se.equals(Me)===!1&&(n.clearColor(Ie,ae,$e,Ge),Se.copy(Me))},reset:function(){z=!1,ie=null,Se.set(-1,0,0,0)}}}function i(){let z=!1,Me=!1,ie=null,Se=null,Ie=null;return{setReversed:function(ae){if(Me!==ae){let $e=e.get("EXT_clip_control");ae?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Me=ae;let Ge=Ie;Ie=null,this.setClear(Ge)}},getReversed:function(){return Me},setTest:function(ae){ae?se(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ae){ie!==ae&&!z&&(n.depthMask(ae),ie=ae)},setFunc:function(ae){if(Me&&(ae=dg[ae]),Se!==ae){switch(ae){case Wc:n.depthFunc(n.NEVER);break;case Xc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case $c:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case jc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ae}},setLocked:function(ae){z=ae},setClear:function(ae){Ie!==ae&&(Ie=ae,Me&&(ae=1-ae),n.clearDepth(ae))},reset:function(){z=!1,ie=null,Se=null,Ie=null,Me=!1}}}function s(){let z=!1,Me=null,ie=null,Se=null,Ie=null,ae=null,$e=null,Ge=null,Ht=null;return{setTest:function(Ut){z||(Ut?se(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Ut){Me!==Ut&&!z&&(n.stencilMask(Ut),Me=Ut)},setFunc:function(Ut,wi,qi){(ie!==Ut||Se!==wi||Ie!==qi)&&(n.stencilFunc(Ut,wi,qi),ie=Ut,Se=wi,Ie=qi)},setOp:function(Ut,wi,qi){(ae!==Ut||$e!==wi||Ge!==qi)&&(n.stencilOp(Ut,wi,qi),ae=Ut,$e=wi,Ge=qi)},setLocked:function(Ut){z=Ut},setClear:function(Ut){Ht!==Ut&&(n.clearStencil(Ut),Ht=Ut)},reset:function(){z=!1,Me=null,ie=null,Se=null,Ie=null,ae=null,$e=null,Ge=null,Ht=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,u=new WeakMap,f={},p={},d={},h=new WeakMap,x=[],_=null,g=!1,m=null,v=null,E=null,b=null,S=null,w=null,C=null,y=new Je(0,0,0),R=0,P=!1,L=null,O=null,B=null,D=null,U=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=Q>=2);let ee=null,te={},ke=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),_t=new Qt().fromArray(ke),bt=new Qt().fromArray(Pe);function ct(z,Me,ie,Se){let Ie=new Uint8Array(4),ae=n.createTexture();n.bindTexture(z,ae),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ie;$e++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(Me+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return ae}let Z={};Z[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(xa),fe(!1),be(Sd),se(n.CULL_FACE),oe(ss);function se(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function ve(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function Ce(z,Me){return d[z]!==Me?(n.bindFramebuffer(z,Me),d[z]=Me,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function ge(z,Me){let ie=x,Se=!1;if(z){ie=h.get(Me),ie===void 0&&(ie=[],h.set(Me,ie));let Ie=z.textures;if(ie.length!==Ie.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,$e=Ie.length;ae<$e;ae++)ie[ae]=n.COLOR_ATTACHMENT0+ae;ie.length=Ie.length,Se=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ie)}function Ve(z){return _!==z?(n.useProgram(z),_=z,!0):!1}let ft={[Lr]:n.FUNC_ADD,[U0]:n.FUNC_SUBTRACT,[k0]:n.FUNC_REVERSE_SUBTRACT};ft[F0]=n.MIN,ft[O0]=n.MAX;let ne={[z0]:n.ZERO,[Lu]:n.ONE,[B0]:n.SRC_COLOR,[Td]:n.SRC_ALPHA,[q0]:n.SRC_ALPHA_SATURATE,[W0]:n.DST_COLOR,[H0]:n.DST_ALPHA,[G0]:n.ONE_MINUS_SRC_COLOR,[al]:n.ONE_MINUS_SRC_ALPHA,[X0]:n.ONE_MINUS_DST_COLOR,[V0]:n.ONE_MINUS_DST_ALPHA,[$0]:n.CONSTANT_COLOR,[Y0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[Z0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(z,Me,ie,Se,Ie,ae,$e,Ge,Ht,Ut){if(z===ss){g===!0&&(ve(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),z!==Pu){if(z!==m||Ut!==P){if((v!==Lr||S!==Lr)&&(n.blendEquation(n.FUNC_ADD),v=Lr,S=Lr),Ut)switch(z){case Na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFunc(n.ONE,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",z);break}else switch(z){case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ed:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wd:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",z);break}E=null,b=null,w=null,C=null,y.set(0,0,0),R=0,m=z,P=Ut}return}Ie=Ie||Me,ae=ae||ie,$e=$e||Se,(Me!==v||Ie!==S)&&(n.blendEquationSeparate(ft[Me],ft[Ie]),v=Me,S=Ie),(ie!==E||Se!==b||ae!==w||$e!==C)&&(n.blendFuncSeparate(ne[ie],ne[Se],ne[ae],ne[$e]),E=ie,b=Se,w=ae,C=$e),(Ge.equals(y)===!1||Ht!==R)&&(n.blendColor(Ge.r,Ge.g,Ge.b,Ht),y.copy(Ge),R=Ht),m=z,P=!1}function ce(z,Me){z.side===hi?ve(n.CULL_FACE):se(n.CULL_FACE);let ie=z.side===Kn;Me&&(ie=!ie),fe(ie),z.blending===Na&&z.transparent===!1?oe(ss):oe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Se=z.stencilWrite;o.setTest(Se),Se&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(z){L!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),L=z)}function be(z){z!==L0?(se(n.CULL_FACE),z!==O&&(z===Sd?n.cullFace(n.BACK):z===N0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),O=z}function Qe(z){z!==B&&(V&&n.lineWidth(z),B=z)}function Ye(z,Me,ie){z?(se(n.POLYGON_OFFSET_FILL),(D!==Me||U!==ie)&&(D=Me,U=ie,a.getReversed()&&(Me=-Me),n.polygonOffset(Me,ie))):ve(n.POLYGON_OFFSET_FILL)}function it(z){z?se(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function ot(z){z===void 0&&(z=n.TEXTURE0+q-1),ee!==z&&(n.activeTexture(z),ee=z)}function k(z,Me,ie){ie===void 0&&(ee===null?ie=n.TEXTURE0+q-1:ie=ee);let Se=te[ie];Se===void 0&&(Se={type:void 0,texture:void 0},te[ie]=Se),(Se.type!==z||Se.texture!==Me)&&(ee!==ie&&(n.activeTexture(ie),ee=ie),n.bindTexture(z,Me||Z[z]),Se.type=z,Se.texture=Me)}function Dt(){let z=te[ee];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function M(){try{n.texSubImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function G(){try{n.texSubImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function pe(){try{n.texStorage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function xe(){try{n.texStorage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function K(){try{n.texImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function re(){try{n.texImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function _e(z){return p[z]!==void 0?p[z]:n.getParameter(z)}function Xe(z,Me){p[z]!==Me&&(n.pixelStorei(z,Me),p[z]=Me)}function we(z){_t.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),_t.copy(z))}function ye(z){bt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),bt.copy(z))}function qe(z,Me){let ie=u.get(Me);ie===void 0&&(ie=new WeakMap,u.set(Me,ie));let Se=ie.get(z);Se===void 0&&(Se=n.getUniformBlockIndex(Me,z.name),ie.set(z,Se))}function et(z,Me){let Se=u.get(Me).get(z);l.get(Me)!==Se&&(n.uniformBlockBinding(Me,Se,z.__bindingPointIndex),l.set(Me,Se))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},p={},ee=null,te={},d={},h=new WeakMap,x=[],_=null,g=!1,m=null,v=null,E=null,b=null,S=null,w=null,C=null,y=new Je(0,0,0),R=0,P=!1,L=null,O=null,B=null,D=null,U=null,_t.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:ve,bindFramebuffer:Ce,drawBuffers:ge,useProgram:Ve,setBlending:oe,setMaterial:ce,setFlipSided:fe,setCullFace:be,setLineWidth:Qe,setPolygonOffset:Ye,setScissorTest:it,activeTexture:ot,bindTexture:k,unbindTexture:Dt,compressedTexImage2D:yt,compressedTexImage3D:I,texImage2D:K,texImage3D:re,pixelStorei:Xe,getParameter:_e,updateUBOMapping:qe,uniformBlockBinding:et,texStorage2D:pe,texStorage3D:xe,texSubImage2D:M,texSubImage3D:G,compressedTexSubImage2D:$,compressedTexSubImage3D:J,scissor:we,viewport:ye,reset:ut}}function XM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new he,f=new WeakMap,p=new Set,d,h=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,M){return x?new OffscreenCanvas(I,M):Oo("canvas")}function g(I,M,G){let $=1,J=yt(I);if((J.width>G||J.height>G)&&($=G/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor($*J.width),xe=Math.floor($*J.height);d===void 0&&(d=_(pe,xe));let K=M?_(pe,xe):d;return K.width=pe,K.height=xe,K.getContext("2d").drawImage(I,0,0,pe,xe),je("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+pe+"x"+xe+")."),K}else return"data"in I&&je("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function m(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,M,G,$,J,pe=!1){if(I!==null){if(n[I]!==void 0)return n[I];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xe;$&&(xe=e.get("EXT_texture_norm16"),xe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),G===n.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),M===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),G===n.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),G===n.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let re=pe?Fo:Et.getTransfer(J);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=re===Ft?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),G===n.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function S(I,M){let G;return I?M===null||M===Ui||M===Ua?G=n.DEPTH24_STENCIL8:M===_i?G=n.DEPTH32F_STENCIL8:M===Da&&(G=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ui||M===Ua?G=n.DEPTH_COMPONENT24:M===_i?G=n.DEPTH_COMPONENT32F:M===Da&&(G=n.DEPTH_COMPONENT16),G}function w(I,M){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==An&&I.minFilter!==bn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function C(I){let M=I.target;M.removeEventListener("dispose",C),R(M),M.isVideoTexture&&f.delete(M),M.isHTMLTexture&&p.delete(M)}function y(I){let M=I.target;M.removeEventListener("dispose",y),L(M)}function R(I){let M=i.get(I);if(M.__webglInit===void 0)return;let G=I.source,$=h.get(G);if($){let J=$[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&P(I),Object.keys($).length===0&&h.delete(G)}i.remove(I)}function P(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let G=I.source,$=h.get(G);delete $[M.__cacheKey],a.memory.textures--}function L(I){let M=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let J=0;J<M.__webglFramebuffer[$].length;J++)n.deleteFramebuffer(M.__webglFramebuffer[$][J]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=I.textures;for(let $=0,J=G.length;$<J;$++){let pe=i.get(G[$]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(G[$])}i.remove(I)}let O=0;function B(){O=0}function D(){return O}function U(I){O=I}function q(){let I=O;return I>=s.maxTextures&&je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function V(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Q(I,M){let G=i.get(I);if(I.isVideoTexture&&k(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let $=I.image;if($===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(G,I,M);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function Y(I,M){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ve(G,I,M);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function ee(I,M){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ve(G,I,M);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function te(I,M){let G=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&G.__version!==I.version){Ce(G,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let ke={[Gs]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},Pe={[An]:n.NEAREST,[Q0]:n.NEAREST_MIPMAP_NEAREST,[cl]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[ku]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},_t={[ig]:n.NEVER,[lg]:n.ALWAYS,[sg]:n.LESS,[yh]:n.LEQUAL,[rg]:n.EQUAL,[Mh]:n.GEQUAL,[ag]:n.GREATER,[og]:n.NOTEQUAL};function bt(I,M){if(M.type===_i&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===bn||M.magFilter===ku||M.magFilter===cl||M.magFilter===rs||M.minFilter===bn||M.minFilter===ku||M.minFilter===cl||M.minFilter===rs)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ke[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ke[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ke[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Pe[M.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Pe[M.minFilter]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===An||M.minFilter!==cl&&M.minFilter!==rs||M.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ct(I,M){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",C));let $=M.source,J=h.get($);J===void 0&&(J={},h.set($,J));let pe=V(M);if(pe!==I.__cacheKey){J[pe]===void 0&&(J[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),J[pe].usedTimes++;let xe=J[I.__cacheKey];xe!==void 0&&(J[I.__cacheKey].usedTimes--,xe.usedTimes===0&&P(M)),I.__cacheKey=pe,I.__webglTexture=J[pe].texture}return G}function Z(I,M,G){return Math.floor(Math.floor(I/G)/M)}function se(I,M,G,$){let pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,$,M.data);else{pe.sort((Xe,we)=>Xe.start-we.start);let xe=0;for(let Xe=1;Xe<pe.length;Xe++){let we=pe[xe],ye=pe[Xe],qe=we.start+we.count,et=Z(ye.start,M.width,4),ut=Z(we.start,M.width,4);ye.start<=qe+1&&et===ut&&Z(ye.start+ye.count-1,M.width,4)===et?we.count=Math.max(we.count,ye.start+ye.count-we.start):(++xe,pe[xe]=ye)}pe.length=xe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Xe=0,we=pe.length;Xe<we;Xe++){let ye=pe[Xe],qe=Math.floor(ye.start/4),et=Math.ceil(ye.count/4),ut=qe%M.width,z=Math.floor(qe/M.width),Me=et,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),t.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,ut,z,Me,ie,G,$,M.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function ve(I,M,G){let $=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=n.TEXTURE_3D);let J=ct(I,M),pe=M.source;t.bindTexture($,I.__webglTexture,n.TEXTURE0+G);let xe=i.get(pe);if(pe.version!==xe.__version||J===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=Et.getPrimaries(Et.workingColorSpace),Se=M.colorSpace===As?null:Et.getPrimaries(M.colorSpace),Ie=M.colorSpace===As||ie===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let re=g(M.image,!1,s.maxTextureSize);re=Dt(M,re);let _e=r.convert(M.format,M.colorSpace),Xe=r.convert(M.type),we=b(M.internalFormat,_e,Xe,M.normalized,M.colorSpace,M.isVideoTexture);bt($,M);let ye,qe=M.mipmaps,et=M.isVideoTexture!==!0,ut=xe.__version===void 0||J===!0,z=pe.dataReady,Me=w(M,re);if(M.isDepthTexture)we=S(M.format===Ks,M.type),ut&&(et?t.texStorage2D(n.TEXTURE_2D,1,we,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,we,re.width,re.height,0,_e,Xe,null));else if(M.isDataTexture)if(qe.length>0){et&&ut&&t.texStorage2D(n.TEXTURE_2D,Me,we,qe[0].width,qe[0].height);for(let ie=0,Se=qe.length;ie<Se;ie++)ye=qe[ie],et?z&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ye.width,ye.height,_e,Xe,ye.data):t.texImage2D(n.TEXTURE_2D,ie,we,ye.width,ye.height,0,_e,Xe,ye.data);M.generateMipmaps=!1}else et?(ut&&t.texStorage2D(n.TEXTURE_2D,Me,we,re.width,re.height),z&&se(M,re,_e,Xe)):t.texImage2D(n.TEXTURE_2D,0,we,re.width,re.height,0,_e,Xe,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){et&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,we,qe[0].width,qe[0].height,re.depth);for(let ie=0,Se=qe.length;ie<Se;ie++)if(ye=qe[ie],M.format!==yi)if(_e!==null)if(et){if(z)if(M.layerUpdates.size>0){let Ie=$d(ye.width,ye.height,M.format,M.type);for(let ae of M.layerUpdates){let $e=ye.data.subarray(ae*Ie/ye.data.BYTES_PER_ELEMENT,(ae+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ae,ye.width,ye.height,1,_e,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ye.width,ye.height,re.depth,_e,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,we,ye.width,ye.height,re.depth,0,ye.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ye.width,ye.height,re.depth,_e,Xe,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,we,ye.width,ye.height,re.depth,0,_e,Xe,ye.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{et&&ut&&t.texStorage2D(n.TEXTURE_2D,Me,we,qe[0].width,qe[0].height);for(let ie=0,Se=qe.length;ie<Se;ie++)ye=qe[ie],M.format!==yi?_e!==null?et?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,ye.width,ye.height,_e,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,we,ye.width,ye.height,0,ye.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?z&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ye.width,ye.height,_e,Xe,ye.data):t.texImage2D(n.TEXTURE_2D,ie,we,ye.width,ye.height,0,_e,Xe,ye.data)}else if(M.isDataArrayTexture)if(et){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,we,re.width,re.height,re.depth),z)if(M.layerUpdates.size>0){let ie=$d(re.width,re.height,M.format,M.type);for(let Se of M.layerUpdates){let Ie=re.data.subarray(Se*ie/re.data.BYTES_PER_ELEMENT,(Se+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,re.width,re.height,1,_e,Xe,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Xe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,we,re.width,re.height,re.depth,0,_e,Xe,re.data);else if(M.isData3DTexture)et?(ut&&t.texStorage3D(n.TEXTURE_3D,Me,we,re.width,re.height,re.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Xe,re.data)):t.texImage3D(n.TEXTURE_3D,0,we,re.width,re.height,re.depth,0,_e,Xe,re.data);else if(M.isFramebufferTexture){if(ut)if(et)t.texStorage2D(n.TEXTURE_2D,Me,we,re.width,re.height);else{let ie=re.width,Se=re.height;for(let Ie=0;Ie<Me;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,we,ie,Se,0,_e,Xe,null),ie>>=1,Se>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),re.parentNode!==ie){ie.appendChild(re),p.add(M),ie.onpaint=Se=>{let Ie=Se.changedElements;for(let ae of p)Ie.includes(ae.image)&&(ae.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{let Ie=n.RGBA,ae=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,ae,$e,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(qe.length>0){if(et&&ut){let ie=yt(qe[0]);t.texStorage2D(n.TEXTURE_2D,Me,we,ie.width,ie.height)}for(let ie=0,Se=qe.length;ie<Se;ie++)ye=qe[ie],et?z&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,_e,Xe,ye):t.texImage2D(n.TEXTURE_2D,ie,we,_e,Xe,ye);M.generateMipmaps=!1}else if(et){if(ut){let ie=yt(re);t.texStorage2D(n.TEXTURE_2D,Me,we,ie.width,ie.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Xe,re)}else t.texImage2D(n.TEXTURE_2D,0,we,_e,Xe,re);m(M)&&v($),xe.__version=pe.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Ce(I,M,G){if(M.image.length!==6)return;let $=ct(I,M),J=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let pe=i.get(J);if(J.version!==pe.__version||$===!0){t.activeTexture(n.TEXTURE0+G);let xe=Et.getPrimaries(Et.workingColorSpace),K=M.colorSpace===As?null:Et.getPrimaries(M.colorSpace),re=M.colorSpace===As||xe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,Xe=M.image[0]&&M.image[0].isDataTexture,we=[];for(let ae=0;ae<6;ae++)!_e&&!Xe?we[ae]=g(M.image[ae],!0,s.maxCubemapSize):we[ae]=Xe?M.image[ae].image:M.image[ae],we[ae]=Dt(M,we[ae]);let ye=we[0],qe=r.convert(M.format,M.colorSpace),et=r.convert(M.type),ut=b(M.internalFormat,qe,et,M.normalized,M.colorSpace),z=M.isVideoTexture!==!0,Me=pe.__version===void 0||$===!0,ie=J.dataReady,Se=w(M,ye);bt(n.TEXTURE_CUBE_MAP,M);let Ie;if(_e){z&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ut,ye.width,ye.height);for(let ae=0;ae<6;ae++){Ie=we[ae].mipmaps;for(let $e=0;$e<Ie.length;$e++){let Ge=Ie[$e];M.format!==yi?qe!==null?z?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,0,0,Ge.width,Ge.height,qe,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,ut,Ge.width,Ge.height,0,Ge.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,0,0,Ge.width,Ge.height,qe,et,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e,ut,Ge.width,Ge.height,0,qe,et,Ge.data)}}}else{if(Ie=M.mipmaps,z&&Me){Ie.length>0&&Se++;let ae=yt(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ut,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Xe){z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,we[ae].width,we[ae].height,qe,et,we[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ut,we[ae].width,we[ae].height,0,qe,et,we[ae].data);for(let $e=0;$e<Ie.length;$e++){let Ht=Ie[$e].image[ae].image;z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,0,0,Ht.width,Ht.height,qe,et,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,ut,Ht.width,Ht.height,0,qe,et,Ht.data)}}else{z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,qe,et,we[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ut,qe,et,we[ae]);for(let $e=0;$e<Ie.length;$e++){let Ge=Ie[$e];z?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,0,0,qe,et,Ge.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,$e+1,ut,qe,et,Ge.image[ae])}}}m(M)&&v(n.TEXTURE_CUBE_MAP),pe.__version=J.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ge(I,M,G,$,J,pe){let xe=r.convert(G.format,G.colorSpace),K=r.convert(G.type),re=b(G.internalFormat,xe,K,G.normalized,G.colorSpace),_e=i.get(M),Xe=i.get(G);if(Xe.__renderTarget=M,!_e.__hasExternalTextures){let we=Math.max(1,M.width>>pe),ye=Math.max(1,M.height>>pe);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,pe,re,we,ye,M.depth,0,xe,K,null):t.texImage2D(J,pe,re,we,ye,0,xe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,J,Xe.__webglTexture,0,it(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,J,Xe.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(I,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let $=M.depthTexture,J=$&&$.isDepthTexture?$.type:null,pe=S(M.stencilBuffer,J),xe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(M),pe,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(M),pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,pe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,I)}else{let $=M.textures;for(let J=0;J<$.length;J++){let pe=$[J],xe=r.convert(pe.format,pe.colorSpace),K=r.convert(pe.type),re=b(pe.internalFormat,xe,K,pe.normalized,pe.colorSpace);ot(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(M),re,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(M),re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(I,M,G){let $=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);if(J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$){if(J.__webglInit===void 0&&(J.__webglInit=!0,M.depthTexture.addEventListener("dispose",C)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),bt(n.TEXTURE_CUBE_MAP,M.depthTexture);let _e=r.convert(M.depthTexture.format),Xe=r.convert(M.depthTexture.type),we;M.depthTexture.format===Qi?we=n.DEPTH_COMPONENT24:M.depthTexture.format===Ks&&(we=n.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,we,M.width,M.height,0,_e,Xe,null)}}else Q(M.depthTexture,0);let pe=J.__webglTexture,xe=it(M),K=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,re=M.depthTexture.format===Ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qi)ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,K,pe,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,re,K,pe,0);else if(M.depthTexture.format===Ks)ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,K,pe,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,re,K,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(I){let M=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=$}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let $=0;$<6;$++)ft(M.__webglFramebuffer[$],I,$);else{let $=I.texture.mipmaps;$&&$.length>0?ft(M.__webglFramebuffer[0],I,0):ft(M.__webglFramebuffer,I,0)}else if(G){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=n.createRenderbuffer(),Ve(M.__webglDepthbuffer[$],I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,pe)}}else{let $=I.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ve(M.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(I,M,G){let $=i.get(I);M!==void 0&&ge($.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ne(I)}function ce(I){let M=I.texture,G=i.get(I),$=i.get(M);I.addEventListener("dispose",y);let J=I.textures,pe=I.isWebGLCubeRenderTarget===!0,xe=J.length>1;if(xe||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=M.version,a.memory.textures++),pe){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let re=0;re<M.mipmaps.length;re++)G.__webglFramebuffer[K][re]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(xe)for(let K=0,re=J.length;K<re;K++){let _e=i.get(J[K]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ot(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let re=J[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let _e=r.convert(re.format,re.colorSpace),Xe=r.convert(re.type),we=b(re.internalFormat,_e,Xe,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),ye=it(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,we,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),bt(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)ge(G.__webglFramebuffer[K][re],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,re);else ge(G.__webglFramebuffer[K],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(M)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let K=0,re=J.length;K<re;K++){let _e=J[K],Xe=i.get(_e),we=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,Xe.__webglTexture),bt(we,_e),ge(G.__webglFramebuffer,I,_e,n.COLOR_ATTACHMENT0+K,we,0),m(_e)&&v(we)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,$.__webglTexture),bt(K,M),M.mipmaps&&M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)ge(G.__webglFramebuffer[re],I,M,n.COLOR_ATTACHMENT0,K,re);else ge(G.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,K,0);m(M)&&v(K),t.unbindTexture()}I.depthBuffer&&ne(I)}function fe(I){let M=I.textures;for(let G=0,$=M.length;G<$;G++){let J=M[G];if(m(J)){let pe=E(I),xe=i.get(J).__webglTexture;t.bindTexture(pe,xe),v(pe),t.unbindTexture()}}}let be=[],Qe=[];function Ye(I){if(I.samples>0){if(ot(I)===!1){let M=I.textures,G=I.width,$=I.height,J=n.COLOR_BUFFER_BIT,pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(I),K=M.length>1;if(K)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let re=I.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Xe=i.get(M[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,G,$,0,0,G,$,J,n.NEAREST),l===!0&&(be.length=0,Qe.length=0,be.push(n.COLOR_ATTACHMENT0+_e),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(be.push(pe),Qe.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Qe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Xe=i.get(M[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function it(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function k(I){let M=a.render.frame;f.get(I)!==M&&(f.set(I,M),I.update())}function Dt(I,M){let G=I.colorSpace,$=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ko&&G!==As&&(Et.getTransfer(G)===Ft?($!==yi||J!==si)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),M}function yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=B,this.getTextureUnits=D,this.setTextureUnits=U,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=te,this.rebindTextures=oe,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function qM(n,e){function t(i,s=As){let r,a=Et.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Ou)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dd)return n.BYTE;if(i===Ud)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===Fu)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===ki)return n.HALF_FLOAT;if(i===Od)return n.ALPHA;if(i===zd)return n.RGB;if(i===yi)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===Bu)return n.RED;if(i===Gu)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===Hu)return n.RG_INTEGER;if(i===Vu)return n.RGBA_INTEGER;if(i===ul||i===hl||i===fl||i===dl)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wu||i===Xu||i===qu||i===$u)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yu||i===ju||i===Zu||i===Ju||i===Ku||i===pl||i===Qu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yu||i===ju)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zu)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ju)return r.COMPRESSED_R11_EAC;if(i===Ku)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pl)return r.COMPRESSED_RG11_EAC;if(i===Qu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===uh||i===hh||i===fh||i===dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===th)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ph||i===mh||i===gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ph)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xh||i===bh||i===ml||i===vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hn({vertexShader:$M,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dp=class extends es{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,f=null,p=null,d=null,h=null,x=null,_=typeof XRWebGLBinding<"u",g=new fp,m={},v=t.getContextAttributes(),E=null,b=null,S=[],w=[],C=new he,y=null,R=null,P=new In;P.viewport=new Qt;let L=new In;L.viewport=new Qt;let O=[P,L],B=new Cu,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=S[Z];return se===void 0&&(se=new Ma,S[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=S[Z];return se===void 0&&(se=new Ma,S[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=S[Z];return se===void 0&&(se=new Ma,S[Z]=se),se.getHandSpace()};function q(Z){let se=w.indexOf(Z.inputSource);if(se===-1)return;let ve=S[se];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,u||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<S.length;Z++){let se=w[Z];se!==null&&(w[Z]=null,S[Z].disconnect(se))}D=null,U=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(E),h=null,d=null,p=null,s=null,b=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(C.width,C.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ce=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Ks:Qi,Ce=v.stencil?Ua:Ui);let Ve={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Gn(d.textureWidth,d.textureHeight,{format:yi,type:si,depthTexture:new Vs(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Gn(h.framebufferWidth,h.framebufferHeight,{format:yi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let se=0;se<Z.removed.length;se++){let ve=Z.removed[se],Ce=w.indexOf(ve);Ce>=0&&(w[Ce]=null,S[Ce].disconnect(ve))}for(let se=0;se<Z.added.length;se++){let ve=Z.added[se],Ce=w.indexOf(ve);if(Ce===-1){for(let Ve=0;Ve<S.length;Ve++)if(Ve>=w.length){w.push(ve),Ce=Ve;break}else if(w[Ve]===null){w[Ve]=ve,Ce=Ve;break}if(Ce===-1)break}let ge=S[Ce];ge&&ge.connect(ve)}}let Y=new N,ee=new N;function te(Z,se,ve){Y.setFromMatrixPosition(se.matrixWorld),ee.setFromMatrixPosition(ve.matrixWorld);let Ce=Y.distanceTo(ee),ge=se.projectionMatrix.elements,Ve=ve.projectionMatrix.elements,ft=ge[14]/(ge[10]-1),ne=ge[14]/(ge[10]+1),oe=(ge[9]+1)/ge[5],ce=(ge[9]-1)/ge[5],fe=(ge[8]-1)/ge[0],be=(Ve[8]+1)/Ve[0],Qe=ft*fe,Ye=ft*be,it=Ce/(-fe+be),ot=it*-fe;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ot),Z.translateZ(it),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ge[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let k=ft+it,Dt=ne+it,yt=Qe-ot,I=Ye+(Ce-ot),M=oe*ne/Dt*k,G=ce*ne/Dt*k;Z.projectionMatrix.makePerspective(yt,I,M,G,k,Dt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ke(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let se=Z.near,ve=Z.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),B.near=L.near=P.near=se,B.far=L.far=P.far=ve,(D!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,U=B.far),B.layers.mask=Z.layers.mask|6,P.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let Ce=Z.parent,ge=B.cameras;ke(B,Ce);for(let Ve=0;Ve<ge.length;Ve++)ke(ge[Ve],Ce);ge.length===2?te(B,P,L):B.projectionMatrix.copy(P.projectionMatrix),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Pe(Z,B,Ce)};function Pe(Z,se,ve){ve===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_a*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(Z){return m[Z]};let _t=null;function bt(Z,se){if(f=se.getViewerPose(u||a),x=se,f!==null){let ve=f.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ce=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,Ce=!0);for(let ne=0;ne<ve.length;ne++){let oe=ve[ne],ce=null;if(h!==null)ce=h.getViewport(oe);else{let be=p.getViewSubImage(d,oe);ce=be.viewport,ne===0&&(e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b))}let fe=O[ne];fe===void 0&&(fe=new In,fe.layers.enable(ne),fe.viewport=new Qt,O[ne]=fe),fe.matrix.fromArray(oe.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(oe.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(ce.x,ce.y,ce.width,ce.height),ne===0&&(B.matrix.copy(fe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ce===!0&&B.cameras.push(fe)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let ne=p.getDepthInformation(ve[0]);ne&&ne.isValid&&ne.texture&&g.init(ne,s.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let ne=0;ne<ve.length;ne++){let oe=ve[ne].camera;if(oe){let ce=m[oe];ce||(ce=new $o,m[oe]=ce);let fe=p.getCameraImage(oe);ce.sourceTexture=fe}}}}for(let ve=0;ve<S.length;ve++){let Ce=w[ve],ge=S[ve];Ce!==null&&ge!==void 0&&ge.update(Ce,se,u||a)}_t&&_t(Z,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),x=null}let ct=new Vg;ct.setAnimationLoop(bt),this.setAnimationLoop=function(Z){_t=Z},this.dispose=function(){}}},jM=new At,jg=new at;jg.set(-1,0,0,0,1,0,0,0,1);function ZM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Wd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,E,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,E):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,b=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(jM.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let w=S.program;i.uniformBlockBinding(b,w)}function u(b,S){let w=s[b.id];w===void 0&&(g(b),w=f(b),s[b.id]=w,b.addEventListener("dispose",v));let C=S.program;i.updateUBOMapping(b,C);let y=e.render.frame;r[b.id]!==y&&(d(b),r[b.id]=y)}function f(b){let S=p();b.__bindingPointIndex=S;let w=n.createBuffer(),C=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function p(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=s[b.id],w=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,R=w.length;y<R;y++){let P=w[y];if(Array.isArray(P))for(let L=0,O=P.length;L<O;L++)h(P[L],y,L,C);else h(P,y,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,S,w,C){if(_(b,S,w,C)===!0){let y=b.__offset,R=b.value;if(Array.isArray(R)){let P=0;for(let L=0;L<R.length;L++){let O=R[L],B=m(O);x(O,b.__data,P),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(P+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(R,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function x(b,S,w){typeof b=="number"||typeof b=="boolean"?S[0]=b:b.isMatrix3?(S[0]=b.elements[0],S[1]=b.elements[1],S[2]=b.elements[2],S[3]=0,S[4]=b.elements[3],S[5]=b.elements[4],S[6]=b.elements[5],S[7]=0,S[8]=b.elements[6],S[9]=b.elements[7],S[10]=b.elements[8],S[11]=0):ArrayBuffer.isView(b)?S.set(new b.constructor(b.buffer,b.byteOffset,S.length)):b.toArray(S,w)}function _(b,S,w,C){let y=b.value,R=S+"_"+w;if(C[R]===void 0)return typeof y=="number"||typeof y=="boolean"?C[R]=y:ArrayBuffer.isView(y)?C[R]=y.slice():C[R]=y.clone(),!0;{let P=C[R];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return C[R]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function g(b){let S=b.uniforms,w=0,C=16;for(let R=0,P=S.length;R<P;R++){let L=Array.isArray(S[R])?S[R]:[S[R]];for(let O=0,B=L.length;O<B;O++){let D=L[O],U=Array.isArray(D.value)?D.value:[D.value];for(let q=0,V=U.length;q<V;q++){let Q=U[q],Y=m(Q),ee=w%C,te=ee%Y.boundary,ke=ee+te;w+=te,ke!==0&&C-ke<Y.storage&&(w+=C-ke),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=w,w+=Y.storage}}}let y=w%C;return y>0&&(w+=C-y),b.__size=w,b.__cache={},this}function m(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):je("WebGLRenderer: Unsupported uniform value type.",b),S}function v(b){let S=b.target;S.removeEventListener("dispose",v);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function E(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:u,dispose:E}}var KM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function QM(){return as===null&&(as=new Rr(KM,16,16,Qs,ki),as.name="DFG_LUT",as.minFilter=bn,as.magFilter=bn,as.wrapS=Ji,as.wrapT=Ji,as.generateMipmaps=!1,as.needsUpdate=!0),as}var Ch=class{constructor(e={}){let{canvas:t=ug(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=si}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=h,g=new Set([Vu,Hu,Gu]),m=new Set([si,Ui,Da,Ua,Ou,zu]),v=new Uint32Array(4),E=new Int32Array(4),b=new N,S=null,w=null,C=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,O=null,B=null,D=null,U=null;this._outputColorSpace=nn;let q=0,V=0,Q=null,Y=-1,ee=null,te=new Qt,ke=new Qt,Pe=null,_t=new Je(0),bt=0,ct=t.width,Z=t.height,se=1,ve=null,Ce=null,ge=new Qt(0,0,ct,Z),Ve=new Qt(0,0,ct,Z),ft=!1,ne=new wa,oe=!1,ce=!1,fe=new At,be=new N,Qe=new Qt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ot(){return Q===null?se:1}let k=i;function Dt(A,F){return t.getContext(A,F)}let yt,I,M,G,$,J,pe,xe,K,re,_e,Xe,we,ye,qe,et,ut,z,Me,ie,Se,Ie,ae;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",wi,!1),k===null){let F="webgl2";if(k=Dt(F,A),k===null)throw Dt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(A){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",wi,!1),nt("WebGLRenderer: "+A.message),A}function $e(){yt=new a2(k),yt.init(),Se=new qM(k,yt),I=new Zy(k,yt,e,Se),M=new WM(k,yt),I.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),B=k.createFramebuffer(),D=k.createFramebuffer(),U=k.createFramebuffer(),G=new c2(k),$=new IM,J=new XM(k,yt,M,$,I,Se,G),pe=new r2(P),xe=new hv(k),Ie=new Yy(k,xe),K=new o2(k,xe,G,Ie),re=new h2(k,K,xe,Ie,G),z=new u2(k,I,J),qe=new Jy($),_e=new CM(P,pe,yt,I,Ie,qe),Xe=new ZM(P,$),we=new LM,ye=new OM(yt),ut=new $y(P,pe,M,re,x,l),et=new VM(P,re,I),ae=new JM(k,G,I,M),Me=new jy(k,yt,G),ie=new l2(k,yt,G),G.programs=_e.programs,P.capabilities=I,P.extensions=yt,P.properties=$,P.renderLists=we,P.shadowMap=et,P.state=M,P.info=G}_!==si&&(R=new d2(_,t.width,t.height,o,s,r));let Ge=new dp(P,k);this.xr=Ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(ct,Z,!1))},this.getSize=function(A){return A.set(ct,Z)},this.setSize=function(A,F,j=!0){if(Ge.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=A,Z=F,t.width=Math.floor(A*se),t.height=Math.floor(F*se),j===!0&&(t.style.width=A+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ct*se,Z*se).floor()},this.setDrawingBufferSize=function(A,F,j){ct=A,Z=F,se=j,t.width=Math.floor(A*j),t.height=Math.floor(F*j),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===si){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(ge)},this.setViewport=function(A,F,j,W){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,F,j,W),M.viewport(te.copy(ge).multiplyScalar(se).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,F,j,W){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,F,j,W),M.scissor(ke.copy(Ve).multiplyScalar(se).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){M.setScissorTest(ft=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,j=!0){let W=0;if(A){let X=!1;if(Q!==null){let Re=Q.texture.format;X=g.has(Re)}if(X){let Re=Q.texture.type,De=m.has(Re),Ae=ut.getClearColor(),Oe=ut.getClearAlpha(),He=Ae.r,pt=Ae.g,Mt=Ae.b;De?(v[0]=He,v[1]=pt,v[2]=Mt,v[3]=Oe,k.clearBufferuiv(k.COLOR,0,v)):(E[0]=He,E[1]=pt,E[2]=Mt,E[3]=Oe,k.clearBufferiv(k.COLOR,0,E))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",wi,!1),ut.dispose(),we.dispose(),ye.dispose(),$.dispose(),pe.dispose(),re.dispose(),Ie.dispose(),ae.dispose(),_e.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Tm),Ge.removeEventListener("sessionend",Am),_r.stop()};function Ht(A){A.preventDefault(),Gd("WebGLRenderer: Context Lost."),L=!0}function Ut(){Gd("WebGLRenderer: Context Restored."),L=!1;let A=G.autoReset,F=et.enabled,j=et.autoUpdate,W=et.needsUpdate,X=et.type;$e(),G.autoReset=A,et.enabled=F,et.autoUpdate=j,et.needsUpdate=W,et.type=X}function wi(A){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qi(A){let F=A.target;F.removeEventListener("dispose",qi),rx(F)}function rx(A){ax(A),$.remove(A)}function ax(A){let F=$.get(A).programs;F!==void 0&&(F.forEach(function(j){_e.releaseProgram(j)}),A.isShaderMaterial&&_e.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,j,W,X,Re){F===null&&(F=Ye);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ae=cx(A,F,j,W,X);M.setMaterial(W,De);let Oe=j.index,He=1;if(W.wireframe===!0){if(Oe=K.getWireframeAttribute(j),Oe===void 0)return;He=2}let pt=j.drawRange,Mt=j.attributes.position,ze=pt.start*He,kt=(pt.start+pt.count)*He;Re!==null&&(ze=Math.max(ze,Re.start*He),kt=Math.min(kt,(Re.start+Re.count)*He)),Oe!==null?(ze=Math.max(ze,0),kt=Math.min(kt,Oe.count)):Mt!=null&&(ze=Math.max(ze,0),kt=Math.min(kt,Mt.count));let un=kt-ze;if(un<0||un===1/0)return;Ie.setup(X,W,Ae,j,Oe);let Yt,Bt=Me;if(Oe!==null&&(Yt=xe.get(Oe),Bt=ie,Bt.setIndex(Yt)),X.isMesh)W.wireframe===!0?(M.setLineWidth(W.wireframeLinewidth*ot()),Bt.setMode(k.LINES)):Bt.setMode(k.TRIANGLES);else if(X.isLine){let kn=W.linewidth;kn===void 0&&(kn=1),M.setLineWidth(kn*ot()),X.isLineSegments?Bt.setMode(k.LINES):X.isLineLoop?Bt.setMode(k.LINE_LOOP):Bt.setMode(k.LINE_STRIP)}else X.isPoints?Bt.setMode(k.POINTS):X.isSprite&&Bt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let kn=X._multiDrawStarts,Ne=X._multiDrawCounts,qn=X._multiDrawCount,It=Oe?xe.get(Oe).bytesPerElement:1,di=$.get(W).currentProgram.getUniforms();for(let $i=0;$i<qn;$i++)di.setValue(k,"_gl_DrawID",$i),Bt.render(kn[$i]/It,Ne[$i])}else if(X.isInstancedMesh)Bt.renderInstances(ze,un,X.count);else if(j.isInstancedBufferGeometry){let kn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ne=Math.min(j.instanceCount,kn);Bt.renderInstances(ze,un,Ne)}else Bt.render(ze,un)};function wm(A,F,j,W){O!==null&&A.isNodeMaterial&&O.setObject(W,A),oe===!0&&qe.setState(A,j,!1),A.transparent===!0&&A.side===hi&&A.forceSinglePass===!1?(A.side=Kn,A.needsUpdate=!0,Jl(A,F,W),A.side=js,A.needsUpdate=!0,Jl(A,F,W),A.side=hi):Jl(A,F,W)}this.compile=function(A,F,j=null){j===null&&(j=A),O!==null&&O.renderStart(A,F,j),w=ye.get(j),w.init(F),y.push(w),j.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),A!==j&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),ce=this.localClippingEnabled,oe=qe.init(this.clippingPlanes,ce),oe===!0&&qe.setGlobalState(this.clippingPlanes,F),O!==null&&et.render(w.state.shadowsArray,j,F);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Re=X.material;if(Re)if(Array.isArray(Re))for(let De=0;De<Re.length;De++){let Ae=Re[De];wm(Ae,j,F,X),W.add(Ae)}else wm(Re,j,F,X),W.add(Re)}),w=y.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(A,F,j=null){let W=this.compile(A,F,j);return new Promise(X=>{function Re(){if(W.forEach(function(De){let Oe=$.get(De).currentProgram;(Oe===void 0||Oe.isReady())&&W.delete(De)}),W.size===0){X(A);return}setTimeout(Re,10)}yt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let xf=null;function ox(A){xf&&xf(A)}function Tm(){_r.stop()}function Am(){_r.start()}let _r=new Vg;_r.setAnimationLoop(ox),typeof self<"u"&&_r.setContext(self),this.setAnimationLoop=function(A){xf=A,Ge.setAnimationLoop(A),A===null?_r.stop():_r.start()},Ge.addEventListener("sessionstart",Tm),Ge.addEventListener("sessionend",Am),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(A,F);let j=Ge.enabled===!0&&Ge.isPresenting===!0,W=R!==null&&(Q===null||j)&&R.begin(P,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(F),F=Ge.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,F,Q),w=ye.get(A,y.length),w.init(F),w.state.textureUnits=J.getTextureUnits(),y.push(w),fe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ne.setFromProjectionMatrix(fe,Li,F.reversedDepth),ce=this.localClippingEnabled,oe=qe.init(this.clippingPlanes,ce),S=we.get(A,C.length),S.init(),C.push(S),Ge.enabled===!0&&Ge.isPresenting===!0){let De=P.xr.getDepthSensingMesh();De!==null&&bf(De,F,-1/0,P.sortObjects)}bf(A,F,0,P.sortObjects),S.finish(),O!==null&&O.updateLights(w.state.lightsArray),P.sortObjects===!0&&S.sort(ve,Ce),it=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,it&&ut.addToRenderList(S,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&qe.beginShadows();let X=w.state.shadowsArray;if(et.render(X,A,F),oe===!0&&qe.endShadows(),(W&&R.hasRenderPass())===!1){let De=S.opaque,Ae=S.transmissive;if(w.setupLights(),F.isArrayCamera){let Oe=F.cameras;if(Ae.length>0)for(let He=0,pt=Oe.length;He<pt;He++){let Mt=Oe[He];Cm(De,Ae,A,Mt)}it&&ut.render(A);for(let He=0,pt=Oe.length;He<pt;He++){let Mt=Oe[He];Rm(S,A,Mt,Mt.viewport)}}else Ae.length>0&&Cm(De,Ae,A,F),it&&ut.render(A),Rm(S,A,F)}Q!==null&&V===0&&(J.updateMultisampleRenderTarget(Q),J.updateRenderTargetMipmap(Q)),W&&R.end(P),A.isScene===!0&&A.onAfterRender(P,A,F),Ie.resetDefaultState(),Y=-1,ee=null,y.pop(),y.length>0?(w=y[y.length-1],J.setTextureUnits(w.state.textureUnits),oe===!0&&qe.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,O!==null&&O.renderEnd()};function bf(A,F,j,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLightProbeGrid)w.pushLightProbeGrid(A);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ne)){W&&Qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let De=re.update(A),Ae=A.material;Ae.visible&&S.push(A,De,Ae,j,Qe.z,null,F)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ne))){let De=re.update(A),Ae=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Qe.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Qe.copy(De.boundingSphere.center)),Qe.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Ae)){let Oe=De.groups;for(let He=0,pt=Oe.length;He<pt;He++){let Mt=Oe[He],ze=Ae[Mt.materialIndex];ze&&ze.visible&&S.push(A,De,ze,j,Qe.z,Mt,F)}}else Ae.visible&&S.push(A,De,Ae,j,Qe.z,null,F)}}let Re=A.children;for(let De=0,Ae=Re.length;De<Ae;De++)bf(Re[De],F,j,W)}function Rm(A,F,j,W){let{opaque:X,transmissive:Re,transparent:De}=A;w.setupLightsView(j),oe===!0&&qe.setGlobalState(P.clippingPlanes,j),W&&M.viewport(te.copy(W)),X.length>0&&Zl(X,F,j),Re.length>0&&Zl(Re,F,j),De.length>0&&Zl(De,F,j),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Cm(A,F,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let ze=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Gn(1,1,{generateMipmaps:!0,type:ze?ki:si,minFilter:rs,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Re=w.state.transmissionRenderTarget[W.id],De=W.viewport||te;Re.setSize(De.z*P.transmissionResolutionScale,De.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Oe=P.getActiveCubeFace(),He=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(_t),bt=P.getClearAlpha(),bt<1&&P.setClearColor(16777215,.5),P.clear(),it&&ut.render(j);let pt=P.toneMapping;P.toneMapping=Di;let Mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),oe===!0&&qe.setGlobalState(P.clippingPlanes,W),Zl(A,j,W),J.updateMultisampleRenderTarget(Re),J.updateRenderTargetMipmap(Re),yt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let kt=0,un=F.length;kt<un;kt++){let Yt=F[kt],{object:Bt,geometry:kn,material:Ne,group:qn}=Yt;if(Ne.side===hi&&Bt.layers.test(W.layers)){let It=Ne.side;Ne.side=Kn,Ne.needsUpdate=!0,Im(Bt,j,W,kn,Ne,qn),Ne.side=It,Ne.needsUpdate=!0,ze=!0}}ze===!0&&(J.updateMultisampleRenderTarget(Re),J.updateRenderTargetMipmap(Re))}P.setRenderTarget(Ae,Oe,He),P.setClearColor(_t,bt),Mt!==void 0&&(W.viewport=Mt),P.toneMapping=pt}function Zl(A,F,j){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Re=A.length;X<Re;X++){let De=A[X],{object:Ae,geometry:Oe,group:He}=De,pt=De.material;pt.allowOverride===!0&&W!==null&&(pt=W),Ae.layers.test(j.layers)&&Im(Ae,F,j,Oe,pt,He)}}function Im(A,F,j,W,X,Re){O!==null&&X.isNodeMaterial&&O.setObject(A,X),A.onBeforeRender(P,F,j,W,X,Re),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(P,F,j,W,A,Re),X.transparent===!0&&X.side===hi&&X.forceSinglePass===!1?(X.side=Kn,X.needsUpdate=!0,P.renderBufferDirect(j,F,W,X,A,Re),X.side=js,X.needsUpdate=!0,P.renderBufferDirect(j,F,W,X,A,Re),X.side=hi):P.renderBufferDirect(j,F,W,X,A,Re),A.onAfterRender(P,F,j,W,X,Re)}function Jl(A,F,j){F.isScene!==!0&&(F=Ye);let W=$.get(A),X=w.state.lights,Re=w.state.shadowsArray,De=X.state.version,Ae=_e.getParameters(A,X.state,Re,F,j,w.state.lightProbeGridArray),Oe=_e.getProgramCacheKey(Ae),He=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let pt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=pe.get(A.envMap||W.environment,pt),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",qi),He=new Map,W.programs=He);let Mt=He.get(Oe);if(Mt!==void 0){if(W.currentProgram===Mt&&W.lightsStateVersion===De)return Lm(A,Ae),Mt}else Ae.uniforms=_e.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,j,Ae),A.onBeforeCompile(Ae,P),Mt=_e.acquireProgram(Ae,Oe),He.set(Oe,Mt),W.uniforms=Ae.uniforms;let ze=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=qe.uniform),Lm(A,Ae),W.needsLights=hx(A),W.lightsStateVersion=De,W.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.sunLights.value=X.state.sun,ze.sunLightShadows.value=X.state.sunShadow,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.sunShadowMatrix.value=X.state.sunShadowMatrix,ze.sunShadowCascade.value=X.state.sunShadowCascade,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=w.state.lightProbeGridArray.length>0,W.currentProgram=Mt,W.uniformsList=null,Mt}function Pm(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Oa.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Lm(A,F){let j=$.get(A);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function lx(A,F){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;b.setFromMatrixPosition(F.matrixWorld);for(let j=0,W=A.length;j<W;j++){let X=A[j];if(X.texture!==null&&X.boundingBox.containsPoint(b))return X}return null}function cx(A,F,j,W,X){F.isScene!==!0&&(F=Ye),J.resetTextureUnits();let Re=F.fog,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Ae=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Et.workingColorSpace,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,He=pe.get(W.envMap||De,Oe),pt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Mt=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ze=!!j.morphAttributes.position,kt=!!j.morphAttributes.normal,un=!!j.morphAttributes.color,Yt=Di;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Yt=P.toneMapping);let Bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,kn=Bt!==void 0?Bt.length:0,Ne=$.get(W),qn=w.state.lights;if(oe===!0&&(ce===!0||A!==ee)){let Vt=A===ee&&W.id===Y;qe.setState(W,A,Vt)}let It=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==qn.state.version||Ne.outputColorSpace!==Ae||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==He||W.fog===!0&&Ne.fog!==Re||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==qe.numPlanes||Ne.numIntersection!==qe.numIntersection)||Ne.vertexAlphas!==pt||Ne.vertexTangents!==Mt||Ne.morphTargets!==ze||Ne.morphNormals!==kt||Ne.morphColors!==un||Ne.toneMapping!==Yt||Ne.morphTargetsCount!==kn||!!Ne.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(It=!0):(It=!0,Ne.__version=W.version);let di=Ne.currentProgram;It===!0&&(di=Jl(W,F,X),O&&W.isNodeMaterial&&O.onUpdateProgram(W,di,Ne));let $i=!1,Cs=!1,qr=!1,zt=di.getUniforms(),an=Ne.uniforms;if(M.useProgram(di.program)&&($i=!0,Cs=!0,qr=!0),W.id!==Y&&(Y=W.id,Cs=!0),Ne.needsLights){let Vt=lx(w.state.lightProbeGridArray,X);Ne.lightProbeGrid!==Vt&&(Ne.lightProbeGrid=Vt,Cs=!0)}if($i||ee!==A){M.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),zt.setValue(k,"projectionMatrix",A.projectionMatrix),zt.setValue(k,"viewMatrix",A.matrixWorldInverse);let Ps=zt.map.cameraPosition;Ps!==void 0&&Ps.setValue(k,be.setFromMatrixPosition(A.matrixWorld)),I.logarithmicDepthBuffer&&zt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&zt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Cs=!0,qr=!0)}if(Ne.needsLights&&(qn.state.sunShadowMap.length>0&&zt.setValue(k,"sunShadowMap",qn.state.sunShadowMap,J),qn.state.directionalShadowMap.length>0&&zt.setValue(k,"directionalShadowMap",qn.state.directionalShadowMap,J),qn.state.spotShadowMap.length>0&&zt.setValue(k,"spotShadowMap",qn.state.spotShadowMap,J),qn.state.pointShadowMap.length>0&&zt.setValue(k,"pointShadowMap",qn.state.pointShadowMap,J)),X.isSkinnedMesh){zt.setOptional(k,X,"bindMatrix"),zt.setOptional(k,X,"bindMatrixInverse");let Vt=X.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),zt.setValue(k,"boneTexture",Vt.boneTexture,J))}X.isBatchedMesh&&(zt.setOptional(k,X,"batchingTexture"),zt.setValue(k,"batchingTexture",X._matricesTexture,J),zt.setOptional(k,X,"batchingIdTexture"),zt.setValue(k,"batchingIdTexture",X._indirectTexture,J),zt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&zt.setValue(k,"batchingColorTexture",X._colorsTexture,J));let Is=j.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&z.update(X,j,di),(Cs||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,zt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=QM()),Cs){if(zt.setValue(k,"toneMappingExposure",P.toneMappingExposure),Ne.needsLights&&ux(an,qr),Re&&W.fog===!0&&Xe.refreshFogUniforms(an,Re),Xe.refreshMaterialUniforms(an,W,se,Z,w.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.lightProbeGrid){let Vt=Ne.lightProbeGrid;an.probesSH.value=Vt.texture,an.probesMin.value.copy(Vt.boundingBox.min),an.probesMax.value.copy(Vt.boundingBox.max),an.probesResolution.value.copy(Vt.resolution)}Oa.upload(k,Pm(Ne),an,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Oa.upload(k,Pm(Ne),an,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&zt.setValue(k,"center",X.center),zt.setValue(k,"modelViewMatrix",X.modelViewMatrix),zt.setValue(k,"normalMatrix",X.normalMatrix),zt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Vt=W.uniformsGroups;for(let Ps=0,$r=Vt.length;Ps<$r;Ps++){let Dm=Vt[Ps];ae.update(Dm,di),ae.bind(Dm,di)}}return di}function ux(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function hx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,F,j){let W=$.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$.get(A.texture).__webglTexture=F,$.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let j=$.get(A);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,j=0){Q=A,q=F,V=j;let W=null,X=!1,Re=!1;if(A){let Ae=$.get(A);if(Ae.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(k.FRAMEBUFFER,Ae.__webglFramebuffer),te.copy(A.viewport),ke.copy(A.scissor),Pe=A.scissorTest,M.viewport(te),M.scissor(ke),M.setScissorTest(Pe),Y=-1;return}else if(Ae.__webglFramebuffer===void 0)J.setupRenderTarget(A);else if(Ae.__hasExternalTextures)J.rebindTextures(A,$.get(A.texture).__webglTexture,$.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let pt=A.depthTexture;if(Ae.__boundDepthTexture!==pt){if(pt!==null&&$.has(pt)&&(A.width!==pt.image.width||A.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Re=!0);let He=$.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[F])?W=He[F][j]:W=He[F],X=!0):A.samples>0&&J.useMultisampledRTT(A)===!1?W=$.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[j]:W=He,te.copy(A.viewport),ke.copy(A.scissor),Pe=A.scissorTest}else te.copy(ge).multiplyScalar(se).floor(),ke.copy(Ve).multiplyScalar(se).floor(),Pe=ft;if(j!==0&&(W=B),M.bindFramebuffer(k.FRAMEBUFFER,W)&&M.drawBuffers(A,W),M.viewport(te),M.scissor(ke),M.setScissorTest(Pe),X){let Ae=$.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,j)}else if(Re){let Ae=F;for(let Oe=0;Oe<A.textures.length;Oe++){let He=$.get(A.textures[Oe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Oe,He.__webglTexture,j,Ae)}}else if(A!==null&&j!==0){let Ae=$.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,j)}Y=-1};function Nm(A){let F=$.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=I.textureFormatReadable(A.format),F.__typeReadable=I.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,j,W,X,Re,De,Ae=0){if(!(A&&A.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){M.bindFramebuffer(k.FRAMEBUFFER,Oe);try{let He=A.textures[Ae],pt=He.format,Mt=He.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let ze=Nm(He);if(ze.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&j>=0&&j<=A.height-X&&k.readPixels(F,j,W,X,Se.convert(pt),Se.convert(Mt),Re)}finally{let He=Q!==null?$.get(Q).__webglFramebuffer:null;M.bindFramebuffer(k.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,F,j,W,X,Re,De,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe)if(F>=0&&F<=A.width-W&&j>=0&&j<=A.height-X){M.bindFramebuffer(k.FRAMEBUFFER,Oe);let He=A.textures[Ae],pt=He.format,Mt=He.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let ze=Nm(He);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,kt),k.bufferData(k.PIXEL_PACK_BUFFER,Re.byteLength,k.STREAM_READ),k.readPixels(F,j,W,X,Se.convert(pt),Se.convert(Mt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let un=Q!==null?$.get(Q).__webglFramebuffer:null;M.bindFramebuffer(k.FRAMEBUFFER,un);let Yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await fg(k,Yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,kt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Re),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(kt),k.deleteSync(Yt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,j=0){let W=Math.pow(2,-j),X=Math.floor(A.image.width*W),Re=Math.floor(A.image.height*W),De=F!==null?F.x:0,Ae=F!==null?F.y:0;J.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,De,Ae,X,Re),M.unbindTexture()},this.copyTextureToTexture=function(A,F,j=null,W=null,X=0,Re=0){let De,Ae,Oe,He,pt,Mt,ze,kt,un,Yt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(j!==null)De=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Oe=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,pt=j.min.y,Mt=j.isBox3?j.min.z:0;else{let an=Math.pow(2,-X);De=Math.floor(Yt.width*an),Ae=Math.floor(Yt.height*an),A.isDataArrayTexture?Oe=Yt.depth:A.isData3DTexture?Oe=Math.floor(Yt.depth*an):Oe=1,He=0,pt=0,Mt=0}W!==null?(ze=W.x,kt=W.y,un=W.z):(ze=0,kt=0,un=0);let Bt=Se.convert(F.format),kn=Se.convert(F.type),Ne;F.isData3DTexture?(J.setTexture3D(F,0),Ne=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(J.setTexture2DArray(F,0),Ne=k.TEXTURE_2D_ARRAY):(J.setTexture2D(F,0),Ne=k.TEXTURE_2D),M.activeTexture(k.TEXTURE0),M.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),M.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),M.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let qn=M.getParameter(k.UNPACK_ROW_LENGTH),It=M.getParameter(k.UNPACK_IMAGE_HEIGHT),di=M.getParameter(k.UNPACK_SKIP_PIXELS),$i=M.getParameter(k.UNPACK_SKIP_ROWS),Cs=M.getParameter(k.UNPACK_SKIP_IMAGES);M.pixelStorei(k.UNPACK_ROW_LENGTH,Yt.width),M.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Yt.height),M.pixelStorei(k.UNPACK_SKIP_PIXELS,He),M.pixelStorei(k.UNPACK_SKIP_ROWS,pt),M.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let qr=A.isDataArrayTexture||A.isData3DTexture,zt=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let an=$.get(A),Is=$.get(F),Vt=$.get(an.__renderTarget),Ps=$.get(Is.__renderTarget);M.bindFramebuffer(k.READ_FRAMEBUFFER,Vt.__webglFramebuffer),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let $r=0;$r<Oe;$r++)qr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$.get(A).__webglTexture,X,Mt+$r),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$.get(F).__webglTexture,Re,un+$r)),k.blitFramebuffer(He,pt,De,Ae,ze,kt,De,Ae,k.DEPTH_BUFFER_BIT,k.NEAREST);M.bindFramebuffer(k.READ_FRAMEBUFFER,null),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||$.has(A)){let an=$.get(A),Is=$.get(F);M.bindFramebuffer(k.READ_FRAMEBUFFER,D),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let Vt=0;Vt<Oe;Vt++)qr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,X,Mt+Vt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,X),zt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Is.__webglTexture,Re,un+Vt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Is.__webglTexture,Re),X!==0?k.blitFramebuffer(He,pt,De,Ae,ze,kt,De,Ae,k.COLOR_BUFFER_BIT,k.NEAREST):zt?k.copyTexSubImage3D(Ne,Re,ze,kt,un+Vt,He,pt,De,Ae):k.copyTexSubImage2D(Ne,Re,ze,kt,He,pt,De,Ae);M.bindFramebuffer(k.READ_FRAMEBUFFER,null),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else zt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ne,Re,ze,kt,un,De,Ae,Oe,Bt,kn,Yt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Ne,Re,ze,kt,un,De,Ae,Oe,Bt,Yt.data):k.texSubImage3D(Ne,Re,ze,kt,un,De,Ae,Oe,Bt,kn,Yt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Re,ze,kt,De,Ae,Bt,kn,Yt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Re,ze,kt,Yt.width,Yt.height,Bt,Yt.data):k.texSubImage2D(k.TEXTURE_2D,Re,ze,kt,De,Ae,Bt,kn,Yt);M.pixelStorei(k.UNPACK_ROW_LENGTH,qn),M.pixelStorei(k.UNPACK_IMAGE_HEIGHT,It),M.pixelStorei(k.UNPACK_SKIP_PIXELS,di),M.pixelStorei(k.UNPACK_SKIP_ROWS,$i),M.pixelStorei(k.UNPACK_SKIP_IMAGES,Cs),Re===0&&F.generateMipmaps&&k.generateMipmap(Ne),M.unbindTexture()},this.initRenderTarget=function(A){$.get(A).__webglFramebuffer===void 0&&J.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?J.setTextureCube(A,0):A.isData3DTexture?J.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?J.setTexture2DArray(A,0):J.setTexture2D(A,0),M.unbindTexture()},this.resetState=function(){q=0,V=0,Q=null,M.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function Lh(n,e=Math.PI/3){let t=n.index?n.toNonIndexed():n,i=t.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let b=0;b<s;b++)r[3*b+0]=i.getX(b),r[3*b+1]=i.getY(b),r[3*b+2]=i.getZ(b)}let a=Math.cos(e),o=(1+1e-10)*100,l=s/3,u=new Float64Array(l*3);for(let b=0;b<l;b++){let S=9*b,w=r[S+0],C=r[S+1],y=r[S+2],R=r[S+3],P=r[S+4],L=r[S+5],O=r[S+6],B=r[S+7],D=r[S+8],U=O-R,q=B-P,V=D-L,Q=w-R,Y=C-P,ee=y-L,te=q*ee-V*Y,ke=V*Q-U*ee,Pe=U*Y-q*Q,_t=1/(Math.sqrt(te*te+ke*ke+Pe*Pe)||1);u[3*b+0]=te*_t,u[3*b+1]=ke*_t,u[3*b+2]=Pe*_t}let f=new Int32Array(s),p=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let h=d-1,x=new Int32Array(d),_=0;for(let b=0;b<s;b++){let S=3*b,w=Math.trunc(r[S+0]*o),C=Math.trunc(r[S+1]*o),y=Math.trunc(r[S+2]*o),R=(Math.imul(w,73856093)^Math.imul(C,19349663)^Math.imul(y,83492791))&h;for(;;){let P=x[R];if(P===0){let O=3*_;p[O+0]=w,p[O+1]=C,p[O+2]=y,x[R]=_+1,f[b]=_++;break}let L=3*(P-1);if(p[L+0]===w&&p[L+1]===C&&p[L+2]===y){f[b]=P-1;break}R=R+1&h}}let g=new Int32Array(_+1);for(let b=0;b<s;b++)g[f[b]+1]++;for(let b=0;b<_;b++)g[b+1]+=g[b];let m=new Int32Array(s),v=g.slice(0,_);for(let b=0;b<l;b++){let S=3*b;m[v[f[S+0]]++]=b,m[v[f[S+1]]++]=b,m[v[f[S+2]]++]=b}let E=new Float32Array(s*3);for(let b=0;b<l;b++){let S=3*b,w=u[S+0],C=u[S+1],y=u[S+2];for(let R=0;R<3;R++){let P=S+R,L=f[P],O=0,B=0,D=0;for(let q=g[L],V=g[L+1];q<V;q++){let Q=3*m[q],Y=u[Q+0],ee=u[Q+1],te=u[Q+2];w*Y+C*ee+y*te>a&&(O+=Y,B+=ee,D+=te)}let U=1/(Math.sqrt(O*O+B*B+D*D)||1);E[3*P+0]=O*U,E[3*P+1]=B*U,E[3*P+2]=D*U}}return t.setAttribute("normal",new Yn(E,3,!1)),t}var le=0,Pt=.25,Ee=.5,Ue=.75,T=1,Nh=new Je,Dh=new At,Uh=new Bn,gp=new li,Zg=new N,xp=new N,os=class{constructor(){this.pos=[],this.nor=[],this.col=[]}geo(e,t,i=T,s=0,r=0,a=0,o={}){if(e.index&&(e=e.toNonIndexed()),gp.set(o.rx||0,o.ry||0,o.rz||0),Uh.setFromEuler(gp),xp.set(o.sx||1,o.sy||1,o.sz||1),Dh.compose(Zg.set(s,r,a),Uh,xp),e=e.clone().applyMatrix4(Dh),o.warp){let f=e.attributes.position;for(let p=0;p<f.count;p++){let d=o.warp(f.getX(p),f.getY(p),f.getZ(p));f.setXYZ(p,d[0],d[1],d[2])}e=Lh(e,o.crease||.7)}Nh.set(t);let l=e.attributes.position.array,u=e.attributes.normal.array;for(let f=0;f<l.length;f+=3)this.pos.push(l[f],l[f+1],l[f+2]),this.nor.push(u[f],u[f+1],u[f+2]),this.col.push(Nh.r,Nh.g,Nh.b,i);return this}box(e,t,i,s,r,a,o,l,u){return this.geo(new Jn(e,t,i),o,l,s,r+t/2,a,u)}rbox(e,t,i,s,r,a,o,l,u=.08,f){let p=new Ln,d=e/2-u,h=t/2-u;p.moveTo(-d,-h),p.lineTo(d,-h),p.lineTo(d,h),p.lineTo(-d,h),p.closePath();let x=new ns(p,{depth:i-2*u,bevelEnabled:!0,bevelThickness:u,bevelSize:u,bevelSegments:2,curveSegments:1});return x.translate(0,0,-(i-2*u)/2),this.geo(Lh(x,.9),o,l,s,r+t/2,a,f)}cyl(e,t,i,s,r,a,o,l,u={}){return this.geo(new mt(t,e,i,u.seg||10,1,!!u.open),o,l,s,r+(u.mid?0:i/2),a,u)}ball(e,t,i,s,r,a,o={}){return this.geo(new Ts(e,o.seg||10,o.seg2||7),r,a,t,i,s,o)}blob(e,t,i,s,r,a,o={}){return this.geo(new nl(e,o.d===void 0?1:o.d),r,a,t,i,s,o)}torus(e,t,i,s,r,a,o,l={}){return this.geo(new Ir(e,t,l.seg||6,l.seg2||14,l.arc||Math.PI*2),a,o,i,s,r,l)}side(e,t,i,s,{r=.08,taper:a=0,y0:o=0,x:l=0,crease:u=.6,warp:f}={}){let p=new Ln;e.forEach((x,_)=>_?p.lineTo(x[0],x[1]):p.moveTo(x[0],x[1])),p.closePath();let d=new ns(p,{depth:t-2*r,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:2,curveSegments:4});d.translate(0,0,-(t-2*r)/2),d.rotateY(Math.PI/2);let h=d.attributes.position;for(let x=0;x<h.count;x++){let _=h.getY(x),g=h.getX(x)*(1-a*Math.max(0,_-o)),m=_,v=h.getZ(x);f&&([g,m,v]=f(g,m,v)),h.setXYZ(x,g+l,m,v)}return this.geo(Lh(d,u),i,s)}wheel(e,t,i=.34,s=.24,r="#c9ced6"){this.geo(new mt(i,i,s,14),"#1b1d22",T,e,i,t,{rz:Math.PI/2});let a=Math.sign(e)||1;return this.geo(new mt(i*.6,i*.52,.05,10),r,Ue,e+a*(s/2+.005),i,t,{rz:-a*Math.PI/2}),this}quad(e,t,i,s,r,a,o,l){return this.geo(new ii(e,t),a,o,i,s,r,l)}build(){let e=new Wt;return e.setAttribute("position",new tt(this.pos,3)),e.setAttribute("normal",new tt(this.nor,3)),e.setAttribute("color",new tt(this.col,4)),e}},Rt="#ffffff",Zt="#1d2027",Wn="#1c2733",Qn="#ff2a20",er="#fff2cc",fi="#dfe4ea",Rs="#ff9a1f";function Ga(n,{w:e=1.86,l:t=3.9,belt:i=.92,top:s=1.46,sill:r=.3,body:a,cabin:o,roof:l,r:u=.1,wr:f=.34,wz:p,hub:d,tail:h="bar",color:x=Rt,mat:_=le,plate:g=!0}){a=a||[[.02,r],[0,.55],[.06,i-.06],[.2,i],[t-1,i],[t-.25,i-.16],[t-.02,i-.34],[t,r+.1],[t-.06,r]],n.side(a,e,x,_,{r:u,taper:.05,y0:.6}),o=o||[[.22,i-.05],[.5,s-.07],[2.05,s-.07],[2.85,i-.05]],n.side(o,e-.16,Wn,Pt,{r:.06,taper:.2,y0:i}),l=l||[[.44,s-.1],[.56,s],[1.98,s],[2.14,s-.1]],n.side(l,(e-.16)*(1-.2*(s-i))+.05,x,_,{r:.05});let m=o,v=(e-.16)/2,E=v*(1-.2*(s-i));for(let b of[-1,1])en(n,b*(v+.005),i-.02,-m[0][0]-.03,b*(E+.005),s-.08,-m[1][0]-.04,.1,x,_),en(n,b*(v+.005),i-.02,-m[3][0]+.06,b*(E+.005),s-.08,-m[2][0]+.04,.07,x,_),en(n,b*(v+.008),i-.02,-(m[1][0]+m[2][0])/2-.1,b*(E+.008),s-.08,-(m[1][0]+m[2][0])/2,.08,Zt,T),n.rbox(.16,.13,.1,b*(e/2+.09),i+.02,-m[3][0]+.42,x,_,.03),n.box(.02,.035,.2,b*(e/2-0),.74,-1.75,fi,Ue);if(n.rbox(e+.03,.2,.16,0,r+.02,-.03,Zt,T,.05),n.rbox(e+.03,.2,.16,0,r+.02,-t+.04,Zt,T,.05),g&&(n.box(.5,.13,.02,0,.56,.012,"#f4f4f0",T),n.box(.44,.02,.022,0,.59,.014,"#a5342f",T),n.box(.44,.02,.022,0,.64,.014,"#a5342f",T)),h==="bar")for(let b of[-1,1])n.rbox(.42,.13,.06,b*(e/2-.27),.7,-.03,Qn,Ee,.025);else if(h==="tall")for(let b of[-1,1])n.rbox(.15,.42,.06,b*(e/2-.13),.6,-.04,Qn,Ee,.03);else if(h==="line")n.rbox(e-.24,.07,.05,0,.76,-.02,Qn,Ee,.02);else if(h==="round")for(let b of[-1,1])for(let S of[0,1])n.geo(new mt(.09,.09,.05,12),S?Qn:Rs,Ee,b*(e/2-.2-S*.22),.68,-.01,{rx:Math.PI/2});for(let b of[-1,1])n.rbox(.38,.14,.08,b*(e/2-.28),i-.32,-t+.06,er,Ee,.03);p=p||[.72,t-.78];for(let b of p)for(let S of[-1,1])n.geo(new mt(f+.07,f+.07,.1,14),"#14161a",T,S*(e/2-.05),f,-b,{rz:Math.PI/2}),n.wheel(S*(e/2-.09),-b,f,.22,d)}function en(n,e,t,i,s,r,a,o,l,u){let f=new N(s-e,r-t,a-i),p=f.length(),d=new Jn(.045,p,o);d.applyQuaternion(new Bn().setFromUnitVectors(new N(0,1,0),f.normalize())),d.translate((e+s)/2,(t+r)/2,(i+a)/2),n.geo(d,l,u)}var Xt={};Xt.car0=n=>Ga(n,{l:3.6,w:1.78,belt:.95,top:1.5,tail:"tall",cabin:[[.08,.9],[.3,1.43],[1.95,1.43],[2.7,.9]],roof:[[.24,1.4],[.34,1.5],[1.88,1.5],[2.04,1.4]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[2.65,.95],[3.3,.82],[3.58,.6],[3.6,.4],[3.54,.3]]});Xt.car1=n=>Ga(n,{l:4.35,belt:.92,top:1.42,tail:"bar",body:[[.02,.3],[0,.58],[.05,.88],[.2,.94],[1,.94],[3.2,.92],[4,.78],[4.33,.58],[4.35,.4],[4.28,.3]],cabin:[[.75,.88],[1.3,1.36],[2.5,1.36],[3.3,.86]],roof:[[1.2,1.33],[1.34,1.42],[2.44,1.42],[2.62,1.32]],wz:[.82,3.5]});Xt.car2=n=>{Ga(n,{l:4.3,belt:.95,top:1.48,tail:"tall",cabin:[[.05,.9],[.26,1.41],[2.45,1.41],[3.2,.9]],roof:[[.2,1.38],[.3,1.48],[2.38,1.48],[2.55,1.38]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[3.2,.95],[3.95,.8],[4.28,.6],[4.3,.4],[4.22,.3]],wz:[.8,3.45]});for(let e of[-1,1])n.box(.05,.05,1.9,e*.62,1.5,-1.35,fi,Ue)};Xt.car3=n=>Ga(n,{l:4.1,w:1.94,belt:1.12,top:1.72,sill:.42,wr:.4,tail:"line",cabin:[[.12,1.06],[.42,1.65],[2.3,1.65],[3,1.06]],roof:[[.36,1.62],[.48,1.72],[2.22,1.72],[2.4,1.62]],body:[[.02,.42],[0,.7],[.04,1.08],[.18,1.12],[3,1.12],[3.8,.98],[4.08,.76],[4.1,.5],[4.02,.42]],wz:[.8,3.28]});Xt.speeder=n=>{Ga(n,{l:4.5,w:1.94,belt:.82,top:1.24,sill:.24,tail:"line",wr:.36,hub:"#7d8590",cabin:[[.6,.78],[1.35,1.18],[2.3,1.18],[3.3,.76]],roof:[[1.24,1.15],[1.4,1.24],[2.24,1.24],[2.46,1.15]],body:[[.02,.24],[0,.5],[.05,.8],[.2,.84],[1,.84],[3.2,.8],[4.1,.66],[4.48,.48],[4.5,.32],[4.44,.24]],wz:[.86,3.62]}),n.rbox(1.7,.05,.3,0,1.03,-.22,"#17191e",T,.02);for(let e of[-1,1])n.box(.06,.2,.12,e*.6,.84,-.24,"#17191e",T),n.cyl(.05,.05,.12,e*.55,.34,.06,fi,Ue,{rx:Math.PI/2,mid:1})};Xt.van=n=>{n.side([[0,.36],[0,2.2],[.1,2.3],[3.3,2.3],[4,1.45],[4.9,1.2],[5.05,.9],[5.05,.36]],2,Rt,le,{r:.09,taper:.04,y0:1}),n.side([[3.36,1.5],[3.36,2.16],[3.46,2.16],[4.06,1.4]],1.96,Wn,Pt,{r:.03,taper:.05,y0:1});for(let e of[-1,1])n.box(.7,.66,.02,e*.42,1.34,.012,Wn,Pt),n.rbox(.13,.5,.05,e*.87,.75,0,Qn,Ee,.03),n.rbox(.3,.16,.06,e*.72,.86,-5.04,er,Ee,.03),n.wheel(e*.86,-.95,.37,.24),n.wheel(e*.86,-4.1,.37,.24),n.rbox(.14,.24,.1,e*1.1,1.3,-3.8,Zt,T,.03);n.box(.03,1.75,.02,0,.5,.014,Zt,T),n.rbox(2.04,.2,.16,0,.32,-.02,Zt,T,.05),n.box(.5,.13,.02,0,.56,.07,"#f4f4f0",T)};Xt.pepe=n=>{Ga(n,{l:3.5,w:1.62,belt:.96,top:1.52,color:"#cdbb93",mat:le,tail:"round",hub:"#e6e2d6",cabin:[[.2,.92],[.42,1.45],[1.9,1.45],[2.35,.92]],roof:[[.36,1.42],[.48,1.52],[1.82,1.52],[1.98,1.42]],body:[[.02,.32],[0,.6],[.06,.92],[.2,.96],[2.4,.96],[3.2,.9],[3.44,.78],[3.5,.45],[3.44,.32]]}),n.ball(.17,-.36,1.23,-.62,"#e7b48f",T),n.cyl(.3,.3,.03,-.36,1.34,-.62,"#6b5338",T),n.cyl(.18,.15,.14,-.36,1.36,-.62,"#6b5338",T),n.box(.9,.02,.3,0,1,-.36,"#8c3b36",T),n.box(.36,.2,.02,.42,.7,.02,"#f4f0e0",T)};Xt.ambulance=n=>{n.side([[0,.36],[0,2.3],[.1,2.4],[3.7,2.4],[4.3,1.5],[5.2,1.24],[5.35,.9],[5.35,.36]],2.06,"#ffe14a",le,{r:.09,taper:.03,y0:1}),n.side([[3.76,1.56],[3.76,2.24],[3.86,2.24],[4.38,1.46]],2.02,Wn,Pt,{r:.03,taper:.05,y0:1});let e=["#d8402f","#ffe14a"];for(let t=0;t<8;t++)n.box(.255,.3,.02,-.9+t*.257,.72,.016,e[t%2],T);for(let t of[-1,1]){n.box(.6,.55,.02,t*.42,1.5,.014,Wn,Pt),n.rbox(.13,.4,.05,t*.9,1.1,0,Qn,Ee,.03),n.rbox(.3,.16,.06,t*.74,.88,-5.34,er,Ee,.03),n.wheel(t*.88,-1,.38,.24),n.wheel(t*.88,-4.4,.38,.24);for(let i=0;i<11;i++)n.box(.02,.26,.32,t*1.032,.8,-.35-i*.325,e[(i+1)%2],T);n.rbox(.5,.18,.3,t*.55,2.42,-.3,"#2b6cff",Ee,.05),n.rbox(.5,.18,.3,t*.55,2.42,-3.4,"#2b6cff",Ee,.05)}n.box(1,.4,.02,0,1.92,.03,"#ffffff",T);for(let t of[-.32,-.08])n.box(.07,.28,.02,t,1.98,.045,"#d8402f",T);for(let[t,i,s,r]of[[.22,2.2,.24,.06],[.31,2.12,.06,.12],[.22,2.09,.24,.06],[.13,2,.06,.12],[.22,1.98,.24,.06]])n.box(s,r,.02,t,i,.045,"#d8402f",T)};Xt.police=n=>{Xt.car2(n);for(let e of[-1,1])n.box(.02,.22,2.6,e*.925,.56,-2,"#2f6fd0",T),n.rbox(.42,.13,.22,e*.3,1.5,-1.5,"#2b6cff",Ee,.04);n.box(1.1,.16,.02,0,.74,.02,"#2f6fd0",T)};Xt.truck=n=>{n.rbox(2.42,2.5,8.2,0,1.05,-4.15,Rt,le,.06);for(let e of[-1,1])n.box(1.12,2.2,.02,e*.58,1.2,.012,"#e9ecef",le);n.box(.03,2.2,.03,0,1.2,.016,Zt,T);for(let e of[-1,1])for(let t of[.18,.9])n.box(.035,2.2,.04,e*t,1.2,.02,fi,Ue);Jg(n),bp(n,8.45,"#e8ebef")};function Jg(n){n.box(2.36,.16,8,0,.86,-4.1,Zt,T),n.rbox(2.3,.14,.1,0,.48,-.05,"#b9bec6",Ue,.03);for(let e=0;e<8;e++)n.box(.28,.12,.02,-.98+e*.28,.5,.008,e%2?"#f4f4f0":"#d8402f",T);for(let e of[-1,1]){n.rbox(.46,.16,.06,e*.86,.72,-.02,Qn,Ee,.03);for(let t of[-1.3,-2.45,-3.6])n.wheel(e*.95,t,.5,.36);n.box(.03,.5,.55,e*.95,.25,-.7,Zt,T)}}function bp(n,e,t){n.side([[e,.6],[e,3.1],[e+.5,3.4],[e+1.3,3.3],[e+2,2.9],[e+2.15,1.7],[e+2.25,.6]],2.36,t,Ue,{r:.1}),n.side([[e+1.95,1.75],[e+1.86,2.8],[e+2.02,2.8],[e+2.2,1.75]],2.2,Wn,Pt,{r:.02});for(let i of[-1,1])n.box(.03,.8,.8,i*1.185,1.85,-e-1.35,Wn,Pt),n.wheel(i*.95,-e-1.6,.5,.36),n.rbox(.36,.2,.06,i*.85,.85,-e-2.26,er,Ee,.03),n.rbox(.14,.5,.16,i*1.32,2,-e-1.95,Zt,T,.03)}Xt.chouxtruck=n=>{Jg(n),bp(n,8.45,"#3f9a5d");for(let e of[-1,1])n.box(.08,1.1,8.1,e*1.17,1.02,-4.1,"#7a5a3a",T);n.box(2.36,.85,.08,0,1.02,-.05,"#8a6844",T),n.box(2.36,1.1,.08,0,1.02,-8.1,"#7a5a3a",T);for(let e=0;e<46;e++){let t=e*2.4,i=-.4-e%16*.5;n.blob(.36+e%3*.05,Math.sin(t)*.86,1.9+e%5*.09,i,e%2?"#7ec04b":"#5fa53a",T)}};Xt.caravan=n=>{n.side([[0,.55],[-.02,1.2],[.25,2.35],[.6,2.55],[3.4,2.55],[3.85,2.2],[3.95,.55]],2.16,"#f3efe4",Ue,{r:.12}),n.box(2.18,.22,3.5,0,1,-1.95,"#d8743a",T),n.rbox(1.3,.62,.06,0,1.45,-.06,Wn,Pt,.05,{rx:.12});for(let t of[-1,1])n.rbox(.16,.32,.06,t*.9,.72,.02,Qn,Ee,.03),n.wheel(t*.95,-2.1,.34,.24),n.box(.02,.55,1,t*1.085,1.45,-1.9,Wn,Pt);n.geo(new mt(.28,.28,.1,12),"#23262d",T,0,.98,.04,{rx:Math.PI/2}),n.box(.1,.1,1.1,0,.45,-4.4,Zt,T);let e=new os;Xt.car2(e),Or(n,e,0,0,-4.9)};function Or(n,e,t,i,s,r=0,a=0,o=1){Dh.compose(Zg.set(t,i,s),Uh.setFromEuler(gp.set(0,r,a)),xp.set(o,o,o));let l=new N;for(let u=0;u<e.pos.length;u+=3)l.set(e.pos[u],e.pos[u+1],e.pos[u+2]).applyMatrix4(Dh),n.pos.push(l.x,l.y,l.z),l.set(e.nor[u],e.nor[u+1],e.nor[u+2]).applyQuaternion(Uh),n.nor.push(l.x,l.y,l.z);for(let u of e.col)n.col.push(u)}Xt.convoi=n=>{n.box(5.2,.3,11.4,0,.85,-5.9,"#d9a514",le),n.box(5.2,.3,.12,0,.5,-.1,"#f4f4f0",T);for(let t=0;t<9;t++)n.box(.3,.3,.02,-2.4+t*.6,.5,-.02,"#d8402f",T);for(let t of[-1,1]){for(let i=0;i<6;i++)n.wheel(t*2.2,-1.2-i*1.25,.46,.4);n.rbox(.5,.2,.08,t*2.2,.9,0,Qn,Ee,.03),n.rbox(.34,.26,.34,t*2.3,1.16,-.4,Rs,Ee,.08)}n.box(3,.62,.06,0,1.2,-.05,"#ffd02e",T),n.geo(new mt(1.7,.7,5.6,14,1),"#f7f3ea",T,0,2.3,-5.9,{rx:Math.PI/2});for(let t=0;t<5;t++)n.geo(new mt(1.72-t*.2,1.63-t*.2,.32,14,1,!0),"#d9352b",T,0,2.3,-3.6-t*1,{rx:Math.PI/2});for(let t=0;t<26;t++){let i=t*2.399,s=1.5*Math.sqrt(t/26);n.rbox(.3,.3,1.9,Math.cos(i)*s,2.15+Math.sin(i)*s,-2.4+t%4*.22,t%3?"#ffd34d":"#f2b92e",T,.04,{rx:Math.sin(i)*.18,ry:-Math.cos(i)*.18})}let e=new os;bp(e,11.8,"#d9a514"),Or(n,e,0,0,0)};Xt.tracteur=n=>{for(let e of[-1,1])n.wheel(e*.95,-.95,.86,.46,"#e8c23a"),n.wheel(e*.78,-3.25,.48,.3,"#e8c23a"),n.rbox(.52,.1,1.5,e*.9,1.72,-.95,Rt,le,.04),n.rbox(.2,.16,.06,e*.9,1.5,-.16,Qn,Ee,.03);n.rbox(.95,.85,2.3,0,.85,-2.75,Rt,le,.1),n.box(.9,.5,1.4,0,.7,-1,Zt,T),n.side([[.35,1.5],[.42,2.75],[1.75,2.75],[1.9,1.5]],1.25,Wn,Pt,{r:.05}),n.rbox(1.4,.1,1.6,0,2.74,-1.08,Rt,le,.04),n.cyl(.06,.06,.9,.3,1.7,-3.1,Zt,Ue),n.rbox(.24,.16,.24,0,2.85,-.7,Rs,Ee,.05),n.box(.6,.3,.06,0,1.05,0,"#ff6a1a",T)};Xt.velo=n=>{for(let t of[-.32,-1.42])n.torus(.33,.035,0,.35,t,Zt,T,{ry:Math.PI/2,seg2:16});let e="#e9e9e9";en(n,0,.35,-.32,0,.85,-.6,.05,Rt,le),en(n,0,.42,-.85,0,.85,-.6,.05,Rt,le),en(n,0,.42,-.85,0,.9,-1.25,.05,Rt,le),en(n,0,.35,-1.42,0,1.05,-1.22,.05,e,Ue),n.box(.5,.04,.05,0,1.03,-1.2,Zt,T),n.rbox(.42,.56,.26,0,.98,-.68,Rt,le,.08,{rx:-.35}),n.ball(.15,0,1.68,-.95,"#e7b48f",T),n.ball(.17,0,1.74,-.94,"#f4f4f0",T,{sy:.7});for(let t of[-1,1])en(n,t*.13,.98,-.62,t*.13,.45,-.8-t*.12,.14,"#2b3a55",T),en(n,t*.2,1.42,-.8,t*.22,1.05,-1.18,.09,"#e7b48f",T);n.box(.1,.07,.04,0,.78,-.2,Qn,Ee)};Xt.p_titine=n=>{n.side([[.06,.36],[0,.62],[.1,.9],[.42,1],[2.3,1],[3,.86],[3.34,.66],[3.38,.44],[3.3,.36]],1.36,Rt,le,{r:.16}),n.side([[.2,.94],[.36,1.36],[.72,1.66],[1.5,1.7],[2,1.5],[2.4,.94]],1.3,Wn,Pt,{r:.12,taper:.16,y0:1}),n.side([[.26,1.28],[.42,1.52],[.8,1.74],[1.46,1.77],[1.98,1.56],[1.9,1.44],[1.4,1.6],[.8,1.58],[.5,1.4]],1.2,"#f6efdc",Ue,{r:.09,taper:.05,y0:1.4});for(let e of[-1,1]){for(let[t,i]of[[.62,1],[2.72,1.05]])n.geo(new Ts(.5*i,14,8,0,Math.PI*2,0,Math.PI/2),Rt,le,e*.68,.4,-t,{sx:.46,sz:1.04});n.wheel(e*.72,-.62,.32,.2,"#f4f1e8"),n.wheel(e*.72,-2.72,.32,.2,"#f4f1e8"),en(n,e*.655,.95,-.24,e*.57,1.55,-.62,.09,Rt,le),en(n,e*.655,.95,-2.36,e*.57,1.52,-1.94,.07,Rt,le),en(n,e*.655,.95,-1.22,e*.57,1.6,-1.2,.06,Rt,le),n.ball(.15,e*.52,.82,-3.24,fi,Ue,{seg:12}),n.ball(.125,e*.52,.82,-3.31,er,Ee,{seg:12}),n.ball(.085,e*.6,.74,-.02,Qn,Ee),n.ball(.06,e*.6,.6,-0,Rs,Ee),n.ball(.08,e*.8,1.06,-2.2,fi,Ue,{sz:.5})}n.rbox(1.5,.1,.1,0,.42,.04,fi,Ue,.04),n.rbox(1.5,.1,.1,0,.42,-3.4,fi,Ue,.04),n.box(.46,.13,.02,0,.58,.04,"#f4f4f0",T),n.box(.4,.022,.022,0,.61,.044,"#a5342f",T),n.box(.4,.022,.022,0,.66,.044,"#a5342f",T),n.rbox(.5,.03,.03,0,.88,-.06,fi,Ue,.01),n.rbox(.7,.2,.46,0,1.76,-1.1,"#9c6236",T,.05),n.box(.05,.21,.48,-.2,1.76,-1.1,"#5f3b20",T),n.box(.05,.21,.48,.2,1.76,-1.1,"#5f3b20",T)};Xt.p_camion=n=>{n.side([[0,.4],[0,1.95],[.1,2.05],[2.5,2.05],[2.62,1.95],[3.05,1.25],[3.5,1.05],[3.6,.75],[3.6,.4]],1.76,Rt,le,{r:.08}),n.side([[2.56,1.3],[2.56,1.85],[2.62,1.85],[3.04,1.22]],1.7,Wn,Pt,{r:.02}),n.box(1.5,.75,.03,0,1,.01,"#fff3d0",Ee),n.box(1.5,.1,.3,0,.9,.14,"#8a5a30",T);for(let e=0;e<7;e++)n.box(.255,.04,.62,-.765+e*.255,1.82,.22,e%2?"#f7f3ea":"#d9352b",T,{rx:.5});for(let e of[-1,1])n.wheel(e*.76,-.7,.34,.22),n.wheel(e*.76,-2.85,.34,.22),n.rbox(.12,.26,.05,e*.79,.56,0,Qn,Ee,.02),n.rbox(.26,.14,.05,e*.62,.72,-3.58,er,Ee,.02);n.geo(new mt(.42,.1,1,12),"#f7f3ea",T,0,2.55,-1.3),n.geo(new mt(.43,.34,.24,12,1,!0),"#d9352b",T,0,2.9,-1.3);for(let e=0;e<12;e++){let t=e*2.4,i=.32*Math.sqrt(e/12);n.rbox(.1,.6,.1,Math.cos(t)*i,2.86+e%3*.07,-1.3+Math.sin(t)*i,e%2?"#ffd34d":"#f2b92e",T,.02,{rz:-Math.cos(t)*.25,rx:Math.sin(t)*.25})}n.box(.46,.13,.02,0,.5,.03,"#f4f4f0",T)};Xt.p_break=n=>{let e=new os;Xt.car2(e),Or(n,e,0,0,0,0,0,.86),n.rbox(1,.34,1.5,-.1,1.34,-1.2,"#2b3040",Ue,.1),n.rbox(.6,.3,.5,.32,1.34,-.45,"#b5763d",T,.05),n.rbox(.5,.24,.5,-.4,1.68,-1.1,"#3f7f9a",T,.06);for(let t of[-.7,-1.5])n.box(1.35,.04,.06,0,1.31,t,fi,Ue);n.ball(.16,.2,1.1,-.2,"#d9a066",T),n.ball(.08,.2,1.05,-.06,"#f0d2a8",T),n.ball(.035,.2,1.07,.015,"#1b1d22",T);for(let t of[-1,1])n.ball(.07,.2+t*.15,1.15,-.22,"#8c5a2f",T,{sy:1.5})};Xt.p_cuistax=n=>{for(let e of[-1,1]){n.torus(.34,.05,e*.72,.39,-.55,Zt,T,{ry:Math.PI/2}),n.torus(.34,.05,e*.72,.39,-2.6,Zt,T,{ry:Math.PI/2});for(let t of[-.55,-2.6])for(let i=0;i<3;i++)n.box(.02,.66,.02,e*.72,.06,t,fi,Ue,{rx:i*Math.PI/3});n.box(.07,.07,2.6,e*.55,.46,-1.6,Rt,le),n.box(.05,1.25,.05,e*.6,.75,-.5,Rt,le),n.box(.05,1.2,.05,e*.6,.75,-2.1,Rt,le),n.ball(.07,e*.58,.55,-.2,Qn,Ee),n.ball(.1,e*.45,.62,-2.95,er,Ee)}n.rbox(1.3,.1,.5,0,.72,-.8,Rt,le,.04),n.rbox(1.3,.5,.1,0,.8,-.52,Rt,le,.04),n.rbox(1.3,.1,.5,0,.72,-1.7,Rt,le,.04);for(let e=0;e<8;e++)n.box(.2,.06,2,-.7+e*.2,1.96-Math.abs(e-3.5)*.025,-1.3,e%2?"#f7f3ea":Rt,e%2?T:le);for(let e=0;e<8;e++)n.box(.2,.16,.03,-.7+e*.2,1.82,-.3,e%2?Rt:"#f7f3ea",e%2?le:T);n.torus(.18,.025,-.3,1.05,-2.2,Zt,T,{rx:-.6});for(let[e,t,i]of[[-.3,"#2f74c4","#7a4a26"],[.32,"#d9423f","#e9c46a"]])n.rbox(.36,.5,.26,e,.8,-.85,t,T,.08),n.ball(.17,e,1.46,-.87,"#e7b48f",T),n.ball(.18,e,1.51,-.84,i,T,{sy:.85})};Xt.p_tracteur=n=>{let e=new os;Xt.tracteur(e),Or(n,e,0,0,0,0,0,.84),n.rbox(.9,.5,.5,0,.9,.15,"#a5793f",T,.05)};Xt.p_roadstar=n=>{n.side([[.04,.28],[0,.5],[.08,.78],[.6,.86],[2.1,.8],[3,.64],[3.44,.46],[3.48,.34],[3.4,.28]],1.74,Rt,le,{r:.13}),n.side([[.75,.78],[.75,.84],[1.95,.84],[1.95,.78]],1.3,"#2a1a16",T,{r:.03}),n.side([[1.98,.76],[1.62,1.14],[1.68,1.14],[2.12,.76]],1.4,Wn,Pt,{r:.02});for(let e of[-1,1])n.wheel(e*.78,-.66,.34,.24,"#aeb6c0"),n.wheel(e*.78,-2.72,.34,.24,"#aeb6c0"),n.rbox(.46,.42,.14,e*.36,.72,-.92,"#b5763d",T,.06),n.rbox(.38,.1,.06,e*.6,.6,-0,Qn,Ee,.03),n.rbox(.34,.1,.08,e*.6,.5,-3.4,er,Ee,.03),n.cyl(.17,.13,.5,e*.42,.42,-.06,fi,Ue,{rx:Math.PI/2,mid:1,seg:14}),n.geo(new mt(.13,.13,.02,12),Rs,Ee,e*.42,.42,.2,{rx:Math.PI/2});n.ball(.17,-.36,1.22,-1.1,"#f4f4f0",Ue),n.box(.24,.1,.06,-.36,1.2,-1.25,Wn,Pt),n.rbox(.36,.3,.24,-.36,.78,-1.1,"#f4f4f0",T,.08),n.box(.46,.12,.02,0,.5,.03,"#f4f4f0",T)};var Kg=(n,e,t,i=1)=>{n.box(.44*i,.05,.44*i,e,0,t,"#d9541e",T),n.cyl(.17*i,.05*i,.66*i,e,.04,t,"#ff6a1a",T,{seg:9}),n.cyl(.128*i,.1*i,.16*i,e,.3*i,t,"#ffffff",Ee,{seg:9})},Rn={};Rn.hole=n=>{let e=[1.18,1.02,1.2,.95,1.12,1.05,1.22,1,1.14,.98],t=(i,s,r,a)=>{let o=new Ln;e.forEach((l,u)=>{let f=u/e.length*Math.PI*2,p=Math.cos(f)*l*i,d=Math.sin(f)*l*i*.88;u?o.lineTo(p,d):o.moveTo(p,d)}),n.geo(new is(o),r,a,0,s,-1.05,{rx:-Math.PI/2})};t(1.14,.03,"#7a7470",T),t(1,.036,"#3c3836",T),t(.82,.042,"#1b1918",T),t(.52,.048,"#0c0b0b",T);for(let i=0;i<9;i++){let s=i*2.1;n.blob(.07+i%3*.03,Math.cos(s)*1.25,.05,-1.05+Math.sin(s)*1.1,i%2?"#55504c":"#6d6762",T,{d:0})}};Rn.cone=n=>Kg(n,0,0,1);Rn.barrier=n=>{for(let e=0;e<6;e++)n.box(.42,.3,.06,-1.05+e*.42,.75,0,e%2?"#f7f7f4":"#e03a26",e%2?Ee:T);for(let e of[-1,1])n.box(.08,1.05,.08,e*1,0,0,"#c9ced6",Ue),n.box(.12,.06,.8,e*1,0,0,Zt,T),n.ball(.12,e*1,1.2,0,Rs,Ee)};Rn.worksign=n=>{n.box(.08,1.1,.08,0,0,0,"#c9ced6",Ue);let e=Ba(.72);n.geo(e,"#e03a26",T,0,1.55,.02),n.geo(Ba(.54),"#ffd42a",Ee,0,1.53,.035),n.box(.07,.3,.02,-.05,1.35,.05,Zt,T,{rz:-.3}),n.blob(.09,.14,1.4,.05,Zt,T,{d:0}),n.ball(.07,-.08,1.72,.05,Zt,T)};function Ba(n){let e=new Ln;return e.moveTo(0,n),e.lineTo(-n*.92,-n*.6),e.lineTo(n*.92,-n*.6),e.closePath(),new is(e)}Rn.digger=n=>{for(let e of[-1,1])n.rbox(.42,.5,2.2,e*.68,0,-1.4,Zt,T,.12);n.rbox(1.6,.7,1.7,0,.6,-1.3,"#f3b51c",le,.12),n.side([[1.2,1.2],[1.25,2.1],[2.05,2.1],[2.15,1.2]],.75,Wn,Pt,{r:.04,x:-.4}),n.rbox(.85,.08,.95,-.4,2.1,-1.65,"#f3b51c",le,.03),en(n,.35,1.2,-1.9,.35,2.6,-3,.26,"#f3b51c",le),en(n,.35,2.6,-3,.35,1,-4,.2,"#f3b51c",le),n.box(.7,.5,.5,.35,.5,-4,"#5b616b",Ue),n.ball(.1,-.4,2.26,-1.6,Rs,Ee)};Rn.worker=n=>{for(let e of[-1,1])n.box(.15,.75,.17,e*.1,0,0,"#2b3a55",T);n.rbox(.42,.6,.26,0,.72,0,"#ff7a1a",T,.07),n.box(.43,.08,.27,0,.92,0,"#e9f26a",Ee),n.ball(.14,0,1.47,0,"#e7b48f",T),n.ball(.17,0,1.52,0,"#f3d21c",le,{sy:.75}),n.box(.1,.5,.1,.27,.8,.06,"#ff7a1a",T,{rz:.25}),n.box(.04,1.3,.04,.38,0,.12,"#a5793f",T),n.box(.2,.26,.03,.38,0,.12,"#8a919c",Ue)};Rn.panneman=n=>{for(let e of[-1,1])n.box(.14,.75,.16,e*.1,0,0,"#3a4358",T);n.rbox(.42,.6,.26,0,.72,0,"#e9f23a",Ee,.07),n.ball(.14,0,1.47,0,"#e7b48f",T),n.ball(.15,0,1.53,-.02,"#5b3a22",T,{sy:.8}),n.box(.1,.5,.1,.3,1.15,0,"#e9f23a",T,{rz:-2.4})};Rn.triangle=n=>{n.geo(Ba(.42),"#ff2a20",Ee,0,.28,.02),n.geo(Ba(.26),"#ffffff",T,0,.27,.03),n.box(.5,.04,.14,0,0,0,Zt,T)};Rn.boar=n=>{n.blob(.5,0,.62,0,"#4a3628",T,{d:2,sx:1.55,sy:.95,sz:.85}),n.blob(.32,-.78,.58,0,"#3f2d21",T,{sx:1.15}),n.cyl(.16,.12,.24,-1.12,.5,0,"#8a6a55",T,{rz:Math.PI/2,mid:1});for(let e of[-1,1]){n.cyl(.03,.005,.2,-1.05,.5,e*.15,"#f4f1e8",T,{rz:.4}),n.geo(new sn(.09,.2,5),"#3f2d21",T,-.72,.92,e*.17),n.ball(.035,-.98,.68,e*.17,"#ffffff",Ee);for(let t of[-.45,.45])n.cyl(.07,.05,.42,t,0,e*.22,"#2b1f17",T)}for(let e=0;e<6;e++)n.geo(new sn(.08,.26,4),"#2b1f17",T,-.55+e*.2,1.08,0);n.torus(.09,.02,.8,.75,0,"#2b1f17",T)};Rn.ice=n=>{let e=new Ln;[1,.86,1.04,.9,1,.84,1.02,.92,.98,.88].forEach((i,s)=>{let r=s/10*Math.PI*2,a=Math.cos(r)*1.45*i,o=Math.sin(r)*3.5*i;s?e.lineTo(a,o):e.moveTo(a,o)}),n.geo(new is(e),"#bfeaff",Pt,0,.03,-3.5,{rx:-Math.PI/2});for(let i=0;i<6;i++)n.box(.05,.012,.9+i%3*.4,-.9+i*.36,.034,-1.6-i*1.7%4.2,"#f2fbff",Ee,{ry:.5-i*.2})};Rn.grease=n=>{let e=(t,i,s,r,a,o)=>{let l=new Ln;for(let u=0;u<40;u++){let f=u/40*Math.PI*2,p=1+.1*Math.sin(f*3+o)+.08*Math.sin(f*5+o*2.3)+.04*Math.sin(f*9),d=Math.cos(f)*t*p,h=Math.sin(f)*i*p;u?l.lineTo(d,h):l.moveTo(d,h)}n.geo(new is(l),r,a,0,s,-2.5,{rx:-Math.PI/2})};e(1.85,2.6,.03,"#a8620c",Pt,0),e(1.62,2.34,.036,"#eda31c",Pt,.15),e(.8,1.1,.041,"#ffc94a",Pt,2);for(let t=0;t<7;t++)n.geo(new Ta(.13+t%3*.09,10),"#ffe9a0",Ee,Math.cos(t*2.3)*1.05,.043,-2.5+Math.sin(t*1.9)*1.6,{rx:-Math.PI/2});for(let t=0;t<4;t++)n.rbox(.09,.07,.6,Math.cos(t*1.7+.6)*.9,.03,-2.5+Math.sin(t*2.4)*1.5,"#ffd34d",T,.02,{ry:t*1.1})};Rn.chou=n=>{n.blob(.47,0,.48,-.5,"#86cc52",T,{d:2});for(let e=0;e<7;e++)n.torus(.485,.022,0,.48,-.5,"#5a9c34",T,{ry:e*.449,seg:4,seg2:18});for(let e=0;e<6;e++){let t=e*1.05;n.geo(new Ts(.4,8,5,0,2,0,1.6),e%2?"#8fd05a":"#5a9c34",T,Math.cos(t)*.17,.42,-.5+Math.sin(t)*.17,{ry:-t,rz:.5})}};Rn.baril=n=>{n.cyl(.42,.42,1,0,0,-.5,"#ff6a1a",le,{seg:14});for(let e of[.2,.58])n.geo(new mt(.43,.43,.2,14,1,!0),"#ffffff",Ee,0,e+.1,-.5)};Rn.bcone=n=>Kg(n,0,-.5,1.9);Rn.cam=n=>{n.rbox(.55,1.9,.5,0,0,-.2,"#8d949e",le,.06),n.rbox(.36,.3,.06,0,1.4,.06,"#11141a",Pt,.03),n.rbox(.2,.2,.06,0,1.05,.06,"#ff2a20",Ee,.03),n.box(.56,.16,.52,0,.4,-.2,"#ffd02e",T)};Rn.jamsign=n=>{n.box(.09,1.7,.09,0,0,0,"#c9ced6",Ue),n.geo(Ba(.95),"#e03a26",T,0,2.2,.02),n.geo(Ba(.72),"#ffd42a",Ee,0,2.17,.04);for(let e=0;e<3;e++)n.rbox(.3,.16,.03,(e-1)*.2,1.92+e%2*.2,.06,Zt,T,.01)};Rn.hen=n=>{n.blob(.46,0,0,0,"#f7f4ec",T,{d:2,sy:1.05,sx:.95}),n.blob(.27,0,.5,.12,"#f7f4ec",T,{d:2});for(let e=0;e<3;e++)n.ball(.09,0,.78-Math.abs(e-1)*.05,.22-e*.13,"#e0322a",T);n.geo(new sn(.09,.22,5),"#ffb02e",T,0,.48,.44,{rx:Math.PI/2}),n.ball(.07,0,.34,.36,"#e0322a",T,{sy:1.5});for(let e of[-1,1])n.ball(.1,e*.12,.57,.3,"#ffffff",T),n.ball(.045,e*.105,.56,.39,"#14161a",T),n.box(.18,.05,.05,e*.13,.66,.36,"#6b4a2a",T,{rz:e*.5}),n.geo(new Ts(.34,8,6),"#ebe6da",T,e*.46,.06,-.02,{sx:.35,sy:1,sz:.9,rz:e*.7}),n.cyl(.025,.025,.34,e*.16,-.78,.05,"#ffb02e",T),n.box(.18,.03,.2,e*.16,-.8,.1,"#ffb02e",T);for(let e=0;e<4;e++)n.geo(new sn(.12,.5,5),e%2?"#ebe6da":"#f7f4ec",T,(e-1.5)*.12,.22,-.48,{rx:-.9})};var Nn={};Nn.cub=n=>{let e=[[0,0],[.34,0],[.37,.06],[.33,.2],[.22,.42],[.11,.6],[.05,.68],[0,.7]].map(t=>new he(t[0],t[1]));n.geo(new Ca(e,12),"#c2297f",le,0,0,0),n.ball(.07,-.12,.44,.16,"#ff9ad4",Ee,{sy:1.6})};Nn.frite=n=>{n.geo(new mt(.5,.06,1.1,14),"#fbf8f0",T,0,.55,0),n.geo(new mt(.515,.4,.26,14,1,!0),"#d9352b",T,0,.96,0),n.geo(new mt(.3,.19,.22,14,1,!0),"#ffd02e",T,0,.55,0,{sx:1.05,sz:1.05});for(let e=0;e<18;e++){let t=e*2.4,i=.4*Math.sqrt(e/18);n.rbox(.13,.75,.13,Math.cos(t)*i,.85+e%4*.07,Math.sin(t)*i,e%3?"#ffd34d":"#f0b429",T,.02,{rz:-Math.cos(t)*.24,rx:Math.sin(t)*.24})}n.blob(.2,.06,1.56,.1,"#fffbe6",le,{sy:.6})};Nn.graisse=n=>{n.cyl(.5,.54,.62,0,0,0,"#dfe5ec",Ue,{seg:18}),n.torus(.545,.045,0,.62,0,"#f6f9fc",Ue,{rx:Math.PI/2}),n.geo(new mt(.5,.5,.05,18),"#ffb81f",Ee,0,.6,0);for(let e of[-1,1])n.torus(.16,.045,e*.62,.42,0,"#2a2f38",T);for(let e=0;e<6;e++){let t=e*1.05;n.rbox(.12,.55,.12,Math.cos(t)*.24,.52+e%3*.06,Math.sin(t)*.24,e%2?"#ffd34d":"#f0b429",T,.02,{rz:-Math.cos(t)*.3,rx:Math.sin(t)*.3})}n.blob(.13,.2,.5,.52,"#ffb81f",Ee,{sy:1.7,sz:.5}),n.blob(.09,.2,.24,.55,"#ffb81f",Ee,{sy:1.6,sz:.5}),n.blob(.07,-.12,.5,.54,"#ffb81f",Ee,{sy:1.7,sz:.5})};Nn.gaufre=n=>{n.rbox(1.05,.2,1.3,0,0,0,"#d9973f",T,.05);for(let e=0;e<4;e++)for(let t=0;t<5;t++)n.box(.17,.02,.18,-.37+e*.247,.19,-.5+t*.25,"#a8651f",T);n.blob(.3,0,.32,0,"#fffdf6",le,{d:2,sy:.7}),n.blob(.18,0,.52,0,"#fffdf6",le,{sy:.9}),n.ball(.1,.05,.7,0,"#d9262a",le)};Nn.roadstar=n=>{let e=[[0,1.5],[.12,1.36],[.27,1],[.31,.6],[.28,.2],[.2,.1],[0,.1]].map(t=>new he(t[0],t[1]));n.geo(new Ca(e,14),"#f4f6fa",le,0,0,0),n.geo(new sn(.2,.42,14),"#e8413a",le,0,1.42,0),n.ball(.13,0,.92,.22,"#54b4f0",Pt);for(let t=0;t<3;t++){let i=t*2.094;n.box(.05,.5,.36,Math.sin(i)*.38,0,Math.cos(i)*.38,"#e8413a",le,{ry:i})}n.geo(new sn(.17,.5,10),"#ffb02e",Ee,0,-.14,0,{rx:Math.PI})};Nn.praline=n=>{n.rbox(1,.5,.8,0,0,0,"#5b3018",le,.16),n.rbox(.74,.14,.54,0,.44,0,"#70401f",le,.07);for(let e=0;e<4;e++)n.box(.84,.05,.06,0,.56,-.24+e*.16,"#f7ecd8",T,{ry:.4});n.ball(.12,0,.66,0,"#b5763d",le)};Nn.speculoos=n=>{n.rbox(.95,.18,1.35,0,0,0,"#a5642c",T,.05),n.rbox(.72,.06,1.1,0,.16,0,"#bd7a3b",T,.03),n.ball(.17,0,.24,.32,"#8c4f1f",T,{sy:.4}),n.box(.34,.05,.5,0,.21,-.12,"#8c4f1f",T),n.box(.44,.05,.1,0,.21,.12,"#8c4f1f",T)};Nn.pistolet=n=>{n.blob(.5,0,.3,0,"#e2a24a",T,{d:2,sx:1.15,sy:.72,sz:.9}),n.rbox(1.1,.1,.8,0,.2,0,"#f0c0c8",T,.04),n.box(1.14,.05,.84,0,.18,0,"#7ec04b",T),n.box(.7,.03,.05,0,.63,0,"#b87a2c",T),n.geo(eS(.17),"#ff3b4a",Ee,0,1,0)};function eS(n){let e=new Ln;return e.moveTo(0,-n*1.1),e.bezierCurveTo(-n*2,n*.2,-n*1.2,n*1.6,0,n*.7),e.bezierCurveTo(n*1.2,n*1.6,n*2,n*.2,0,-n*1.1),new ns(e,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1})}Nn.mayo=n=>{n.cyl(.36,.36,.74,0,0,0,"#fdf6d8",le,{seg:14}),n.cyl(.3,.36,.1,0,.7,0,"#fdf6d8",le,{seg:14}),n.cyl(.33,.33,.17,0,.8,0,"#2f74c4",le,{seg:14}),n.geo(new mt(.367,.367,.36,14,1,!0),"#ffd02e",T,0,.36,0),n.geo(new mt(.37,.37,.07,14,1,!0),"#d9352b",T,0,.36,0)};Nn.croissant=n=>{for(let e=-4;e<=4;e++){let t=e*.3;n.blob(.3-Math.abs(e)*.042,Math.sin(t)*.62,.34+Math.abs(e)*0,.5-Math.cos(t)*.62,e%2?"#d98d35":"#eaa94e",T,{d:1,sy:.95})}};Nn.bretzel=n=>{let e="#a5581f";n.torus(.27,.1,-.25,.72,0,e,le,{seg2:16}),n.torus(.27,.1,.25,.72,0,e,le,{seg2:16}),n.torus(.44,.1,0,.5,0,e,le,{seg2:14,arc:Math.PI,rz:Math.PI});for(let t=0;t<7;t++)n.box(.05,.05,.05,-.42+t*.14,.52+t%3*.2,.1,"#ffffff",T)};Nn.jerrycan=n=>{n.rbox(.75,.95,.34,0,0,0,"#3f9a5d",le,.07),n.box(.62,.05,.36,0,.45,0,"#2f7a48",T,{rz:.8}),n.box(.62,.05,.36,0,.45,0,"#2f7a48",T,{rz:-.8}),n.box(.42,.07,.1,-.05,1.03,0,"#2f7a48",T),n.cyl(.09,.09,.18,.27,.92,0,"#ffd02e",le)};Nn.stroopwafel=n=>{n.geo(new mt(.52,.52,.1,18),"#c98638",T,0,.5,.06,{rx:Math.PI/2}),n.geo(new mt(.5,.5,.06,18),"#7a3f12",le,0,.5,0,{rx:Math.PI/2}),n.geo(new mt(.52,.52,.1,18),"#dba04e",T,0,.5,-.06,{rx:Math.PI/2});for(let e=-2;e<=2;e++){let t=Math.sqrt(.25-(e*.18)**2)*2;n.box(.035,t,.02,e*.18,.5-t/2,.12,"#a5642c",T),n.box(t,.035,.02,0,.5+e*.18,.12,"#a5642c",T)}};Nn.finchantier=n=>{n.box(.1,1,.1,0,0,0,"#c9ced6",Ue),n.geo(new mt(.62,.62,.08,20),"#f4f4f0",Ee,0,1.4,0,{rx:Math.PI/2}),n.torus(.6,.07,0,1.4,0,"#5b616b",T,{seg2:20});for(let e=0;e<4;e++)n.box(.05,1,.03,-.15+e*.1,.9,.06,"#23262d",T,{rz:-.75})};var rn={};rn.tree=n=>{n.cyl(.2,.14,1.9,0,0,0,"#6b4a30",T,{seg:7});let e=["#4f9443","#5fa94e","#6fbb59"];[[0,3.1,0,1.5],[-.85,2.5,.3,1.05],[.9,2.6,.2,1.1],[.15,2.5,.9,1],[0,4,-.1,1]].forEach((t,i)=>n.blob(t[3],t[0],t[1],t[2],e[i%3],T,{d:1}))};rn.poplar=n=>{n.cyl(.16,.1,1.4,0,0,0,"#6b4a30",T,{seg:6}),n.blob(1,0,4.4,0,"#578f3e",T,{d:2,sx:.85,sy:3.5,sz:.85}),n.blob(.8,.15,3.4,.2,"#69a54a",T,{sy:2.3,sx:.9})};rn.fir=n=>{n.cyl(.2,.14,1,0,0,0,"#5a3f2a",T,{seg:6});for(let e=0;e<4;e++)n.geo(new sn(1.55-e*.32,2-e*.16,8),e%2?"#2f6a42":"#38784b",T,0,1.7+e*1.12,0,{ry:e*.5})};rn.bush=n=>{n.blob(.7,0,.42,0,"#5a9a45",T,{d:1,sy:.8}),n.blob(.5,.6,.34,.1,"#6cae52",T,{sy:.85}),n.blob(.45,-.55,.3,.15,"#4f8c3e",T,{sy:.9})};rn.house=n=>{n.box(6.4,4.6,5.6,0,0,0,Rt,le);for(let e=0;e<5;e++)for(let t of[-1,1])n.box(.3,.62,5.6-e*1.12,t*3.05,4.6+e*.62,0,Rt,le);n.geo(tS(6.1,2.9,5.7),"#5a5f6b",T,0,4.6,0),n.box(.7,1.5,.7,1.7,6.4,.8,"#a34a34",T),n.box(.8,.12,.8,1.7,7.9,.8,"#c9ced6",T);for(let e of[-1,1])for(let t of[1,3])for(let i of[-1.9,1.9])n.box(1.05,1.2,.08,i,t,e*2.82,"#f4f1e8",T),n.box(.85,1,.1,i,t+.1,e*2.83,"#ffdf9a",Ee);n.box(1.1,2.1,.1,0,0,2.83,"#2f5f4a",T),n.box(.1,1.4,1.2,-3.22,2.7,0,"#f4f1e8",T),n.box(.12,1.2,1,-3.23,2.8,0,"#ffdf9a",Ee),n.box(6.5,.25,5.7,0,0,0,"#8d8a86",T)};function tS(n,e,t){let i=new Ln;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(0,e),i.closePath();let s=new ns(i,{depth:n,bevelEnabled:!1});return s.translate(0,0,-n/2),s.rotateY(Math.PI/2),s}rn.tower=n=>{n.box(1,1,1,0,0,0,"#c6ccd8",T);let e=9;for(let t=0;t<e;t++)for(let i=0;i<5;i++){let s=(i*7+t*5)%4===0;n.box(.13,.062,1.012,-.38+i*.19,.05+t*.105,0,s?"#ffdf9a":"#5b7391",s?Ee:Pt),n.box(1.012,.062,.13,0,.05+t*.105,-.38+i*.19,(i*3+t)%4===0?"#ffdf9a":"#5b7391",(i*3+t)%4===0?Ee:Pt)}};rn.frit=n=>{n.rbox(4.6,2.6,2.6,0,.35,0,"#d9352b",le,.08),n.box(4.7,.35,2.7,0,0,0,"#6a6f7a",T);for(let t of[1.32]){n.box(3.4,1.1,.06,0,1.45,t,"#ffe9b0",Ee),n.box(3.6,.1,.5,0,1.4,t+.2,"#f4f1e8",T);for(let i=0;i<9;i++)n.box(.42,.05,1,-1.7+i*.42,2.75,t+.4,i%2?"#f7f3ea":"#ffd02e",T,{rx:.42});n.rbox(.3,.5,.25,-.6,1.5,t-.1,"#f4f4f0",T,.05),n.ball(.17,-.6,2.15,t-.08,"#e7b48f",T),n.box(.3,.12,.3,-.6,2.27,t-.08,"#ffffff",T)}let e=new os;Nn.frite(e),Or(n,e,0,2.95,0,0,0,1.7)};rn.cow=n=>{n.rbox(2,1.05,.85,0,.75,0,"#f4f4f2",T,.26),n.blob(.45,.85,1.35,0,"#e4e8ee",T,{d:1}),n.blob(.36,-.4,1.45,.28,"#9aa7ba",T,{sy:.6}),n.blob(.3,.35,1.2,.4,"#8593aa",T,{sz:.3}),n.rbox(.62,.42,.4,-1.3,1.3,0,"#f4f4f2",T,.12),n.box(.18,.28,.36,-1.64,1.33,0,"#e9a5a0",T);for(let e of[-1,1]){for(let t of[-.72,.72])n.box(.2,.8,.2,t,0,e*.27,"#d9dde3",T);n.box(.1,.1,.26,-1.1,1.62,e*.3,"#9aa7ba",T)}n.box(.06,.7,.06,1.03,.8,0,"#9aa7ba",T)};rn.hay=n=>{n.geo(new mt(.85,.85,1.3,14),"#dfb547",T,0,.85,0,{rz:Math.PI/2});for(let e of[-1,1])for(let t=1;t<4;t++)n.torus(.2*t+.06,.03,e*.66,.85,0,"#b88c2c",T,{ry:Math.PI/2,seg:4,seg2:12})};rn.pylon=n=>{let e="#aab2bd";for(let t of[-1,1])for(let i of[-1,1])en(n,t*1.7,0,i*1.7,t*.35,17,i*.35,.18,e,Ue);for(let t=0;t<5;t++){let i=2.5+t*3,s=1.7-i/17*1.35;n.box(s*2,.14,.14,0,i,s,e,Ue),n.box(s*2,.14,.14,0,i,-s,e,Ue)}n.box(.6,5,.6,0,17,0,e,Ue);for(let t of[14.5,18,21.4])n.box(9-(t-14)*.4,.22,.3,0,t,0,e,Ue)};rn.turbine=n=>{n.cyl(.75,.4,26,0,0,0,"#f2f4f6",T,{seg:10}),n.rbox(1.2,1.2,3,0,25.7,-.4,"#f2f4f6",T,.3)};rn.blades=n=>{for(let e=0;e<3;e++){let t=e*Math.PI*2/3;n.geo(new mt(.08,.55,11,5),"#f7f9fa",T,-Math.sin(t)*5.7,Math.cos(t)*5.7,0,{rz:t,sz:.28})}n.ball(.7,0,0,.1,"#e3e6ea",T)};rn.windmill=n=>{n.cyl(2.5,1.7,7.4,0,0,0,"#b0603e",T,{seg:10}),n.cyl(2.9,2.9,.25,0,2.6,0,"#e8e2d2",T,{seg:10}),n.blob(1.85,0,7.6,0,"#4a4440",T,{d:1,sy:.85}),n.box(1,2,.2,0,0,2.35,"#e8e2d2",T);for(let e of[-1,1])n.box(.6,.8,.2,e*.8,4.4,1.95,"#ffdf9a",Ee)};rn.sails=n=>{for(let e=0;e<4;e++){let t=e*Math.PI/2+.3,i=Math.cos(t),s=Math.sin(t);n.geo(new Jn(.18,6.4,.12),"#6b5338",T,-s*3.2,i*3.2,0,{rz:t}),n.geo(new Jn(1.15,5,.06),"#f4efe2",T,-s*3.6+i*.62,i*3.6+s*.62,0,{rz:t})}};rn.lamp=n=>{n.cyl(.14,.09,9.6,0,0,0,"#9aa3ae",Ue,{seg:8});for(let e of[-1,1])en(n,0,9.4,0,e*2.4,10.1,0,.1,"#9aa3ae",Ue),n.rbox(.9,.14,.34,e*2.6,10.02,0,"#8d949e",Ue,.05),n.box(.7,.05,.26,e*2.6,9.98,0,"#ffd9a0",Ee)};rn.post=n=>{n.box(.1,.78,.12,0,0,0,"#a4abb5",Ue),n.box(.05,.09,.1,-.06,.5,.03,Rs,Ee)};rn.km=n=>{n.box(.12,.95,.16,0,0,0,"#f4f4f0",T),n.box(.13,.16,.17,0,.66,0,"#e03a26",Ee)};rn.aire=n=>{n.box(9,.06,7,0,0,0,"#a5a39d",T),n.box(2.2,.1,.9,0,.74,0,"#a5763d",T);for(let t of[-1,1])n.box(2.2,.09,.35,0,.42,t*.85,"#a5763d",T),n.box(.12,.72,.7,t*.85,0,0,"#7a5530",T);n.box(.14,.5,.35,-.12,0,.55,"#3a4a6a",T),n.rbox(.42,.56,.28,-.02,.5,.85,"#6a7f8f",T,.08),n.ball(.16,-.02,1.22,.82,"#e7b48f",T),n.ball(.17,-.02,1.28,.86,"#7a4a26",T,{sy:.7}),n.cyl(.045,.045,.16,.26,1.02,.55,"#e8413a",le),n.rbox(.6,1,.5,3.4,0,1.6,"#3f7f55",T,.06),n.box(.12,2.8,.12,-3.6,0,2.8,"#c9ced6",Ue),n.box(1.2,1.2,.08,-3.6,2.4,2.8,"#2f6fd0",T),n.box(.12,.7,.02,-3.75,2.65,2.86,"#ffffff",Ee),n.box(.5,.1,.02,-3.55,2.95,2.86,"#ffffff",Ee);let e=new os;rn.tree(e),Or(n,e,3,0,-2.4,0,0,1.1)};rn.bale=rn.hay;var Jt={},vp=(n,e,t=.8)=>{for(let i of[-1,1])n.box(.2,t,.24,i*.14,0,0,e,T)};Jt.manneken=n=>{n.cyl(.7,.6,.9,0,0,0,"#b9b3a6",T);let e=.9;for(let t of[-1,1])n.box(.18,.7,.2,t*.13,e,0,"#c9a052",Ue);n.rbox(.5,.62,.34,0,e+.66,0,"#c22f3a",le,.1),n.ball(.26,0,e+1.52,0,"#c9a052",Ue),n.ball(.28,0,e+1.6,-.04,"#a37c36",Ue,{sy:.8}),n.box(.5,.06,.4,0,e+.7,0,"#ffd02e",le),n.box(.12,.5,.12,.32,e+.75,.05,"#c22f3a",le,{rz:.5}),n.box(.12,.5,.12,-.32,e+.75,.05,"#c22f3a",le,{rz:-.5}),n.geo(new sn(.26,.3,8),"#c22f3a",le,0,e+1.95,0)};Jt.gilles=n=>{vp(n,"#e8b53a",.7),n.blob(.52,0,1.15,0,"#f2c23a",T,{d:1,sy:1.05});for(let e=0;e<7;e++)n.box(.12,.16,.03,Math.sin(e*2.1)*.32,.85+e%4*.2,.46,e%3===0?"#1d2027":e%3===1?"#d9352b":"#f7f3ea",T,{rz:e});n.cyl(.5,.3,.1,0,1.6,0,"#f7f3ea",T),n.ball(.22,0,1.85,0,"#f0c9a4",T),n.box(.3,.05,.02,0,1.88,.21,"#2f7a48",T),n.box(.2,.03,.02,0,1.77,.21,"#c27a2a",T),n.cyl(.26,.3,.24,0,1.98,0,"#f7f3ea",T);for(let e=0;e<9;e++){let t=e/9*Math.PI*2;n.blob(.28,Math.cos(t)*.4,2.62+e%2*.12,Math.sin(t)*.3,e%2?"#ffffff":"#f3efe6",T,{sy:1.7})}n.blob(.36,0,2.95,0,"#ffffff",T,{sy:1.3}),n.box(.12,.5,.12,.55,1,.1,"#f2c23a",T,{rz:.8}),n.ball(.13,.8,1.02,.15,"#ff8a1f",le),n.box(.12,.5,.12,-.55,1,.1,"#f2c23a",T,{rz:-.8}),n.cyl(.17,.2,.3,-.78,.85,.1,"#b5763d",T)};Jt.giants=n=>{for(let[e,t,i,s]of[[-.75,"#2f5fae","#ffd02e",1],[.75,"#a02f4a","#f4f1e8",.92]]){n.geo(new mt(.42,.68,1.9*s,10),t,T,e,.95*s,0),n.box(1.2,.14,.06,e,.5,.58,i,T),n.rbox(.95,.75,.5,e,1.85*s,0,t,T,.14),n.box(.7,.12,.52,e,2.1*s,0,i,T),n.ball(.36,e,3*s,0,"#eab892",T,{sy:1.1});for(let r of[-1,1])n.ball(.05,e+r*.13,3.06*s,.32,"#14161a",T),n.box(.18,.8,.18,e+r*.52,1.75*s,.1,t,T,{rz:r*.25});n.box(.18,.04,.03,e,2.86*s,.33,"#a5342f",T)}n.cyl(.3,.36,.36,-.75,3.28,0,"#c9ced6",Ue),n.geo(new sn(.12,.4,6),"#d9352b",T,-.75,3.82,0),n.blob(.4,.75,2.98,-.1,"#7a4a26",T,{sy:1.05}),n.ball(.36,.75,2.79,.05,"#eab892",T,{sy:1.05}),n.torus(.3,.05,.75,3.08,0,"#ffd02e",Ue,{rx:Math.PI/2})};Jt.dragon=n=>{let e="#3f8f45",t="#5bb25a";for(let i=0;i<7;i++)n.blob(.75-Math.abs(i-3)*.09,-2.4+i*.82,1.05+Math.sin(i*.9)*.14,0,i%2?e:t,T,{d:1});for(let i=0;i<6;i++)n.geo(new sn(.2,.5,4),"#d9352b",T,-2+i*.8,1.95,0);n.blob(.6,3.3,1.7,0,t,T,{sx:1.25}),n.rbox(.9,.28,.6,4,1.5,0,e,T,.1),n.rbox(.8,.16,.5,3.95,1.24,0,"#d9352b",T,.06);for(let i of[-1,1]){n.ball(.16,3.5,2.1,i*.32,"#ffffff",T),n.ball(.08,3.62,2.13,i*.38,"#14161a",T),n.geo(new sn(.1,.4,5),"#ffd02e",T,3.1,2.3,i*.25);for(let s=0;s<3;s++)n.box(.22,.8,.24,-1.6+s*1.5,0,i*.35,"#f4f4f0",T)}en(n,-2.9,1.1,0,-6.2,2.2,0,.3,e,T),n.blob(.3,-6.3,2.25,0,"#e8d28a",T,{sx:1.6})};Jt.tchantches=n=>{vp(n,"#6a6f7a",.8);for(let e of[-1,1])for(let t=0;t<2;t++)n.box(.05,.8,.25,e*.14+(t-.5)*.1,0,0,"#d9dde3",T);n.rbox(.72,.85,.42,0,.78,0,"#2f5fae",T,.12),n.box(.5,.24,.44,0,1.42,.01,"#d9352b",T);for(let e=0;e<4;e++)n.ball(.03,-.15+e*.1,1.52,.235,"#ffffff",T);n.ball(.33,0,1.98,0,"#eab892",T),n.blob(.12,0,1.94,.36,"#d9423f",T);for(let e of[-1,1])n.ball(.045,e*.13,2.04,.29,"#14161a",T),n.box(.16,.7,.16,e*.45,.8,0,"#2f5fae",T,{rz:e*.35});n.cyl(.34,.3,.26,0,2.18,0,"#1b1d22",T),n.cyl(.36,.36,.05,0,2.18,.06,"#1b1d22",T),n.box(.03,1.4,.03,0,2.4,0,"#c9ced6",Ue)};Jt.moussis=n=>{n.geo(new sn(.72,2,12),"#ffffff",T,0,1,0),n.rbox(.75,.7,.45,0,1,0,"#ffffff",T,.16),n.ball(.3,0,1.95,0,"#ffffff",T),n.ball(.24,0,1.94,.1,"#f0c9a4",T),n.geo(new sn(.085,.85,8),"#e0322a",le,0,1.94,.7,{rx:Math.PI/2});for(let e of[-1,1])n.ball(.045,e*.1,2.02,.32,"#14161a",T),n.box(.2,.75,.2,e*.52,1.05,.05,"#ffffff",T,{rz:e*.9});n.ball(.36,0,2.02,-.1,"#ffffff",T),n.torus(.27,.07,0,1.96,.13,"#ffffff",T),n.blob(.2,.95,1.75,.05,"#d9dde3",T,{sy:1.4})};Jt.stilts=n=>{for(let[e,t,i]of[[-.6,"#ffd02e","#1d2027"],[.65,"#d9352b","#f7f3ea"]]){for(let s of[-1,1])n.box(.09,2.1,.09,e+s*.16,0,0,"#c8955a",T),n.box(.16,.7,.18,e+s*.13,1.5,0,"#f7f3ea",T);n.rbox(.5,.62,.3,e,2.15,0,t,T,.08),n.box(.51,.12,.31,e,2.3,0,i,T),n.ball(.18,e,2.96,0,"#eab892",T),n.cyl(.2,.2,.1,e,3.04,0,i,T),n.box(.13,.55,.13,e-.33,2.3,.06,t,T,{rz:-.7}),n.box(.13,.55,.13,e+.33,2.3,.06,t,T,{rz:.7})}};Jt.brabo=n=>{n.blob(.9,0,.3,0,"#8a8f86",T,{sy:.7});let e="#4f8f80";for(let t of[-1,1])n.box(.2,.85,.24,t*.18,.85,t*.08,e,le,{rz:t*.12});n.rbox(.52,.7,.32,0,1.62,0,e,le,.1),n.ball(.21,0,2.52,0,e,le),n.box(.14,.7,.14,.42,2.05,-.05,e,le,{rz:-.9}),n.box(.14,.6,.14,-.38,1.8,0,e,le,{rz:-.8}),n.rbox(.34,.16,.34,.85,2.7,-.05,"#d9a14a",le,.05);for(let t=0;t<4;t++)n.box(.06,.28,.08,.72+t*.09,2.84,-.05,"#d9a14a",le);n.geo(new sn(.23,.2,8),e,le,0,2.74,0)};Jt.fan=n=>{vp(n,"#2b3a55",.75),n.rbox(.46,.62,.28,0,.74,0,Rt,le,.08),n.ball(.17,0,1.55,0,"#eab892",T),n.ball(.18,0,1.6,-.03,"#5b3a22",T,{sy:.85});for(let e of[-1,1])n.box(.12,.55,.12,e*.32,1.2,0,Rt,le,{rz:-e*.5})};var Fr="#f3b51c";Jt.boss=n=>{for(let e of[-1,1]){n.rbox(1.15,1.5,7.2,e*2.45,0,-3.8,"#22252c",T,.3);for(let t=0;t<6;t++)n.geo(new mt(.52,.52,.16,12),"#7d8590",Ue,e*3.05,.75,-1-t*1.12,{rz:Math.PI/2});for(let t=0;t<12;t++)n.box(1.18,.1,.3,e*2.45,1.48,-.6-t*.58,"#363b45",T)}n.rbox(5.4,1.7,5.4,0,1.55,-3.7,Fr,le,.2),n.rbox(4.2,1.6,3.6,0,3.2,-4,Fr,le,.2);for(let e=0;e<12;e++)n.box(.44,.5,.05,-2.42+e*.44,1.75,-.96,e%2?"#1d2027":"#f7f7f4",T,{rz:0});n.rbox(2.4,1.3,2,-.7,4.7,-3.6,"#23262d",Pt,.15),n.rbox(2.7,.22,2.3,-.7,6,-3.6,Fr,le,.08);for(let e of[-1,1])n.geo(new mt(.5,.5,.2,16),"#23262d",T,e*1.15,3.85,-2.2,{rx:Math.PI/2}),n.box(1.15,.24,.24,e*1.15,4.28,-2.12,"#23262d",T,{rz:e*.38});n.rbox(3,.62,.12,0,2.55,-.98,"#23262d",T,.05);for(let e=0;e<7;e++)n.geo(new sn(.17,.36,4),"#f4f4f0",T,-1.2+e*.4,2.98,-.92,{rx:Math.PI,ry:Math.PI/4});for(let e=0;e<6;e++)n.geo(new sn(.17,.34,4),"#f4f4f0",T,-1+e*.4,2.72,-.92,{ry:Math.PI/4});for(let e of[-1,1])n.cyl(.2,.2,1.7,e*1.7,4.7,-5.3,"#4a505c",Ue),n.rbox(.5,.42,.5,e*2.2,3.3,-1.6,Rs,Ee,.12)};Jt.bosseye=n=>{n.geo(new mt(.42,.42,.1,16),Rt,Ee,0,0,0,{rx:Math.PI/2})};Jt.bossarm=n=>{n.ball(.55,0,0,0,"#5b616b",Ue),en(n,0,0,0,0,2.6,-1.6,.85,Fr,le),en(n,.2,0,0,.2,2.6,-1.6,.85,Fr,le),en(n,-.2,0,0,-.2,2.6,-1.6,.85,Fr,le),n.ball(.45,0,2.6,-1.6,"#5b616b",Ue);for(let e of[-.14,0,.14])en(n,e,2.6,-1.6,e,.9,1.4,.6,Fr,le);n.rbox(1.5,.9,.8,0,.1,1.5,"#5b616b",Ue,.12);for(let e=0;e<5;e++)n.geo(new sn(.12,.4,4),"#c9ced6",Ue,-.6+e*.3,-.05,1.75,{rx:Math.PI})};Jt.guyset=n=>{n.box(11,.08,6.4,0,-.06,-.4,"#a9a69e",T),n.box(2.3,.09,.84,0,.72,.12,"#b07f45",T);for(let t=0;t<4;t++)n.box(2.3,.012,.015,0,.808,-.2+t*.21,"#7a5530",T);for(let t of[-.66,.9])n.box(2.3,.08,.34,0,.4,t,"#b07f45",T);for(let t of[-.85,.85])en(n,t,0,-.66,t,.72,.1,.12,"#7a5530",T),en(n,t,0,.9,t,.72,.14,.12,"#7a5530",T),n.box(.1,.08,1.7,t,.34,.12,"#7a5530",T);n.rbox(.62,1.05,.55,2.5,0,-.9,"#3f7f55",T,.07),n.box(.4,.12,.03,2.5,.72,-.61,"#14161a",T),n.box(.09,2.9,.09,-2.5,0,-1.4,"#c9ced6",Ue),n.rbox(.95,.95,.07,-2.5,2.25,-1.36,"#0b53b0",T,.03),n.box(.12,.58,.02,-2.62,2.43,-1.31,"#ffffff",Ee),n.torus(.13,.05,-2.5,2.86,-1.31,"#ffffff",Ee,{seg2:16});let e=new os;Nn.frite(e),Or(n,e,.55,.8,.14,.4,0,.34),n.cyl(.045,.045,.15,-.62,.81,.02,"#c8102e",le,{rz:1.5})};Jt.guybody=n=>{for(let e of[-1,1])en(n,e*.13,.53,-.05,e*.15,.53,.4,.19,"#2e4f9a",T),n.rbox(.17,.2,.5,e*.14,.43,.17,"#2e4f9a",T,.05),n.rbox(.15,.5,.17,e*.15,.03,.4,"#2e4f9a",T,.05),n.box(.02,.5,.03,e*.23,.03,.4,"#ffffff",T),n.rbox(.15,.11,.3,e*.15,-.02,.46,"#f2f2ee",T,.04);n.blob(.3,0,.76,.04,"#f7f5ee",T,{d:2,sy:1.05,sz:.95}),n.rbox(.5,.42,.28,0,.82,-.02,"#f7f5ee",T,.1),n.ball(.1,0,1.2,0,"#e9b98f",T);for(let e of[-1,1])n.ball(.1,e*.27,1.14,-.01,"#e9b98f",T)};Jt.guyhead=n=>{n.ball(.185,0,.17,.02,"#e9b98f",T,{seg:14,seg2:10}),n.ball(.2,0,.22,-.03,"#3b2a20",T,{sy:.78}),n.ball(.05,0,.15,.2,"#e2a27a",T),n.rbox(.2,.05,.06,0,.075,.18,"#3b2a20",T,.02);for(let e of[-1,1])n.ball(.024,e*.07,.2,.185,"#14161a",T),n.box(.075,.018,.03,e*.07,.245,.185,"#3b2a20",T,{rz:e*-.15}),n.ball(.045,e*.185,.16,0,"#e2a27a",T)};Jt.baraki=n=>{for(let e of[-1,1])n.geo(new mt(.145,.1,.74,10),"#2e4f9a",T,e*.135,.47,0),n.torus(.095,.03,e*.135,.13,0,"#27437f",T,{rx:Math.PI/2}),n.box(.02,.6,.05,e*.262,.18,0,"#ffffff",T,{rz:e*-.06}),n.rbox(.14,.12,.2,e*.15,.05,.02,"#f7f7f4",T,.04),n.rbox(.17,.06,.36,e*.15,0,.06,"#1d2027",T,.025),n.rbox(.18,.05,.12,e*.15,.09,.1,"#e8413a",T,.02);n.rbox(.42,.22,.29,0,.7,0,"#2e4f9a",T,.08),n.blob(.24,0,.93,.1,"#e9b98f",T,{d:2}),n.blob(.31,0,1.04,.06,"#f7f5ee",T,{d:2,sy:.86,sz:.95}),n.rbox(.5,.4,.28,0,1,-.02,"#f7f5ee",T,.1),n.ball(.1,0,1.4,0,"#e9b98f",T);for(let e=0;e<9;e++)n.geo(new Ir(.15,.058,6,4,Math.PI*2/9+.06),["#1d2027","#ffd02e","#d9282e"][e%3],T,0,1.4,.01,{rx:-Math.PI/2+.12,rz:e*Math.PI*2/9});["#1d2027","#ffd02e","#d9282e","#1d2027"].forEach((e,t)=>n.rbox(.14,.115,.05,.1,1.24-t*.11,.2+(t<2?.06+t*.05:.1),e,T,.02,{rx:-.12}));for(let e of[-1,1])n.ball(.1,e*.27,1.33,-.01,"#e9b98f",T)};Jt.canon=n=>{n.cyl(.42,.34,.14,0,0,0,"#2a2f38",Ue,{seg:16});for(let t of[-1,1])n.rbox(.1,.5,.42,t*.3,.1,0,"#c8102e",le,.04);let e=-Math.PI/2+.16;n.geo(new mt(.21,.28,1.5,16,1,!0),"#c98a2b",Ue,0,.56,-.5,{rx:e}),n.ball(.28,0,.45,.24,"#c98a2b",Ue),n.geo(new mt(.17,.17,.06,14),"#14161a",T,0,.67,-1.16,{rx:e});for(let[t,i,s]of[[-1.2,.68,.22],[-.6,.58,.25],[0,.48,.28]])n.geo(new Ir(s,.045,6,18),"#f1c55a",Ue,0,i,t,{rx:.16});n.cyl(.03,.03,.22,0,.68,.26,"#efe7d3",T),n.rbox(.5,.34,.34,0,.1,.5,"#f4e6c4",le,.06);for(let t=0;t<5;t++)n.rbox(.13,.13,.2,-.16+t%3*.16,.4+(t>2?.1:0),.44+t%2*.12,t%2?"#b8722a":"#f7f0dc",le,.04,{ry:t})};Jt.babelutte=n=>{n.rbox(.42,.42,.66,0,-.21,0,"#c07a2e",Pt,.13),n.rbox(.45,.45,.34,0,-.225,0,"#fbf4df",le,.14),n.rbox(.46,.46,.08,0,-.23,0,"#2f74c4",le,.03);for(let e of[-1,1])n.geo(new sn(.3,.42,8,1,!0),"#fbf4df",le,0,0,e*.5,{rx:e>0?-Math.PI/2:Math.PI/2})};Jt.splat=n=>{n.blob(.42,0,0,0,"#b86f22",Pt,{d:2,sz:.35}),n.blob(.26,-.06,.08,.08,"#dc9a45",Pt,{d:2,sz:.35});for(let e=0;e<6;e++){let t=e*1.05+.3,i=.42+e%3*.09;n.blob(.13+e%2*.05,Math.cos(t)*i,Math.sin(t)*i,0,"#b86f22",Pt,{sz:.4})}for(let e of[-.2,.05,.24])n.rbox(.09,.5+e,.07,e,-.75-e*.5,0,"#b86f22",Pt,.03)};Jt.trace=n=>n.quad(.21,1,0,0,-.5,"#212228",T,{rx:-Math.PI/2});Jt.portiere=n=>{n.rbox(.07,.56,.98,0,.34,.5,Rt,le,.03),n.box(.05,.44,.06,0,.9,.06,Rt,le,{rx:.35}),n.box(.05,.5,.06,0,.88,.94,Rt,le),n.box(.05,.06,.8,0,1.36,.56,Rt,le),n.box(.02,.42,.8,0,.92,.5,Wn,Pt),n.box(.05,.04,.16,-.05,.78,.8,fi,Ue)};Jt.barakihead=n=>{n.ball(.185,0,.17,.02,"#e9b98f",T,{seg:14,seg2:10}),n.ball(.17,0,.11,.045,"#c9a288",T,{seg:12,seg2:8,sy:.75}),n.ball(.062,0,.15,.215,"#e08d6c",T);for(let e of[-1,1])n.ball(.045,e*.075,.215,.16,"#ffffff",T),n.ball(.02,e*.068,.212,.2,"#14161a",T),n.box(.085,.022,.03,e*.08,.272,.175,"#3b2a20",T,{rz:e*-.32}),n.ball(.048,e*.185,.16,0,"#e2a27a",T),n.ball(.07,e*.15,.17,-.09,"#3b2a20",T);n.geo(new Ta(.085,14,Math.PI,Math.PI),"#5b1f1a",T,0,.105,.213,{rx:.25}),n.box(.145,.026,.012,0,.092,.216,"#ffffff",T,{rx:.25}),n.geo(new Ts(.205,14,8,0,Math.PI*2,0,Math.PI*.5),"#262a32",T,0,.235,0,{sy:1.02}),n.torus(.195,.036,0,.25,0,"#343a45",T,{rx:Math.PI/2,seg2:18})};Jt.limb=n=>n.geo(new mt(.052,.064,1,9),"#e9b98f",T,0,.5,0);Jt.can=n=>{n.cyl(.062,.062,.2,0,0,0,"#c8102e",le,{seg:14}),n.geo(new mt(.063,.063,.07,14,1,!0),"#ffffff",le,0,.1,0);for(let e of[0,.195])n.cyl(.058,.058,.012,0,e,0,"#d4a531",Ue,{seg:14})};var _p={...Xt,...Rn,...Nn,...rn,...Jt},mp={};function yp(n){if(!mp[n]){let e=new os;_p[n](e),mp[n]=e.build()}return mp[n]}var Mp={gaufre:1,speculoos:1.15,praline:.6,croissant:-.1},Qg={cub:1,frite:.95,gaufre:.95,roadstar:.95,praline:1,speculoos:.95,pistolet:1,mayo:1.15,graisse:1,croissant:1,bretzel:1,jerrycan:1,stroopwafel:1.15,finchantier:1};var Fh=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},ls=(n,e)=>{let t=parseInt(n.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`},kh=1,ei=()=>(kh=kh*16807%2147483647)/2147483647,Oi=4096,_l=768,Oh=.84;function e1(n,e){n=n||Fh(Oi,_l);let t=n.getContext("2d"),i=ps[e],s=_l*Oh;kh=7;let r=t.createLinearGradient(0,0,0,s);if(i.g.forEach((o,l)=>r.addColorStop([.12,.5,.82,1][l],o)),t.fillStyle=r,t.fillRect(0,0,Oi,s+1),t.fillStyle=i.haze,t.fillRect(0,s,Oi,_l-s),i.stars)for(let o=0;o<900;o++){t.fillStyle=`rgba(255,255,255,${.25+ei()*.75})`;let l=ei()<.06?1.6:.8;t.fillRect(ei()*Oi,Math.pow(ei(),1.3)*s*.92,l,l)}if(i.sun){let o=Oi*(.5+(i.sun.x-.5)*.13),l=s*(.36+i.sun.y*.62),u=i.sun.r*.9,f=t.createRadialGradient(o,l,u*.6,o,l,u*11);if(f.addColorStop(0,ls(i.sun.h,.85)),f.addColorStop(.25,ls(i.sun.h,.35)),f.addColorStop(1,ls(i.sun.h,0)),t.fillStyle=f,t.fillRect(o-u*11,0,u*22,s),t.fillStyle=i.sun.c,t.beginPath(),t.arc(o,l,u,0,7),t.fill(),i.sun.moon){t.fillStyle="rgba(150,160,190,.35)";for(let[p,d,h]of[[-.3,-.2,.22],[.25,.1,.16],[-.05,.4,.13]])t.beginPath(),t.arc(o+p*u,l+d*u,h*u,0,7),t.fill()}}let a=i.rain?70:i.stars?16:34;for(let o=0;o<a;o++){let l=s*(i.rain?.06+ei()*.8:.26+ei()*.64),u=(170+ei()*330)*(.34+(1-l/s)*.95)*(i.rain?1.7:1),f=ei()*Oi,p=ei()*1e6|0;for(let d of[0,-Oi,Oi])nS(t,f+d,l,u,i.cloud,p,i.rain||i.stars?.55:.95)}return n}var Ha;function nS(n,e,t,i,s,r,a){if(e<-i||e>Oi+i)return;let o=r+11,l=()=>(o=(o*16807+7)%2147483647)/2147483647,u=i*.2,f=Math.ceil(i*1.5),p=Math.ceil(u*3.6);Ha=Ha||Fh(8,8),Ha.width=f,Ha.height=p;let d=Ha.getContext("2d"),h=f/2,x=p*.72,_=(v,E,b,S,w)=>{let C=d.createRadialGradient(v,E,b*.35,v,E,b);C.addColorStop(0,ls(S,w)),C.addColorStop(.6,ls(S,w*.8)),C.addColorStop(1,ls(S,0)),d.fillStyle=C,d.beginPath(),d.ellipse(v,E,b*1.25,b,0,0,7),d.fill()},g=[];for(let v=0;v<30;v++){let E=l()*2-1,b=1-E*E;g.push([h+E*i*.5,x-b*u*(.1+l()*1.15),u*(.22+b*.46)*(.7+l()*.6)])}for(let v of g)_(v[0],v[1],v[2],s[0],1);d.globalCompositeOperation="source-atop";let m=d.createLinearGradient(0,x-u*1.1,0,x+u*.35);m.addColorStop(0,ls(s[1],0)),m.addColorStop(1,ls(s[1],1)),d.fillStyle=m,d.fillRect(0,0,f,p);for(let v of g.slice(0,14))_(v[0]-v[2]*.2,v[1]-v[2]*.45,v[2]*.75,s[0],.55);d.globalCompositeOperation="source-over",n.globalAlpha=a,n.drawImage(Ha,e-h,t-x),n.globalAlpha=1}var Fi=4096,yl=256;function t1(n,e,t){n=n||Fh(Fi,yl);let i=n.getContext("2d"),s=ps[t],[r,a]=s.sil,o=yl;i.clearRect(0,0,Fi,yl),kh=21;let l=s.lights>.4,u={bxl:.35,mons:.5,val:.55,liege:1,ard:1.35,anv:.12}[e],f=(v,E,b,S)=>{i.fillStyle=b,i.beginPath(),i.moveTo(0,o);for(let w=0;w<=Fi;w+=8){let C=w/Fi*Math.PI*2;i.lineTo(w,o-v-E*(.5+.28*Math.sin(C*S+1)+.16*Math.sin(C*(S*2+1)+2)+.08*Math.sin(C*(S*5)+4)))}i.lineTo(Fi,o),i.fill()};f(12,74*u,r,5);let p=(v,E,b)=>{i.fillStyle=E,i.beginPath(),b.forEach((S,w)=>w?i.lineTo(v+S[0],o-S[1]):i.moveTo(v+S[0],o-S[1])),i.closePath(),i.fill()},d=(v,E,b,S,w=0)=>{i.fillStyle=S,i.fillRect(v,o-w-b,E,b)},h=(v,E,b,S)=>{if(l){i.fillStyle="rgba(255,214,140,.8)";for(let w=v+4;w<v+E-4;w+=8)for(let C=b;C<S;C+=9)ei()<.4&&i.fillRect(w,o-C,3,4)}},x=(v,E,b,S,w)=>{for(let C=0;C<v;C++){let y=18+ei()*34,R=E+ei()*(b-E),P=ei()*Fi;d(P,y,R,S),w||p(P,S,[[0,R],[y/2,R+10],[y,R]]),h(P,y,12,R-4)}},_=(v,E,b)=>{for(let S=0;S<v;S++){let w=ei()*Fi,C=14+ei()*18;b?p(w,E,[[-7,0],[0,C*1.7],[7,0]]):(i.fillStyle=E,i.beginPath(),i.ellipse(w,o-C*.6,13,C*.6,0,0,7),i.fill())}},g=(v,E)=>{for(let b of[0,.5])E((v+b)%1*Fi)};if(e==="bxl")x(90,22,58,r),x(26,60,118,a,!0),x(80,14,34,a),g(.235,v=>{d(v,26,118,a),d(v+4,18,128,a),h(v,26,16,116)}),g(.262,v=>{d(v,30,92,a),h(v,30,16,90)}),g(.21,v=>{d(v-46,92,40,a);for(let E of[-30,0,30])i.clearRect(v+E-9,o-30,18,30),i.fillStyle=a;for(let E of[-30,0,30])i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(v+E,o-30,9,Math.PI,0),i.fill(),i.restore();d(v-46,92,12,a,40),d(v-12,24,12,a,52),p(v,a,[[-9,62],[-4,74],[4,74],[9,62]])}),g(.29,v=>{d(v-40,80,36,a),d(v-22,44,24,a,36),i.fillStyle=a,i.beginPath(),i.ellipse(v,o-60,19,24,0,Math.PI,0),i.fill(),d(v-2,4,20,a,80)}),g(.18,v=>{d(v-8,16,78,a),p(v,a,[[-9,78],[0,124],[9,78]]),d(v-30,60,26,a)});else if(e==="mons"||e==="val"){for(let v of[.13,.16,.39])g(v,E=>{i.fillStyle=r,i.beginPath(),i.moveTo(E-92,o),i.quadraticCurveTo(E-30,o-62,E,o-82),i.quadraticCurveTo(E+34,o-60,E+96,o),i.fill()});x(60,12,30,a),_(120,a),g(.25,v=>{d(v-12,24,86,a),p(v,a,[[-15,86],[-10,100],[-13,108],[0,136],[13,108],[10,100],[15,86]]);for(let E of[-14,14])p(v+E,a,[[-4,84],[0,104],[4,84]])}),e==="mons"?g(.29,v=>{d(v-40,80,38,a),p(v,a,[[-42,38],[-30,58],[30,58],[42,38]]);for(let E=-3;E<=3;E++)p(v+E*12,a,[[-3,40],[0,66],[3,40]])}):g(.31,v=>{p(v,a,[[-16,0],[-7,74],[7,74],[16,0]]),d(v-14,28,6,a,74),i.strokeStyle=a,i.lineWidth=3,i.beginPath(),i.arc(v,o-86,9,0,7),i.stroke()})}else if(e==="liege")f(6,60,a,7),x(90,16,44,a),x(10,70,96,a,!0),g(.25,v=>{for(let E=0;E<26;E++)d(v-30+E*2.4,3,20+E*3.2,a)}),g(.3,v=>{d(v-9,18,84,a),p(v,a,[[-11,84],[0,118],[11,84]]),d(v+14,40,34,a)}),g(.2,v=>{i.strokeStyle=a,i.lineWidth=4;for(let E=0;E<9;E++)i.beginPath(),i.ellipse(v,o-6,88-E*3,52-E*4,0,Math.PI,0),i.stroke()}),g(.41,v=>{d(v,14,100,a),d(v+22,12,84,a),p(v+60,a,[[-18,0],[-9,60],[9,60],[18,0]])});else if(e==="ard")_(420,a,!0),g(.27,v=>{p(v,a,[[-90,0],[-52,48],[52,48],[90,0]]),d(v-40,80,26,a,46);for(let E of[-40,-8,30])d(v+E-8,17,48,a,46),p(v+E,a,[[-11,94],[0,122],[11,94]]);h(v-38,76,52,78)});else{x(100,12,32,a),_(60,a),g(.24,v=>{d(v-9,18,96,a),p(v,a,[[-9,96],[-5,124],[0,158],[5,124],[9,96]]),d(v-9,80,40,a),p(v+30,a,[[-40,40],[-34,56],[34,56],[40,40]]),d(v+24,8,62,a),h(v-8,16,20,94)});for(let v of[.31,.335,.36,.39])g(v,E=>{i.strokeStyle=a,i.lineWidth=4;let b=(S,w,C,y)=>{i.beginPath(),i.moveTo(E+S,o-w),i.lineTo(E+C,o-y),i.stroke()};b(-12,0,-12,56),b(12,0,12,56),b(-50,56,34,56),b(12,56,6,82),b(6,82,-46,57),b(6,82,32,57)});g(.19,v=>{d(v-24,48,70,a),d(v-14,28,24,a,70),h(v-24,48,14,68)})}let m=i.createLinearGradient(0,o*.45,0,o);return m.addColorStop(0,ls(s.haze,0)),m.addColorStop(1,ls(s.haze,.85)),i.globalCompositeOperation="source-atop",i.fillStyle=m,i.fillRect(0,0,Fi,o),i.globalCompositeOperation="source-over",n}var iS='"Overpass", "Arial Narrow", Arial, sans-serif';function vl(n,e,t,i,s=800){do n.font=`${s} ${i}px ${iS}`,i-=2;while(n.measureText(e).width>t&&i>12);return i+2}function Va(n,e,t,i,s,r){n.beginPath(),n.roundRect(e,t,i,s,r)}function n1(n){let e=Fh(1024,n.kind==="border"?448:288),t=e.getContext("2d"),i=e.width,s=e.height;if(t.textBaseline="middle",n.kind==="vms"){t.fillStyle="#0c0e13",Va(t,0,0,i,s,18),t.fill(),t.strokeStyle="#4b515d",t.lineWidth=10,t.stroke(),t.textAlign="center",t.fillStyle="#ffb52e",t.shadowColor="#ff9a1f",t.shadowBlur=14,n.lines.forEach((a,o)=>{let l=s*(n.lines.length===1?.5:.3+o*.4);vl(t,a,i-110,92,800),t.fillText(a,i/2,l+6)}),t.shadowBlur=0,t.fillStyle="rgba(12,14,19,.34)";for(let a=0;a<i;a+=7)t.fillRect(a,0,2,s);for(let a=0;a<s;a+=7)t.fillRect(0,a,i,2)}else if(n.kind==="border"){t.fillStyle="#0a3fa0",Va(t,0,0,i,s,26),t.fill(),t.strokeStyle="#fff",t.lineWidth=10,Va(t,14,14,i-28,s-28,18),t.stroke(),t.fillStyle="#ffd42a";for(let a=0;a<12;a++){let o=a/12*Math.PI*2,l=i/2+Math.sin(o)*380,u=s/2-Math.cos(o)*158;t.beginPath();for(let f=0;f<10;f++){let p=f/10*Math.PI*2-Math.PI/2,d=f%2?11:26;t.lineTo(l+Math.cos(p)*d,u+Math.sin(p)*d)}t.fill()}t.fillStyle="#fff",t.textAlign="center",vl(t,n.lines[0],620,118,900),t.fillText(n.lines[0],i/2,s/2+8)}else{t.fillStyle=n.green?"#0d7a4a":"#0b53b0",Va(t,0,0,i,s,22),t.fill(),t.strokeStyle="#fff",t.lineWidth=9,Va(t,12,12,i-24,s-24,15),t.stroke(),n.route&&(t.fillStyle=n.ring?"#fff":"#0d8a4c",Va(t,44,42,150,74,12),t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),t.fillStyle=n.ring?"#14161a":"#fff",t.textAlign="center",vl(t,n.route,130,56,900),t.fillText(n.route,119,82)),t.fillStyle="#fff",t.textAlign="left";let a=n.route?224:56,o=n.km?210:50;n.lines.forEach((l,u)=>{vl(t,l,i-a-o,n.lines.length>1?88:108,800),t.fillText(l,a,s*(n.lines.length===1?.52:.3+u*.42))}),n.km&&(t.textAlign="right",vl(t,String(n.km),170,96,800),t.fillText(String(n.km),i-48,s*.53))}let r=new Ni(e);return r.colorSpace=nn,r.anisotropy=4,r}var zi={};zi.gantry=n=>{let e="#8f98a5";for(let t of[-8.6,8.4])n.rbox(.42,8.6,.42,t,0,0,e,Ue,.06),n.box(1,.5,1,t,0,0,"#b9b5ac",T);for(let t of[7.5,8.5])for(let i of[-.32,.32])n.box(17.2,.12,.12,-.1,t,i,e,Ue);for(let t=0;t<12;t++)n.box(1.72,.08,.08,-7.9+t*1.42,8,.32,e,Ue,{rz:t%2?.6:-.6});for(let t of[-6.4,6.2])n.box(.5,.16,.5,t,7.3,.5,"#ffe9b8",Ee)};zi.signback=n=>n.rbox(9.6,2.9,.16,0,0,0,"#7d8590",T,.05);zi.bridge=n=>{let e="#b5b0a6",t="#9c968b";for(let i=0;i<15;i++)n.box(6,1.05,6.2,-51+i*6,6.5,0,i%2?e:"#b1aca2",T);for(let i of[-3.1,3.1]){for(let s=0;s<12;s++)n.box(6,.45,.22,-45+s*6,7.5,i,"#c9c4b9",T);for(let s=0;s<48;s++)n.box(.07,.85,.07,-47+s*1.5,7.9,i,"#7d8590",Ue);for(let s=0;s<12;s++)n.box(6,.07,.09,-45+s*6,8.72,i,"#7d8590",Ue)}for(let i of[-8.7,10.2,-23.2]){for(let s of[-2,2])n.cyl(.5,.5,6.6,i,0,s,t,T,{seg:12});n.box(1.3,.5,5.6,i,6.1,0,t,T)}for(let[i,s]of[[17,1],[-33,-1]]){let r=new Ln;r.moveTo(0,-1),r.lineTo(s*30,-1),r.lineTo(s*30,6.5),r.lineTo(s*9,6.5),r.closePath();let a=new ns(r,{depth:7.4,bevelEnabled:!1});a.translate(0,0,-3.7),n.geo(a,"#7fa05c",T,i,0,0)}};zi.tag=n=>{n.box(3.2,.5,.02,2,6.75,3.13,"#ffd02e",T),n.box(3,.1,.03,2,6.95,3.14,"#d9352b",T)};zi.tunnel=n=>{for(let e=0;e<4;e++){let t=-2.5-e*5;for(let i of[-7.9,7.9])n.box(.5,8.2,5,i,0,t,"#cfc8b6",T),n.box(.56,.9,5,i,0,t,"#3f6f9a",T),n.box(.56,.16,5,i,3.4,t,"#f2c23a",Ee),n.box(.6,8.2,.22,i,0,t+2.4,"#b3ac9b",T);n.box(16.4,.8,5,0,8.2,t,"#77736d",T);for(let i of[-3.6,3.6])n.box(.42,.12,3,i,8.05,t,"#fff1cf",Ee)}for(let e=0;e<2;e++)n.box(1.2,.5,.06,7.62,1.5,-5-e*10,"#1f9a55",Ee,{ry:Math.PI/2})};zi.portal=n=>{for(let e of[-9.2,9.2])n.box(3.2,9.6,1.2,e,0,0,"#a59f92",T);n.box(21.6,2.4,1.2,0,8.2,0,"#b5b0a4",T);for(let e=0;e<18;e++)n.box(1.2,.3,.06,-10.2+e*1.2,8.3,.62,e%2?"#1d2027":"#ffd02e",T);for(let e of[-1,1])n.box(26,9,1.2,e*23.7,0,-.4,"#7f9f5e",T)};zi.tollroof=n=>{n.rbox(22,.8,7,-.5,6.4,0,"#f4f4f0",T,.12),n.box(22.1,.36,7.1,-.5,6.5,0,"#2f74c4",Ee);for(let e of[-7.6,-3.5,0,3.5,7.4])n.box(.35,6.4,.5,e,0,0,"#c9ced6",Ue),Math.abs(e)<7&&(n.rbox(.9,2.4,2.4,e,.2,.2,"#e8e2d2",T,.08),n.box(.94,.9,1.6,e,1.3,.2,"#23303d",Pt)),n.box(1,.22,7,e,0,.8,"#ffd02e",T)};zi.arm=n=>{for(let e=0;e<6;e++)n.box(.5,.14,.08,-1.3+e*.5,1,0,e%2?"#ffffff":"#e03a26",e%2?T:Ee)};zi.arrow=n=>{let e=new Ln;e.moveTo(0,-.6),e.lineTo(-.55,.05),e.lineTo(-.2,.05),e.lineTo(-.2,.6),e.lineTo(.2,.6),e.lineTo(.2,.05),e.lineTo(.55,.05),e.closePath(),n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",T),n.geo(new is(e),"#3dff7a",Ee,0,0,.02)};zi.cross=n=>{n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",T);for(let e of[-1,1])n.geo(new Jn(1.3,.22,.02),"#ff3b30",Ee,0,0,.02,{rz:e*Math.PI/4})};Object.assign(_p,zi);var ri={x:0,y:0,z:0,w:0},hr={x:0,y:0,z:0,w:0},Vi={value:{x:0,y:0,z:0,w:0}},$a={value:null},Ya={value:null},ja={value:null},Lp={value:null},Np=70,Gr=.0061,f1=20,Dl=.0137,wp=.0105;var sS=n=>Np*Gr*Math.cos(n*Gr)+f1*Dl*Math.cos(n*Dl+1.3);Ze.common+=`
#ifndef NO_BEND
uniform vec4 uBA; uniform vec4 uBC;
vec3 bendW(vec3 p){ float d = -p.z - ${10}.0;
  p.x += ${Np}.0*(sin(uBA.x + d*${Gr}) - uBA.w*0. - sin(uBA.x) - d*${Gr}*uBC.x) + ${f1}.0*(sin(uBA.y + d*${Dl}) - sin(uBA.y) - d*${Dl}*uBC.y);
  p.y += uBA.w*(sin(uBA.z + d*${wp}) - sin(uBA.z) - d*${wp}*uBC.z) - d*d*.000045; return p; }
#endif
`;Ze.project_vertex=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelMatrix * mvPosition;
#ifdef USE_FX
	vW = mvPosition.xyz;
#endif
#ifndef NO_BEND
	mvPosition.xyz = bendW( mvPosition.xyz );
#endif
mvPosition = viewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;Ze.worldpos_vertex=Ze.worldpos_vertex.replace("worldPosition = modelMatrix * worldPosition;",`worldPosition = modelMatrix * worldPosition;
#ifndef NO_BEND
 worldPosition.xyz = bendW( worldPosition.xyz );
#endif`);Ze.color_pars_vertex+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat;
#endif
`;Ze.color_pars_fragment+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat; uniform vec4 uFx; uniform vec3 uEnvS, uEnvG, uSunV, uSunC;
#endif
`;Ze.color_vertex=`
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	vColor = vec4( color.rgb, 1. ); float mk = color.a;
	#ifdef USE_INSTANCING_COLOR
	 if( mk < .1 ) vColor.rgb *= instanceColor.rgb;
	#endif
	vMat = vec2( mk < .1 ? .55 : mk < .3 ? 1. : mk > .7 && mk < .8 ? .7 : 0., mk > .4 && mk < .6 ? 1. : 0. );
 #else
	vMat = vec2( 0. );
 #endif
#else
${Ze.color_vertex}
#endif`;Ze.color_fragment=`
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	diffuseColor.rgb *= vColor.rgb;
 #endif
#else
${Ze.color_fragment}
#endif`;Ze.opaque_fragment=`
#ifdef USE_FX
	vec3 fxV = normalize( vViewPosition );
	float dz = -vW.z - 13.4;
	float hd = smoothstep( -1., 7., dz )*( 1. - smoothstep( 16., 62., dz ) );
	float hx = ( vW.x - uFx.x )/( 1.7 + max( dz, 0. )*.11 ); hd *= exp( -hx*hx )*exp( -max( vW.y - .9, 0. )*.8 );
	float lm = mod( uFx.z - vW.z, 48. ) - 24., lx = ( vW.x + 8.7 )/10.5;
	float lp = exp( -lm*lm/110. - lx*lx )*step( vW.y, 9.2 );
	outgoingLight += diffuseColor.rgb*( vec3( 1., .9, .72 )*hd*1.5 + vec3( 1., .68, .36 )*lp*1.15 )*uFx.y;
	if( vMat.x > 0. ){
		float fr = pow( 1. - saturate( dot( normal, fxV ) ), 3. );
		vec3 R = reflect( -fxV, normal );
		vec3 env = mix( uEnvG, uEnvS, smoothstep( -.12, .3, R.y ) );
		outgoingLight = mix( outgoingLight, env, vMat.x*( .1 + .6*fr ) ) + uSunC*pow( saturate( dot( R, uSunV ) ), 48. )*vMat.x*.9;
	}
	outgoingLight += diffuseColor.rgb*vMat.y*( .35 + 1.15*uFx.y );
#endif
`+Ze.opaque_fragment;for(let n of["basic","lambert","depth","points","phong","distance"])Object.assign(Mi[n].uniforms,{uBA:{value:ri},uBC:{value:hr}});var $t,Ct,Cn,Il,Un,fn=0,dn=0,d1="auto",Dn=2,Tp=1,Wh=new At,Hr=new Bn,p1=new li(0,0,0,"YXZ"),m1=new N,g1=new N,ht=new Je,i1={},Xh=n=>i1[n]||(i1[n]=new Je(n)),x1="#ffffff",Ul,kl={},Fl=[],b1=()=>({kind:"blue",lines:["?"]}),Ke={mode:"game",calm:!1,vehicle:"titine",paint:Zr[0],orbit:0,tun:0,lights:0};function Dp(n){b1=n}var Gi=class{constructor(e,t,i,s={}){this.cap=t,this.n=0;let r=this.mesh=new Ea(e,i,t);r.instanceMatrix.setUsage(Sh),r.instanceColor=new Hs(new Float32Array(t*3).fill(1),3),r.instanceColor.setUsage(Sh),r.frustumCulled=!1,r.castShadow=!!s.cast,r.receiveShadow=!!s.receive,r.renderOrder=s.order||0,r.count=0,r.visible=!1,Cn.add(r)}put(e,t,i,s=1,r=0,a,o=0,l=0,u,f){if(this.n>=this.cap)return;let p=this.n++;Hr.setFromEuler(p1.set(o,r,l)),Wh.compose(m1.set(e,t,i),Hr,g1.set(s,u===void 0?s:u,f===void 0?s:f)),Wh.toArray(this.mesh.instanceMatrix.array,p*16);let d=a?a.isColor?a:Xh(a):Xh(x1),h=this.mesh.instanceColor.array;h[p*3]=d.r,h[p*3+1]=d.g,h[p*3+2]=d.b}flush(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,this.n*3),e.instanceColor.needsUpdate=!0),this.n=0}},rS={cub:90,car0:40,car1:40,car2:40,car3:40,tree:70,bush:60,poplar:80,fir:110,cone:90,barrier:16,post:90,trace:260,splat:16,limb:8,lamp:10,fan:60,house:30,tower:26,hay:40,cow:30,item:60,signback:8,tunnel:22,arm:12},aS={ice:1,grease:1,hole:1,post:1,km:1,trace:1,splat:1};function de(n,...e){let t=kl[n];t||(t=kl[n]=new Gi(yp(n),rS[n]||14,Ul,{cast:!aS[n],receive:!0})),t.put(...e)}var qh,Za=[],Up=[],zh,Si,ir,sr,El,wl,Wa,zr,Nt,dr,kp,Fp,Op,s1,rr;function zp(n){$t=new Ch({canvas:n,antialias:!0,powerPreference:"high-performance"}),$t.outputColorSpace=nn,$t.toneMapping=ol,$t.toneMappingExposure=1.08,$t.shadowMap.enabled=!0,$t.shadowMap.type=Pr,Cn=new Sa,Cn.fog=new Go("#cfe8f2",60,330),Ct=new In(60,1,.3,2200),Il=new Ia("#fff","#888",1.5),Cn.add(Il),Un=new Pa("#fff",3),Un.castShadow=!0,Cn.add(Un,Un.target);let e=Un.shadow.camera;e.left=-24,e.right=24,e.top=56,e.bottom=-26,e.near=1,e.far=130,Un.shadow.bias=-6e-4,Un.shadow.normalBias=.05,$a.value=new Je,Ya.value=new Je,ja.value=new N(0,1,0),Lp.value=new Je,Ul=new Ws({vertexColors:!0,side:hi}),v1(Ul),uS(),hS(),pS(),Bp(c.theme||"mons",c.sky||"jour"),Ja()}function v1(n){n.defines={...n.defines||{},USE_FX:""},n.onBeforeCompile=e=>{Object.assign(e.uniforms,{uFx:Vi,uEnvS:$a,uEnvG:Ya,uSunV:ja,uSunC:Lp},n.userData.u||{}),n.userData.patch&&n.userData.patch(e)},n.customProgramCacheKey=()=>n.userData.key||"fx"}function oS(){let e=new Uint8Array(262144),t=[];for(let r=0;r<4;r++){let a=8<<r,o=new Float32Array(a*a).map(Math.random);t.push([a,o])}let i=(r,a,o,l)=>{let u=o/256*r,f=l/256*r,p=u|0,d=f|0,h=u-p,x=f-d,_=h*h*(3-2*h),g=x*x*(3-2*x),m=(v,E)=>a[E%r*r+v%r];return(m(p,d)*(1-_)+m(p+1,d)*_)*(1-g)+(m(p,d+1)*(1-_)+m(p+1,d+1)*_)*g};for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=(r*256+a)*4,l=0,u=.5;for(let[f,p]of t)l+=i(f,p,a,r)*u,u*=.5;e[o]=l*272,e[o+1]=Math.random()*255,e[o+2]=Math.random()*255,e[o+3]=255}let s=new Rr(e,256,256);return s.wrapS=s.wrapT=Gs,s.minFilter=rs,s.magFilter=bn,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var lS="float terr(float x, float s){ float a = abs(x + 7.) - 21.; return smoothstep(0., 46., a)*uHill*(3.2 + 2.6*sin(s*.0196349 + x*.021) + 2.2*sin(s*.0327249 - x*.034 + 1.7)) - smoothstep(-3., 2., a)*.25; }";function cS(n,e){let t=Math.abs(n+7)-21;if(t<-3)return 0;let i=(s,r,a)=>{let o=Ot((a-s)/(r-s),0,1);return o*o*(3-2*o)};return i(0,46,t)*Si.uHill.value*(3.2+2.6*Math.sin(e*.0196349+n*.021)+2.2*Math.sin(e*.0327249-n*.034+1.7))-i(-3,2,t)*.25}function uS(){s1=oS();let n=[-190,-130,-95,-70,-52,-40,-31,-25,-21.4,-10.2,-7.2,0,7.1,8.4,12,18,26,36,50,70,100,140,190],e=[];for(let u=18;u>-390;u-=u>-40?4:u>-140?7:13)e.push(u);let t=[],i=[],s=[];e.forEach(u=>n.forEach(f=>{t.push(f,0,u),i.push(0,1,0)}));let r=n.length;for(let u=0;u<e.length-1;u++)for(let f=0;f<r-1;f++){let p=u*r+f;s.push(p,p+1,p+r,p+1,p+r+1,p+r)}let a=new Wt;a.setAttribute("position",new tt(t,3)),a.setAttribute("normal",new tt(i,3)),a.setIndex(s),Si={uNoise:{value:s1},uHill:{value:.5},uGrass:{value:new Je},uF:{value:[0,1,2,3,4].map(()=>new Je)},uSmooth:{value:1e6},uTulip:{value:0},uHaze:{value:new Je},uIce:{value:0},uTime:{value:0}};let o=new Ws;o.userData={key:"road",u:Si,patch(u){u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uHill; uniform vec4 uFx;
${lS}`).replace("#include <beginnormal_vertex>","float sR = uFx.z - position.z; vec3 objectNormal = normalize( vec3( ( terr( position.x - 1.5, sR ) - terr( position.x + 1.5, sR ) )/3., 1., -( terr( position.x, sR - 1.5 ) - terr( position.x, sR + 1.5 ) )/3. ) );").replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += terr( position.x, sR );"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uNoise; uniform vec3 uGrass, uHaze; uniform vec3 uF[5]; uniform float uSmooth, uTulip, uTime;
      float ln( float x, float c, float w ){ float f = fwidth( x )*.8; return ( 1. - smoothstep( w*.5 - f, w*.5 + f, abs( x - c ) ) )*min( 1., w/( f*1.4 ) + .15 ); }
      float road01; float wetK;`).replace("#include <color_fragment>",`
      float x = vW.x, s = uFx.z - vW.z; float d0 = -vW.z;
      vec4 n1 = texture2D( uNoise, vec2( x, s )/7.5 ), n2 = texture2D( uNoise, vec2( x, s )/60. ), n3 = texture2D( uNoise, vec2( x*2., s*.25 )/15. );
      float inR = step( -7.15, x )*step( x, 7.05 ), inO = step( -21.25, x )*step( x, -10.25 ); road01 = max( inR, inO );
      vec3 c;
      if( road01 > .5 ){
        float nw = step( uSmooth, d0 );
        float lane = floor( ( x + 7. )/3.5 ), cell = floor( s/15. );
        vec4 h = textureLod( uNoise, ( vec2( lane + ( inO > .5 ? 17. : 0. ), cell ) + .5 )/256., 0. );
        float base = mix( .108 + .035*n2.r + .03*( n1.r - .5 ), .058 + .008*n1.r, nw );
        c = vec3( base*.97, base, base*1.07 );
        float patch1 = step( .74, h.g )*( 1. - nw )*step( .16, fract( s/15. ) )*step( fract( s/15. ), .16 + .3 + h.b*.45 ); c *= 1. - .38*patch1;
        c += vec3( .03 )*step( .9, h.b )*( 1. - nw );
        float wt = abs( fract( ( x + 7. )/3.5 ) - .5 ); c *= 1. - .13*smoothstep( .1, .0, abs( wt - .22 ) );       // traces de roues
        c *= 1. - .3*( 1. - smoothstep( .0, .012, abs( n3.r - .55 ) ) )*smoothstep( .55, .75, n2.r )*( 1. - nw )*smoothstep( 70., 15., d0 );  // fissures
        float jt = abs( fract( s/15. + .5 ) - .5 )*15.; c *= 1. - .25*( 1. - smoothstep( .05, .05 + fwidth( s )*1.5, jt ) )*( 1. - nw )*smoothstep( 80., 20., d0 );
        float wear = mix( .62 + .38*smoothstep( .3, .55, n1.r ), 1., nw );
        float dash = smoothstep( 0., .1, fract( s/12. ) - .03 )*smoothstep( .0, .1, .3 - fract( s/12. ) );
        dash = mix( dash, .25, smoothstep( 3., 9., fwidth( s ) ) );
        float L = ln( x, -6.85, .2 ) + ( ln( x, -3.5, .17 ) + ln( x, 0., .17 ) )*dash + ln( x, 3.48, .32 ) + ln( x, 6.85, .18 );
        L += ln( x, -10.55, .2 ) + ln( x, -21., .2 ) + ( ln( x, -13.95, .17 ) + ln( x, -17.45, .17 ) )*dash;
        c = mix( c, vec3( .8, .8, .76 ), clamp( L, 0., 1. )*wear*.92 );
        // rainures sonores au bord de la bande d'arr\xEAt d'urgence
        c *= 1. - .35*ln( x, 3.85, .22 )*step( .5, fract( s*1.6 ) )*smoothstep( 60., 15., d0 );
      } else if( x > -10.25 && x < -7.15 ){ c = mix( vec3( .13, .125, .115 ), uGrass*.62, smoothstep( .38, .55, n1.r ) );
      } else {
        float side = x > 0. ? x - 7. : -21.2 - x;
        vec3 gr = uGrass*( .62 + .55*n1.r + .35*( n2.r - .5 ) );
        float fw = 34. + 22.*step( 0., x ), fi = floor( s/60. ), fj = floor( side/fw );
        vec4 h = textureLod( uNoise, ( vec2( fi + ( x > 0. ? 40. : 80. ), fj + 7. ) + .5 )/256., 0. );
        int k = int( floor( h.g*4.99 ) ); vec3 fc = k == 0 ? uF[0] : k == 1 ? uF[1] : k == 2 ? uF[2] : k == 3 ? uF[3] : uF[4];
        float rows = h.b > .5 ? sin( side*3.4 ) : sin( s*2.6 ); rows *= smoothstep( 1.6, .3, max( fwidth( side*3.4 ), fwidth( s*2.6 ) ) );
        if( uTulip > .5 ) fc = mix( fc, uF[ int( mod( fj*2. + floor( side/3.2 ) + fi, 5. ) ) ], .85 );
        fc *= .8 + .22*rows + .25*( n2.r - .5 );
        float ed = smoothstep( .0, 1.6, min( mod( side, fw ), mod( s, 60. ) ) );
        c = mix( gr, fc, smoothstep( 13., 17., side )*mix( .55, 1., ed ) );
        c = mix( vec3( .2, .185, .16 )*( .8 + .4*n1.r ), c, smoothstep( .3, 1.5, side + ( n1.r - .5 )*1.2 ) );
      }
      wetK = uFx.w*road01; c *= 1. - .42*wetK;
      diffuseColor.rgb = c;`).replace("#include <opaque_fragment>",`
      if( wetK > 0. ){ vec3 vv = normalize( vViewPosition ); float f0 = pow( 1. - saturate( dot( normal, vv ) ), 4. ); float pd = smoothstep( .38, .62, texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )/17. ).r );
        float rip = texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )*.9 + uTime*.7 ).g; outgoingLight = mix( outgoingLight, uHaze*( .85 + .3*rip*pd ), wetK*clamp( ( .1 + .75*f0 )*( .35 + .65*pd ), 0., .8 ) ); }
      #include <opaque_fragment>`)}},v1(o),zh=new ln(a,o),zh.frustumCulled=!1,zh.receiveShadow=!0,Cn.add(zh);let l=(u,f)=>{let p=[],d=[],h=[],x=[],_=[[0,.86,0],[.09,.78,1],[.02,.68,.3],[.09,.58,1],[0,.5,0]];e.forEach(E=>_.forEach(b=>{p.push(u+f*b[1]*0+f*b[0],b[1],E),d.push(f*.8,.45,0);let S=.5+.3*b[2];h.push(S,S*1.02,S*1.06,.75)}));let g=_.length;for(let E=0;E<e.length-1;E++)for(let b=0;b<g-1;b++){let S=E*g+b;x.push(S,S+1,S+g,S+1,S+g+1,S+g)}let m=new Wt;m.setAttribute("position",new tt(p,3)),m.setAttribute("normal",new tt(d,3)),m.setAttribute("color",new tt(h,4)),m.setIndex(x);let v=new ln(m,Ul);v.frustumCulled=!1,v.castShadow=!0,Cn.add(v)};l(7.75,-1),l(-7.95,1),l(-9.6,-1)}var Tl,Xa;function hS(){let n=(i,s,r)=>{let a=new mt(i,i,r-s,48,1,!0);return a.translate(0,(s+r)/2,0),a.scale(-1,1,1),a};El=document.createElement("canvas"),El.width=Oi,El.height=_l,Tl=new Ni(El),Tl.colorSpace=nn,Tl.wrapS=Gs,wl=document.createElement("canvas"),wl.width=Fi,wl.height=yl,Xa=new Ni(wl),Xa.colorSpace=nn,Xa.premultiplyAlpha=!0,Xa.wrapS=Gs;let e=1500,t=-e*(1-Oh)/Oh*.9;ir=new ln(n(1500,t,e*.95),new Zn({map:Tl,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),ir.material.defines={NO_BEND:""},ir.renderOrder=-20,ir.frustumCulled=!1,Cn.add(ir),sr=new ln(n(1300,-14,300),new Zn({map:Xa,blending:Pu,blendSrc:Lu,blendDst:al,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),sr.material.defines={NO_BEND:""},sr.renderOrder=-19,sr.frustumCulled=!1,Cn.add(sr)}var qt=ps.jour,_1=.5;function Bp(n,e){qt=ps[e];let t=Yr[n];if($t){e1(El,e),Tl.needsUpdate=!0,t1(wl,t.sk||n,e),Xa.needsUpdate=!0,Si.uGrass.value.set(t.grass);for(let i=0;i<5;i++)Si.uF.value[i].set(t.fields[i%t.fields.length]);Si.uHill.value=_1=t.hill*1.15,Si.uTulip.value=t.red?1:0,Si.uHaze.value.set(qt.haze),Cn.fog.color.set(qt.haze),$a.value.set(qt.g[1]).lerp(Xh(qt.haze),.45),Ya.value.set(qt.gnd).multiplyScalar(.45),Lp.value.set(qt.key).multiplyScalar(qt.keyI*.55)}}var fr=[];function r1(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,0,32,32,32);n==="soft"?(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.5,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")):(i.addColorStop(0,"#fff"),i.addColorStop(.18,"rgba(255,255,255,.75)"),i.addColorStop(.45,"rgba(255,255,255,.2)"),i.addColorStop(1,"rgba(255,255,255,0)")),t.fillStyle=i,t.fillRect(0,0,64,64);let s=new Ni(e);return s.colorSpace=nn,s}function fS(){let t=document.createElement("canvas");t.width=64,t.height=256;let i=t.getContext("2d"),s=i.createImageData(64,256);for(let a=0;a<256;a++)for(let o=0;o<64;o++){let l=1-a/255,u=(o+.5)/64*2-1,f=.16+l*.24,p=_=>Math.exp(-((u-_)*(u-_))/(f*f)),d=Math.min(1,(1-Math.abs(u))*6),h=Math.min(1,(p(-.42)+p(.42))*.9)*d*Math.pow(1-l,.8)*Math.min(1,l*14),x=(a*64+o)*4;s.data[x]=s.data[x+1]=s.data[x+2]=255,s.data[x+3]=h*255}i.putImageData(s,0,0);let r=new Ni(t);return r.colorSpace=nn,r.anisotropy=4,r}function dS(n){let i=document.createElement("canvas");i.width=128,i.height=512;let s=i.getContext("2d"),r=7+n*31,a=()=>(r=r*16807%2147483647)/2147483647,o=(p,d,h,x,_)=>{let g=[[p,d]],m=p;for(let v=d;v<h;)v+=18+a()*34,m+=(a()-.5)*x+_*12,m=Ot(m,14,114),g.push([m,Math.min(v,h)]);return g},l=o(128/2,0,512,62,0),u=[[l,1]];for(let p=0;p<2;p++){let d=l[2+Math.floor(a()*(l.length-6))];u.push([o(d[0],d[1],Math.min(512,d[1]+110+a()*110),40,p?1:-1),.55])}s.lineJoin="miter",s.lineCap="round";for(let[p,d]of[[24,"rgba(255,170,0,.14)"],[14,"rgba(255,186,0,.38)"],[7.5,"rgba(255,208,0,1)"],[2.4,"rgba(255,250,170,1)"]])for(let[h,x]of u)s.strokeStyle=d,s.lineWidth=p*x,s.beginPath(),h.forEach((_,g)=>g?s.lineTo(_[0],_[1]):s.moveTo(_[0],_[1])),s.stroke();let f=new Ni(i);return f.colorSpace=nn,f}function pS(){let n=new ii(1,1),e=r1("soft"),t=r1("hot");Nt=new Gi(n,160,new Zn({map:t,blending:Zs,transparent:!0,depthWrite:!1,fog:!1}),{order:12});let i=new ii(1,1);i.rotateX(-Math.PI/2),dr=new Gi(i,120,new Zn({map:e,color:"#000",transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{order:2}),Vr=new Gi(i,90,new Zn({map:t,blending:Zs,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{order:3});let s=new ii(1,1,1,14);s.rotateX(-Math.PI/2),s.translate(0,0,-.5),qh=new Gi(s,8,new Zn({map:fS(),blending:Zs,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{order:4});for(let a=0;a<3;a++){let o=new ii(1,1);o.translate(0,.5,0),Up.push(new Gi(o,26,new Zn({map:dS(a),transparent:!0,depthWrite:!1,fog:!1,side:hi,toneMapped:!1}),{order:14}))}kp=new Gi(n,140,new Ws({map:e,transparent:!0,depthWrite:!1,opacity:.6}),{order:10}),Fp=new Gi(n,200,new Zn({map:t,blending:Zs,transparent:!0,depthWrite:!1,fog:!1}),{order:13}),Op=new Gi(new Jn(1,1,1),260,new Ws({emissive:"#ffffff",emissiveIntensity:.05}),{order:1});let r=(a,o,l,u)=>{let f=[],p=[];for(let _=0;_<a;_++){let g=o(_);f.push(...g,...g),p.push(0,1)}let d=new Wt;d.setAttribute("position",new tt(f,3)),d.setAttribute("e",new tt(p,1));let h=new Hn({uniforms:{t:{value:0},a:{value:0},v:{value:20},c:{value:new Je(u)}},transparent:!0,depthWrite:!1,vertexShader:l,fragmentShader:"uniform float a; uniform vec3 c; varying float k; void main(){ gl_FragColor = vec4( c, a*k ); }"}),x=new Xo(d,h);return x.frustumCulled=!1,x.renderOrder=15,x.visible=!1,Cn.add(x),x};Wa=r(700,()=>[ue(-13,13),ue(0,16),ue(-34,0)],"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = mod( p.y - t*21., 16. ) - 1.5; p.z = mod( p.z + t*v*.8, 34. ) - 32.; p.y += e*.75; p.z -= e*.024*v; k = .25 + .75*e; gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#cfdcf2"),zr=r(90,a=>{let o=Math.random()*Math.PI*1.25-.4,l=ue(5.2,11);return[Math.cos(o)*l,4.2+Math.sin(o)*l*.8,ue(-90,0)]},"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = max( p.y, .3 ); p.z = mod( p.z + t*v*1.6, 90. ) - 86. - e*v*.16; k = smoothstep( -86., -40., p.z )*( .2 + .8*e ); gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#ffffff"),rr=new ln(new ii(2,2),new Hn({uniforms:{a:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"uniform float a; void main(){ gl_FragColor = vec4( 1., 1., 1., a ); }"})),rr.frustumCulled=!1,rr.renderOrder=50,rr.visible=!1,Cn.add(rr)}var Vr,mS={spark:{n:"s",c:["#ffd27a","#ff9a3c","#fff3c9"],sz:[.14,.34],v:8,up:5,g:16,life:.6},gold:{n:"s",c:["#ffe07a","#ffc12e","#ffffff"],sz:[.25,.5],v:4,up:4,g:4,life:.7},smoke:{n:"m",c:["#8d8f96","#6d7078","#a5a7ad"],sz:[.8,1.8],v:1.6,up:2,g:-1.2,life:1.3,grow:2.2},dust:{n:"m",c:["#b9ab92","#a59a86"],sz:[.6,1.2],v:3,up:1.4,g:0,life:.7,grow:2.4},spray:{n:"m",c:["#c6cede","#aeb8cc"],sz:[.4,.8],v:1.4,up:1.5,g:3,life:.4,grow:2.2},fire:{n:"s",c:["#ff8a1e","#ffb52e","#ff5a14","#ffe08a"],sz:[.9,2.2],v:5,up:5,g:-1.5,life:.75},caramel:{n:"b",c:["#c47a2c","#a85f1c","#e3a350"],box:[.24,.17,.24],v:6,up:4.5,g:13,life:1},mousse:{n:"m",c:["#ffffff","#f7efd8"],sz:[.07,.19],v:.8,up:2.1,g:5,life:.65,grow:.8},fat:{n:"m",c:["#ffbe2a","#f0a512","#ffd766"],sz:[.3,.75],v:4.6,up:3.2,g:13,life:.75,grow:.9},fries:{n:"b",c:["#ffd34d","#f2b92e","#ffe28a"],box:[.12,.7,.12],v:7,up:7,g:13,life:1.4},confetti:{n:"b",c:["#e8413a","#ffd02e","#2f74c4","#3fae5f","#1d2027","#ffffff"],box:[.22,.3,.03],v:8,up:9,g:6,life:2.6},feather:{n:"b",c:["#ffffff","#f3efe6"],box:[.12,.4,.03],v:4,up:4.5,g:3.5,life:2},glass:{n:"b",c:["#cfe6f7","#9fb9cc"],box:[.1,.1,.05],v:6,up:4,g:16,life:.8}};function Kt(n,e,t,i,s){let r=mS[i];if(r){Dn===0&&(s=Math.ceil(s*.6));for(let a=0;a<s;a++){fr.length>420&&fr.shift();let o=Math.random()*Math.PI*2,l=r.v*(.3+Math.random()*.8);fr.push({k:r,x:n+ue(-.5,.5),y:e,z:-t,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.6,vy:r.up*(.4+Math.random()*.8),t:0,life:r.life*(.6+Math.random()*.6),c:Tt(r.c),s:r.sz?ue(...r.sz):1,r:Math.random()*6,vr:ue(-9,9)})}}}function gS(n,e){for(let t=fr.length-1;t>=0;t--){let i=fr[t],s=i.k;if(i.t+=n,i.t>i.life){fr.splice(t,1);continue}i.vy-=s.g*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=(i.vz+e*(s.n==="m"?.55:.3))*n,i.y<.06&&(i.y=.06,i.vy*=-.3,i.vx*=.7),i.r+=i.vr*n;let r=i.t/i.life;if(s.n==="s")Fp.put(i.x,i.y,i.z,i.s*(1.6-r),0,ht.set(i.c).multiplyScalar(1.6*(1-r)));else if(s.n==="m")kp.put(i.x,i.y,i.z,i.s*(1+r*(s.grow||1))*(r>.7?(1-r)/.3:1),0,i.c,0,i.r*.2);else{let a=s.box,o=r>.8?(1-r)/.2:1;Op.put(i.x,i.y,i.z,a[0]*o,i.r,i.c,i.r*1.3,i.r*.7,a[1]*o,a[2]*o)}}}var nr=new Map;function xS(n){let e=JSON.stringify(n),t=nr.get(e);if(!t&&(t=n1(n),nr.set(e,t),nr.size>24)){let i=nr.keys().next().value;nr.get(i).dispose(),nr.delete(i)}return t}var Pl=0;function a1(n,e,t,i,s,r,a=0){let o=Fl[Pl];o||(o=Fl[Pl]=new ln(new ii(1,1),new Zn({toneMapped:!1})),o.frustumCulled=!1,Cn.add(o)),Pl++;let l=xS(n);if(o.material.map!==l){let f=!!o.material.map;o.material.map=l,f||(o.material.needsUpdate=!0)}let u=n.kind==="vms"?1:.96-.18*Ke.lights*(1-Ke.tun);o.material.color.setRGB(u,u,u),o.position.set(e,t,i),o.scale.set(s,r,1),o.rotation.y=a,o.visible=!0}function Gp(){for(let n of nr.values())n.dispose();nr.clear();for(let n of c.bridges||[])n.sign=null;for(let n of Fl)n.material.map=null,n.material.needsUpdate=!0}function Ja(){if(!$t)return;let n=$t.domElement;fn=n.clientWidth||innerWidth,dn=n.clientHeight||innerHeight,Tp=Math.min(devicePixelRatio||1,[1,1.5,2][Dn]),$t.setPixelRatio(Tp),$t.setSize(fn,dn,!1),Ct.aspect=fn/dn,Ct.updateProjectionMatrix()}function Yh(n){d1=n,Al=Cp=0,qa=21.5,Bi("normal"),ar=-4e3,$h=0,y1(n==="low"?0:n==="medium"?1:2)}function y1(n){if(Dn=n,!$t)return;let e=n>0;Un.castShadow=e;let t=n===2?2048:1024;Un.shadow.mapSize.x!==t&&(Un.shadow.mapSize.set(t,t),Un.shadow.map&&(Un.shadow.map.dispose(),Un.shadow.map=null)),Ja()}var Vh="normal",o1=0,ar=-4e3,Ap=0,Rp=0,Ml=0,l1=2,$h=0,Al=0,Cp=0,qa=21.5;function Bi(n,e){Vh=n,Ap=Rp=0,ar=0,e!==void 0&&(ar=-600,$h=0,y1(e))}function bS(){let n=performance.now(),e=n-o1;if(o1=n,d1!=="auto"||e>500||e<=0||(ar+=e,ar<0))return;Ap+=e,Rp++;let t=Ap/Rp;if(Vh==="hausse"&&ar>1e3&&t>Ml*1.35)return Al++,Bi("normal",Dn-1);ar<3e3||(Vh==="baisse"?t<Ml*.86?Bi("normal"):Dn>0?Bi("baisse",Dn-1):t<48?(qa=Math.max(qa,t*1.3),Bi("normal",l1)):Bi("normal"):Vh==="hausse"?t>Ml*1.15+1?(Al++,Bi("normal",Dn-1)):(qa=Math.max(qa,t*1.3),Bi("normal")):($h+=ar,t>qa&&Dn>0?(Ml=t,l1=Dn,Bi("baisse",Dn-1)):Dn<2&&Al<2&&Cp<5&&t<48&&$h>12e3*(1+2*Al)?(Ml=t,Cp++,Bi("hausse",Dn+1)):Bi("normal")))}var yn={x:0,y:6,z:3,px:0,py:1,pz:-26,fov:0,roll:0},gt=0,Ll=[],Bh=0,cs=n=>-(n-c.pos);function Mn(n,e,t,i,s=1){dr.put(n,.03,e,t*1.5,0,null,0,0,1,i*1.35)}var Ol=["car0","car1","car2","car3"];function or(n,e,t,i,s,r){let a=Ke.lights;if(a<.1&&!r)return;let o=s?1.25*a:.55*a+(r?.75:0),l=s?[1,.92,.74]:[1,.12,.08];for(let u of[-1,1])Nt.put(n+u*t,i,e+.06,(s?1.9:1.15)*(.7+.5*o),0,ht.setRGB(l[0]*o,l[1]*o,l[2]*o)),qt.wet&&Dn>0&&Vr.put(n+u*t,.05,e+2.4,.8,0,ht.setRGB(l[0]*o*.5*qt.wet,l[1]*o*.5*qt.wet,l[2]*o*.5*qt.wet),0,0,1,6.5)}function Hp(n){if(!$t)return;gt+=n,bS();let e=c.player,t=c.pos||0,i=Gt(),s=c.mode==="play",r=Ke.mode==="garage",a=t+10;ri.x=a*Gr%(Math.PI*2),ri.y=(a*Dl+1.3)%(Math.PI*2),ri.z=a*wp%(Math.PI*2),ri.w=Math.min(9,1.5+Si.uHill.value*5.5),hr.x=Math.cos(ri.x),hr.y=Math.cos(ri.y),hr.z=Math.cos(ri.z);let o=Math.atan(sS(a));Ke.tun+=((c.tunnel?1:0)-Ke.tun)*Math.min(1,n*3.5);let l=Ke.tun,u=Ke.lights=Math.max(qt.lights,l*.9),f=c.fog||0;Il.color.set(qt.amb),Il.groundColor.set(qt.gnd),Il.intensity=qt.ambI*(1-.5*l)*(1+(c.fin?1.1*u*Hi(c.fin.t,1.5,1.5):0)),Un.color.set(qt.key).lerp(Xh(x1),.28),Un.intensity=qt.keyI*(1-l)*(1-.5*f);let p=qt.sun?(qt.sun.x-.5)*2:.3;Un.position.set(Ot(p,-.55,.55)*52,62,-12),Un.target.position.set(0,0,-30),ja.value.set(p*.7,.55,-.6).normalize();let d=70,h=325;Cn.fog.near=d*(1-f)+8*f,Cn.fog.far=h*(1-f)+62*f,qt.rain&&(Cn.fog.near*=.55,Cn.fog.far*=.86),Vi.value.x=e.x,Vi.value.y=u,Vi.value.z=t%960,Vi.value.w=(qt.wet||0)*(1-l),Si.uSmooth.value=c.smoothFrom===void 0?1e6:c.smoothFrom-t,Si.uTime.value=gt%10,ir.rotation.y=o+gt*6e-4,sr.rotation.y=-Math.PI/2+o,ir.position.set(Ct.position.x,0,Ct.position.z),sr.position.copy(ir.position),sr.visible=l<.8,Pl=0,Si.uHill.value=Ke.mode==="aire"?0:_1;let x=Math.floor((t-14)/8);for(let E=0;E<30;E++){let b=(x+E)*8,S=cs(b);if(S<-230)break;de("post",7.86,0,S),S>-120&&de("post",-8.05,0,S)}let _=Math.floor((t-60)/48);for(let E=0;E<8;E++){let b=(_+E)*48+24,S=cs(b);if(!(S>14)&&!(SS(b)||Ke.mode==="aire"&&S>-20)&&(de("lamp",-8.8,0,S),u>.3)){let w=u*1.1;for(let C of[-1,1])Nt.put(-8.8+C*2.6,9.9,S+.3,3.2,0,ht.setRGB(1*w,.7*w,.38*w))}}let g=Math.floor((t-14)/100);for(let E=0;E<4;E++)de("km",8.9,0,cs((g+E)*100));ES(),Ke.mode==="aire"?MS(n):(TS(),RS(),CS(n),IS(n),c.fin?PS(n):LS(n,r));for(let E=Ll.length-1;E>=0;E--){let b=Ll[E];b.t+=n;let S=b.t/1.15;if(S>1.5){Ll.splice(E,1);continue}let w=Math.min(1,S);de("hen",b.x+(Ct.position.x*.9+.2-b.x)*w,.8+Math.sin(w*1.9)*4.9-(S>1?(S-1)*9:0),b.z+(Ct.position.z-2.6-b.z)*w*w,.9+.1*w,Math.sin(b.t*9)*.5,null,-.25+Math.sin(b.t*13)*.3,Math.sin(b.t*11)*.35+b.t*(S>1?4:0)),Math.random()<n*26&&Kt(b.x+(Ct.position.x-b.x)*w,2+w*2.5,-(b.z+(Ct.position.z-3-b.z)*w*w),"feather",1)}let m=c.fin?c.fin.v:s||c.mode==="title"||c.mode==="dying"?s?Ai():20:0;qt.rain&&m&&Dn>0&&!l&&Math.random()<n*30&&Kt(e.x+(Math.random()<.5?-.7:.7),.2,10-.4,"spray",1),c.lives===1&&s&&Math.random()<n*9&&Kt(e.x,1.1,13,"smoke",1),gS(n,m),Wa.visible=!!qt.rain&&l<.5,Wa.visible&&(Wa.material.uniforms.t.value=gt%1e3,Wa.material.uniforms.v.value=m,Wa.material.uniforms.a.value=.42*(1-l));let v=s&&(c.gear===2||c.fly>0)&&!c.stop;zr.material.uniforms.a.value+=((v?c.fly>0?.7:.34:0)-zr.material.uniforms.a.value)*Math.min(1,n*4),zr.visible=zr.material.uniforms.a.value>.02,zr.material.uniforms.t.value=gt%1e3,zr.material.uniforms.v.value=Math.max(20,m*1.4),rr.material.uniforms.a.value=Math.min(.85,(c.flash||0)*2.4),rr.visible=c.flash>0,Ke.calm&&(c.flash=0,c.shake=Math.min(c.shake||0,.1),rr.visible=!1),vS(n,r,m);for(let E in kl)kl[E].flush();Nt.flush(),dr.flush(),Vr.flush(),kp.flush(),Fp.flush(),Op.flush(),qh.flush();for(let E of Up)E.flush();for(let E=Pl;E<Fl.length;E++)Fl[E].visible=!1;$t.render(Cn,Ct)}function vS(n,e,t){let i=c.player,s=fn/dn<.8,r=Math.min(1,n*7),a=c.shake||0,o=i.lift||0;if(e){Ke.orbit+=n*.35;let g=Ke.orbit,m=s?9.6:8.4,v=i.x,E=-10-1.8;Ct.position.set(v+Math.sin(g)*m,2.7,E+Math.cos(g)*m),Ct.fov=s?56:36,Ct.setViewOffset(fn,dn,s?0:fn*.16,dn*(s?.16:0),fn,dn),Ct.lookAt(v,1.15,E),Ct.updateProjectionMatrix(),yn.fov=0;return}if(Ke.mode==="aire"){Ct.position.set(lr+4.3,.03+1.9,cr+2.7),Ct.fov=s?50:32,Ct.setViewOffset(fn,dn,s?0:fn*.17,s?dn*.2:0,fn,dn),Ct.lookAt(lr-.3,.03+1.12,cr-.1),Ct.updateProjectionMatrix();return}let l=c.mode==="title",u=c.fin?Hi(c.fin.t,.5,2):0,f=i.x*(s?.74:.5),p=(s?6.6:4.7)+o*2.6*(1-Ke.tun)-Ke.tun*.9-(l?1.2:0),d=s?-1.3:-.6;yn.x+=(f-yn.x)*r,yn.y+=(p-yn.y)*Math.min(1,n*4),yn.z+=(d-yn.z)*r,yn.roll+=(-(i.vx||0)*.0035-yn.roll)*Math.min(1,n*5);let h=c.mode==="play"?[0,2.5,9][c.gear]+(c.fly>0?9:0)-6*Math.min(1,c.drag||0):2.5;yn.fov+=(h-yn.fov)*Math.min(1,n*3);let x=(s?58:0)+(s?yn.fov:0),_=s?Eh.radToDeg(2*Math.atan(Math.tan(Eh.degToRad(x/2))/(fn/dn))):52+yn.fov*.8;if(_=Math.min(_,104),c.fin||(Rl=0),Ct.fov=_,Ct.position.set(yn.x+(a?ue(-1,1)*a*.45:0),yn.y+(a?ue(-1,1)*a*.4:0)+(t>30?Math.sin(gt*31)*.012:0),yn.z),Hr.setFromEuler(p1.set(s?-.262-o*.05:-.17-o*.06,0,yn.roll)),Ct.quaternion.copy(Hr),u>0){_S(u,s,n,a);return}Ct.setViewOffset(fn,dn,(l||Ke.banner)&&!s?-fn*(Ke.banner?.19:-.17):0,s?-dn*.04:0,fn,dn),Ct.updateProjectionMatrix()}var Rl=0,c1=new N,Gh=new In,u1=new Bn;function _S(n,e,t,i){Rl+=((c.mode==="finale"?0:1)-Rl)*Math.min(1,t*3);let s=c.fin.t,r=Hi(s,3.2,2.2),a=c.player.x+(e?1.35:1.9)+Math.sin(s*.22)*.25,o=1.75-.15*r,l=(e?7:7.6)-1.7*r;Gh.position.set(a+(i?ue(-1,1)*i*.12:0),o+(i?ue(-1,1)*i*.1:0),-12+l),c1.set(c.player.x+(e?.62:.5)+.25*r,e?1.75-.3*r:1.7-.25*r,-12),Gh.lookAt(c1),u1.copy(Hr).slerp(Gh.quaternion,n),Ct.position.lerp(Gh.position,n),Ct.quaternion.copy(u1),Ct.fov=Ct.fov+((e?68:40)-Ct.fov)*n,Ct.setViewOffset(fn,dn,e?0:fn*.17*Rl,e?dn*(-.04*(1-n)+.21*Rl):0,fn,dn),Ct.updateProjectionMatrix()}var tr=0,Sp=new N,yS=new N(0,1,0),lr=15.4,cr=-14,Ip={t:0,drink:0};function Ep(n,e,t,i){let s=Math.cos(i),r=Math.sin(i);return[lr+n*s+t*r,e,cr-n*r+t*s]}function ur(n,e){de("limb",n[0],n[1],n[2],1);let t=kl.limb,i=t.n-1;Sp.set(e[0]-n[0],e[1]-n[1],e[2]-n[2]);let s=Sp.length();Hr.setFromUnitVectors(yS,Sp.normalize()),Wh.compose(m1.set(...n),Hr,g1.set(1,s,1)),Wh.toArray(t.mesh.instanceMatrix.array,i*16)}function MS(n){tr+=n;let e=.03,t=1.05,i=tr%4.6/4.6,s=i<.5?0:i<.6?(i-.5)*10:i<.82?1:i<.92?1-(i-.82)*10:0,r=s*s*(3-2*s);Ip.t=tr,Ip.drink=r,de("guyset",lr,e,cr,1,t),de("tree",lr-1.5,e-.1,cr-6.5,1.35,2),de("tree",lr+6,e-.1,cr-9,1.6,1),de("bush",lr-5,e-.1,cr-3.4,1.1,1);let a=Ep(0,e,-.62,t),o=Math.sin(tr*1.6)*.006;de("guybody",a[0],a[1]+o,a[2],1,t);let l=Ep(0,e+1.24+o,-.62,t);de("guyhead",l[0],l[1],l[2],1,t+(1-r)*Math.sin(tr*.7)*.45,null,-.42*r+(1-r)*Math.sin(tr*.9)*.05);let u=(m,v,E)=>Ep(m,e+v,E-.62,t),f=u(.29,1.13,0),p=[.05,1.3,.3],d=[.36,.9,.52],h=d.map((m,v)=>m+(p[v]-m)*r),x=u((.29+h[0])/2+.16,(1.13+h[1])/2-.12-.06*r,h[2]/2+.02),_=u(...h);ur(f,x),ur(x,_),ur(u(-.29,1.13,0),u(-.42,.86,.2)),ur(u(-.42,.86,.2),u(-.24,.84,.56));let g=u(h[0],h[1]-.07,h[2]+.05);de("can",g[0],g[1],g[2],1,t,null,-1.35*r),dr.put(lr,e+.04,cr,4,0,null,0,0,1,3);for(let m=0;m<7;m++){let v=21+m*7%5*2.4,E=26-(tr*v+m*47)%260,b=m%3;de(m===4?"truck":Ol[m%4],st[b],0,E-30,1,0,["#d9423f","#3f7fc4","#f0f0ec","#e6b045","#3f9a5d","#2c3038","#dd6a34"][m]),Mn(st[b],E-32,2,4),or(st[b],E-30,.62,.74,!1);let S=-170+(tr*(v+6)+m*39)%230;de(m===2?"van":Ol[(m+1)%4],vf[b],0,S,1,Math.PI,["#f2f2ee","#7d3f86","#d9423f","#9aa3b0","#2f74c4","#eeb43a","#1f8f95"][m])}}var SS=n=>(c.bridges||[]).some(e=>e.kind==="tunnel"&&n>e.s-2&&n<e.s+e.len+2);function ES(){for(let n of c.deco){let e=cs(n.s);if(e<-330||Ke.mode==="aire"&&n.x>0&&e>-34||Dn===0&&e<-200)continue;let t=cS(n.x,c.pos%960-e),i=n.seed||0,s=n.x<-8;switch(n.kind){case"house":de("house",n.x,t-.2,e,.95+n.sc*.12,(s?Math.PI:0)+(i%1-.5)*.3,["#b8583f","#a5523c","#e9ddc6","#c9795a","#f0e6d2"][Math.floor(i%5)]);break;case"tower":de("tower",n.x,t,e,9+i%5,0,null,0,0,n.h||20,9+i%4);break;case"frit":de("frit",n.x,t,e,1.05,s?Math.PI/2:-Math.PI/2+.9),Ke.lights>.3&&Nt.put(n.x-.9,t+2.1,e+1.2,6,0,ht.setRGB(.8,.55,.25));break;case"turbine":de("turbine",n.x,t,e,1),de("blades",n.x,t+26.3,e+1.4,1,.25,null,0,gt*.9+i);break;case"windmill":de("windmill",n.x,t,e,1.1),de("sails",n.x,t+8.2,e+2.6,1.1,0,null,0,gt*.5+i);break;case"pylon":de("pylon",n.x,t,e,1.2);break;case"aire":de("aire",n.x+3,t+.05,e,1.1,-.35);break;case"cow":de("cow",n.x,t,e,1.05,i);break;case"hay":de("hay",n.x,t,e,1,i);break;default:de(n.kind,n.x,t-.1,e,n.sc*(n.kind==="tree"?1.15:1),i,null,0,Math.sin(gt*1.3+i)*.015,n.sc*(n.kind==="poplar"?1.25:1.1))}}}function wS(n,e,t,i=9){for(let s=0;s<i;s++){let r=-6+(t*97+s*37)%15-0;de("fan",r,e+Math.abs(Math.sin(gt*5+s*1.7))*.16,n+1.9,1,Math.PI*0+(s%3-1)*.3,["#d9423f","#ffd02e","#1d2027","#2f74c4","#f4f1e8"][(s+Math.floor(t*5))%5])}}function TS(){for(let n of c.bridges){let e=cs(n.s);if(!(e<-340&&n.kind!=="tunnel"))switch(n.kind){case"gantry":case"vms":{de("gantry",0,0,e);let t=n.sign||(n.sign=b1(n));if(t.kind==="border")de("signback",0,6.3,e+.42,1.06,0,null,0,0,1.55,1),a1(t,0,8.55,e+.56,9.6,4.2);else{let s=t.kind==="vms"?9.6:9.4,r=t.kind==="vms"?-1.4:.4;de("signback",r,6.75,e+.42,1.03),a1(t,r,8.2,e+.56,s,2.7)}break}case"bridge":if(de("bridge",0,0,e),n.tag&&de("tag",-3,0,e),n.folk){let t=Math.sin(gt*6),i=n.folk,s={gilles:4,moussis:4,stilts:2,giants:1,dragon:1,manneken:1,tchantches:2,brabo:1}[i];for(let r=0;r<s;r++)de(i,n.fx+(r-(s-1)/2)*3.1,7.6+Math.abs(Math.sin(gt*5+r*1.3))*.22,e+1.2,i==="dragon"?1.5:1.7,i==="dragon"?0:Math.sin(gt*2+r)*.25,null,0,t*.05*(r%2?1:-1));wS(e,7.55,n.s%7),Math.random()<.06&&Kt(n.fx+ue(0,10),10,-e,"confetti",2)}break;case"tunnel":{let t=Math.ceil(n.len/20);for(let i=0;i<t;i++){let s=e-i*20;if(!(s<-330||s>34)&&(de("tunnel",0,0,s),s>-140))for(let r=0;r<4;r++)for(let a of[-3.6,3.6])Nt.put(a,7.1,s-2.5-r*5,1.9,0,ht.setRGB(.5,.42,.28))}de("portal",0,0,e);break}case"toll":de("tollroof",0,0,e);for(let t=0;t<4;t++){let i=t===n.open;de(i?"arrow":"cross",st[t],7,e+3.7,1.1),Nt.put(st[t],7,e+3.9,2.6,0,i?ht.setRGB(.1,.6,.25):ht.setRGB(.6,.1,.08)),i?de("arm",st[t]-1.4,1.1,e+.2,1.05,0,null,0,1.35):de("arm",st[t],0,e+.2,1.05)}break}}}function M1(n,e,t,i){if(c.mode!=="play"&&c.mode!=="pause")return;let s=(e-Gt()-2)/14,r=(1-.5*Ot(t,0,1))*(1-Ot(s,0,1));if(r<=.02)return;let a=Math.min(cs(e)-4.6,-1),o=Ke.calm?1:i?.72+.28*Math.sin(gt*17):.74+.26*Math.sin(gt*13),l=r*o*(1.25-.35*Ke.lights);qh.put(n,.05,a,3.5,0,i?ht.setRGB(.04*l,.26*l,1.35*l):ht.setRGB(1.1*l,.68*l,.1*l),0,0,1,34),qh.put(n,.055,a,2.6,0,i?ht.setRGB(.16*l,.26*l,.5*l):ht.setRGB(.4*l,.33*l,.16*l),0,0,1,20)}function zl(n,e,t,i,s,r=0,a=.13){Za.length<60&&Za.push({x:n,y:e,z:t,h:i,w:s,rz:r,t:0,life:a*(.7+Math.random()*.7),n:Math.floor(Math.random()*3),f:Math.random()<.5?-1:1})}function AS(n,e,t){if(c.star>0&&c.mode==="play"){let i=Ke.calm?.25:Dn?1:.7;if(Math.random()<n*36*i){let r=Math.random()<.5?-1:1,a=ue(0,1);zl(e+r*ue(2.6,6+a*15),0,-11-a*46,ue(17,23)+a*30,ue(3.4,5.5)+a*5,ue(-.14,.14),.15)}Math.random()<n*22*i&&zl(e+ue(-.7,.7),1+t+ue(-.3,.4),-10-ue(.2,3),ue(1.6,3.4),ue(.5,.95),ue(-2.4,2.4),.09),Math.random()<n*20&&Kt(e+ue(-1,1),.8+t,10+ue(0,3),"gold",1);let s=.5+.5*Math.sin(gt*19);Nt.put(e,1.2+t,-10-1.4,9+s*1.6,0,ht.setRGB(.62,.46,.1)),Vr.put(e,.05,-10-1.8,9,0,ht.setRGB(.7,.5,.08),0,0,1,13)}for(let i=Za.length-1;i>=0;i--){let s=Za[i];if(s.t+=n,s.t>s.life){Za.splice(i,1);continue}let r=(1-s.t/s.life)*1.5,a=Math.min(1,.35+r);Up[s.n].put(s.x,s.y,s.z,s.w*s.f*a,0,null,0,s.rz,s.h,1),s.h>8&&(Nt.put(s.x,.7,s.z+.3,4.6,0,ht.setRGB(.9*r,.62*r,.12*r)),Vr.put(s.x,.05,s.z,7,0,ht.setRGB(.5*r,.36*r,.06*r),0,0,1,7))}}function RS(){for(let e of c.opp){let t=cs(e.s),i=vf[e.lane];t<-330||(de(e.van?"van":Ol[(e.s*7|0)&0],i,0,t,1,Math.PI,e.color),t>-90&&Mn(i,t+2,2,4),or(i,t+.1,.62,.72,!0))}c.amb&&!c.amb.blocked&&M1(c.amb.x,c.amb.s,c.amb.warn/2,!0);let n=c.amb;if(n&&n.warn<=0){let e=cs(n.s),t=Math.floor(gt*7)%2;de("ambulance",n.x,0,e,1),Mn(n.x,e-2.7,2.2,5.6);for(let i of[-1,1]){let s=i>0==!!t?1.6:.15;Nt.put(n.x+i*.55,2.55,e,3.4*s,0,ht.setRGB(.15*s,.35*s,1*s)),Vr.put(n.x+i*.9,.05,e+1,3.4*s,0,ht.setRGB(.06*s,.14*s,.5*s),0,0,1,7)}}}var h1=2.1;function CS(n){for(let e of c.objs){let t=cs(e.s);if(!(t<-330||t>17)){if(e.ko){let i=e.ko,s=e.type==="car"?Ol[e.v]:{bcone:"bcone",baril:"baril",chou:"chou",pepe:"pepe",panne:"car0",speeder:"speeder",truck:"truck",caravan:"car2",tracteur:"tracteur",boar:"boar",velo:"velo",works:"barrier",acc:"car1"}[e.type];s&&de(s,e.x,i.y,t,1,i.r*.6,e.color,i.r*.25,i.r*.5);continue}if(e.bonus){let i=e.type==="item"?e.item:e.type,s=t<-170;if(e.type==="cub"&&s)continue;let r=.55+Math.sin(gt*3.4+e.seed*2)*.12,a=(Qg[i]||1)*(e.type==="cub"?1:1.2);de(i,e.x,r,t-.6,a,i==="finchantier"?0:Mp[i]?Math.sin(gt*h1+e.seed*.5)*.8:gt*h1+e.seed*.5,null,Mp[i]||0),t>-90&&(dr.put(e.x,.03,t-.6,1.3,0,null,0,0,1,1.1),e.type!=="cub"&&Nt.put(e.x,r+.6,t-.9,4.4+Math.sin(gt*5)*.4,0,ht.setRGB(.5,.4,.14)));continue}switch(e.type){case"car":de(Ol[e.v||0],e.x,0,t,1,0,e.color),Mn(e.x,t-1.8,2,4),or(e.x,t,.62,.74,!1,e.brake||e.jam);break;case"truck":de(e.choux!==void 0?"chouxtruck":"truck",e.x,0,t,1,0,e.color),Mn(e.x,t-5.3,2.6,11),or(e.x,t,.86,.8,!1,e.brake);break;case"pepe":de("pepe",e.x,0,t),Mn(e.x,t-1.7,1.8,3.6),or(e.x,t,.55,.7,!1,Math.sin(gt*2)>.3),Math.floor(gt*2.6)%2&&Nt.put(e.x+.6,.7,t+.1,1.3,0,ht.setRGB(1,.55,.1));break;case"tracteur":de("tracteur",e.x,0,t,1,0,"#3f8f4a"),Mn(e.x,t-2,2.4,4.4),Math.floor(gt*3)%2&&Nt.put(e.x,2.95,t-.7,2.4,0,ht.setRGB(1,.55,.1));break;case"grease":de("grease",e.x,0,t,1);break;case"speeder":if(e.dead)break;if(e.skid){let i=e.skid.r;de("speeder",e.x+2.2*Math.sin(i),0,t-2.2+2.2*Math.cos(i),1,i,e.color),Mn(e.x,t-2.2,3,4.6);break}if(e.cut||M1(e.x,e.s,e.warn/2.1,!1),e.warn>0)break;de("speeder",e.x,0,t,1,0,e.color),Mn(e.x,t-2.2,2,4.6),or(e.x,t,.7,.76,!1,e.cutT>0),e.right!==void 0&&Math.floor(gt*10)%2&&Nt.put(e.x,.7,t-4.6,2.4,0,ht.setRGB(.9,.9,1));break;case"caravan":de("caravan",e.x,0,t,1,Math.cos(c.t*1.4+e.ph)*.05,e.color),Mn(e.x,t-4.6,2.4,9.4),or(e.x,t,.9,.88,!1,!1);break;case"convoi":if(de("convoi",e.x,0,t),Mn(e.x,t-6.5,5.6,14),Math.floor(gt*4)%2)for(let i of[-1,1])Nt.put(e.x+i*2.3,1.3,t-.3,2.6,0,ht.setRGB(1,.55,.1));break;case"hole":de("hole",e.x,0,t,1.05,e.seed||0);break;case"ice":de("ice",e.x,0,t);break;case"works":{de("worksign",e.x+(e.lane?-1.3:1.3),0,t+5,1.05),de("barrier",e.x,0,t-.2,1.1),de("barrier",e.x,0,t-e.l,1.1);for(let s=0;s<e.l;s+=4.2)for(let r of[-1,1])de("cone",e.x+r*1.45,0,t-s-1);e.l>32&&de("digger",e.x,0,t-e.l*.5,.82,.12);let i=2+(e.seed>.5?1:0);for(let s=0;s<i;s++)de("worker",e.x-.7+s*.7,0,t-6-s*1.1,1.05,.5-s*.5);if(Math.floor(gt*3+e.seed*2)%2)for(let s of[-1,1])Nt.put(e.x+s*1.1,1.36,t,1.8,0,ht.setRGB(1,.5,.08));break}case"acc":de("car1",e.x-.4,0,t-.4,1,.5,e.c1,0,.03),de("car0",e.x+.5,.12,t-4.6,1,-2.2,e.c2,0,-.12),Mn(e.x,t-3.4,3.4,7),de("triangle",e.x,0,t+5),Math.floor(gt*2.4)%2&&Nt.put(e.x-.9,.8,t+.2,1.6,0,ht.setRGB(1,.5,.08)),t>-120&&Math.random()<n*7&&Kt(e.x,1.2,-t+3.6,"smoke",1);break;case"panne":if(de("car2",e.x+.2,0,t,1,.06,e.color),Mn(e.x,t-1.8,2,4),de("triangle",e.x,0,t+7),de("panneman",e.x+1.6,0,t-1,1,-.6),Math.floor(gt*2.2)%2)for(let i of[-1,1])Nt.put(e.x+i*.75,.75,t+.1,1.5,0,ht.setRGB(1,.55,.1));break;case"boar":de("boar",e.x,Math.abs(Math.sin(gt*14))*.13*(e.moving?1:0),t-.7,1.15,e.dir>0?Math.PI:0),Mn(e.x,t-.7,2,1.2);break;case"chou":de("chou",e.x,0,t,1,0,null),Mn(e.x,t-.5,1,1);break;case"baril":de("baril",e.x,0,t,1.1),Mn(e.x,t-.5,1,1);break;case"bcone":de("bcone",e.x,0,t,1),Mn(e.x,t-.5,1.1,1.1);break;case"velo":de("velo",e.x,0,t,1.05,0,e.color,0,Math.sin(gt*5+e.seed)*.05),Mn(e.x,t-.9,.8,1.9);break;case"police":if(de("police",e.x,0,t,1,-.3,"#f4f6fa"),c.mode==="play"){let i=Math.floor(gt*6)%2;Nt.put(e.x+(i?.3:-.3),1.6,t-1.5,2,0,ht.setRGB(.15,.35,1))}break;case"cam":de("cam",e.x,0,t,1.25,.25),!e.checked&&Math.floor(gt*4)%2&&Nt.put(e.x-.1,1.5,t+.2,2,0,ht.setRGB(1,.1,.06));break;case"jamsign":de("jamsign",e.x,0,t,1.15,.12);break}}}}var Nl=[];function IS(n){for(let _=Nl.length-1;_>=0;_--){let g=Nl[_];g.t+=n;let m=g.t/.42;if(m>=1){Nl.splice(_,1);continue}let v=(1-m)*g.k;Nt.put(g.x,g.y,g.z+2,(8+26*m)*g.k,0,ht.setRGB(1.6*v,.85*v,.25*v))}let e=c.boss;if(!e)return;let t=-(e.off+10),i=gt,s=1-e.hp/e.max,r=e.st==="dead",a=r&&c.fin?c.fin.t:0,o=e.hitT>0&&Math.floor(i*24)%2,l=Ot(a/1.6,0,1),u=l*l*(3-2*l),f=r?-.28*u+Math.sin(i*31)*.05*(1-u):Math.sin(i*9)*.05,p=r?.1*Math.sin(i*22)*(1-u)-.1*u:0,d=1-.52*u,h=ht.setRGB(d,d*.94,d*.88).clone();de("boss",e.x,f,t,1.12,r?.22*u:0,o?"#ffd9a0":h,0,p),Mn(e.x,t-4,8,9);let x=e.st==="warn"||e.st==="charge"?"#ff2a1a":s>.5?"#ff7a1f":"#ffe27a";if(!r)for(let _ of e.splats)de("splat",e.x+_.x*1.12,_.y*1.12+f,t-(_.y<3.1?.92:2.14)*1.12,_.r,0,null,0,Math.sin(_.a)*.25);for(let _ of[-1,1]){let g=e.x+_*1.15*1.12,m=3.85*1.12+f,v=t-2.02*1.12;r||(de("bosseye",g,m,v,1.05,0,null),Nt.put(g,m,v+.3,3.6+(e.st==="warn"?Math.sin(i*22)*1.2:0),0,ht.set(x).multiplyScalar(1.1))),de("bossarm",e.x+_*3.3,3.6+f,t-1.6,1.05,r?_*.35*u:_*(-.15+Math.sin(i*2.4+_)*.12),r?h:null,r?.1+(_>0?1.15:.8)*u:.1+Math.sin(i*3.1+_*1.4)*.28-(e.st==="warn"?.5:0),r?_*-.18*u:0),!r&&Math.floor(i*5+_)%2&&Nt.put(e.x+_*2.46,3.95,t-1.4,3.2,0,ht.setRGB(1,.5,.08))}if(r){Math.random()<n*26&&Kt(e.x+ue(-2.2,2.2),ue(2.6,5),e.off+10+ue(1,5),"fire",1),Math.random()<n*11&&Kt(e.x+ue(-1.6,1.6),5.5,e.off+10+4,"smoke",1),Math.random()<n*2.4&&Kt(e.x+ue(-2,2),3.4,e.off+10+1.5,"spark",5);let _=.75+.25*Math.sin(i*13)*Math.sin(i*7.3);Nt.put(e.x,3.6,t-1,13*_,0,ht.setRGB(.75*_,.3*_,.07*_)),Vr.put(e.x,.05,t+2.5,11,0,ht.setRGB(.4*_,.16*_,.03*_),0,0,1,9);return}Math.random()<.35&&Kt(e.x+(Math.random()<.5?-1.9:1.9),7.2,e.off+10+5.6,"smoke",1),s>.5&&Math.random()<.2&&Kt(e.x+ue(-2,2),3.5,e.off+10+2,"spark",2);for(let _ of c.shots){let g=v=>{let E=Ot(v/Math.max(4,e.off),0,1);return _.y+.5+(2.5-_.y)*E+2.3*Math.sin(E*Math.PI)},m=g(_.d);de("babelutte",_.x,m,-(10+_.d),2.2,Math.sin(_.t*9)*.7,null,_.t*11,0),Nt.put(_.x,m,-(10+_.d)+.4,5,0,ht.setRGB(.62,.5,.3));for(let v=1;v<5;v++)_.d-v*.9>3&&Nt.put(_.x,g(_.d-v*.9),-(10+_.d-v*.9),2.6-v*.4,0,ht.setRGB(.4-v*.07,.32-v*.06,.18-v*.035))}}var S1={titine:{c:[1.95,-1],e:[-.8,1.55,-1.72],g:[-1.3,-1.6],h:-2.45},camion:{c:[2.03,-2.5],e:[-.93,1.5,-2.1],g:[-1.36,-2],h:-2.95},break:{c:[1.9,-1.1],e:[-.82,1.5,-1.8],g:[-1.34,-1.7],h:-2.55},cuistax:{c:[1.98,-1.2],e:[-.78,1.3,-1.7],g:[-1.2,-1.6],h:0},tracteur:{c:[2.4,-1],e:[-1,1.44,-.75],g:[-1.5,-.65],h:0},roadstar:{c:[1.28,-.85],e:[-.84,1.16,-1.75],g:[-1.3,-1.65],h:0}},Cl=[],Pp=[],Br=[0,1,0],Hi=(n,e,t)=>{let i=Ot((n-e)/t,0,1);return i*i*(3-2*i)},Hh=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t);function PS(n){let e=c.fin,t=e.t,i=c.player,s=S1[Ke.vehicle],r=1.06,a=e.yaw,o=Math.cos(a),l=Math.sin(a),u=i.x,f=-12,p=e.v/e.v0,d=i.lift*5.4,h=(Ce,ge,Ve)=>{let ft=Ve*r+2,ne=Ce*r;return[u+ne*o+ft*l,ge*r,f-ne*l+ft*o]},x=h(0,0,0),_=Math.sin(Ot((t-.15)/2.4,0,1)*Math.PI)*.085+(t>2.2?Math.exp(-(t-2.2)*5)*Math.sin((t-2.2)*22)*.03:0)-.025*Hi(t,2.6,.3)*(1-Hi(t,3.1,.3));de("p_"+Ke.vehicle,x[0],d,x[2],r,a,Ke.paint,0,_);let g=h(0,s.c[0],s.c[1]);if(de("canon",g[0],g[1]+d,g[2],1,a,null,0,_),dr.put(u,.035,f,3.1,a,null,0,0,1,5.2),Ke.lights>.15)for(let Ce of[-1,1]){let ge=h(Ce*.62,.68,-3.45);Nt.put(ge[0],ge[1],ge[2],2.6*Ke.lights,0,ht.setRGB(.9,.82,.6))}if(e.v>2.5&&t>.3)for(let Ce=0;Ce<4;Ce++){let ge=h(Ce%2?.74:-.74,0,Ce<2?-.7:-2.8),Ve={x:ge[0],s:c.pos-ge[2]},ft=Pp[Ce];if(ft){let ne=Ve.x-ft.x,oe=Ve.s-ft.s,ce=Math.hypot(ne,oe);if(ce<.4)continue;ce<6&&(Cl.push({x:ft.x,s:ft.s,a:Math.atan2(-ne,oe),l:ce+.05}),Cl.length>256&&Cl.shift())}Pp[Ce]=Ve}for(let Ce of Cl)de("trace",Ce.x,.024,cs(Ce.s),1,Ce.a,null,0,0,1,Ce.l);if(t<2.5)return;let m=Hi(t,2.62,.6),v=Hi(t,3.05,.5),E=Hi(t,3.4,.5),b=Hi(t,3.85,.4),S=Hi(t,2.42,.22)-Hi(t,3.28,.14);if(s.h&&t<3.5){let Ce=h(-.955,0,s.h);de("portiere",Ce[0],0,Ce[2],r,a-S*1.15,Ke.paint)}let w=t<5?0:(t-5)%5/5,C=w<.07?w/.07:w<.27?1:w<.36?1-(w-.27)/.09:0,y=C*C*(3-2*C),R=Math.sin(t*1.7)*.006,P=h(-.2+(s.g[0]+.2)*m,0,s.g[1]),L=1.12,O=.6+.4*m,B=1.05+(.16-1.05)*v,D=.12*E,U=Math.cos(D),q=Math.sin(D),V=Math.cos(B),Q=Math.sin(B),Y=(Ce,ge,Ve)=>{Ce*=L,ge=(ge+R)*L*O,Ve*=L;let ft=Ce*U-ge*q,ne=Ce*q+ge*U;return[P[0]+ft*V+Ve*Q,ne,P[2]-ft*Q+Ve*V]};de("baraki",P[0],R,P[2],L,B,null,0,D,L*O),dr.put(P[0],.036,P[2],1.5,0,null,0,0,1,1.3);let ee=Y(0,1.42,0);de("barakihead",ee[0],ee[1],ee[2],L,B+(1-y)*Math.sin(t*.8)*.3*E,null,-.42*y+(1-y)*Math.sin(t*1.1)*.05,D*.4);let te=Hh(Y(-.38,1.06,.02),h(s.e[0],s.e[1],s.e[2]),E),ke=Hh(Y(-.34,.8,.12),h(s.e[0]+.3,s.e[1]+.05,s.e[2]-.12),E);ur(Y(-.29,1.33,0),te),ur(te,ke);let Pe=[.36,.82,.16],_t=[.2,1.1,.36],bt=[.04,1.48,.31],ct=Hh(Hh(Pe,_t,b),bt,y),Z=t>4.05&&t<4.3?Math.sin(t*90)*.012:0,se=Y(ct[0]+Z,ct[1],ct[2]),ve=Y((.29+ct[0])/2+.15,(1.33+ct[1])/2-.1-.05*y,ct[2]/2+.02);ur(Y(.29,1.33,0),ve),ur(ve,se),Br=Y(ct[0]+Z,ct[1]-.06,ct[2]+.05),de("can",Br[0],Br[1],Br[2],1.15,B,null,-1.35*y)}function LS(n,e){let t=c.player,i="p_"+Ke.vehicle;c.mode==="dying"?Bh=Math.min(1,Bh+n*1.4):Bh=0;let s=t.inv>0&&c.star<=0&&Math.floor(gt*14)%2===0&&c.mode==="play",r=t.lift*5.4+Math.sin(gt*4)*.16*t.lift,a=Math.sin(Ot(t.hop,0,1)*Math.PI)*.75,o=c.mode==="play"||c.mode==="title"?Math.sin(gt*47)*.012+Math.sin(gt*13.3)*.012:0,l=-Ot((t.vx||0)*.026,-.36,.36)+Bh*1.9+(c.lock>0?Math.sin(gt*16)*.4*c.lock:0),u=Ot((t.vx||0)*.012,-.17,.17),f=-t.lift*.1+a*.18+(c.drag>0?-.05*c.drag:0);s||de(i,t.x,r+a+o+(Ke.vehicle==="cuistax"?.04:0),-10,1.06,l,c.star>0?ht.setHSL(.125,1,.58+.16*Math.sin(gt*19)).clone():Ke.paint,f,u);let p=1-t.lift*.55;if(dr.put(t.x,.035,-10-1.8,3*p,l,null,0,0,1,5*p),e)return;if(!s&&(or(t.x,-10+.1,Ke.vehicle==="titine"?.6:.7,.74+r+a,!1,c.drag>.2||(c.brakeT||0)>0),t.lift>.1))for(let h of[-1,1])Nt.put(t.x+h*.42,.5+r,-10+.5,2.4+Math.random()*.9,0,ht.setRGB(1.3,.6,.2)),Nt.put(t.x+h*.42,.3+r,-10+1.3,1.6+Math.random(),0,ht.setRGB(.9,.3,.1)),Math.random()<n*30&&Kt(t.x+h*.42,.3+r,9,"spark",1);let d=c.boss;if(d&&!s){let h=S1[Ke.vehicle].c,x=Ot((d.t-.35)/.45,0,1),_=x<1?x*(1+.5*Math.sin(x*Math.PI)):1;if(_>0&&de("canon",t.x,r+a+o+h[0]*1.06,-10+h[1]*1.06+c.recul*.24,_,l,null,f+c.recul*.07,u),c.recul>.45){let g=c.recul;Nt.put(t.x,r+h[0]*1.06+.8,-10+h[1]*1.06-1.5,4*g,0,ht.setRGB(1.2*g,.8*g,.3*g))}}AS(n,t.x,r),(c.mayo>0||c.ravito)&&Nt.put(t.x,1+r,-10-1.4,8.5,0,ht.setRGB(.42,.38,.2)),c.gear===2&&c.mode==="play"&&!c.fly&&Math.random()<n*8&&Kt(t.x+ue(-.6,.6),.15,10-.5,qt.wet?"spray":"dust",1)}St("theme",Bp);St("burst",Kt);St("hen",(n,e)=>{Ll.push({x:n,z:-e,t:0}),Kt(n,1,e,"feather",22)});St("odin",()=>{let n=c.player.x;for(let e=0;e<9;e++)zl(n+ue(-11,11),0,-10-ue(0,26),ue(24,36),ue(5,8),ue(-.15,.15),.24);Kt(n,1.5,12,"gold",40)});St("strike",(n,e)=>{zl(n,0,-e,18,5,ue(-.12,.12),.24),zl(n,0,-e,15,4,ue(-.3,.3),.16)});St("boum",(n,e,t,i)=>Nl.push({x:n,y:e,z:-t,k:i,t:0}));St("mousse",()=>Kt(Br[0],Br[1]+.16,-Br[2],"mousse",26));St("reset",()=>{Nl.length=0,Cl.length=Pp.length=0,Za.length=0,fr.length=0,Ll.length=0,yn.x=0});St("dying",()=>{Kt(c.player.x,1.2,12,"smoke",24),Kt(c.player.x,1.2,12,"glass",24)});St("checkpoint",()=>{Kt(-4,7,24,"confetti",24),Kt(4,7,24,"confetti",24)});function NS(n,e=192,t={}){let i=new Sa,s=yp(n);s.computeBoundingBox();let r=s.boundingBox,a=r.getCenter(new N),o=r.getSize(new N),l=new Ea(s,Ul,1);l.setMatrixAt(0,new At().makeRotationY(t.ry===void 0?.6:t.ry).multiply(new At().makeTranslation(-a.x,-a.y,-a.z))),l.setColorAt(0,new Je(t.color||"#ffffff")),l.frustumCulled=!1,i.add(l),i.add(new Ia("#ffffff","#9a8f86",2.4));let u=new Pa("#fff4de",3);u.position.set(-2,4,4),i.add(u);let f=(t.r||.5*Math.hypot(o.x,o.y,o.z))*1.02,p=new Ys(-f,f,f,-f,.1,100),d=t.el===void 0?.32:t.el;p.position.set(0,Math.sin(d)*30,Math.cos(d)*30);let h=[ri.w,Vi.value.y,Vi.value.w,{...ri}];Object.assign(ri,{x:0,y:0,z:0,w:0});let x={...hr};Object.assign(hr,{x:1,y:1,z:1}),l.position.z=-10,p.position.z+=-10,p.lookAt(0,0,-10),Vi.value.y=0,Vi.value.w=0;let _=ja.value.clone();ja.value.set(-.4,.7,.5).normalize();let g=$a.value.clone(),m=Ya.value.clone();$a.value.set("#bcd9f2"),Ya.value.set("#6b6258");let v=fn,E=dn;$t.setPixelRatio(1),$t.setSize(e,e,!1),$t.setClearColor(0,0);let b=document.createElement("canvas");b.width=b.height=e;let S=new Gn(e,e,{samples:4});$t.setRenderTarget(S),$t.clear(),$t.render(i,p);let w=new Uint8Array(e*e*4);$t.readRenderTargetPixels(S,0,0,e,e,w),$t.setRenderTarget(null),S.dispose();let C=new ImageData(e,e),y=R=>(R=R/255*1.02,255*(R<=.0031308?R*12.92:1.055*Math.pow(R,1/2.4)-.055));for(let R=0;R<e;R++)for(let P=0;P<e;P++){let L=(R*e+P)*4,O=((e-1-R)*e+P)*4,B=w[O+3];for(let D=0;D<3;D++)C.data[L+D]=y(B?Math.min(255,w[O+D]*255/B):0);C.data[L+3]=B}return b.getContext("2d").putImageData(C,0,0),Object.assign(ri,h[3]),Object.assign(hr,x),Vi.value.y=h[1],Vi.value.w=h[2],ja.value.copy(_),$a.value.copy(g),Ya.value.copy(m),fn=v,dn=E,Ja(),b}var DS={get cam(){return Ct},get R3(){return $t},camS:yn,parts:fr,get info(){return{lvlQ:Dn,dpr:Tp,calls:$t.info.render.calls,tris:$t.info.render.triangles}}},Sl=new N;function Vp(n,e,t){if(!$t)return[0,0];let i=t-c.pos-10;return Sl.set(n,e,-(t-c.pos)),Sl.x+=Np*(Math.sin(ri.x+i*Gr)-Math.sin(ri.x)-i*Gr*hr.x),Sl.project(Ct),[(Sl.x*.5+.5)*fn,(-Sl.y*.5+.5)*dn]}var Wp=()=>qt.g,Xp=()=>Yr[c.theme].grass;var Em={};Kl(Em,{L:()=>H,MAIL:()=>H1,SITE:()=>V1,VERSION:()=>G1,WHO:()=>nm,applyCar:()=>Yl,brP:()=>QS,dev:()=>eE,hudShot:()=>KS,loop:()=>Mm,opaque:()=>HS,pause:()=>vr,preload:()=>K1,setLang:()=>ff,start:()=>Sm,step:()=>sx,toast:()=>fs});var Qh={};Kl(Qh,{D:()=>Sn,endlessOpen:()=>Kh,load:()=>$p,nStars:()=>Jh,open:()=>hs,save:()=>Xn,starKey:()=>Zh,starsOf:()=>us,totalStars:()=>Bl,wipe:()=>Yp});var E1="br2",qp=()=>({v:2,lang:null,music:.7,sound:.9,vib:!0,quality:"auto",calm:!1,buttons:!1,tut:!1,cubs:0,best:0,bestEndless:0,stars:{},score:{},cars:["titine"],car:"titine",paint:{},folk:[],words:[],seenStorm:!1}),Sn=qp();function $p(){try{let n=JSON.parse(localStorage.getItem(E1)||"null");n&&n.v===2?Sn={...qp(),...n}:(Sn.best=+(localStorage.getItem("br_best")||0)||0,localStorage.getItem("br_vib")==="0"&&(Sn.vib=!1))}catch{}mi.some(n=>n.id===Sn.car)||(Sn.car="titine")}function Xn(){try{localStorage.setItem(E1,JSON.stringify(Sn))}catch{}}function Yp(){let n={lang:Sn.lang,music:Sn.music,sound:Sn.sound,vib:Sn.vib,quality:Sn.quality,calm:Sn.calm,buttons:Sn.buttons};Sn={...qp(),...n},Xn()}var Zh=(n,e)=>e+"-"+n,us=(n,e)=>Sn.stars[Zh(n,e)]||[0,0,0],Jh=n=>n[0]+n[1]+n[2],Bl=()=>Object.values(Sn.stars).reduce((n,e)=>n+Jh(e),0),hs=(n,e)=>e===0?n===0||us(n-1,0)[0]>0:us(Fn.length-1,0)[0]>0&&(n===0||us(n-1,1)[0]>0),Kh=()=>us(2,0)[0]>0;var ef={route:60,boss:21.3333,kermesse:18.9474,accueil:30},wt,Gl,tf,Qa,Wr,Ka,nf={},pr=null,Kp=null,sf,eo={m:.7,f:.9},A1=1,lt={},w1=0,jp=0;function mr(){if(!wt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;wt=new n({latencyHint:"interactive"}),US()}wt.state!=="running"&&wt.resume().catch(()=>{})}function em(){wt&&wt.suspend().catch(()=>{})}function rf(){wt&&wt.resume().catch(()=>{})}function Hl(n,e){if(eo={m:n,f:e},!wt)return;let t=wt.currentTime;tf.gain.setTargetAtTime(n*n*.5*A1,t,.08),Qa.gain.setTargetAtTime(e*e*.9,t,.05),Wr.gain.setTargetAtTime(e*e*.9,t,.05)}function gr(n){A1=n?.4:1,wt&&(Hl(eo.m,eo.f),Ka.frequency.setTargetAtTime(n?700:19e3,wt.currentTime,.12))}function US(){let n=wt,e=n.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=6,e.connect(n.destination),Gl=n.createGain(),Gl.connect(e),Ka=n.createBiquadFilter(),Ka.type="lowpass",Ka.frequency.value=19e3,Ka.connect(Gl),tf=n.createGain(),tf.connect(Ka),Qa=n.createGain(),Qa.connect(Gl),Wr=n.createGain(),Wr.connect(Gl),Hl(eo.m,eo.f),sf=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let t=sf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;OS();for(let i of["accueil","route","gagne","perdu","kermesse","boss"])kS(i);document.addEventListener("visibilitychange",()=>document.hidden?em():rf())}async function kS(n){try{let e=await fetch("audio/"+n+".mp3"),t=await e.arrayBuffer();nf[n]=await wt.decodeAudioData(t),Kp===n&&pn(n,!0)}catch{}}function pn(n,e){if(Kp===n&&!e||(Kp=n,!wt))return;let t=wt.currentTime;if(pr&&(pr.n!==n||!n)){let r=pr;pr=null,r.g.gain.cancelScheduledValues(t),r.g.gain.setTargetAtTime(0,t,.16),r.s.stop(t+1.2)}if(!n||!nf[n]||pr)return;let i=wt.createBufferSource(),s=wt.createGain();i.buffer=nf[n],ef[n]&&(i.loop=!0,i.loopStart=.3,i.loopEnd=.3+ef[n]),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(1,t+(ef[n]?.5:.03)),i.connect(s).connect(tf),i.start(t,ef[n]?.3:0),pr={n,s:i,g:s}}function Fe(n,e,t={}){let i=wt.currentTime+(t.t||0),s=wt.createOscillator(),r=wt.createGain();s.type=t.type||"sine",s.frequency.setValueAtTime(n,i),t.to&&s.frequency.exponentialRampToValueAtTime(t.to,i+e*(t.k||1));let a=t.v===void 0?.3:t.v;r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(a,i+(t.a||.005)),t.hold&&r.gain.setValueAtTime(a,i+e*.7),r.gain.exponentialRampToValueAtTime(1e-4,i+e);let o=s;if(t.lp){let l=wt.createBiquadFilter();l.type="lowpass",l.frequency.value=t.lp,o.connect(l),o=l}if(o.connect(r),t.pan&&wt.createStereoPanner){let l=wt.createStereoPanner();l.pan.value=t.pan,r.connect(l).connect(Qa)}else r.connect(Qa);return s.start(i),s.stop(i+e+.05),s}function xt(n,e={}){let t=wt.currentTime+(e.t||0),i=wt.createBufferSource(),s=wt.createGain(),r=wt.createBiquadFilter();i.buffer=sf,i.loop=!0,r.type=e.type||"bandpass",r.Q.value=e.q||.8,r.frequency.setValueAtTime(e.f||1e3,t),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,t+n);let a=e.v===void 0?.3:e.v;s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(a,t+(e.a||.004)),s.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(r).connect(s).connect(Qa),i.start(t,Math.random()*1.5),i.stop(t+n+.05)}var FS=[0,2,4,7,9,12,14,16,19,21,24],Qp={coin(){let n=performance.now();jp=n-w1<520?Math.min(jp+1,10):0,w1=n;let e=587*Math.pow(2,FS[jp]/12);Fe(e*.5,.07,{type:"triangle",v:.2,to:e}),Fe(e,.16,{v:.22,t:.03}),Fe(e*2,.1,{v:.07,t:.035})},power(){[0,4,7,12,16].forEach((n,e)=>Fe(523*Math.pow(2,n/12),.22,{type:"triangle",v:.2,t:e*.055})),xt(.35,{f:5e3,to:9e3,v:.05})},lane(n){if(xt(.13,{f:900,to:2200,v:.07,q:1.5}),n)for(let e=0;e<4;e++)xt(.03,{f:180,v:.35,t:.05+e*.045,q:2})},gear(n){xt(.05,{f:1400,v:.16}),Fe([150,200,260][n],.14,{type:"sawtooth",v:.1,to:[110,260,380][n],lp:900}),n===2&&xt(.4,{f:700,to:3200,v:.09,a:.08})},crash(n=1){xt(.5*n+.1,{f:900,to:220,v:.7*n,q:.5}),xt(.22,{f:3800,to:1600,v:.35*n,q:.7}),Fe(110,.34,{type:"square",to:38,v:.35*n,lp:600});for(let e=0;e<6;e++)Fe(1200+Math.random()*3200,.12,{type:"triangle",v:.05*n,t:.05+Math.random()*.3})},thump(n=1){Fe(130,.2,{to:42,v:.6*n}),xt(.09,{f:320,v:.4*n}),Fe(90,.16,{to:40,v:.35*n,t:.13}),n>=1&&Qp.hen()},hen(){[0,.11,.2].forEach((n,e)=>{Fe(620+e*90,.09,{type:"sawtooth",to:880+e*180,v:.16,t:n+.08,lp:2600})}),Fe(760,.42,{type:"sawtooth",to:1250,k:.35,v:.2,t:.36,lp:3e3}),Fe(1180,.2,{type:"sawtooth",to:620,v:.13,t:.62,lp:2600})},shield(){Fe(330,.3,{type:"triangle",to:990,v:.25}),xt(.35,{f:2600,v:.2,q:3}),[0,5,9].forEach((n,e)=>Fe(660*Math.pow(2,n/12),.3,{v:.12,t:.05+e*.05}))},storm(){xt(.9,{f:400,to:4200,v:.5,a:.15,q:.6});for(let n=0;n<12;n++)Fe(300+Math.random()*900,.1,{type:"square",v:.07,t:n*.05,lp:2e3});Fe(70,.7,{to:180,v:.4})},rocket(){xt(1.5,{f:260,to:1900,v:.5,a:.12,q:.5}),Fe(80,1.2,{type:"sawtooth",to:420,v:.18,lp:900})},land(){Fe(120,.22,{to:45,v:.5}),xt(.16,{f:700,v:.3}),xt(.3,{f:2400,v:.12,t:.05})},near(){xt(.22,{f:1500,to:4200,v:.16,q:1.2}),Fe(988,.1,{type:"triangle",v:.16,t:.03}),Fe(1480,.16,{type:"triangle",v:.16,t:.09})},mult(n){let e=440*Math.pow(2,n*2/12);[0,7,12].forEach((t,i)=>Fe(e*Math.pow(2,t/12),.2,{type:"square",v:.07,t:i*.06,lp:3200}))},checkpoint(){[0,4,7,12].forEach((n,e)=>{Fe(392*Math.pow(2,n/12),.3,{type:"sawtooth",v:.12,t:e*.08,lp:2400})}),xt(.8,{f:6e3,v:.06,t:.2})},good(){Fe(659,.12,{type:"triangle",v:.22}),Fe(988,.22,{type:"triangle",v:.22,t:.09})},bad(){Fe(220,.18,{type:"square",v:.14,lp:1200}),Fe(165,.3,{type:"square",v:.14,t:.14,lp:1e3})},radar(){Fe(1760,.06,{type:"square",v:.09,lp:4e3})},shutter(){xt(.03,{f:4500,v:.6}),xt(.05,{f:2500,v:.4,t:.07}),Fe(3e3,.3,{v:.05,to:6e3})},horn(){for(let n of[349,440])Fe(n,.45,{type:"sawtooth",v:.13,hold:1,lp:1800})},horn2(){for(let n of[0,.2,.4])for(let e of[415,523])Fe(e,.13,{type:"sawtooth",v:.13,t:n,hold:1,lp:2400})},whoosh(){xt(.8,{f:300,to:1800,v:.35,a:.3,q:.8}),Fe(180,.8,{type:"sawtooth",to:90,v:.12,lp:900})},grease(){Fe(300,.2,{to:90,v:.3}),xt(.28,{f:700,to:260,v:.42,q:1.6,type:"lowpass"});for(let n=0;n<9;n++)xt(.05,{f:3200+Math.random()*3800,v:.13,t:.1+n*.055,q:3})},zap(n=1){xt(.09,{f:5200,to:2200,v:.16*n,q:1.2}),Fe(1900+Math.random()*900,.07,{type:"sawtooth",to:240,v:.05*n})},thunder(){xt(.12,{f:4200,to:1500,v:.55,q:.5}),xt(2.1,{f:420,to:55,v:.95,q:.5,type:"lowpass",a:.03}),Fe(74,1.5,{to:30,v:.5});for(let n=0;n<6;n++)xt(.3,{f:300,to:80,v:.4,t:.25+n*.2,type:"lowpass"});[0,7,12].forEach(n=>Fe(147*Math.pow(2,n/12),1.3,{type:"sawtooth",v:.07,a:.05,hold:1,lp:1500}))},boar(){for(let n=0;n<3;n++)Fe(120+n*12,.15,{type:"sawtooth",to:70,v:.35,t:n*.17,lp:620})},skid(){xt(.6,{f:2600,to:1500,v:.24,q:6}),Fe(1500,.5,{type:"sawtooth",to:900,v:.05})},smash(){xt(.25,{f:1400,to:400,v:.4}),Fe(200,.15,{type:"square",to:70,v:.2,lp:900}),Fe(1320,.15,{type:"triangle",v:.12})},sprint(){[0,0,7].forEach((n,e)=>Fe(523*Math.pow(2,n/12),e===2?.4:.12,{type:"sawtooth",v:.14,t:e*.14,lp:2600}))},beep(){Fe(1100,.11,{type:"square",v:.14,lp:3e3})},drop(){Fe(500,.16,{to:140,v:.18})},bosshit(){Fe(170,.4,{type:"square",to:60,v:.35,lp:900}),xt(.35,{f:1800,to:500,v:.4});for(let n of[523,1174,1700])Fe(n,.4,{type:"triangle",v:.09})},canon(){Fe(210,.16,{to:62,v:.5}),xt(.1,{f:900,to:300,v:.42,q:.7}),Fe(620,.09,{type:"triangle",to:1240,v:.1,t:.02})},derape(){xt(2,{f:2700,to:1300,v:.34,q:7,a:.05}),xt(1.9,{f:900,to:500,v:.2,q:2,a:.1}),Fe(1650,1.8,{type:"sawtooth",to:820,v:.055,a:.08})},porte(n){xt(.07,{f:n?420:1500,v:n?.6:.3}),Fe(n?120:340,.12,{to:n?55:220,v:n?.5:.16}),n||Fe(700,.25,{type:"sawtooth",to:980,v:.03,t:.05,lp:1800})},canette(){xt(.03,{f:3800,v:.6}),Fe(1500,.04,{type:"square",to:2600,v:.12}),xt(.85,{f:7200,to:4200,v:.42,q:.6,t:.04,a:.01}),xt(.3,{f:2600,to:1200,v:.16,t:.05})},glou(){for(let n=0;n<4;n++)Fe(230+n*18,.13,{to:420+n*22,v:.24,t:n*.2})},bossroar(){Fe(70,1.5,{type:"sawtooth",to:48,v:.5,a:.1,lp:500}),Fe(93,1.5,{type:"square",to:60,v:.25,a:.15,lp:420}),xt(1.4,{f:240,v:.4,a:.2});for(let n of[0,.5,1])Fe(1e3,.22,{type:"square",v:.07,t:n,lp:3e3})},boom(n=1){n=Math.min(1.2,n),xt(1.6,{f:500,to:60,v:.9*n,q:.4,type:"lowpass"}),Fe(90,1.1,{to:28,v:.7*n});for(let e=0;e<10;e++)Fe(700+Math.random()*2600,.3,{type:"triangle",v:.05,t:.1+Math.random()*.9})},siren(){},star(){Fe(1047,.1,{type:"triangle",v:.2}),Fe(1568,.35,{type:"triangle",v:.24,t:.08}),xt(.4,{f:7e3,v:.08,t:.05})},tap(){xt(.03,{f:2200,v:.14}),Fe(740,.05,{type:"triangle",v:.1})},buy(){[0,4,7,11,12].forEach((n,e)=>Fe(523*Math.pow(2,n/12),.25,{type:"triangle",v:.18,t:e*.07})),xt(.12,{f:6e3,v:.2}),xt(.12,{f:7500,v:.2,t:.1})},no(){Fe(196,.2,{type:"square",v:.13,lp:900})},bell(){for(let n of[0,.16])Fe(2093,.4,{v:.14,t:n}),Fe(4186*1.01,.25,{v:.05,t:n})}};function cn(n,e){!wt||wt.state!=="running"||eo.f<=0||!Qp[n]||Qp[n](e)}function OS(){let n=wt,e=(r,a,o)=>{let l=n.createOscillator();return l.type=r,l.frequency.value=a,l.connect(o),l.start(),l},t=(r,a)=>{let o=n.createGain();return o.gain.value=r,o.connect(a),o},i=(r,a,o,l)=>{let u=n.createBiquadFilter();return u.type=r,u.frequency.value=a,u.Q.value=o,u.connect(l),u};lt.g=t(0,Wr),lt.lp=i("lowpass",420,1.2,lt.g),lt.am=t(.6,lt.lp),lt.o1=e("sawtooth",50,lt.am),lt.g2=t(.45,lt.lp),lt.o2=e("square",25,lt.g2),lt.lfoG=t(.35,lt.am.gain),lt.lfo=e("sine",25,lt.lfoG),lt.wg=t(0,Wr),lt.wo=e("sine",600,lt.wg);let s=(r,a,o)=>{let l=t(0,Wr),u=i(o,r,a,l),f=n.createBufferSource();return f.buffer=sf,f.loop=!0,f.connect(u),f.start(),{g:l,b:u}};lt.road=s(500,.5,"lowpass"),lt.rain=s(3200,.4,"bandpass"),lt.jet=s(700,.5,"lowpass"),lt.sg=t(0,Wr),lt.slp=i("lowpass",1800,.7,lt.sg),lt.so=e("triangle",440,t(.8,lt.slp)),lt.so2=e("square",440,t(.14,lt.slp))}var T1={titine:[46,1,420],camion:[36,1.1,380],break:[42,.9,400],cuistax:[0,0,0],tracteur:[24,1.5,300],roadstar:[0,0,0]},Zp=3,Jp=0;function R1(n,e,t,i){if(!wt||wt.state!=="running")return;let s=wt.currentTime,r=n.mode==="play",a=r?Ai()/30:0,o=(x,_,g=.06)=>x.setTargetAtTime(_,s,g),[l,u,f]=T1[t]||T1.titine,p=n.fly>0,d=l*(1+a*.95+[0,.18,.45][n.gear||0])*(1+Math.min(.12,Math.abs(n.player.vx||0)*.01));o(lt.g.gain,r&&u&&!p?.085*u:0,.1),l&&(o(lt.o1.frequency,d),o(lt.o2.frequency,d/2),o(lt.lfo.frequency,d/2),o(lt.lp.frequency,f+a*420+(n.gear===2?260:0))),o(lt.wg.gain,r&&t==="roadstar"&&!p?.022:0,.1),o(lt.wo.frequency,380+a*620),o(lt.road.g.gain,r&&!p?.03+.045*a:0,.1),o(lt.road.b.frequency,260+a*420+(n.player.lane===3?700:0)),o(lt.rain.g.gain,i&&(r||n.mode==="title")&&!n.tunnel?.035:0,.3),o(lt.jet.g.gain,p&&r?.3:0,.1),o(lt.jet.b.frequency,p?900:300);let h=r&&n.amb;if(h){let x=h.warn>0?14+h.warn*22:Math.abs(h.s-n.pos-10);o(lt.sg.gain,.16/(1+x*x*.0022),.08);let _=Math.floor(n.t/.55)%2,g=h.passed?.93:1.05;o(lt.so.frequency,(_?587:440)*g,.012),o(lt.so2.frequency,(_?587:440)*g,.012)}else o(lt.sg.gain,0,.15);r&&n.star>0&&(Jp-=e,Jp<=0&&(Jp=.12+Math.random()*.3,cn("zap",.6+Math.random()*.6))),r&&t==="cuistax"&&(Zp-=e,Zp<=0&&(Zp=5+Math.random()*7,cn("bell")))}St("sfx",cn);St("boss",n=>{n==="start"&&cn("bossroar")});St("dying",()=>{cn("crash",1)});St("strike",()=>cn("zap",2));var C1=()=>wt?{ctx:wt.state,musiques:Object.keys(nf),en_cours:pr&&pr.n}:null;var af={code:"fr",label:"Fran\xE7ais",ui:{tagline:"Survis aux autoroutes belges",play:"Jouer",cont:"Continuer",map:"\xC9tapes",garage:"Garage",album:"Album",settings:"R\xE9glages",back:"Retour",close:"Fermer",ok:"Compris",pause:"Pause sur l\u2019aire",resume:"Reprendre la route",restart:"Recommencer",quit:"Quitter vers les \xE9tapes",next:"\xC9tape suivante",again:"Rejouer",toMap:"Voir les \xE9tapes",bonusGo:"Vers le bonus",home:"Accueil",score:"Score",best:"Record",cub:"Cuberdons",stars:"\xC9toiles",distance:"Distance",newBest:"Nouveau record !",earned:"Gagn\xE9",total:"Total",near:"Ric-rac",crash:"Accrochages",over:"En panne !",overSub:"La d\xE9panneuse arrive. Dans deux heures.",contFree:"R\xE9parer et continuer",contOnce:"Une fois par \xE9tape",giveUp:"Rentrer en train",done:"\xC9tape boucl\xE9e !",border:"Fronti\xE8re franchie !",bonusDone:"Bonus termin\xE9 !",final:"Tu as travers\xE9 la Belgique !",finalSub:"Et la voiture roule encore. Le Tour 2 est ouvert : m\xEAmes routes, moins de piti\xE9.",locked:"Bloqu\xE9",needStage:"Termine l\u2019\xE9tape pr\xE9c\xE9dente",needEndless:"Termine l\u2019\xE9tape 3 pour l\u2019ouvrir",endless:"Ring sans fin",endlessSub:"Roule jusqu\u2019\xE0 la panne. Un tunnel m\xE8ne d\u2019une r\xE9gion \xE0 l\u2019autre.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Termine les six \xE9tapes du Tour 1",stage:"\xC9tape",region:"R\xE9gion",buy:"Acheter",use:"Conduire",used:"Au volant",color:"Couleur",missing:"Il te manque {n} cuberdons",notEnough:"Pas assez de cuberdons",albumFolk:"Folklore",albumWords:"Lexique belge",folkHint:"\xC0 croiser sur un pont",wordHint:"Mot \xE0 d\xE9couvrir",newWord:"Nouveau mot",newFolk:"Ajout\xE9 \xE0 l\u2019album",newCar:"Au garage !",language:"Langue",music:"Musique",sounds:"Bruitages",vibration:"Vibrations",quality:"Image",qAuto:"Auto",qLow:"L\xE9g\xE8re",qMedium:"Moyenne",qHigh:"Belle",calm:"Effets doux",calmSub:"Moins de secousses et pas de flash",buttons:"Boutons \xE0 l\u2019\xE9cran",buttonsSub:"En plus des gliss\xE9s",tutorial:"Revoir le tutoriel",reset:"Effacer ma progression",resetAsk:"Tout effacer ? \xC9toiles, garage et album repartent \xE0 z\xE9ro.",yes:"Oui, effacer",no:"Non",on:"Oui",off:"Non",about:"\xC0 propos",privacy:"Confidentialit\xE9",editor:"\xC9diteur et contact",country:"Belgique",creditsT:"Cr\xE9dits",privacyLink:"Lire la politique compl\xE8te",version:"Version",aboutText:"Belgian Roads est un jeu humoristique et ind\xE9pendant. Il n\u2019est li\xE9 \xE0 aucune administration, aucune marque et aucune ville. Les travaux, eux, sont malheureusement r\xE9els.",credits:"Id\xE9e, musique et direction : {who}. Programmation et mod\xE8les 3D : Claude (Anthropic). Police Overpass, sous licence SIL OFL. Moteur three.js, sous licence MIT. Banque de sons FluidR3, sous licence MIT.",privacyText:"Le jeu ne collecte aucune donn\xE9e. Pas de compte, pas de publicit\xE9, pas de suivi. Ta progression reste sur cet appareil.",howto:"Mode d\u2019emploi",objects:"\xC0 ramasser",dangers:"\xC0 \xE9viter",beer:"Au volant, c\u2019est z\xE9ro alcool. Lui, il ne conduit pas.",storm:"Temp\xEAte de frites",rocket:"Fus\xE9e",swipe:"Glisse sur l\u2019\xE9cran",loading:"On sort la voiture du garage\u2026",webgl:"Ton appareil ne peut pas afficher la 3D du jeu.",kmh:"km/h",gears:["P\xE9p\xE8re","Normal","\xC0 fond"],mirror:"R\xE9tro",stars3:"Trois \xE9toiles !",bonusEarn:"{n} {item} ramass\xE9s",leg:"R\xE9gion {n}",shake:"",resumeIn:"Pr\xEAt ?"},tut:{right:"Glisse vers la droite pour changer de bande",left:"Et vers la gauche",up:"Glisse vers le haut pour acc\xE9l\xE9rer",down:"Et vers le bas pour ralentir",cub:"Ramasse les cuberdons : c\u2019est ta monnaie",done:"C\u2019est tout ! Bonne route, et courage."},levels:{bxl:{name:"Le Ring de Bruxelles",from:"Bruxelles",to:"Ring Ouest",mid:["Zaventem","Uccle"],sub:"Aube sur la capitale"},mons:{name:"Plein soleil sur le Hainaut",from:"Ring",to:"Mons",mid:["Hal","Soignies"],sub:"Des travaux et des g\xE9ants"},val:{name:"Cap sur la France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Heure dor\xE9e, fronti\xE8re au bout"},liege:{name:"La drache de Li\xE8ge",from:"Li\xE8ge",to:"Aix-la-Chapelle",mid:["Herstal","Welkenraedt"],sub:"Essuie-glaces en vitesse max"},ard:{name:"Nuit d\u2019Ardenne",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Sangliers, verglas, brouillard"},anv:{name:"Le Chantier \xC9ternel",from:"Anvers",to:"Breda",mid:["Brecht","Meer"],sub:"Il t\u2019attend avant la fronti\xE8re"},ring:{name:"Ring sans fin",to:"nulle part"}},bonus:{fr:{name:"P\xE9ages de France",sub:"Prends la barri\xE8re verte, ramasse les croissants",item:"croissants"},de:{name:"Autobahn sans limite",sub:"300 km/h, et un max de bretzels",item:"bretzels"},lux:{name:"Le plein au Luxembourg",sub:"Ramasse les jerrycans avant la pompe",item:"jerrycans"},nl:{name:"Piste cyclable hollandaise",sub:"\xC9vite les v\xE9los, ramasse les stroopwafels",item:"stroopwafels"}},obj:{finish:"Arriver au bout",cub:"Ramasser {n} cuberdons",crash:["Aucun accrochage","1 accrochage maximum","2 accrochages maximum"],amb:"Laisser passer {n} ambulances",holes:"\xC9viter tous les nids-de-poule",near:"R\xE9ussir {n} ric-rac",flash:"Ne pas se faire flasher",fast:"Rouler {n} m \xE0 fond",mult:"Atteindre le multiplicateur \xD7{n}"},veh:{titine:{n:"La Titine",d:"Trois couches de peinture, z\xE9ro airbag, un c\u0153ur \xE9norme.",p:"Fiable. Enfin, presque."},camion:{n:"La friterie ambulante",d:"Elle sent bon \xE0 deux kilom\xE8tres.",p:"Part avec un cornet et en trouve plus"},break:{n:"Le break des vacances",d:"La c\xF4te, le chien, et trop de valises.",p:"Une vie de plus"},cuistax:{n:"Le cuistax",d:"Emprunt\xE9 \xE0 la digue. On le rendra lundi.",p:"Attire les cuberdons"},tracteur:{n:"Le tracteur du tonton",d:"Il roule partout, surtout o\xF9 il ne faut pas.",p:"Insensible aux nids-de-poule"},roadstar:{n:"La Roadstar",d:"Un cabriolet avec des fus\xE9es. Pourquoi pas.",p:"Part avec une fus\xE9e, vole plus longtemps"}},items:{cub:["Cuberdon","La monnaie du jeu"],frite:["Cornet de frites","Un bouclier. \xC0 trois : temp\xEAte !"],roadstar:["Fus\xE9e","S\u2019envole au-dessus du trafic"],gaufre:["Gaufre","Des points, avec de la chantilly"],praline:["Praline","Mode ODIN : cinq secondes invincible"],speculoos:["Speculoos","Ralentit le temps jusqu\u2019au prochain choc"],pistolet:["Pistolet fourr\xE9","Rend une vie"],mayo:["Mayonnaise","Attire tout jusqu\u2019au prochain choc"],graisse:["Graisse de friture","L\xE2che-la quand un chauffard te colle : il part dans le d\xE9cor"]},dangers:{hole:["Nid-de-poule","Attention \xE0 la poule"],amb:["Ambulance","Quitte la bande \xE9clair\xE9e en bleu"],cam:["Radar","L\xE8ve le pied avant de le passer"],bau:["Bande d\u2019arr\xEAt d\u2019urgence","Trois secondes, pas plus"],speeder:["Chauffard","Ses phares montrent la bande o\xF9 il va passer"],works:["Travaux","Depuis 1997"]},folk:{manneken:{n:"Manneken-Pis",m:"Manneken-Pis sur le pont !",d:"Le plus petit et le plus c\xE9l\xE8bre des Bruxellois. Il poss\xE8de plus de mille costumes et n\u2019en porte aucun la plupart du temps."},gilles:{n:"Les Gilles de Binche",m:"Les Gilles de Binche !",d:"Au carnaval, ils lancent des oranges \xE0 la foule. Les relancer porte malheur, et \xE7a ne se fait pas."},giants:{n:"Les g\xE9ants d\u2019Ath",m:"Les g\xE9ants d\u2019Ath !",d:"Goliath se marie chaque ann\xE9e au mois d\u2019ao\xFBt. Il combat David le m\xEAme jour. Une journ\xE9e charg\xE9e."},dragon:{n:"Le Doudou de Mons",m:"Le Doudou est sorti !",d:"Saint Georges affronte le dragon sur la Grand-Place. Un crin de sa queue porte bonheur toute l\u2019ann\xE9e."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s te salue !",d:"La marionnette li\xE9geoise au nez rouge. Mauvaise t\xEAte, grand c\u0153ur, et toujours raison."},moussis:{n:"Les Blancs Moussis",m:"Les Blancs Moussis !",d:"\xC0 la Laetare de Stavelot, ils taquinent tout le monde avec leur long nez rouge et des vessies de porc."},stilts:{n:"Les \xE9chasseurs de Namur",m:"Les \xE9chasseurs de Namur !",d:"Ils se battent perch\xE9s sur des \xE9chasses depuis le quinzi\xE8me si\xE8cle. Pour l\u2019\xC9chasse d\u2019or."},brabo:{n:"Brabo",m:"Brabo lance la main !",d:"Il a tranch\xE9 la main du g\xE9ant et l\u2019a jet\xE9e dans l\u2019Escaut. C\u2019est la l\xE9gende d\u2019Anvers."}},words:[["Drache","Une pluie battante, soudaine et tr\xE8s mouill\xE9e.","\xAB Prends ton parapluie, il va dracher. \xBB"],["Brol","Du d\xE9sordre, ou un truc sans nom.","\xAB C\u2019est quoi ce brol dans ton coffre ? \xBB"],["Dikkenek","Un gros cou : quelqu\u2019un qui se vante.","\xAB Il double \xE0 droite, le dikkenek. \xBB"],["Ket","Un gamin de Bruxelles, un vrai.","\xAB Salut ket, \xE7a va ? \xBB"],["Couque","Une viennoiserie, ou un gros biscuit.","\xAB Une couque au beurre pour la route ? \xBB"],["Dringuelle","Un pourboire, un peu d\u2019argent de poche.","\xAB Mamy m\u2019a donn\xE9 une dringuelle. \xBB"],["Septante","Soixante-dix, mais en logique.","\xAB J\u2019habite au septante-sept. \xBB"],["Tant\xF4t","Un peu plus tard, ou un peu plus t\xF4t.","\xAB On se voit tant\xF4t ! \xBB"],["Loque","Un torchon ou une serpilli\xE8re.","\xAB Passe un coup de loque sur le pare-brise. \xBB"],["Amai","Un \xAB oh l\xE0 l\xE0 \xBB venu de Flandre.","\xAB Amai, quel bouchon ! \xBB"],["Zinneke","Un chien b\xE2tard, ou un Bruxellois fier de ses m\xE9langes.","\xAB Moi ? Un pur zinneke. \xBB"],["En stoemelings","En cachette, sans faire de bruit.","\xAB Il a pris la BAU en stoemelings. \xBB"],["Fritkot","La baraque \xE0 frites. Un monument national.","\xAB Rendez-vous au fritkot. \xBB"],["GSM","Un t\xE9l\xE9phone portable.","\xAB L\xE2che ton GSM quand tu conduis. \xBB"],["Savoir","Pouvoir, \xEAtre capable de.","\xAB Je ne sais pas ouvrir le coffre. \xBB"],["Il fait cru","Il fait froid et humide.","\xAB Mets ta veste, il fait cru. \xBB"],["End\xE9ans","Dans le d\xE9lai de.","\xAB Travaux finis end\xE9ans les vingt ans. \xBB"],["Carabistouille","Une b\xEAtise, une histoire invent\xE9e.","\xAB Fin du chantier demain ? Carabistouille ! \xBB"],["Tirer son plan","Se d\xE9brouiller tout seul.","\xAB Le GPS est mort, tire ton plan. \xBB"],["Un \u0153uf \xE0 peler","Avoir un compte \xE0 r\xE9gler avec quelqu\u2019un.","\xAB J\u2019ai un \u0153uf \xE0 peler avec ce chantier. \xBB"]],msg:{"crash.hole":["Nid-de-poule ! Jante voil\xE9e","Potverdekke, un trou !","La poule n\u2019est pas contente"],"crash.works":["En plein dans les travaux !","Le chantier \xE9tait pourtant ferm\xE9\u2026"],"crash.acc":["Carambolage !","Un accident de plus"],"crash.car":["Accrochage ! Constat ?","Non, peut-\xEAtre !","A\xEFe, la carrosserie"],"crash.truck":["Embouti le camion !","Il ne t\u2019a pas vu, fieu"],"crash.panne":["La voiture en panne !","Sur la BAU, vraiment ?"],"crash.amb":["Tu as bloqu\xE9 l\u2019ambulance !"],"crash.pepe":["Tu as embouti le p\xE9p\xE9 !","Le p\xE9p\xE9 ne bouge pas"],"crash.tracteur":["Dans le tracteur !"],"crash.speeder":["Le dikkenek t\u2019a percut\xE9 !"],"crash.caravan":["La caravane t\u2019a eu !"],"crash.convoi":["Contre le cornet g\xE9ant !"],"crash.boss":["\xC9cras\xE9 par le chantier !"],"crash.bcone":["Un c\xF4ne du chantier !"],"crash.baril":["Un baril de goudron !"],"crash.boar":["Le sanglier avait priorit\xE9 !"],"crash.chou":["Glissade sur un chou !"],"crash.velo":["Pardon, meneer !"],shield:["Le cornet t\u2019a prot\xE9g\xE9 !"],storm:["TEMP\xCATE DE FRITES !"],fly:["D\xE9collage !"],tunnel:["Tunnel : croise les doigts"],fog:["Brouillard ! On n\u2019y voit plus rien"],boar:["Sanglier !"],choux:["Des choux de Bruxelles !"],ice:["Verglas !"],bau:["Amende : la BAU n\u2019est pas une bande !"],"grease.hit":["Bien huil\xE9, le chauffard !","Dans le d\xE9cor, fieu !","Et une friture, une !"],"grease.amb":["Pas sur l\u2019ambulance !"],"flash.bau":["Flash\xE9 sur la BAU !"],"flash.cam":["Flash\xE9 \xE0 {n} km/h !"],"flash.ok":["Radar pass\xE9, tout sage"],"toll.hint":["Prends la barri\xE8re verte"],"toll.ok":["\xC7a passe !"],"toll.no":["Barri\xE8re ferm\xE9e !"],"amb.ok":["Merci pour l\u2019ambulance !"],"got.frite":["Cornet ! Bouclier pr\xEAt"],"got.frite3":["3 cornets : temp\xEAte pr\xEAte !"],"got.gaufre":["Gaufre ! Avec chantilly"],"got.roadstar":["Fus\xE9e en stock !"],"got.praline":["MODE ODIN !","P\xC8RE DE TOUTE CHOSE !"],"got.speculoos":["Speculoos ! Jusqu\u2019au prochain choc"],"got.pistolet":["Un pistolet ! +1 vie"],"got.mayo":["Mayo ! Tout colle, jusqu\u2019au choc"],"bonus.count":["{n} {item} !"],"cp.clean":["{city} sans une griffe !"],"cp.pass":["{city}, on continue"],"sprint.border":["Derni\xE8re ligne droite !"],"sprint.city":["{city} est en vue !"],"speeder.right":["Doubl\xE9 par la droite !"],"speeder.left":["Et sans clignotant !"],"boss.dead":["CHANTIER TERMIN\xC9 ! +{n}"],"boss.half":["Il colle de partout !","Encore cinq babeluttes !"],ravito:["Derni\xE8re friterie avant travaux !"],canon:["CANON \xC0 BABELUTTES !"],"fin.sante":["Sant\xE9, fieu !","Moteur coup\xE9. Sant\xE9 !"],"boss.storm":["Pleine frite !"],"boss.back":["Il fait marche arri\xE8re !"],"boss.star":["Praline contre pelleteuse !"],"say.hog":["Chauffard derri\xE8re ! La graisse !"],"say.near5":["Ric-rac ! Tu tires ton plan"],"say.mult5":["\xD75 ! Oufti !"],"say.clean":["Pas une griffe : bravo fieu"],"say.noholes":["Aucun nid-de-poule. En Belgique !"],"say.holes3":["La collection de poules avance"],"say.flash2":["Deux photos ! Tu veux l\u2019album ?"],"say.amb3":["Trois ambulances : bien \xE9lev\xE9"],"say.amb5":["Cinq ! L\u2019h\xF4pital te remercie"]},bossName:"Le Chantier \xC9ternel",bossHint:"Mets-toi derri\xE8re lui : le canon tire tout seul",news:{1:"Le p\xE9p\xE9 \xE0 60 et les radars. La praline r\xE9veille Odin.",2:"Des chauffards te collent au train ? L\xE2che la graisse de friture.",3:"Caravanes et camions de choux. Speculoos et mayo durent jusqu\u2019au choc.",4:"Brouillard, verglas et sangliers. Courage.",5:"Convois exceptionnels. Et au bout, un tr\xE8s gros chantier. Pr\xE9vois des babeluttes."},radioName:"Info trafic",radio:{all:["Ring de Bruxelles : bouchon signal\xE9 depuis 1997.","Un nid-de-poule a \xE9t\xE9 rebouch\xE9 ce matin. Les autorit\xE9s enqu\xEAtent.","Travaux sur toute la ligne. Fin pr\xE9vue en 2041, peut-\xEAtre.","Un automobiliste a trouv\xE9 une route sans travaux. Il est attendu en clinique.","Une poule sauvage aper\xE7ue dans un nid-de-poule. Prudence.","M\xE9t\xE9o : averses, puis drache, puis averses.","On recherche des panneaux \xAB fin de chantier \xBB. Aucun t\xE9moin.","Un camion de gaufres est en panne. Merci de ne pas vous arr\xEAter. Trop tard.","La bande d\u2019arr\xEAt d\u2019urgence n\u2019est pas une bande de d\xE9passement. M\xEAme pour toi.","P\xE9nurie de sauce andalouse sur les aires d\u2019autoroute. La cellule de crise est r\xE9unie.","Un dikkenek en voiture noire double tout le monde. Il est en retard pour rien.","Six ministres de la Mobilit\xE9 se sont r\xE9unis. Ils ont fix\xE9 la date de la prochaine r\xE9union."],bxl:["Tunnel de Bruxelles : la plaque du plafond tient encore. Bonne nouvelle.","Le Ring est fluide ! Pardon, erreur de lecture."],mons:["Le Doudou est sorti. Le dragon a \xE9t\xE9 vu pr\xE8s de l\u2019autoroute.","Binche : les Gilles r\xE9clament une bande r\xE9serv\xE9e."],val:["Dernier fritkot avant la France. Faites le plein de mayonnaise.","Les douaniers s\u2019ennuient. Souriez-leur."],liege:["Drache nationale sur l\u2019E40. Essuie-glaces au maximum.","Un Li\xE9geois a vu le soleil. Il est en \xE9tat de choc, oufti."],ard:["Un sanglier fait du stop vers Arlon.","Brouillard dense. Les sapins ont disparu, les sangliers non."],anv:["Port d\u2019Anvers : un conteneur de frites est tomb\xE9 sur l\u2019E19.","Les caravanes rentrent de vacances. Courage."]},vms:{all:[["TRAVAUX","JUSQU\u2019EN 2041"],["RING","BOUCHON DEPUIS 1997"],["NIDS-DE-POULE","SUR 12 KM"],["PLUIE","DEMAIN AUSSI"],["FRITERIE","\xC0 500 M"],["ATTENTION","POULES SUR LA ROUTE"],["ROUTE EN BON \xC9TAT","(MAIS NON)"],["PAS DE PANIQUE","C\u2019EST NORMAL"],["RALENTISSEZ","OU PAS"],["GARDEZ","VOS JANTES"],["CHAUFFARDS","DANS LE R\xC9TRO"],["D\xC9VIATION","DE LA D\xC9VIATION"]],bxl:[["TUNNEL","CROISEZ LES DOIGTS"]],mons:[["DOUDOU","DIMANCHE"]],val:[["FRANCE","BIENT\xD4T"]],liege:[["DRACHE","NATIONALE"]],ard:[["SANGLIERS","SUR 20 KM"]],anv:[["CHANTIER \xC9TERNEL","DROIT DEVANT"]],fr:[["P\xC9AGE","\xC0 DROITE, \xC0 GAUCHE\u2026"]],de:[["ENDE","DU TEMPOLIMIT"]],lux:[["ESSENCE","MOINS CH\xC8RE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["\xC9tape boucl\xE9e. Les travaux, eux, sont toujours l\xE0.","Arriv\xE9 ! Le fritkot \xE9tait encore ouvert.","Bien jou\xE9. Le GPS applaudit."],fr:["Bienvenue en France ! Les nids-de-poule sont rest\xE9s \xE0 la douane.","Ici, l\u2019autoroute est payante. Mais lisse."],de:["Willkommen ! La route est si lisse qu\u2019on s\u2019ennuierait presque.","En Allemagne, pas de limite. Profites-en."],lux:["Bienvenue au Luxembourg. Fais le plein, tu reviendras.","Ici, m\xEAme les jerrycans sont rentables."],nl:["Welkom ! Ici, les v\xE9los ont toujours raison.","La route est plate. La caravane aussi."]},guy:["Pfff\u2026 le Ring.","Les travaux ? Depuis 1997.","Tu veux une frite ?","\xC7a roule ? Non.","Sant\xE9 !","Il va dracher, je te dis.","Moi, je bouge plus d\u2019ici.","T\u2019as vu ce dikkenek ?"],over:["La d\xE9panneuse arrive. Dans deux heures.","Le garagiste a dit \xAB amai \xBB et il a souri.","Constat \xE0 l\u2019amiable, en trois langues.","La Titine en a vu d\u2019autres. Mais pas beaucoup."]};var I1={code:"nl",label:"Nederlands",ui:{tagline:"Overleef de Belgische snelwegen",play:"Spelen",cont:"Verder rijden",map:"Etappes",garage:"Garage",album:"Album",settings:"Instellingen",back:"Terug",close:"Sluiten",ok:"Begrepen",pause:"Pauze op de parking",resume:"Verder rijden",restart:"Opnieuw beginnen",quit:"Terug naar de etappes",next:"Volgende etappe",again:"Nog eens",toMap:"Naar de etappes",bonusGo:"Naar de bonus",home:"Start",score:"Score",best:"Record",cub:"Cuberdons",stars:"Sterren",distance:"Afstand",newBest:"Nieuw record!",earned:"Verdiend",total:"Totaal",near:"Nippertjes",crash:"Botsingen",over:"In panne!",overSub:"De takelwagen komt eraan. Binnen twee uur.",contFree:"Herstellen en verder rijden",contOnce:"E\xE9n keer per etappe",giveUp:"Met de trein naar huis",done:"Etappe voorbij!",border:"Grens over!",bonusDone:"Bonus voorbij!",final:"Je bent door heel Belgi\xEB gereden!",finalSub:"En de auto rijdt nog. Ronde 2 is open: zelfde wegen, minder genade.",locked:"Gesloten",needStage:"Rij eerst de vorige etappe uit",needEndless:"Rij etappe 3 uit om dit te openen",endless:"Eindeloze Ring",endlessSub:"Rij tot je stilvalt. Een tunnel brengt je van streek naar streek.",tour1:"Ronde 1",tour2:"Ronde 2",tour2Lock:"Rij eerst de zes etappes van ronde 1 uit",stage:"Etappe",region:"Streek",buy:"Kopen",use:"Rijden",used:"Aan het stuur",color:"Kleur",missing:"Je hebt nog {n} cuberdons nodig",notEnough:"Niet genoeg cuberdons",albumFolk:"Folklore",albumWords:"Woordenboek",folkHint:"Te zien op een brug",wordHint:"Nog te ontdekken",newWord:"Nieuw woord",newFolk:"In het album",newCar:"In de garage!",language:"Taal",music:"Muziek",sounds:"Geluiden",vibration:"Trillen",quality:"Beeld",qAuto:"Auto",qLow:"Licht",qMedium:"Gemiddeld",qHigh:"Mooi",calm:"Zachte effecten",calmSub:"Minder schokken en geen flitsen",buttons:"Knoppen op het scherm",buttonsSub:"Naast het vegen",tutorial:"Uitleg opnieuw tonen",reset:"Mijn voortgang wissen",resetAsk:"Alles wissen? Sterren, garage en album beginnen opnieuw.",yes:"Ja, wissen",no:"Nee",on:"Ja",off:"Nee",about:"Over dit spel",privacy:"Privacy",editor:"Uitgever en contact",country:"Belgi\xEB",creditsT:"Met dank aan",privacyLink:"Volledig privacybeleid lezen",version:"Versie",aboutText:"Belgian Roads is een humoristisch en onafhankelijk spel. Het heeft geen band met een overheid, een merk of een stad. De wegenwerken zijn helaas wel echt.",credits:"Idee, muziek en leiding: {who}. Programmering en 3D-modellen: Claude (Anthropic). Lettertype Overpass, SIL OFL-licentie. Engine three.js, MIT-licentie. Klankbank FluidR3, MIT-licentie.",privacyText:"Het spel verzamelt geen gegevens. Geen account, geen reclame, geen tracking. Je voortgang blijft op dit toestel.",howto:"Hoe speel je?",objects:"Oprapen",dangers:"Ontwijken",beer:"Achter het stuur is het nul alcohol. Hij rijdt niet.",storm:"Frietstorm",rocket:"Raket",swipe:"Veeg over het scherm",loading:"De auto komt uit de garage\u2026",webgl:"Je toestel kan de 3D van dit spel niet tonen.",kmh:"km/u",gears:["Rustig","Gewoon","Plankgas"],mirror:"Spiegel",stars3:"Drie sterren!",bonusEarn:"{n} {item} opgeraapt",leg:"Streek {n}",shake:"",resumeIn:"Klaar?"},tut:{right:"Veeg naar rechts om van rijstrook te wisselen",left:"En naar links",up:"Veeg omhoog om gas te geven",down:"En omlaag om te vertragen",cub:"Raap cuberdons op: dat is je geld",done:"Dat was het! Goeie reis, en veel moed."},levels:{bxl:{name:"De Brusselse Ring",from:"Brussel",to:"Ring West",mid:["Zaventem","Ukkel"],sub:"Dageraad boven de hoofdstad"},mons:{name:"Volle zon in Henegouwen",from:"Ring",to:"Bergen",mid:["Halle","Zinnik"],sub:"Werken en reuzen"},val:{name:"Op naar Frankrijk",from:"Bergen",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Gouden uur, grens in zicht"},liege:{name:"Stortregen in Luik",from:"Luik",to:"Aken",mid:["Herstal","Welkenraedt"],sub:"Ruitenwissers op volle kracht"},ard:{name:"Nacht in de Ardennen",from:"Namen",to:"Aarlen",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Everzwijnen, ijzel en mist"},anv:{name:"De Eeuwige Werf",from:"Antwerpen",to:"Breda",mid:["Brecht","Meer"],sub:"Hij wacht je op vlak voor de grens"},ring:{name:"Eindeloze Ring",to:"nergens"}},bonus:{fr:{name:"Tol in Frankrijk",sub:"Neem de groene slagboom, raap croissants op",item:"croissants"},de:{name:"Autobahn zonder limiet",sub:"300 km/u en zoveel mogelijk bretzels",item:"bretzels"},lux:{name:"Voltanken in Luxemburg",sub:"Raap de jerrycans op voor de pomp",item:"jerrycans"},nl:{name:"Hollands fietspad",sub:"Ontwijk de fietsers, raap stroopwafels op",item:"stroopwafels"}},obj:{finish:"De finish halen",cub:"{n} cuberdons oprapen",crash:["Geen enkele botsing","Hoogstens 1 botsing","Hoogstens 2 botsingen"],amb:"{n} ziekenwagens doorlaten",holes:"Alle putten ontwijken",near:"{n} keer op het nippertje",flash:"Niet geflitst worden",fast:"{n} m plankgas rijden",mult:"Vermenigvuldiger \xD7{n} halen"},veh:{titine:{n:"De Titine",d:"Drie lagen verf, nul airbags, een groot hart.",p:"Betrouwbaar. Nu ja, bijna."},camion:{n:"De rijdende frituur",d:"Je ruikt ze van twee kilometer ver.",p:"Start met een puntzak en vindt er meer"},break:{n:"De vakantiebreak",d:"De zee, de hond en te veel valiezen.",p:"E\xE9n leven extra"},cuistax:{n:"De gocart",d:"Geleend op de dijk. Maandag brengen we hem terug.",p:"Trekt cuberdons aan"},tracteur:{n:"De tractor van nonkel",d:"Rijdt overal, vooral waar het niet mag.",p:"Voelt geen putten"},roadstar:{n:"De Roadstar",d:"Een cabrio met raketten. Waarom niet.",p:"Start met een raket, vliegt langer"}},items:{cub:["Cuberdon","Het geld van het spel"],frite:["Puntzak friet","Een schild. Met drie: storm!"],roadstar:["Raket","Vliegt over het verkeer"],gaufre:["Wafel","Punten, met slagroom"],praline:["Praline","ODIN-modus: vijf seconden onkwetsbaar"],speculoos:["Speculoos","Vertraagt de tijd tot de volgende botsing"],pistolet:["Belegd broodje","Geeft een leven terug"],mayo:["Mayonaise","Trekt alles aan tot de volgende botsing"],graisse:["Frituurvet","Los het als een wegpiraat achter je zit: hij vliegt eraf"]},dangers:{hole:["Put in de weg","Let op voor de kip"],amb:["Ziekenwagen","Verlaat de strook met blauw licht"],cam:["Flitspaal","Van het gas voor je voorbijrijdt"],bau:["Pechstrook","Drie seconden, niet langer"],speeder:["Wegpiraat","Zijn koplampen tonen waar hij langskomt"],works:["Wegenwerken","Sinds 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis op de brug!",d:"De kleinste en bekendste Brusselaar. Hij heeft meer dan duizend kostuums en draagt er meestal geen."},gilles:{n:"De Gilles van Binche",m:"De Gilles van Binche!",d:"Met carnaval gooien ze sinaasappels naar het volk. Teruggooien brengt ongeluk, en het is onbeleefd."},giants:{n:"De reuzen van Aat",m:"De reuzen van Aat!",d:"Goliath trouwt elk jaar in augustus. Dezelfde dag vecht hij tegen David. Een drukke agenda."},dragon:{n:"De Doudou van Bergen",m:"De Doudou is los!",d:"Sint-Joris vecht tegen de draak op de Grote Markt. Een haar uit de staart brengt een jaar geluk."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s groet je!",d:"De Luikse marionet met de rode neus. Koppig, een groot hart, en altijd gelijk."},moussis:{n:"De Blancs Moussis",m:"De Blancs Moussis!",d:"Op Laetare plagen ze iedereen in Stavelot met hun lange rode neus en varkensblazen."},stilts:{n:"De steltenlopers van Namen",m:"De steltenlopers van Namen!",d:"Ze vechten al op stelten sinds de vijftiende eeuw. Voor de Gouden Stelt."},brabo:{n:"Brabo",m:"Brabo gooit de hand!",d:"Hij hakte de hand van de reus af en gooide ze in de Schelde. Zo gaat de legende van Antwerpen."}},words:[["Drachen","Heel hard regenen.","\u201CPak uw paraplu, het gaat drachen.\u201D"],["Brol","Rommel, of iets zonder naam.","\u201CWat is dat voor brol in uw koffer?\u201D"],["Dikkenek","Iemand die graag opschept.","\u201CRechts inhalen, wat een dikkenek.\u201D"],["Ket","Een echte Brusselse jongen.","\u201CDag ket, alles goed?\u201D"],["Goesting","Zin in iets. Onvertaalbaar.","\u201CGoesting in een friet?\u201D"],["Drinkgeld","Een fooi, wat zakgeld.","\u201CVan bomma kreeg ik drinkgeld.\u201D"],["Seffens","Zo meteen. Of straks.","\u201CIk kom seffens!\u201D"],["Plezant","Leuk.","\u201CDat was een plezante rit.\u201D"],["Ambetant","Vervelend.","\u201CDie werken zijn ambetant.\u201D"],["Amai","Een oh-la-la voor elke situatie.","\u201CAmai, wat een file!\u201D"],["Zinneke","Een bastaardhond, of een trotse Brusselaar van alle kanten.","\u201CIk? Een echte zinneke.\u201D"],["In stoemelings","Stiekem.","\u201CHij nam in stoemelings de pechstrook.\u201D"],["Frietkot","De frituur. Nationaal erfgoed.","\u201CAfspraak aan \u2019t frietkot.\u201D"],["GSM","Een mobiele telefoon.","\u201CLeg uw gsm weg als ge rijdt.\u201D"],["Allez","Komaan. Of: vooruit. Of: echt?","\u201CAllez, rijden!\u201D"],["Nonkel","Een oom.","\u201CDe tractor is van nonkel Jos.\u201D"],["Content","Tevreden.","\u201CGeen enkele put, ik ben content.\u201D"],["Zever","Onzin.","\u201CWerken klaar tegen morgen? Zever!\u201D"],["Uw plan trekken","Het zelf oplossen.","\u201CDe gps is kapot, trek uw plan.\u201D"],["Een eitje te pellen","Nog iets uit te praten hebben.","\u201CIk heb een eitje te pellen met die werf.\u201D"]],msg:{"crash.hole":["Een put! Velg kapot","Miljaar, een gat!","De kip is niet content"],"crash.works":["Midden in de werken!","Die werf was nochtans dicht\u2026"],"crash.acc":["Kettingbotsing!","Nog een ongeval"],"crash.car":["Blikschade! Papieren?","Amai, mijn koets!","Dat gaat geld kosten"],"crash.truck":["Achterop de camion!","Hij heeft u niet gezien"],"crash.panne":["De auto in panne!","Op de pechstrook, echt?"],"crash.amb":["Je blokkeerde de ziekenwagen!"],"crash.pepe":["Tegen de bompa!","De bompa wijkt niet"],"crash.tracteur":["Tegen de tractor!"],"crash.speeder":["Geramd door de dikkenek!"],"crash.caravan":["De caravan had je te pakken!"],"crash.convoi":["Tegen de reuzenfriet!"],"crash.boss":["Geplet door de werf!"],"crash.bcone":["Een kegel van de werf!"],"crash.baril":["Een vat teer!"],"crash.boar":["Het everzwijn had voorrang!"],"crash.chou":["Uitgegleden over een spruit!"],"crash.velo":["Pardon, meneer!"],shield:["De puntzak heeft je gered!"],storm:["FRIETSTORM!"],fly:["Opstijgen!"],tunnel:["Tunnel: duimen maar"],fog:["Mist! Niets meer te zien"],boar:["Everzwijn!"],choux:["Brusselse spruiten!"],ice:["IJzel!"],bau:["Boete: dat is geen rijstrook!"],"grease.hit":["Goed gesmeerd, die piraat!","De berm in, manneke!","E\xE9n keer frituren!"],"grease.amb":["Niet op de ziekenwagen!"],"flash.bau":["Geflitst op de pechstrook!"],"flash.cam":["Geflitst aan {n} km/u!"],"flash.ok":["Flitspaal voorbij, braaf"],"toll.hint":["Neem de groene slagboom"],"toll.ok":["Erdoor!"],"toll.no":["Slagboom dicht!"],"amb.ok":["Bedankt van de ziekenwagen!"],"got.frite":["Puntzak! Schild klaar"],"got.frite3":["3 puntzakken: storm klaar!"],"got.gaufre":["Een wafel! Met slagroom"],"got.roadstar":["Raket aan boord!"],"got.praline":["ODIN-MODUS!","ALVADER!"],"got.speculoos":["Speculoos! Tot de volgende botsing"],"got.pistolet":["Een broodje! +1 leven"],"got.mayo":["Mayo! Alles plakt, tot je botst"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} zonder een kras!"],"cp.pass":["{city}, we rijden door"],"sprint.border":["Laatste rechte lijn!"],"sprint.city":["{city} is in zicht!"],"speeder.right":["Rechts ingehaald!"],"speeder.left":["En zonder pinker!"],"boss.dead":["WERKEN GEDAAN! +{n}"],"boss.half":["Hij plakt overal!","Nog vijf babelutten!"],ravito:["Laatste frituur voor de werken!"],canon:["BABELUTTENKANON!"],"fin.sante":["Sant\xE9, maat!","Motor uit. Sant\xE9!"],"boss.storm":["Volle lading friet!"],"boss.back":["Hij rijdt achteruit!"],"boss.star":["Praline tegen graafmachine!"],"say.hog":["Wegpiraat achter je! Het vet!"],"say.near5":["Op het nippertje! Goed gedaan"],"say.mult5":["\xD75! Amai!"],"say.clean":["Geen kras: proper gereden"],"say.noholes":["Geen enkele put. In Belgi\xEB!"],"say.holes3":["Je kippenren groeit"],"say.flash2":["Twee foto\u2019s! Wil je het album?"],"say.amb3":["Drie ziekenwagens: goed opgevoed"],"say.amb5":["Vijf! Het ziekenhuis bedankt je"]},bossName:"De Eeuwige Werf",bossHint:"Ga achter hem rijden: het kanon schiet vanzelf",news:{1:"De bompa aan 60 en flitspalen. Een praline wekt Odin.",2:"Zit er een wegpiraat op je bumper? Los het frituurvet.",3:"Caravans en camions vol spruiten. Speculoos en mayo werken tot je botst.",4:"Mist, ijzel en everzwijnen. Veel moed.",5:"Uitzonderlijk vervoer. En op het einde iets heel groots."},radioName:"Verkeersinfo",radio:{all:["Brusselse Ring: file gemeld sinds 1997.","Vanmorgen werd een put gevuld. De politie onderzoekt de zaak.","Werken over de hele lijn. Klaar in 2041, misschien.","Een bestuurder vond een weg zonder werken. Hij wordt verwacht in de kliniek.","Een wilde kip werd gezien in een put. Opgelet.","Weer: buien, dan stortregen, dan buien.","Gezocht: borden \u201Ceinde werken\u201D. Geen getuigen.","Een camion met wafels staat in panne. Gelieve niet te stoppen. Te laat.","De pechstrook is geen inhaalstrook. Ook niet voor jou.","Tekort aan andalousesaus op de parkings. De crisiscel vergadert.","Een dikkenek in een zwarte auto haalt iedereen in. Hij is te laat voor niets.","Zes ministers van Mobiliteit vergaderden. Ze prikten een datum voor de volgende vergadering."],bxl:["Brusselse tunnel: de plafondplaat hangt er nog. Goed nieuws.","De Ring is filevrij! Excuseer, verkeerd blad."],mons:["De Doudou is los. De draak werd gezien aan de snelweg.","Binche: de Gilles eisen een eigen rijstrook."],val:["Laatste frietkot voor Frankrijk. Sla mayonaise in.","De douaniers vervelen zich. Lach eens."],liege:["Stortregen op de E40. Ruitenwissers op maximum.","Een Luikenaar zag de zon. Hij is in shock."],ard:["Een everzwijn lift richting Aarlen.","Dichte mist. De dennen zijn weg, de everzwijnen niet."],anv:["Haven van Antwerpen: container met friet op de E19 gevallen.","De caravans komen terug van vakantie. Veel moed."]},vms:{all:[["WERKEN","TOT 2041"],["RING","FILE SINDS 1997"],["PUTTEN","OVER 12 KM"],["REGEN","MORGEN OOK"],["FRITUUR","OVER 500 M"],["OPGELET","KIPPEN OP DE WEG"],["WEG IN GOEDE STAAT","(GRAPJE)"],["GEEN PANIEK","DIT IS NORMAAL"],["VERTRAAG","OF NIET"],["HOU UW","VELGEN BIJ"],["WEGPIRATEN","IN DE SPIEGEL"],["OMLEIDING","VAN DE OMLEIDING"]],bxl:[["TUNNEL","DUIMEN MAAR"]],mons:[["DOUDOU","ZONDAG"]],val:[["FRANKRIJK","BIJNA"]],liege:[["STORTREGEN","VAN HET HUIS"]],ard:[["EVERZWIJNEN","OVER 20 KM"]],anv:[["EEUWIGE WERF","RECHTDOOR"]],fr:[["TOL","LINKS, RECHTS\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["BENZINE","GOEDKOPER"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Etappe voorbij. De werken staan er nog.","Aangekomen! Het frietkot was nog open.","Goed gereden. De gps applaudisseert."],fr:["Welkom in Frankrijk! De putten bleven aan de grens.","Hier betaal je tol. Maar het ligt er glad bij."],de:["Willkommen! De weg is zo glad dat het bijna saai wordt.","In Duitsland is er geen limiet. Profiteer ervan."],lux:["Welkom in Luxemburg. Tank vol, je komt terug.","Hier brengt zelfs een jerrycan op."],nl:["Welkom! Hier hebben fietsers altijd gelijk.","De weg is plat. De caravan ook."]},guy:["Pfff\u2026 de Ring.","De werken? Sinds 1997.","Wil je een frietje?","Rijdt het door? Nee.","Sant\xE9!","Het gaat regenen, ik zeg het u.","Ik blijf hier zitten.","Zag je die dikkenek?"],over:["De takelwagen komt eraan. Binnen twee uur.","De garagist zei \u201Camai\u201D en glimlachte.","Een aanrijdingsformulier, in drie talen.","De Titine heeft al erger gezien. Maar niet veel."]};var P1={code:"en",label:"English",ui:{tagline:"Survive the Belgian motorways",play:"Play",cont:"Continue",map:"Stages",garage:"Garage",album:"Album",settings:"Settings",back:"Back",close:"Close",ok:"Got it",pause:"Rest area",resume:"Back on the road",restart:"Start again",quit:"Back to the stages",next:"Next stage",again:"Play again",toMap:"See the stages",bonusGo:"To the bonus",home:"Home",score:"Score",best:"Best",cub:"Cuberdons",stars:"Stars",distance:"Distance",newBest:"New best!",earned:"Earned",total:"Total",near:"Close calls",crash:"Crashes",over:"Broken down!",overSub:"The tow truck is coming. In two hours.",contFree:"Repair and continue",contOnce:"Once per stage",giveUp:"Take the train home",done:"Stage complete!",border:"Border crossed!",bonusDone:"Bonus complete!",final:"You crossed all of Belgium!",finalSub:"And the car still runs. Tour 2 is open: same roads, less mercy.",locked:"Locked",needStage:"Finish the previous stage",needEndless:"Finish stage 3 to unlock",endless:"Endless Ring",endlessSub:"Drive until you break down. A tunnel leads from one region to the next.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Finish the six stages of Tour 1",stage:"Stage",region:"Region",buy:"Buy",use:"Drive",used:"In use",color:"Colour",missing:"You need {n} more cuberdons",notEnough:"Not enough cuberdons",albumFolk:"Folklore",albumWords:"Belgian phrasebook",folkHint:"Spot it on a bridge",wordHint:"Word to discover",newWord:"New word",newFolk:"Added to the album",newCar:"In the garage!",language:"Language",music:"Music",sounds:"Sounds",vibration:"Vibration",quality:"Graphics",qAuto:"Auto",qLow:"Light",qMedium:"Medium",qHigh:"Best",calm:"Gentle effects",calmSub:"Less shaking and no flashes",buttons:"On-screen buttons",buttonsSub:"On top of swiping",tutorial:"Replay the tutorial",reset:"Erase my progress",resetAsk:"Erase everything? Stars, garage and album start from zero.",yes:"Yes, erase",no:"No",on:"On",off:"Off",about:"About",privacy:"Privacy",editor:"Publisher and contact",country:"Belgium",creditsT:"Credits",privacyLink:"Read the full policy",version:"Version",aboutText:"Belgian Roads is a humorous, independent game. It has no link with any authority, brand or city. The roadworks, sadly, are real.",credits:"Idea, music and direction: {who}. Programming and 3D models: Claude (Anthropic). Overpass typeface, SIL OFL licence. three.js engine, MIT licence. FluidR3 sound bank, MIT licence.",privacyText:"The game collects no data. No account, no ads, no tracking. Your progress stays on this device.",howto:"How to play",objects:"Pick up",dangers:"Avoid",beer:"Zero alcohol behind the wheel. He is not driving.",storm:"Fries storm",rocket:"Rocket",swipe:"Swipe the screen",loading:"Getting the car out of the garage\u2026",webgl:"Your device cannot display the game\u2019s 3D graphics.",kmh:"km/h",gears:["Easy","Normal","Flat out"],mirror:"Mirror",stars3:"Three stars!",bonusEarn:"{n} {item} collected",leg:"Region {n}",shake:"",resumeIn:"Ready?"},tut:{right:"Swipe right to change lane",left:"And left",up:"Swipe up to speed up",down:"And down to slow down",cub:"Pick up cuberdons: they are your money",done:"That\u2019s all! Safe travels, and good luck."},levels:{bxl:{name:"The Brussels Ring",from:"Brussels",to:"Ring West",mid:["Zaventem","Uccle"],sub:"Dawn over the capital"},mons:{name:"Sunny Hainaut",from:"Ring",to:"Mons",mid:["Halle","Soignies"],sub:"Roadworks and giants"},val:{name:"Off to France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Golden hour, border ahead"},liege:{name:"Downpour in Li\xE8ge",from:"Li\xE8ge",to:"Aachen",mid:["Herstal","Welkenraedt"],sub:"Wipers on full speed"},ard:{name:"Ardennes by night",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Wild boar, ice and fog"},anv:{name:"The Eternal Roadworks",from:"Antwerp",to:"Breda",mid:["Brecht","Meer"],sub:"It is waiting before the border"},ring:{name:"Endless Ring",to:"nowhere"}},bonus:{fr:{name:"French tolls",sub:"Take the green gate, grab the croissants",item:"croissants"},de:{name:"No-limit Autobahn",sub:"300 km/h and as many pretzels as you can",item:"pretzels"},lux:{name:"Cheap fuel in Luxembourg",sub:"Grab the jerrycans before the pump",item:"jerrycans"},nl:{name:"Dutch cycle path",sub:"Dodge the bikes, grab the stroopwafels",item:"stroopwafels"}},obj:{finish:"Reach the end",cub:"Collect {n} cuberdons",crash:["No crashes","1 crash at most","2 crashes at most"],amb:"Let {n} ambulances through",holes:"Avoid every pothole",near:"Pull off {n} close calls",flash:"Never get caught by a speed camera",fast:"Drive {n} m flat out",mult:"Reach the \xD7{n} multiplier"},veh:{titine:{n:"Titine",d:"Three coats of paint, no airbags, a huge heart.",p:"Reliable. Well, almost."},camion:{n:"The fries van",d:"You can smell it two kilometres away.",p:"Starts with a cone and finds more"},break:{n:"The holiday estate",d:"The seaside, the dog, and too many bags.",p:"One extra life"},cuistax:{n:"The cuistax",d:"A pedal cart borrowed from the seafront. Back on Monday.",p:"Attracts cuberdons"},tracteur:{n:"Uncle\u2019s tractor",d:"Goes everywhere, mostly where it shouldn\u2019t.",p:"Immune to potholes"},roadstar:{n:"The Roadstar",d:"A convertible with rockets. Why not.",p:"Starts with a rocket, flies longer"}},items:{cub:["Cuberdon","A raspberry sweet, and your money"],frite:["Cone of fries","A shield. With three: storm!"],roadstar:["Rocket","Flies over the traffic"],gaufre:["Waffle","Points, with whipped cream"],praline:["Praline","ODIN mode: invincible for five seconds"],speculoos:["Speculoos","Slows down time until your next crash"],pistolet:["Filled roll","Gives back a life"],mayo:["Mayonnaise","Attracts everything until your next crash"],graisse:["Frying fat","Drop it when a road hog is on your tail: off he goes"]},dangers:{hole:["Pothole","Mind the hen"],amb:["Ambulance","Leave the lane lit in blue"],cam:["Speed camera","Slow down before you pass it"],bau:["Hard shoulder","Three seconds, no more"],speeder:["Road hog","His headlights show the lane he will take"],works:["Roadworks","Since 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis on the bridge!",d:"The smallest and most famous citizen of Brussels. He owns over a thousand costumes and mostly wears none."},gilles:{n:"The Gilles of Binche",m:"The Gilles of Binche!",d:"At carnival they throw oranges to the crowd. Throwing them back brings bad luck, and it\u2019s rude."},giants:{n:"The giants of Ath",m:"The giants of Ath!",d:"Goliath gets married every August. He fights David on the same day. A busy schedule."},dragon:{n:"The Doudou of Mons",m:"The Doudou is out!",d:"Saint George fights the dragon on the main square. A hair from its tail brings a year of luck."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s says hello!",d:"The red-nosed puppet of Li\xE8ge. Stubborn, big-hearted, and always right."},moussis:{n:"The Blancs Moussis",m:"The Blancs Moussis!",d:"At the Stavelot carnival they tease everyone with their long red noses and pig bladders."},stilts:{n:"The stilt walkers of Namur",m:"The stilt walkers of Namur!",d:"They have fought each other on stilts since the fifteenth century. For the Golden Stilt."},brabo:{n:"Brabo",m:"Brabo throws the hand!",d:"He cut off the giant\u2019s hand and threw it in the Scheldt. So goes the legend of Antwerp."}},words:[["Drache","A sudden, very wet downpour.","\u201CTake your umbrella, it\u2019s going to drache.\u201D"],["Brol","A mess, or a thing with no name.","\u201CWhat\u2019s all this brol in your boot?\u201D"],["Dikkenek","Literally \u201Cfat neck\u201D: a show-off.","\u201COvertaking on the right? What a dikkenek.\u201D"],["Ket","A true Brussels kid.","\u201CHey ket, how\u2019s it going?\u201D"],["Couque","A pastry, or a very large biscuit.","\u201CA couque for the road?\u201D"],["Dringuelle","A tip, or some pocket money.","\u201CGranny gave me a dringuelle.\u201D"],["Septante","Seventy. The French need \u201Csixty-ten\u201D.","\u201CI live at number septante-sept.\u201D"],["Goesting","A craving. Impossible to translate.","\u201CI have goesting for fries.\u201D"],["Loque","A cloth to clean with.","\u201CGive the windscreen a wipe with a loque.\u201D"],["Amai","A \u201Cwow\u201D for every occasion.","\u201CAmai, what a traffic jam!\u201D"],["Zinneke","A mongrel dog, or a proudly mixed Brusseler.","\u201CMe? A pure zinneke.\u201D"],["En stoemelings","On the sly.","\u201CHe took the hard shoulder en stoemelings.\u201D"],["Fritkot","The fries stand. A national monument.","\u201CSee you at the fritkot.\u201D"],["GSM","A mobile phone. Nobody says \u201Cmobile\u201D.","\u201CPut down your GSM when you drive.\u201D"],["Non, peut-\xEAtre!","\u201CNo, maybe!\u201D It means: yes, of course.","\u201CWant some fries?\u201D \u201CNon, peut-\xEAtre!\u201D"],["Oui, sans doute!","\u201CYes, no doubt!\u201D It means: absolutely not.","\u201CAre the works finished?\u201D \u201COui, sans doute!\u201D"],["Allez","Come on. Or: go. Or: really?","\u201CAllez, drive!\u201D"],["Carabistouille","A tall tale, pure nonsense.","\u201CWorks finished tomorrow? Carabistouille!\u201D"],["Tirer son plan","\u201CPull your plan\u201D: sort it out yourself.","\u201CThe GPS is dead, tire ton plan.\u201D"],["An egg to peel","To have a bone to pick with someone.","\u201CI have an egg to peel with these roadworks.\u201D"]],msg:{"crash.hole":["Pothole! Bent rim","Potverdekke, a hole!","The hen is not amused"],"crash.works":["Right into the roadworks!","That lane was closed, you know\u2026"],"crash.acc":["Pile-up!","One more accident"],"crash.car":["Bumped! Insurance papers?","Ouch, the bodywork","That will be expensive"],"crash.truck":["Into the lorry!","He never saw you"],"crash.panne":["The broken-down car!","On the hard shoulder, really?"],"crash.amb":["You blocked the ambulance!"],"crash.pepe":["You hit grandpa!","Grandpa won\u2019t move over"],"crash.tracteur":["Into the tractor!"],"crash.speeder":["Rammed by the dikkenek!"],"crash.caravan":["The caravan got you!"],"crash.convoi":["Into the giant fries!"],"crash.boss":["Flattened by the roadworks!"],"crash.bcone":["A roadworks cone!"],"crash.baril":["A barrel of tar!"],"crash.boar":["The boar had right of way!"],"crash.chou":["Slipped on a sprout!"],"crash.velo":["Pardon, meneer!"],shield:["Saved by your fries!"],storm:["FRIES STORM!"],fly:["Lift-off!"],tunnel:["Tunnel: fingers crossed"],fog:["Fog! Can\u2019t see a thing"],boar:["Wild boar!"],choux:["Brussels sprouts!"],ice:["Ice!"],bau:["Fined: that\u2019s not a lane!"],"grease.hit":["Deep-fried road hog!","Off into the scenery!","One portion of hog, to go!"],"grease.amb":["Not on the ambulance!"],"flash.bau":["Caught on the hard shoulder!"],"flash.cam":["Caught at {n} km/h!"],"flash.ok":["Camera passed, good as gold"],"toll.hint":["Take the green gate"],"toll.ok":["Through!"],"toll.no":["Gate closed!"],"amb.ok":["The ambulance says thanks!"],"got.frite":["Cone! Shield ready"],"got.frite3":["3 cones: storm ready!"],"got.gaufre":["Waffle! With cream"],"got.roadstar":["Rocket on board!"],"got.praline":["ODIN MODE!","ALL-FATHER!"],"got.speculoos":["Speculoos! Until your next crash"],"got.pistolet":["A filled roll! +1 life"],"got.mayo":["Mayo! Everything sticks, till you crash"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} without a scratch!"],"cp.pass":["{city}, keep going"],"sprint.border":["Final stretch!"],"sprint.city":["{city} is in sight!"],"speeder.right":["Overtaken on the right!"],"speeder.left":["And no indicator!"],"boss.dead":["ROADWORKS FINISHED! +{n}"],"boss.half":["Sticky all over!","Five more toffees!"],ravito:["Last fries before roadworks!"],canon:["BABELUTTE CANNON!"],"fin.sante":["Sant\xE9, mate!","Engine off. Sant\xE9!"],"boss.storm":["Full load of fries!"],"boss.back":["It\u2019s reversing!"],"boss.star":["Praline beats digger!"],"say.hog":["Road hog behind! Drop the fat!"],"say.near5":["Close calls are your thing"],"say.mult5":["\xD75! Oufti!"],"say.clean":["Not a scratch: well done"],"say.noholes":["No potholes. In Belgium!"],"say.holes3":["Your hen collection is growing"],"say.flash2":["Two photos! Want the album?"],"say.amb3":["Three ambulances: good manners"],"say.amb5":["Five! The hospital thanks you"]},bossName:"The Eternal Roadworks",bossHint:"Line up behind it: the cannon fires by itself",news:{1:"Grandpa at 60 and speed cameras. A praline wakes Odin.",2:"A road hog on your bumper? Drop the frying fat.",3:"Caravans and sprout lorries. Speculoos and mayo last until you crash.",4:"Fog, ice and wild boar. Good luck.",5:"Oversized loads. And something very big at the end."},radioName:"Traffic news",radio:{all:["Brussels Ring: traffic jam reported since 1997.","A pothole was filled this morning. Police are investigating.","Roadworks all along the line. Finished in 2041, maybe.","A driver found a road without roadworks. He is expected at the clinic.","A wild hen was spotted in a pothole. Take care.","Weather: showers, then a downpour, then showers.","Wanted: \u201Cend of works\u201D signs. No witnesses.","A waffle lorry has broken down. Please do not stop. Too late.","The hard shoulder is not an overtaking lane. Not even for you.","Andalouse sauce shortage at rest areas. The crisis team is meeting.","A dikkenek in a black car is overtaking everyone. He is late for nothing.","Six ministers of Mobility held a meeting. They set a date for the next meeting."],bxl:["Brussels tunnel: the ceiling panel is still up. Good news.","The Ring is clear! Sorry, wrong sheet."],mons:["The Doudou is out. The dragon was seen near the motorway.","Binche: the Gilles demand their own lane."],val:["Last fritkot before France. Stock up on mayonnaise.","The customs officers are bored. Give them a smile."],liege:["Downpour on the E40. Wipers at full speed.","Someone in Li\xE8ge saw the sun. He is in shock."],ard:["A wild boar is hitch-hiking to Arlon.","Dense fog. The fir trees are gone, the boar are not."],anv:["Port of Antwerp: a container of fries fell onto the E19.","The caravans are back from holiday. Good luck."]},vms:{all:[["ROADWORKS","UNTIL 2041"],["RING","JAM SINCE 1997"],["POTHOLES","FOR 12 KM"],["RAIN","TOMORROW TOO"],["FRIES","IN 500 M"],["CAUTION","HENS ON THE ROAD"],["ROAD IN GOOD STATE","(JUST KIDDING)"],["DON\u2019T PANIC","THIS IS NORMAL"],["SLOW DOWN","OR DON\u2019T"],["HOLD ON TO","YOUR WHEELS"],["ROAD HOGS","IN YOUR MIRROR"],["DIVERSION","OF THE DIVERSION"]],bxl:[["TUNNEL","FINGERS CROSSED"]],mons:[["DOUDOU","ON SUNDAY"]],val:[["FRANCE","ALMOST"]],liege:[["NATIONAL","DOWNPOUR"]],ard:[["WILD BOAR","FOR 20 KM"]],anv:[["ETERNAL ROADWORKS","STRAIGHT ON"]],fr:[["TOLL","LEFT, RIGHT\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["FUEL","CHEAPER HERE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Stage complete. The roadworks are still there.","You made it! The fritkot was still open.","Well driven. The GPS applauds."],fr:["Welcome to France! The potholes stayed at the border.","You pay tolls here. But it\u2019s smooth."],de:["Willkommen! The road is so smooth it\u2019s almost boring.","No limit in Germany. Enjoy."],lux:["Welcome to Luxembourg. Fill up, you\u2019ll be back.","Even jerrycans make a profit here."],nl:["Welkom! Cyclists are always right here.","The road is flat. So is the caravan."]},guy:["Pfff\u2026 the Ring.","The roadworks? Since 1997.","Fancy some fries?","Is it moving? No.","Sant\xE9!","It\u2019s going to rain, mark my words.","I\u2019m not moving from here.","Did you see that dikkenek?"],over:["The tow truck is coming. In two hours.","The mechanic said \u201Camai\u201D and smiled.","An accident form, in three languages.","Titine has seen worse. But not much."]};var G1="2.2.2",nm="MikabouX",H1="mb.technogeek@atomicmail.io",V1="mikaboux.github.io/belgian-roads/confidentialite.html",so={fr:af,nl:I1,en:P1},H=af,Le=n=>document.getElementById(n),Be=()=>Sn;var $l=(n,e)=>e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]===void 0?"":e[i]):n,ds=n=>Math.round(n).toLocaleString(H.code==="en"?"en-GB":H.code==="nl"?"nl-BE":"fr-BE").replace(/\u202f/g,"\xA0"),lf=window.BRNative,BS={pause:'<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',back:'<path d="M15.5 3.5 7 12l8.5 8.5 2-2L11 12l6.5-6.5z"/>',gear:'<path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>',car:'<path d="M5 11 6.7 6.6A2.5 2.5 0 0 1 9 5h6a2.5 2.5 0 0 1 2.3 1.6L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2zm2.2 0h9.6l-1.3-3.4a.8.8 0 0 0-.7-.6H9.2a.8.8 0 0 0-.7.6zM6.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>',book:'<path d="M4 4h6a3 3 0 0 1 2 .8A3 3 0 0 1 14 4h6v15h-6a2 2 0 0 0-2 1.5A2 2 0 0 0 10 19H4zm2 2v11h4c.4 0 .7 0 1 .2V7a1 1 0 0 0-1-1zm12 0h-4a1 1 0 0 0-1 1v10.200c.3-.2.6-.2 1-.2h4z"/>',map:'<path d="M9 3 3 5.500v15.500l6-2.500 6 2.500 6-2.500V3l-6 2.500zm1 2.600 4 1.700v11.100l-4-1.700zM5 6.800l3-1.300v11.200l-3 1.300zm14 10.400-3 1.300V7.300l3-1.300z"/>',lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h1.500v11h-13V10zm2.200 0h5.600V8a2.800 2.800 0 0 0-5.600 0z"/>',star:'<path d="m12 2 3 6.600 7.100.8-5.300 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L1.900 9.400 9 8.600z"/>',wheel:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.200a5.800 5.800 0 1 1 0 11.600 5.800 5.800 0 0 1 0-11.600zm0 2.300a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/>',left:'<path d="M15.500 3.500 7 12l8.500 8.500 2-2L11 12l6.500-6.500z"/>',right:'<path d="m8.500 3.500 8.500 8.500-8.500 8.500-2-2L13 12 6.500 5.500z"/>',check:'<path d="m9.500 18.500-6-6 2.200-2.200 3.800 3.800L18.300 5.300l2.200 2.200z"/>',radio:'<path d="m17.500 2 .8 1.900L10 7h10v13H4V8.300L17.500 2zM8 11a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm6 1v2h4v-2zm0 4v2h4v-2z"/>',loop:'<path d="M12 5V2l5 4-5 4V7a5 5 0 1 0 5 5h2.200A7.200 7.200 0 1 1 12 5z"/>',up:'<path d="M3.500 15.500 12 7l8.500 8.500-2 2L12 11l-6.500 6.500z"/>'},wn=(n,e="")=>`<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true">${BS[n]}</svg>`,Xi=(n,e="")=>`<img class="${e}" src="img/${n}.webp" alt="" draggable="false">`,GS=(n,e="")=>`<span class="stars ${e}" role="img" aria-label="${Jh(n)}/3">${[0,1,2].map(t=>wn("star",n[t]?"on":"")).join("")}</span>`,Lt=(n,e,t="",i="")=>`<button class="btn ${t}" data-a="${n}">${i?wn(i):""}<span>${e}</span></button>`,um=n=>`<span class="plate ${n.ring?"ring":""}">${n.route}</span>`,W1=n=>`<span class="cubs">${Xi("cub")}<b>${ds(n)}</b></span>`,ql=n=>n.k==="crash"?H.obj.crash[n.n]:$l(H.obj[n.k],{n:n.n}),En=null,df=null,cf=0,gn=0,xr=0,ro=0,ti=null,hm=[],fm=[],dm=!1,HS=()=>dm;function ni(n,e,t={}){let i=En===n;En=n,dm=!!t.opaque,Le("screen").className="scr-"+n+(t.opaque?" opaque":""),Le("screen").innerHTML=e,Le("screen").hidden=!n,Le("hud").hidden=!!n,i||(Le("screen").scrollTop=0),pf();let s=Le("screen").querySelector("[data-focus]");s&&matchMedia("(hover:hover)").matches&&s.focus({preventScroll:!0})}function pm(n){df=!0;let e=Le("sheet");e.innerHTML=`<div class="card">${n}</div>`,e.hidden=!1}function pf(){df=null,Le("sheet").hidden=!0,Le("sheet").innerHTML=""}var ao=(n,e="",t="home")=>`<header class="bar"><button class="round" data-a="${t}" aria-label="${H.ui.back}">${wn("back")}</button><h2>${n}</h2>${e}</header>`;function no(){c.mode!=="title"&&ea(Tt(["mons","val","anv","bxl"])),Ke.mode="game",Yl(),gr(!1),pn("accueil");let n=mm(),e=Bl()>0;ni("title",`<div class="logo"><div class="posts"></div><div class="sign"><span class="plate">E40</span><h1>Belgian<br>Roads</h1><p>${H.ui.tagline}</p></div></div><div class="grow"></div>
   <div class="menu"><div class="langs" role="group" aria-label="${H.ui.language}">${Object.keys(so).map(t=>`<button data-a="lang:${t}" class="${H.code===t?"on":""}" lang="${t}">${t.toUpperCase()}</button>`).join("")}</div>
   <button class="btn go" data-a="map" data-focus><span>${H.ui.play}</span><small>${e?H.ui[n.tour?"tour2":"tour1"]+" \xB7 "+H.levels[Fn[n.level].id].from+" \u2192 "+H.levels[Fn[n.level].id].to:H.levels.bxl.name}</small></button>
   <div class="row3">${Lt("garage",H.ui.garage,"blue","car")}${Lt("album",H.ui.album,"blue","book")}${Lt("settings",H.ui.settings,"blue","gear")}</div>
   <div class="foot">${W1(Be().cubs)}<span class="cubs">${wn("star","on")}<b>${Bl()}</b></span><span>${H.ui.best} <b>${ds(Be().best)}</b></span></div></div>`)}function mm(){for(let n of[0,1])for(let e=0;e<6;e++)if(hs(e,n)&&!us(e,n)[0])return{level:e,tour:n};return{level:0,tour:hs(0,1)?1:0}}function im(){c.mode!=="title"&&ea("mons"),Ke.mode="game",gr(!1),pn("accueil");let n=hs(0,1),e=mm(),t=Kh(),i=s=>{let r=Fn[s],a=H.levels[r.id],o=hs(s,gn),l=us(s,gn),u=e.level===s&&e.tour===gn;return`<button class="stage ${o?"":"off"} ${u?"cur":""}" data-a="stage:${s}" style="--sky:url(img/sky_${r.id}${gn?"2":""}.webp)"><i class="dot"></i><span class="pan"><span class="top">${um(r)}<b>${a.from} \u2192 ${a.to}</b></span><small>${a.name}</small>${o?GS(l):`<span class="lk">${wn("lock")}</span>`}</span></button>`};ni("map",ao(H.ui.map,`<span class="cubs">${wn("star","on")}<b>${Bl()}</b></span>`)+`<div class="tabs"><button data-a="tour:0" class="${gn?"":"on"}">${H.ui.tour1}</button><button data-a="tour:1" class="${gn?"on":""} ${n?"":"off"}">${n?"":wn("lock")}${H.ui.tour2}</button></div>
   <div class="route">${[0,1,2,3,4,5].map(i).join("")}</div>
   <button class="stage end ${t?"":"off"}" data-a="endless" style="--sky:url(img/sky_bxl.webp)"><span class="pan"><span class="top">${wn("loop")}<b>${H.ui.endless}</b></span><small>${t?H.ui.endlessSub:H.ui.needEndless}</small>${t?Be().bestEndless?`<span class="rec">${H.ui.best} ${ds(Be().bestEndless)}</span>`:"":`<span class="lk">${wn("lock")}</span>`}</span></button>`,{opaque:!0})}function VS(n){if(!hs(n,gn)){cn("no"),fs(H.ui.needStage);return}let e=Fn[n],t=H.levels[e.id],i=us(n,gn),s=Qr(n,gn),r=gn===0&&H.news[n];pm(`<div class="hero" style="background-image:url(img/sky_${e.id}${gn?"2":""}.webp)"><div class="mini">${um(e)}<b>${t.to}</b><em>${e.km}</em></div></div><h3>${t.name}</h3><p>${t.sub}</p>
   <ul class="objs">${[H.obj.finish,ql(s[0]),ql(s[1])].map((a,o)=>`<li class="${i[o]?"on":""}">${wn("star")}${a}</li>`).join("")}</ul>${r?`<p class="news">${wn("radio")}<span>${r}</span></p>`:""}
   <div class="two">${Lt("close",H.ui.back,"ghost")}${Lt("go:"+n,H.ui.play,"yellow")}</div>`)}function Vl(){c.mode!=="title"&&ea("mons"),gr(!1),pn("accueil"),Ke.mode="garage",En!=="garage"&&(xr=Math.max(0,mi.findIndex(r=>r.id===Be().car)));let n=mi[xr],e=H.veh[n.id],t=Be().cars.includes(n.id),i=X1(n);Ke.vehicle=n.id,Ke.paint=Zr[i];let s=n.price-Be().cubs;ni("garage",ao(H.ui.garage,W1(Be().cubs))+`<div class="grow"></div><button class="round arrow l" data-a="gar:-1" aria-label="\u2190">${wn("left")}</button><button class="round arrow r" data-a="gar:1" aria-label="\u2192">${wn("right")}</button>
   <div class="panel"><div class="dots">${mi.map((r,a)=>`<i class="${a===xr?"on":""}"></i>`).join("")}</div><h3>${e.n}</h3><p>${e.d}</p><p class="perk">${wn("check")}${e.p}</p>
   ${t?`<div class="paints" role="group" aria-label="${H.ui.color}">${Zr.map((r,a)=>`<button data-a="paint:${a}" style="--c:${r}" class="${a===i?"on":""}" aria-label="${H.ui.color} ${a+1}"></button>`).join("")}</div>${Be().car===n.id?Lt("home",H.ui.used,"green","check"):Lt("drive",H.ui.use,"yellow")}`:`<button class="btn ${s>0?"dis":"yellow"}" data-a="buy"><span>${H.ui.buy}</span>${Xi("cub")}<b>${ds(n.price)}</b></button>${s>0?`<p class="sub">${$l(H.ui.missing,{n:ds(s)})}</p>`:""}`}</div>`)}var X1=n=>Be().paint[n.id]===void 0?n.paint:Be().paint[n.id];function Yl(){let n=mi.find(e=>e.id===Be().car);return Ke.vehicle=n.id,Ke.paint=Zr[X1(n)],n}function L1(){c.mode!=="title"&&ea("mons"),gr(!1),pn("accueil");let n=H.words,e=Be().folk,t=Be().words;ni("album",ao(H.ui.album)+`<div class="tabs"><button data-a="tab:0" class="${cf?"":"on"}">${H.ui.albumFolk} <small>${e.length}/${_f.length}</small></button><button data-a="tab:1" class="${cf?"on":""}">${H.ui.albumWords} <small>${t.length}/${yf}</small></button></div>`+(cf?`<div class="words">${n.map((i,s)=>t.includes(s)?`<article><h4>${i[0]}</h4><p>${i[1]}</p><p class="ex">${i[2]}</p></article>`:`<article class="off"><h4>${"\u2022".repeat(Math.min(9,i[0].length))}</h4><p>${H.ui.wordHint}</p></article>`).join("")}</div>`:`<div class="folk">${_f.map(i=>{let s=e.includes(i);return`<button class="${s?"":"off"}" data-a="folk:${i}">${Xi("folk_"+i)}<b>${s?H.folk[i].n:"?"}</b></button>`}).join("")}</div>`),{opaque:!0})}function WS(n){if(!Be().folk.includes(n)){fs(H.ui.folkHint);return}let e=H.folk[n];pm(`<div class="fig">${Xi("folk_"+n)}</div><h3>${e.n}</h3><p>${e.d}</p>${Lt("close",H.ui.close,"yellow")}`)}var io="title";function sm(){let n=Be(),e=(r,a,o)=>`<div class="seg">${o.map(([l,u])=>`<button data-a="set:${r}:${l}" class="${String(a)===String(l)?"on":""}" aria-pressed="${String(a)===String(l)}">${u}</button>`).join("")}</div>`,t=[["1",H.ui.on],["0",H.ui.off]],i=(r,a,o="")=>`<div class="line"><span>${r}${o?`<small>${o}</small>`:""}</span>${a}</div>`,s=(r,a,o)=>`<label class="line"><span>${o}</span><input type="range" min="0" max="1" step=".05" value="${a}" data-k="${r}" style="--v:${a*100}%"></label>`;ni("settings",ao(H.ui.settings,"","setback")+`<div class="list">${i(H.ui.language,e("lang",H.code,Object.values(so).map(r=>[r.code,r.label])))}${s("music",n.music,H.ui.music)}${s("sound",n.sound,H.ui.sounds)}
   ${i(H.ui.vibration,e("vib",n.vib?1:0,t))}${i(H.ui.quality,e("quality",n.quality,[["auto",H.ui.qAuto],["low",H.ui.qLow],["medium",H.ui.qMedium],["high",H.ui.qHigh]]))}${i(H.ui.calm,e("calm",n.calm?1:0,t),H.ui.calmSub)}${i(H.ui.buttons,e("buttons",n.buttons?1:0,t),H.ui.buttonsSub)}
   <div class="col">${Lt("how",H.ui.howto,"blue")}${io==="title"?Lt("tuto",H.ui.tutorial,"blue"):""}${Lt("about",H.ui.about,"blue")}${io==="title"?Lt("reset",H.ui.reset,"ghost red"):""}</div></div>`,{opaque:!0})}function XS(){let n=(e,t)=>`<li>${e==="bau"?'<span class="bau"></span>':Xi(e)}<span><b>${t[0]}</b>${t[1]}</span></li>`;ni("how",ao(H.ui.howto,"","settings")+`<div class="list"><div class="swipes"><div><i class="h"></i><span>\u2190 \u2192</span></div><div><i class="v"></i><span>\u2191 \u2193</span></div></div><h3>${H.ui.objects}</h3><ul class="items">${Object.entries(H.items).map(([e,t])=>n(e,t)).join("")}</ul><h3>${H.ui.dangers}</h3><ul class="items">${Object.entries(H.dangers).map(([e,t])=>n(e,t)).join("")}</ul></div>`,{opaque:!0})}function qS(){ni("about",ao(H.ui.about,"","settings")+`<div class="list text"><p>${H.ui.aboutText}</p><h3>${H.ui.privacy}</h3><p>${H.ui.privacyText}</p><p>${lf?V1:`<a href="confidentialite.html" target="_blank" rel="noopener">${H.ui.privacyLink}</a>`}</p><h3>${H.ui.editor}</h3><p>${nm}, ${H.ui.country}<br>${H1}</p><h3>${H.ui.creditsT}</h3><p>${$l(H.ui.credits,{who:nm})}</p><p class="sub">${H.ui.version} ${G1}</p></div>`,{opaque:!0})}var br=null;function gm(n){mr(),cn("tap"),ro=0,hm=[],fm=[],br=null,Ke.mode="game";let e=Yl();ni("",""),n(e),Le("screen").hidden=!0,Le("hud").hidden=!1,gr(!1),tx(),Le("msgs").innerHTML="",vm()}function Xl(n,e=gn){ti={level:n,tour:e},gm(t=>Df({level:n,tour:e,perk:t.perk,tutorial:!Be().tut&&n===0&&e===0})),pn("route"),c.sky==="pluie"&&jl(0),c.tut?nx("right"):xm()}function xm(){let n=H.levels[c.lv.id],e=Le("intro");e.innerHTML=`<div class="mini">${um(c.lv)}<b>${c.endless?H.ui.endless:n.to}</b>${c.endless?"":`<em>${c.lv.km}</em>`}</div>${c.endless?"":`<ul>${Qr(c.level,c.tour).map(t=>`<li>${wn("star")}${ql(t)}</li>`).join("")}</ul>`}`,e.className="",e.offsetWidth,e.className="on"}function rm(){if(!Kh()){cn("no"),fs(H.ui.needEndless);return}ti={endless:!0},gm(n=>Uf({perk:n.perk})),pn("route"),xm()}function am(){let n=Fn[ti.level].bonus;gm(()=>kf(n)),pn("kermesse");let e=H.bonus[n],t=Le("intro");t.innerHTML=`<div class="mini green"><span class="plate">${ms[n].route}</span><b>${e.name}</b></div><p>${e.sub}</p>`,t.className="",t.offsetWidth,t.className="on"}function vr(){c.mode==="play"&&(xi("pause"),Ke.mode="aire",gr(!0),io="pause",q1())}function q1(){Ke.mode="aire",ni("pause",`<div class="bubble" id="bubble">${H.guy[0]}</div><div class="grow"></div><div class="panel"><h2>${H.ui.pause}</h2>${!c.bonus&&!c.endless?`<ul class="objs small">${Qr(c.level,c.tour).map(n=>{let e=n.k==="crash"||n.k==="holes"||n.k==="flash",t=vo(n);return`<li class="${t?"on":""}">${wn("star")}${ql(n)}<em>${e?t?"":c.st[n.k]:Math.min(n.n,Math.floor(c.st[n.k]))+"/"+n.n}</em></li>`}).join("")}</ul>`:""}${Lt("resume",H.ui.resume,"yellow")}<div class="two">${Lt("settings",H.ui.settings,"blue","gear")}${Lt("restart",H.ui.restart,"blue","loop")}</div>${Lt("map",H.ui.quit,"ghost")}<p class="sub">${H.ui.beer}</p></div>`)}function $1(){Ke.mode="game",ni("",""),Le("screen").hidden=!0,Le("hud").hidden=!1,gr(!1),rf(),xi("play"),c.player.inv=Math.max(c.player.inv,1.2),vm()}function jl(n){let e=Be().words;if(n===void 0){let t=[...Array(yf).keys()].filter(i=>!e.includes(i));if(!t.length)return;n=Tt(t)}e.includes(n)||(e.push(n),hm.push(n),Xn())}function uf(n,e,t=700){if(!n)return;let i=performance.now();(function s(){let r=Ot((performance.now()-i)/t,0,1);n.textContent=ds(e*(1-(1-r)**3)),r<1&&n.isConnected&&requestAnimationFrame(s)})()}var bm=()=>fm.slice(-2).map(n=>`<div class="gift">${Xi("folk_"+n)}<span><small>${H.ui.newFolk}</small><b>${H.folk[n].n}</b></span></div>`).join("")+hm.slice(-1).map(n=>`<div class="gift word"><span><small>${H.ui.newWord}</small><b>${H.words[n][0]}</b>${H.words[n][1]}</span></div>`).join("");function Y1(){let{level:n,tour:e}=ti,t=Fn[n],i=Qr(n,e),s=[1,vo(i[0])?1:0,vo(i[1])?1:0],r=us(n,e),a=Zh(n,e),o=0;s.forEach((x,_)=>{x&&!r[_]&&(o+=e?80:50)}),Be().stars[a]=s.map((x,_)=>x||r[_]?1:0),jl();let l=ro+o;Be().cubs+=l;let u=Math.round(c.score),f=u>(Be().score[a]||0)&&(Be().score[a]||0)>0;Be().score[a]=Math.max(u,Be().score[a]||0),Be().best=Math.max(Be().best,u),Xn(),pn(null),pn("gagne"),Kt(0,6,24,"confetti",90),me("vib",[80,60,80]);let p=n===5&&e===0&&!r[0],d=t.country,h=n<5||hs(0,1)&&e===0;ni("result",`<div class="grow"></div><div class="panel"><p class="kick">${H.levels[t.id].from} \u2192 ${H.levels[t.id].to}</p><h2>${p?H.ui.final:d?H.ui.border:H.ui.done}</h2><p>${p?H.ui.finalSub:Tt(H.end[d||"none"])}</p><div class="big">${[0,1,2].map(x=>`<i class="${s[x]?"on":r[x]?"old":""}" style="--d:${.25+x*.32}s">${wn("star")}</i>`).join("")}</div>
   <ul class="objs small">${i.map((x,_)=>`<li class="${s[_+1]?"on":""}">${wn("star")}${ql(x)}</li>`).join("")}</ul><div class="sums"><div><small>${H.ui.score}${f?" \xB7 "+H.ui.newBest:""}</small><b id="cs">0</b></div><div><small>${H.ui.cub}</small><b><span id="cc">0</span>${Xi("cub")}</b></div></div>${bm()}
   ${t.bonus?Lt("bonus",H.ui.bonusGo+(H.code==="fr"?"\xA0: ":": ")+H.bonus[t.bonus].name,"yellow"):h?Lt("next",H.ui.next,"yellow"):Lt("map",H.ui.toMap,"yellow")}<div class="two">${Lt("restart",H.ui.again,"blue","loop")}${Lt("map",H.ui.map,"blue","map")}</div></div>`),uf(Le("cs"),u),uf(Le("cc"),l),s.forEach((x,_)=>{x&&setTimeout(()=>En==="result"&&cn("star"),260+_*320)})}function j1(){let n=c.bonus,e=H.bonus[n.kind],t=n.n*2;Be().cubs+=t,jl(),Xn(),pn(null),pn("gagne");let i=ti.level<5||ti.tour===0&&hs(0,1);ni("result",`<div class="grow"></div><div class="panel"><h2>${H.ui.bonusDone}</h2><p>${$l(H.ui.bonusEarn,{n:n.n,item:e.item})}</p><div class="haul">${Xi(ms[n.kind].item)}<b>\xD7${n.n}</b><span>=</span>${Xi("cub")}<b id="cc">0</b></div>${bm()}${i?Lt("next",H.ui.next,"yellow"):Lt("map",H.ui.toMap,"yellow")}<div class="two">${Lt("bonusagain",H.ui.again,"blue","loop")}${Lt("map",H.ui.map,"blue","map")}</div></div>`),uf(Le("cc"),t)}var om=!1;function Z1(){let n=!c.continued,e=Math.round(c.score),t=!1;c.endless&&e>Be().bestEndless&&(t=Be().bestEndless>0,Be().bestEndless=e),Be().best=Math.max(Be().best,e),n||mf(),Xn(),pn(null),pn("perdu"),me("vib",[60,60,200]),ni("over",`<div class="grow"></div><div class="panel"><h2>${H.ui.over}</h2><p>${Tt(H.over)}</p><div class="sums"><div><small>${t?H.ui.newBest:H.ui.score}</small><b id="cs">0</b></div><div><small>${c.endless?H.ui.distance:H.ui.cub}</small><b>${c.endless?ds(c.dist)+" m":ds(ro)+Xi("cub")}</b></div></div>${n?"":bm()}
   ${n?Lt("continue",H.ui.contFree,"yellow")+`<p class="sub">${H.ui.contOnce}</p>`:Lt("restart",H.ui.again,"yellow","loop")}<div class="two">${n?Lt("restart",H.ui.restart,"blue","loop"):Lt("garage",H.ui.garage,"blue","car")}${Lt("map",H.ui.giveUp,"blue")}</div></div>`),uf(Le("cs"),e)}function mf(){om||(om=!0,Be().cubs+=ro,ro=0,Xn())}var Ei={},Wl=(n,e)=>{Ei[n]!==e&&(Ei[n]=e,Le(n).textContent=e)},Wi=(n,e,t)=>{let i=n+e;Ei[i]!==t&&(Ei[i]=t,Le(n).classList.toggle(e,t))},to=(n,e,t)=>{let i=n+e;Ei[i]!==t&&(Ei[i]=t,Le(n).style.setProperty(e,t))};function vm(){for(let e in Ei)delete Ei[e];om=!1,_m(),J1();let n=c.bonus;Le("hud").classList.toggle("bonus",!!n),Le("dest").textContent=n||c.endless?"":H.levels[c.lv.id].to,Le("hudItem").src="img/"+(n?ms[n.kind].item:"cub")+".webp",Le("ticks").hidden=!!n||c.endless,Le("radio").className="",Le("boss").hidden=!0,Le("btns").hidden=!Be().buttons,Le("gear").setAttribute("aria-label",H.ui.kmh),ym()}function _m(){Le("lives").innerHTML=c.bonus?"":[...Array(Math.max(c.maxLives,c.lives))].map((n,e)=>wn("wheel",e<c.lives?"on":"")).join("")}function J1(){let n=c.cornets;Le("kC").dataset.n=Math.min(3,n),Le("nC").textContent=n,Le("kC").classList.toggle("ready",n>=3),Le("nR").textContent=c.roadstars,Le("kR").classList.toggle("ready",c.roadstars>0),Le("kC").classList.toggle("has",n>0),Le("skills").hidden=!!c.bonus}function ym(){Wl("score",ds(c.score)),Wl("mult","\xD7"+c.mult),Wi("mult","hot",c.mult>1),to("multB","--p",Math.round((c.mult>=5?6:c.multP)/6*100)+"%"),Wl("nCub",c.bonus?c.bonus.n:c.st.cub),to("prog","--p",(Ot(bo(),0,1)*100).toFixed(1)+"%"),Wl("speed",lc()),Wi("gear","g0",c.gear===0),Wi("gear","g1",c.gear===1),Wi("gear","g2",c.gear===2),Wl("gname",H.ui.gears[c.gear]);let n=c.star>0?["praline",c.star/Ql]:c.fly>0?["roadstar",c.fly/c.flyMax]:c.ravito?["mayo",Ot((c.ravito.end-Gt())/(c.ravito.end-c.ravito.s0),0,1)]:null,e=n?n[0]:"";Ei.pw!==e&&(Ei.pw=e,Le("power").hidden=!n,n&&(Le("powerI").src="img/"+e+".webp")),n&&to("power","--p",Math.round(n[1]*360)+"deg"),Wi("bS","on",c.slowOn),Wi("bM","on",c.mayo>0),Wi("odin","on",c.star>0&&c.mode==="play");let t=mc(),i=c.grease<=0;Ei.go!==t&&(Ei.go=t,Le("kG").hidden=!t,Le("skills").classList.toggle("trois",t)),t&&(Wi("kG","has",i),Wi("kG","ready",i&&!c.fly&&c.objs.some(r=>r.type==="speeder"&&!r.skid&&!r.ko&&!r.dead&&r.s<Gt()-7&&Math.abs(r.lane-c.player.lane)<2)),to("kG","--p",Math.round((1-c.grease/Jr.wait)*100)+"%"));let s=c.boss;(!!s&&s.st!=="dead")===Le("boss").hidden&&(Le("boss").hidden=!(s&&s.st!=="dead")),s&&to("boss","--p",Math.round(s.hp/s.max*100)+"%"),c.bau>.8?Wi("bau","on",!0):Wi("bau","on",!1),to("bau","--p",Math.round(Ot(c.bau/3.4,0,1)*100)+"%")}var K1=()=>Promise.all(["mir_ambulance","mir_speeder","cub","frite","roadstar","praline","speculoos","mayo","graisse"].map(n=>Q1(n).decode().catch(()=>{}))),$S=()=>Le("mirror").getContext("2d"),of=0,N1={},Q1=n=>N1[n]||(N1[n]=Object.assign(new Image,{src:"img/"+n+".webp"}));function ex(n){let e=Gt(),t=c.amb&&!c.amb.blocked&&(c.amb.warn>0||c.amb.s<e-1)?c.amb:null,i=!t&&c.objs.find(U=>U.type==="speeder"&&!U.dead&&!U.ko&&(U.warn>0||U.s<e-1)),s=t||i,r=c.mode==="play"&&!!s,a=Le("mirror");if(of+=((r?1:0)-of)*Math.min(1,n*9),a.style.opacity=of,a.style.transform=`translateX(-50%) translateY(${(1-of)*-34}px)`,!r)return;let o=$S(),l=320,u=104,f=performance.now()/1e3,p=c.player.x,d=u*.36,h=Wp(),x=U=>d+(u*1.04-d)*U,_=(U,q)=>l/2+(U-p)*(1.5+25*q),g=U=>11/(Math.max(0,U)+11),m=(U,q,V,Q)=>{o.beginPath(),o.moveTo(_(U,V),x(V)),o.lineTo(_(q,V),x(V)),o.lineTo(_(q,Q),x(Q)),o.lineTo(_(U,Q),x(Q)),o.closePath()};o.save(),o.scale(2,2),o.clearRect(0,0,l,u);let v=o.createLinearGradient(0,0,0,d);v.addColorStop(0,h[1]),v.addColorStop(1,h[3]),o.fillStyle=v,o.fillRect(0,0,l,d+1),o.fillStyle=Xp(),o.fillRect(0,d,l,u),o.fillStyle="#474b54",m(-7,7,0,1),o.fill();let E=s.warn>0?s.warn/(t?2:yr.warn):0,b=s.warn>0?7+E*30:Math.max(0,(e-s.s)*(t?7/24:7/yr.back)),S=g(b),w=s.lane,C=st[w],y=.62+.38*Math.sin(f*(t?17:13)),R=t?"92,160,255":"255,214,84";if(!s.skid){let U=o.createLinearGradient(0,x(S),0,u);U.addColorStop(0,`rgba(${R},${.55+.45*y})`),U.addColorStop(1,`rgba(${R},${.3+.45*y})`),o.fillStyle=U,m(C-1.65,C+1.65,S,1),o.fill()}o.fillStyle="#efece2";for(let U of[-6.85,3.48,6.85])m(U-.1,U+.1,0,1),o.fill();for(let U of[-3.5,0])for(let q=0;q<7;q++){let V=((q*9-f*26)%63+63)%63;m(U-.09,U+.09,g(V+4),g(V)),o.fill()}for(let U of c.objs)if(U.type==="grease"&&U.s<e){let q=(e-U.s)*.5,V=g(q),Q=g(Math.max(0,q-U.l*.5));o.fillStyle="#eda91f",o.beginPath(),o.ellipse(_(U.x,(V+Q)/2),(x(V)+x(Q))/2,1.75*(1.5+25*(V+Q)/2),Math.max(3,(x(Q)-x(V))/2),0,0,7),o.fill()}let P=6.6*(1.5+25*S),L=_(s.x,S),O=x(S),B=Q1(t?"mir_ambulance":"mir_speeder");B.complete&&B.naturalWidth&&(o.save(),o.translate(L,O-P*.36),s.skid&&o.rotate(s.skid.r),o.drawImage(B,-P/2,-P/2,P,P),o.restore());let D=(U,q,V,Q)=>{let Y=o.createRadialGradient(U,q,0,U,q,V);Y.addColorStop(0,`rgba(${Q},1)`),Y.addColorStop(.3,`rgba(${Q},.55)`),Y.addColorStop(1,`rgba(${Q},0)`),o.fillStyle=Y,o.fillRect(U-V,q-V,V*2,V*2)};if(!s.skid)for(let U of[-1,1])D(L+U*P*.2,O-P*.24,P*(.16+.1*y),"255,248,214"),t&&U>0==!!(Math.floor(f*8)%2)&&D(L+U*P*.2,O-P*.62,P*.34,"70,140,255");o.restore()}var D1=0,U1=0,YS={crash:3,storm:3,boss:3,got:2,cp:2,sprint:2,folk:1,say:1,flash:2,amb:2,grease:2,ravito:3,canon:3,fin:3};St("msg",(n,e,t)=>{let i=n.split(".")[0],s=YS[i]||1,r;if(i==="folk")r=H.folk[n.slice(5)].m;else{let l=H.msg[n];if(!l)return;let u={...t};u.item&&(u.item=H.items[u.item]?H.items[u.item][0]:H.bonus[c.bonus.kind].item),u.city&&(u.city=jS(u.city)),u.n&&(u.n=ds(u.n)),r=$l(Tt(l),u)}if(performance.now()<D1&&s<U1)return;D1=performance.now()+900,U1=s;let a=Le("msgs");for(;a.children.length>1;)a.firstChild.remove();a.firstChild&&a.firstChild.classList.add("out");let o=document.createElement("div");o.className="m "+e,o.textContent=r,a.append(o),setTimeout(()=>o.remove(),1900)});var jS=n=>{let e=H.levels[c.lv.id];return n==="to"?e.to:n==="mid0"?e.mid[0]:e.mid[1]},tm=0;St("pop",(n,e)=>{if(tm>5)return;tm++;let t=document.createElement("div");t.className="p "+(e||""),t.textContent=n;let[i,s]=Vp(c.player.x,1.8+c.player.lift*5,Gt()+1);t.style.left=Ot(i,40,innerWidth-40)+"px",t.style.top=s+"px",Le("pops").append(t),setTimeout(()=>{t.remove(),tm--},850)});var k1;St("radio",(n,e)=>{let t=Le("radio");t.querySelector("span").textContent=n==="news"?H.news[e]:Tt([...H.radio.all,...H.radio[e]||[],...H.radio[e]||[]]),t.querySelector("b").textContent=H.radioName,t.className="on",clearTimeout(k1),k1=setTimeout(()=>t.className="",6200)});var F1;function fs(n){let e=Le("toast");e.textContent=n,e.className="on",clearTimeout(F1),F1=setTimeout(tx,2200)}function tx(){Le("toast").className=""}St("skills",J1);St("lost",()=>{for(let n of["bS","bM"])if(Le(n).classList.contains("on")){let e=Le(n);e.classList.remove("lost"),e.offsetWidth,e.classList.add("lost"),setTimeout(()=>e.classList.remove("lost"),700)}});St("lives",()=>{_m()});St("impact",()=>{Le("intro").className="",requestAnimationFrame(()=>{_m();let n=Le("lives");n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit")})});St("cub",()=>{ro++});St("mult",()=>{let n=Le("multB");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")});St("folk",n=>{Be().folk.includes(n)||(Be().folk.push(n),fm.push(n),Xn(),setTimeout(()=>fs(H.folk[n].n),900))});St("word",n=>jl(n));St("boss",n=>{n==="start"?(pn("boss"),Le("bossN").textContent=H.bossName,Le("bossH").textContent=H.bossHint,Le("bossH").className="on",setTimeout(()=>Le("bossH").className="",5200)):pn(null)});St("ravito",()=>pn("kermesse"));St("leg",()=>{let n=H.levels[c.lv.id];fs(n.name),c.sky==="pluie"&&jl(0)});St("vib",n=>{if(Be().vib)try{lf&&lf.vibrate?lf.vibrate(JSON.stringify([].concat(n))):navigator.vibrate&&navigator.vibrate(n)}catch{}});St("mode",n=>{document.body.classList.toggle("cine",n==="finale"),(n==="leveldone"||n==="bonusdone")&&(br=[n,performance.now()+(c.fin?250:900)])});St("dying",()=>{br=["dying",performance.now()+1500],pn(null)});var O1={right:"h r",left:"h l",up:"v u",down:"v d",cub:""};function nx(n){let e=Le("tut");if(n==="done"){Be().tut=!0,Xn(),e.innerHTML=`<p>${H.tut.done}</p>`,setTimeout(()=>{e.className="",c.mode==="play"&&xm()},1900);return}e.innerHTML=`${O1[n]?`<i class="hand ${O1[n]}"></i>`:Xi("cub")}<p>${H.tut[n]}</p>`,e.className="on"}St("tut",nx);var hf={home:no,map:im,close:pf,resume:$1,garage(){Vl()},album:L1,how:XS,about:qS,next(){let n=ti.level<5?ti.level+1:0;ti.level===5?gn=1:gn=ti.tour,Xl(n,gn)},bonus:am,bonusagain:am,settings(){En==="title"&&(io="title"),En==="pause"&&(io="pause"),sm()},setback(){io==="pause"?q1():no()},stage(n){VS(+n)},go(n){Xl(+n)},endless:rm,tour(n){if(+n&&!hs(0,1)){cn("no"),fs(H.ui.tour2Lock);return}gn=+n,im()},tab(n){cf=+n,L1()},folk:WS,restart(){mf(),ti.endless?rm():Xl(ti.level,ti.tour)},continue(){Ke.mode="game",ni("",""),Le("screen").hidden=!0,Le("hud").hidden=!1,br=null,Of(),vm(),pn(c.boss?"boss":c.ravito?"kermesse":"route")},gar(n){xr=(xr+ +n+mi.length)%mi.length,Ke.orbit=.5,Vl()},paint(n){Be().paint[mi[xr].id]=+n,Xn(),Vl()},drive(){Be().car=mi[xr].id,Xn(),cn("good"),Vl()},buy(){let n=mi[xr];if(Be().cubs<n.price){cn("no"),fs(H.ui.notEnough);return}Be().cubs-=n.price,Be().cars.push(n.id),Be().car=n.id,Xn(),cn("buy"),Kt(c.player.x,3,11,"confetti",70),Vl(),fs(H.ui.newCar)},lang(n){ff(n),Be().lang=n,Xn(),no()},tuto(){Be().tut=!1,gn=0,Xl(0,0)},reset(){pm(`<p>${H.ui.resetAsk}</p><div class="two">${Lt("close",H.ui.no,"blue")}${Lt("wipe",H.ui.yes,"red")}</div>`)},wipe(){Yp(),gn=0,Yl(),no()},set(n,e){n==="lang"?(ff(e),Be().lang=e):n==="quality"?(Be().quality=e,Yh(e)):(Be()[n]=e==="1",n==="calm"&&(Ke.calm=Be().calm),n==="vib"&&Be().vib&&me("vib",60)),Xn(),sm()}},lm=n=>typeof n=="string"?n.replace(/ ([!?:;»])/g,"\xA0$1").replace(/« /g,"\xAB\xA0"):Array.isArray(n)?n.map(lm):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,lm(t)])):n;so.fr=H=lm(af);function ff(n){H=so[n]||so.fr,document.documentElement.lang=H.code,Gp()}document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(!e){df&&n.target.id==="sheet"&&pf();return}mr();let[t,...i]=e.dataset.a.split(":");t!=="go"&&t!=="buy"&&t!=="gar"&&cn("tap"),["map","garage","home"].includes(t)&&["over","pause","result"].includes(En)&&mf(),hf[t]&&hf[t](...i)});document.addEventListener("input",n=>{let e=n.target.dataset&&n.target.dataset.k;e&&(Be()[e]=+n.target.value,n.target.style.setProperty("--v",Be()[e]*100+"%"),mr(),Hl(Be().music,Be().sound))});document.addEventListener("change",n=>{n.target.dataset&&n.target.dataset.k&&(Xn(),n.target.dataset.k==="sound"&&cn("coin"))});window.brBack=()=>df?(pf(),!0):En?En==="title"?!1:En==="pause"?($1(),!0):En==="how"||En==="about"?(sm(),!0):En==="settings"?(hf.setback(),!0):(mf(),En==="over"||En==="result"?im():no(),!0):(c.mode==="finale"?Mo():vr(),!0);window.brInsets=(n,e,t,i)=>{let s=document.documentElement.style;s.setProperty("--st",n+"px"),s.setProperty("--sr",e+"px"),s.setProperty("--sb",t+"px"),s.setProperty("--sl",i+"px")};window.brPause=()=>{vr(),em()};window.brResume=()=>rf();var mn=null,gf=Le("pad");gf.addEventListener("pointerdown",n=>{mr(),Mo(),mn={id:n.pointerId,x:n.clientX,y:n.clientY,done:!1}},{passive:!0});gf.addEventListener("pointermove",n=>{if(!mn||mn.id!==n.pointerId)return;let e=n.clientX-mn.x,t=n.clientY-mn.y,i=26;Math.abs(e)>i&&Math.abs(e)>Math.abs(t)*1.1?(bi(Math.sign(e)),mn.x=n.clientX,mn.y=n.clientY,mn.done=!0,mn.h=1):Math.abs(t)>i*1.35&&Math.abs(t)>Math.abs(e)*1.2&&!mn.v&&(ji(-Math.sign(t)),mn.x=n.clientX,mn.y=n.clientY,mn.done=mn.v=!0)},{passive:!0});var ix=n=>{mn&&mn.id===n.pointerId&&(!mn.done&&n.type==="pointerup"&&!c.tut&&Math.abs(n.clientX-mn.x)<12&&Math.abs(n.clientY-mn.y)<12&&bi(n.clientX<innerWidth/2?-1:1),mn=null)};gf.addEventListener("pointerup",ix,{passive:!0});gf.addEventListener("pointercancel",ix,{passive:!0});Le("bP").addEventListener("click",()=>{cn("tap"),vr()});var Xr=(n,e)=>Le(n).addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),mr(),e()});Xr("kC",()=>{pc()||(cn("no"),c.cornets<3&&fs(H.items.frite[1]))});Xr("kG",()=>{gc()||cn("no")});Xr("kR",()=>{yo()||cn("no")});Xr("bL",()=>bi(-1));Xr("bR",()=>bi(1));Xr("bU",()=>ji(1));Xr("bD",()=>ji(-1));document.addEventListener("keydown",n=>{let e=n.key;if(En)e==="Escape"&&(n.preventDefault(),window.brBack());else{n.repeat||Mo();let t={ArrowLeft:()=>bi(-1),ArrowRight:()=>bi(1),ArrowUp:()=>ji(1),ArrowDown:()=>ji(-1),q:()=>bi(-1),a:()=>bi(-1),d:()=>bi(1),z:()=>ji(1),w:()=>ji(1),s:()=>ji(-1)," ":pc,Enter:yo,f:yo,g:gc,Escape:vr,p:vr}[e];t&&!n.repeat&&(n.preventDefault(),mr(),t())}});document.addEventListener("visibilitychange",()=>{document.hidden&&vr()});document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("gesturestart",n=>n.preventDefault());var z1={bxl:{to:["RING OUEST","RING WEST"],mid0:["ZAVENTEM"],mid1:["UCCLE","UKKEL"]},mons:{to:["MONS","BERGEN"],mid0:["HALLE","HAL"],mid1:["SOIGNIES"]},val:{to:["VALENCIENNES"],mid0:["SAINT-GHISLAIN"],mid1:["QUI\xC9VRAIN"]},liege:{to:["AACHEN","AIX-LA-CHAPELLE"],mid0:["HERSTAL"],mid1:["WELKENRAEDT"]},ard:{to:["ARLON"],mid0:["MARCHE-EN-FAMENNE"],mid1:["NEUFCH\xC2TEAU"]},anv:{to:["BREDA"],mid0:["BRECHT"],mid1:["MEER"]}},ZS={fr:"FRANCE",de:"DEUTSCHLAND",lux:"LUXEMBOURG",nl:"NEDERLAND"};function JS(n){let e=c.lv;if(n.kind==="vms"){let i=n.bonus?H.vms[n.bonus]:[...H.vms.all,...H.vms[e.id]||[],...H.vms[e.id]||[]];return{kind:"vms",lines:Tt(i)}}if(n.bonusEnd)return{kind:"blue",green:1,route:ms[c.bonus.kind].route,lines:[{fr:"ARRIV\xC9E",de:"ZIEL",lux:"ARRIV\xC9E",nl:"FINISH"}[c.bonus.kind]]};if(n.final&&n.country)return{kind:"border",lines:[ZS[n.country]]};let t=z1[e.id]||z1.bxl;return{kind:"blue",route:e.route,ring:e.ring?1:0,lines:t[n.city]||t.to,km:n.final?0:n.km}}var cm=0,B1=0;function Mm(n){requestAnimationFrame(Mm);let e=Math.min(.05,Math.max(.001,(n-cm)/1e3));cm=n,sx(e)}function sx(n){let e=c.mode;if(e==="play"||e==="dying"||e==="title"||e==="pause"||e==="finale")zf(n);else if(c.t+=n,c.fin)c.fin.t+=n;else if(e==="leveldone"||e==="bonusdone"){c.pos+=c.speed*.8*n;for(let t of c.opp)t.s+=t.spd*n}if(br&&performance.now()>br[1]){let t=br[0];br=null,t==="leveldone"?Y1():t==="bonusdone"?j1():Z1()}if(En||(ym(),ex(n)),En==="pause"&&(B1+=n)>4.6){B1=0;let t=Le("bubble");t&&(t.textContent=Tt(H.guy),t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}R1(c,n,Be().car,c.sky==="pluie"),dm||Hp(n)}function Sm(){$p();let n=(navigator.language||"fr").slice(0,2).toLowerCase();ff(Be().lang||(so[n]?n:"fr")),Dp(JS),Ke.calm=Be().calm,Hl(Be().music,Be().sound),Yl(),Yh(Be().quality),gn=mm().tour,no(),addEventListener("resize",Ja),document.addEventListener("pointerdown",mr,{once:!1,passive:!0}),cm=performance.now(),requestAnimationFrame(Mm),document.body.classList.add("ready"),setTimeout(K1,600)}var KS=n=>{ym(),ex(n)},QS=vr,eE={A:hf,goStage:Xl,goEndless:rm,goBonus:am,show:ni,levelDone:Y1,over:Z1,bonusDone:j1,get last(){return ti},set last(n){ti=n},get screen(){return En},set tour(n){gn=n}};Nf();var tE=document.fonts?Promise.race([document.fonts.load("800 40px Overpass"),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}):Promise.resolve();tE.then(()=>{try{zp(document.getElementById("c"))}catch(n){throw document.getElementById("boot").innerHTML='<p style="padding:30px;text-align:center">Belgian Roads<br><br>WebGL : '+({nl:"je toestel kan de 3D niet tonen.",en:"your device cannot display 3D."}[(navigator.language||"").slice(0,2)]||"ton appareil ne peut pas afficher la 3D.")+"</p>",n}location.hash.includes("dev")&&(window.__br={G:Bf,S:c,R:jh,UI:Em,store:Qh,audioState:C1}),location.hash.includes("stop")||Sm()});try{"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&!window.BRNative&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}})();
